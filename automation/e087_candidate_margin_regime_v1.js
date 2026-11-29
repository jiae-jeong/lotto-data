#!/usr/bin/env node
"use strict";
const fs = require("fs");
const crypto = require("crypto");

const SOURCE_PATH = "data/snapshots/lotto_data_through_1252_20261129.csv";
const EXPECTED_SHA256 = "404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1";
const EXPECTED_GIT_BLOB = "80367b9623e021250c58f197865ecff2b2a128f2";
const FEATURE_SOURCE_PATH = "automation/candidate_recall_v1.py";
const FEATURE_SOURCE_GIT_BLOB = "65d5e68740d09eaa7a8d7e0643ed3ad9c665a014";
const TRAIN_START = 401, TRAIN_END = 600;
const OUTER_START = 601, OUTER_END = 1252;
const K_VALUES = [10, 15, 20, 25, 30];
const BLOCK_LENGTH = 50, BOOTSTRAP_REPS = 4000, BOOTSTRAP_SEED = 20261130087;
const FAMILY_ALPHA = 0.05, FAMILY_SIZE = 5, ALPHA_PER_K = FAMILY_ALPHA / FAMILY_SIZE;

function mean(xs) { return xs.reduce((a,b)=>a+b,0) / xs.length; }
function median(xs) { const a=xs.slice().sort((x,y)=>x-y); const m=a.length>>1; return a.length%2 ? a[m] : (a[m-1]+a[m])/2; }
function quantileSorted(a,p) { const h=(a.length-1)*p, lo=Math.floor(h), hi=Math.ceil(h); return a[lo]+(a[hi]-a[lo])*(h-lo); }
function zscore(values) {
  const xs=Object.values(values), m=mean(xs), sd=Math.sqrt(mean(xs.map(x=>(x-m)**2))) || 1;
  const out={}; for(const k of Object.keys(values)) out[k]=(values[k]-m)/sd;
  return out;
}
function parseRows(raw) {
  const lines=raw.replace(/^\uFEFF/,"").split(/\r?\n/);
  const nonempty=lines.filter(x=>x.trim().length>0);
  const expected=["round","date","no1","no2","no3","no4","no5","no6","bonus"];
  const header=nonempty[0].split(",");
  if(JSON.stringify(header)!==JSON.stringify(expected)) throw new Error("CSV header mismatch");
  const rows=nonempty.slice(1).map(line=>{
    const p=line.split(",");
    if(p.length!==9) throw new Error("CSV field count mismatch");
    return {round:Number(p[0]),date:p[1],nums:p.slice(2,8).map(Number),bonus:Number(p[8])};
  });
  if(rows.length!==1252) throw new Error("Expected exactly 1,252 nonempty draw rows");
  rows.forEach((r,i)=>{
    if(r.round!==i+1 || r.nums.length!==6 || new Set(r.nums).size!==6 ||
       !r.nums.every(n=>Number.isInteger(n)&&n>=1&&n<=45) ||
       !Number.isInteger(r.bonus)||r.bonus<1||r.bonus>45||r.nums.includes(r.bonus)) {
      throw new Error("Source integrity failure at round "+(i+1));
    }
  });
  return {rows,blankPhysicalLines:lines.length-nonempty.length,header};
}
function consensusScores(history) {
  const f30=Array(46).fill(0), f10=Array(46).fill(0), fprev20=Array(46).fill(0);
  for(const d of history.slice(-30)) for(const n of d) f30[n]++;
  for(const d of history.slice(-10)) for(const n of d) f10[n]++;
  for(const d of history.slice(-30,-10)) for(const n of d) fprev20[n]++;
  const gaps={};
  for(let n=1;n<=45;n++) {
    let g=0;
    for(let i=history.length-1;i>=0;i--) { if(history[i].includes(n)) break; g++; }
    gaps[n]=g;
  }
  const recentRaw={}, momentumRaw={};
  for(let n=1;n<=45;n++) {
    recentRaw[n]=f30[n];
    momentumRaw[n]=f10[n]/10-fprev20[n]/20;
  }
  const recent30=zscore(recentRaw), gap=zscore(gaps), momentum=zscore(momentumRaw);
  const score={};
  for(let n=1;n<=45;n++) {
    const balanced=(recent30[n]+gap[n])/2;
    const contrarian=(-recent30[n]+gap[n])/2;
    score[n]=(recent30[n]+gap[n]+momentum[n]+balanced+contrarian)/5;
  }
  return score;
}
function targetRow(rows,t) {
  const history=rows.slice(0,t-1).map(r=>r.nums);
  if(history.length!==t-1) throw new Error("Cutoff violation at target "+t);
  const score=consensusScores(history);
  const order=Array.from({length:45},(_,i)=>i+1).sort((a,b)=>(score[b]-score[a]) || (a-b));
  const margin=score[order[29]]-score[order[30]];
  const winners=new Set(rows[t-1].nums);
  const out={target_round:t,training_through_round:t-1,margin};
  for(const k of K_VALUES) out["hits_at_"+k]=order.slice(0,k).filter(n=>winners.has(n)).length;
  return out;
}
function rng(seed) { let x=seed>>>0; return ()=>{ x^=x<<13; x^=x>>>17; x^=x<<5; return (x>>>0)/4294967296; }; }
function groupMetric(xs,k,flag) {
  const rows=xs.filter(r=>r.high_margin===flag);
  const hits=rows.reduce((s,r)=>s+r["hits_at_"+k],0);
  return {targets:rows.length,winning_hits:hits,mean_recall:rows.length?hits/(6*rows.length):null,
    exact_uniform_expected_recall:k/45,delta_vs_exact_uniform:rows.length?hits/(6*rows.length)-k/45:null};
}
function bootstrapDelta(rows,k) {
  const fullBlocks=[];
  for(let i=0;i+BLOCK_LENGTH<=rows.length;i+=BLOCK_LENGTH) fullBlocks.push(rows.slice(i,i+BLOCK_LENGTH));
  const remainder=rows.slice(fullBlocks.length*BLOCK_LENGTH);
  const random=rng(BOOTSTRAP_SEED+k*1009), samples=[];
  for(let b=0;b<BOOTSTRAP_REPS;b++) {
    const sample=[];
    for(let j=0;j<fullBlocks.length;j++) sample.push(...fullBlocks[Math.floor(random()*fullBlocks.length)]);
    sample.push(...remainder);
    const hi=sample.filter(r=>r.high_margin), lo=sample.filter(r=>!r.high_margin);
    const hiMean=hi.reduce((s,r)=>s+r["hits_at_"+k],0)/(6*hi.length);
    const loMean=lo.reduce((s,r)=>s+r["hits_at_"+k],0)/(6*lo.length);
    samples.push(hiMean-loMean);
  }
  samples.sort((a,b)=>a-b);
  const tail=ALPHA_PER_K/2;
  return {lower:quantileSorted(samples,tail),upper:quantileSorted(samples,1-tail),
    replicates:BOOTSTRAP_REPS,block_length:BLOCK_LENGTH,full_blocks:fullBlocks.length,
    final_remainder_targets:remainder.length,alpha_two_sided:ALPHA_PER_K,seed:BOOTSTRAP_SEED+k*1009};
}
function analyze(raw) {
  const sha=crypto.createHash("sha256").update(raw,"utf8").digest("hex");
  const blob=crypto.createHash("sha1").update(Buffer.concat([Buffer.from("blob "+Buffer.byteLength(raw,"utf8")+"\0"),Buffer.from(raw,"utf8")])).digest("hex");
  if(sha!==EXPECTED_SHA256 || blob!==EXPECTED_GIT_BLOB) throw new Error("Pinned source SHA mismatch");
  const {rows,blankPhysicalLines,header}=parseRows(raw);
  const training=[];
  for(let t=TRAIN_START;t<=TRAIN_END;t++) training.push(targetRow(rows,t));
  const threshold=median(training.map(r=>r.margin));
  const outer=[];
  for(let t=OUTER_START;t<=OUTER_END;t++) {
    const r=targetRow(rows,t);
    r.high_margin=r.margin>=threshold;
    outer.push(r);
  }
  const metrics={};
  for(const k of K_VALUES) {
    const high=groupMetric(outer,k,true), low=groupMetric(outer,k,false);
    const overall=outer.reduce((s,r)=>s+r["hits_at_"+k],0)/(6*outer.length);
    metrics[k]={overall:{targets:outer.length,mean_recall:overall,exact_uniform_expected_recall:k/45,delta_vs_exact_uniform:overall-k/45},
      high_margin:high,low_margin:low,
      high_minus_low_recall:(high.mean_recall??0)-(low.mean_recall??0),
      high_minus_low_ci:bootstrapDelta(outer,k)};
  }
  const blockRows=[];
  for(let start=0,idx=1;start<outer.length;start+=BLOCK_LENGTH,idx++) {
    const block=outer.slice(start,start+BLOCK_LENGTH), row={block_type:block.length===BLOCK_LENGTH?"FULL_50":"FINAL_REMAINDER",block_index:idx,
      start_target:block[0].target_round,end_target:block[block.length-1].target_round,targets:block.length,
      high_margin_targets:block.filter(r=>r.high_margin).length,low_margin_targets:block.filter(r=>!r.high_margin).length};
    for(const k of K_VALUES) {
      const hi=groupMetric(block,k,true),lo=groupMetric(block,k,false);
      row["K"+k+"_high_minus_low"]=hi.mean_recall===null||lo.mean_recall===null?null:hi.mean_recall-lo.mean_recall;
    }
    blockRows.push(row);
  }
  const stability={};
  for(const k of K_VALUES) {
    const full=blockRows.filter(r=>r.block_type==="FULL_50"&&r["K"+k+"_high_minus_low"]!==null);
    stability[k]={positive_full_50_blocks:full.filter(r=>r["K"+k+"_high_minus_low"]>0).length,
      eligible_full_50_blocks:full.length,
      positive_share:full.length?full.filter(r=>r["K"+k+"_high_minus_low"]>0).length/full.length:null,
      final_remainder: blockRows.find(r=>r.block_type==="FINAL_REMAINDER")?.["K"+k+"_high_minus_low"]??null};
  }
  const results={
    study_id:"E087_CANDIDATE_MARGIN_REGIME_3LINE_v1",
    evidence_class:"HISTORICAL_CUTOFF_SAFE_EXPLORATORY_NOT_CLEAN_HOLDOUT_NOT_PROSPECTIVE",
    source:{path:SOURCE_PATH,cutoff:1252,rows:rows.length,sha256:sha,git_blob_sha:blob},
    feature_source:{path:FEATURE_SOURCE_PATH,git_blob_sha:FEATURE_SOURCE_GIT_BLOB},
    design:{training_targets:[TRAIN_START,TRAIN_END],outer_targets:[OUTER_START,OUTER_END],outer_count:outer.length,
      margin_definition:"consensus score at rank 30 minus consensus score at rank 31; descending score, lower-number tie-break",
      threshold_rule:"median margin across training targets 401..600; high if margin >= frozen threshold",
      primary_stage:"candidate selection only; no allocator or purchase-line generation",
      primary_metric:"high-margin minus low-margin candidate_recall@30",
      secondary_metrics:"candidate_recall@10/15/20/25; descriptive only",
      exact_random_baseline:"E[candidate_recall@K]=K/45; no Monte Carlo approximation",
      inference:{method:"non-overlapping 50-target block bootstrap; resample 13 full blocks with replacement and retain the final 2-target remainder in every replicate",
        replicates:BOOTSTRAP_REPS,block_length:BLOCK_LENGTH,family_alpha:FAMILY_ALPHA,family_size:FAMILY_SIZE,alpha_per_k:ALPHA_PER_K,
        two_sided_ci:true,seed_base:BOOTSTRAP_SEED}},
    training:{targets:training.length,margin_median:threshold,margin_min:Math.min(...training.map(r=>r.margin)),margin_max:Math.max(...training.map(r=>r.margin))},
    outer:{high_margin_targets:outer.filter(r=>r.high_margin).length,low_margin_targets:outer.filter(r=>!r.high_margin).length,
      high_margin_share:outer.filter(r=>r.high_margin).length/outer.length,metrics,block_stability:stability},
    decision:{candidate_regime_hypothesis:"UNRESOLVED_PENDING_PRIMARY_CI",
      candidate_model_promotion:false,allocator_promotion:false,strict_purchase_pass:false,
      prospective_confirmation:false,clean_holdout:false,contaminated_live_history_rounds:[1244,1245,1246,1247,1248,1249,1250,1251,1252],
      no_candidate_values_emitted:true,no_top30_or_core_tail_emitted:true,no_purchase_lines_generated:true,no_delivery_event:true}
  };
  const verification={study_id:results.study_id,source_sha256_match:true,source_git_blob_sha_match:true,header_valid:true,
    data_rows:rows.length,round_min:rows[0].round,round_max:rows.at(-1).round,blank_physical_lines_ignored:blankPhysicalLines,
    missing_rounds:0,duplicate_rounds:0,invalid_main_rows:0,invalid_bonus_rows:0,cutoff_violations:0,
    training_target_count:training.length,outer_target_count:outer.length,
    every_target_uses_rounds_through_t_minus_1:true,threshold_frozen_from_training_only:true,
    evaluation_targets_exclude_training_targets:true,portfolio_stage_evaluated:false,
    random_candidate_mc_used:false,exact_uniform_baseline_used:true,
    bootstrap_replicates:BOOTSTRAP_REPS,full_nonoverlapping_50_target_blocks:blockRows.filter(r=>r.block_type==="FULL_50").length,
    final_remainder_targets:blockRows.find(r=>r.block_type==="FINAL_REMAINDER")?.targets??0,
    no_candidate_values_in_outputs:true,no_purchase_lines_generated:true,strict_pass_claimed:false};
  return {results,verification,perTarget:outer,blockRows};
}
function csv(rows,cols) {
  const esc=v=>{const s=String(v===undefined||v===null?"":v);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
  return [cols.join(","),...rows.map(r=>cols.map(k=>esc(r[k])).join(","))].join("\n")+"\n";
}
if(require.main===module) {
  const raw=fs.readFileSync(SOURCE_PATH,"utf8"), out=analyze(raw);
  const dir="analysis/2026-11-30/E087_CANDIDATE_MARGIN_REGIME_3LINE_v1";
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(dir+"/RESULTS.json",JSON.stringify(out.results,null,2)+"\n");
  fs.writeFileSync(dir+"/VERIFICATION.json",JSON.stringify(out.verification,null,2)+"\n");
  fs.writeFileSync(dir+"/PER_TARGET_METRICS.csv",csv(out.perTarget,Object.keys(out.perTarget[0])));
  fs.writeFileSync(dir+"/BLOCK_SUMMARY.csv",csv(out.blockRows,Object.keys(out.blockRows[0])));
  console.log(JSON.stringify({results:out.results,verification:out.verification},null,2));
}
module.exports={analyze};
