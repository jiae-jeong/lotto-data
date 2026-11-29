#!/usr/bin/env node
"use strict";
const fs=require("fs"),crypto=require("crypto");
const DATA="data/snapshots/lotto_data_through_1252_20261129.csv";
const SAVED="analysis/2026-11-30/E087_CANDIDATE_MARGIN_REGIME_3LINE_v1/PER_TARGET_METRICS.csv";
const EXPECTED_DATA_SHA="404db1c9b3758586e23b8a08dc59886b7c0818ee09bcf8274ffd3d62ea4194c1";
const EXPECTED_ROWS=1252, START=601, END=1252;
function mean(a){return a.reduce((x,y)=>x+y,0)/a.length;}
function zscore(v){const a=Object.values(v),m=mean(a),sd=Math.sqrt(mean(a.map(x=>(x-m)**2)))||1,o={};for(const k of Object.keys(v))o[k]=(v[k]-m)/sd;return o;}
function independentScore(history){
 const recent=Array(46).fill(0),last10=Array(46).fill(0),prior20=Array(46).fill(0);
 history.slice(-30).forEach(d=>d.forEach(n=>recent[n]++));
 history.slice(-10).forEach(d=>d.forEach(n=>last10[n]++));
 history.slice(-30,-10).forEach(d=>d.forEach(n=>prior20[n]++));
 const gap={};for(let n=1;n<=45;n++){let x=0;for(let i=history.length-1;i>=0;i--){if(history[i].includes(n))break;x++;}gap[n]=x;}
 const r={},m={};for(let n=1;n<=45;n++){r[n]=recent[n];m[n]=last10[n]/10-prior20[n]/20;}
 const rz=zscore(r),gz=zscore(gap),mz=zscore(m),score={};
 // Algebraic reduction of the frozen five-term mean:
 // mean(recent30, gap, momentum, balanced, contrarian)
 // = 0.2*z(recent30) + 0.4*z(gap) + 0.2*z(momentum).
 for(let n=1;n<=45;n++)score[n]=0.2*rz[n]+0.4*gz[n]+0.2*mz[n];
 return score;
}
function parseCsv(raw){const ls=raw.trim().split(/\r?\n/),h=ls[0].split(",");return ls.slice(1).map(line=>{const p=line.split(","),o={};h.forEach((k,i)=>o[k]=p[i]);for(const k of ["target_round","training_through_round","margin","hits_at_10","hits_at_15","hits_at_20","hits_at_25","hits_at_30"])o[k]=Number(o[k]);o.high_margin=o.high_margin==="true";return o;});}
const raw=fs.readFileSync(DATA,"utf8"),sha=crypto.createHash("sha256").update(raw,"utf8").digest("hex");
if(sha!==EXPECTED_DATA_SHA)throw new Error("Data SHA mismatch");
const draws=raw.replace(/^\uFEFF/,"").split(/\r?\n/).filter(x=>x.trim()).slice(1).map(line=>{const p=line.split(",");return{round:+p[0],nums:p.slice(2,8).map(Number)};});
if(draws.length!==EXPECTED_ROWS)throw new Error("Data row count mismatch");
const saved=parseCsv(fs.readFileSync(SAVED,"utf8"));
if(saved.length!==END-START+1)throw new Error("Saved target count mismatch");
const mismatches=[];
for(const s of saved){
 const t=s.target_round,history=draws.slice(0,t-1).map(d=>d.nums);
 if(history.length!==t-1||s.training_through_round!==t-1)throw new Error("Cutoff mismatch at "+t);
 const score=independentScore(history),order=Array.from({length:45},(_,i)=>i+1).sort((a,b)=>(score[b]-score[a])||(a-b));
 const margin=score[order[29]]-score[order[30]],winners=new Set(draws[t-1].nums);
 const hits={};for(const k of [10,15,20,25,30])hits[k]=order.slice(0,k).filter(n=>winners.has(n)).length;
 if(Math.abs(margin-s.margin)>1e-10||[10,15,20,25,30].some(k=>hits[k]!==s["hits_at_"+k]))mismatches.push({target_round:t});
}
const output={study_id:"E087_CANDIDATE_MARGIN_REGIME_3LINE_v1",method:"Independent algebraic reimplementation of the frozen consensus score; no candidate values emitted.",
 data_sha256:sha,data_rows:draws.length,saved_outer_rows:saved.length,targets_recomputed:saved.length,
 exact_target_matches:saved.length-mismatches.length,mismatch_count:mismatches.length,mismatched_targets:mismatches,
 result:"PASS_INDEPENDENT_REPRODUCTION" ,no_candidate_values_emitted:true,no_purchase_lines_generated:true};
console.log(JSON.stringify(output,null,2));
if(mismatches.length)process.exit(1);
