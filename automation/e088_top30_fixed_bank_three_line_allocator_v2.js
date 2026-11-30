#!/usr/bin/env node
"use strict";
const fs = require("fs");
const crypto = require("crypto");
const OUT = process.argv[3] || "analysis/2026-12-01/E088_TOP30_FIXED_BANK_THREE_LINE_ALLOCATOR_v1";
const START = 401, END = 1252, TOP_K = [10,15,20,25,30];
const REPS = 120, BOOT = 4000, BLOCK = 50, ALPHA = 0.0125;
const EXACT = {max_hits:1.514256248572755,any2:0.47497624326892623,any3:0.07135490714617204,any4:0.004180448026165553,any5:0.00008655553181928678,any6:3.68321411996965e-7,winning_union_coverage:2.4};
function sha256(s){return crypto.createHash("sha256").update(s,"utf8").digest("hex");}
function parseCsv(raw){
  const lines=raw.replace(/^\uFEFF/,"").split(/\r?\n/).filter(x=>x.trim()!=="");
  if(lines.length!==1253) throw new Error("Expected header plus 1252 nonempty records");
  const rows=lines.slice(1).map((line,i)=>{
    const p=line.split(",");
    const round=Number(p[0]), nums=p.slice(2,8).map(Number), bonus=Number(p[8]);
    if(round!==i+1||nums.length!==6||new Set(nums).size!==6||nums.some(n=>!Number.isInteger(n)||n<1||n>45)||!Number.isInteger(bonus)||bonus<1||bonus>45||nums.includes(bonus)) throw new Error("Invalid row "+(i+1));
    return {round,nums,bonus};
  });
  return rows;
}
function median(a){const x=a.slice().sort((u,v)=>u-v),m=x.length>>1;return x.length%2?x[m]:(x[m-1]+x[m])/2;}
function hhi(draws,end){
  const c=Array(46).fill(0);
  for(let i=end-100;i<end;i++) for(const n of draws[i].nums)c[n]++;
  return c.slice(1).reduce((s,v)=>s+(v/600)*(v/600),0);
}
function regimeAt(target,h){
  const refs=[];
  for(let e=Math.max(100,target-300);e<=target-101;e++)refs.push(h[e]);
  if(refs.length<100)throw new Error("Insufficient HHI reference windows");
  const cur=h[target-1],thr=median(refs);
  return {regime:cur>=thr?1:0,current:cur,threshold:thr,reference_count:refs.length};
}
function rankScores(scores){return Array.from({length:45},(_,i)=>i+1).sort((a,b)=>scores[b]-scores[a]||a-b);}
function chooseTicket(scores,bank,used){
  const avail=bank.filter(n=>!used.has(n));
  const pool=avail.slice(0,16);
  if(pool.length<6)throw new Error("Insufficient unused candidate pool");
  let best=null;
  for(let a=0;a<pool.length-5;a++)for(let b=a+1;b<pool.length-4;b++)for(let c=b+1;c<pool.length-3;c++)for(let d=c+1;d<pool.length-2;d++)for(let e=d+1;e<pool.length-1;e++)for(let f=e+1;f<pool.length;f++){
    const ticket=[pool[a],pool[b],pool[c],pool[d],pool[e],pool[f]].sort((x,y)=>x-y);
    const odd=ticket.filter(n=>n%2===1).length,low=ticket.filter(n=>n<=22).length;
    const bands=new Set(ticket.map(n=>Math.floor((n-1)/10))).size;
    let adj=0;for(let i=1;i<6;i++)if(ticket[i]-ticket[i-1]===1)adj++;
    const val=ticket.reduce((s,n)=>s+scores[n],0)-0.022*Math.abs(odd-3)-0.020*Math.abs(low-3)-0.010*Math.max(0,adj-2)+0.004*bands;
    const lexLess=(x,y)=>{for(let i=0;i<6;i++){if(x[i]!==y[i])return x[i]<y[i];}return false;};
    if(!best||val>best.val+1e-15||(Math.abs(val-best.val)<=1e-15&&lexLess(ticket,best.ticket)))best={val,ticket};
  }
  return best.ticket;
}
function buildPortfolio(scores,bank){
  const used=new Set(),lines=[];
  for(let i=0;i<3;i++){const line=chooseTicket(scores,bank,used);lines.push(line);for(const n of line)used.add(n);}
  if(used.size!==18)throw new Error("Invalid union18");
  return lines;
}
function metrics(lines,actual){
  const hits=lines.map(line=>line.reduce((s,n)=>s+(actual.has(n)?1:0),0));
  const max=Math.max(...hits),u=new Set(lines.flat());
  const overlaps=[];
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)overlaps.push(lines[i].filter(n=>lines[j].includes(n)).length);
  if(u.size!==18||overlaps.some(x=>x!==0))throw new Error("Invalid geometry");
  return {max_hits:max,any2:+(max>=2),any3:+(max>=3),any4:+(max>=4),any5:+(max>=5),any6:+(max>=6),winning_union_coverage:[...u].filter(n=>actual.has(n)).length,overlaps};
}
function xorshift(seed){let x=seed>>>0;if(x===0)x=0x9e3779b9;const next=()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return x>>>0;};return {float:()=>next()/4294967296,int:(n)=>{const limit=Math.floor(4294967296/n)*n;let v;do{v=next();}while(v>=limit);return v%n;}};}
function matchedRandom(bank,actual,seed){
  const rnd=xorshift(seed),agg={max_hits:0,any2:0,any3:0,any4:0,any5:0,any6:0,winning_union_coverage:0};
  for(let r=0;r<REPS;r++){
    const x=bank.slice();
    for(let i=x.length-1;i>0;i--){const j=rnd.int(i+1);[x[i],x[j]]=[x[j],x[i]];}
    const lines=[x.slice(0,6),x.slice(6,12),x.slice(12,18)];
    const m=metrics(lines,actual);
    for(const k of Object.keys(agg))agg[k]+=m[k]/REPS;
  }
  return agg;
}
function choose(n,k){if(k<0||k>n)return 0;let v=1;for(let i=1;i<=Math.min(k,n-k);i++)v=v*(n-i+1)/i;return v;}
function exactNull(){
  const den=choose(45,6),s={max_hits:0,any2:0,any3:0,any4:0,any5:0,any6:0,winning_union_coverage:0},dist=Array(7).fill(0);
  for(let a=0;a<=6;a++)for(let b=0;b<=6;b++)for(let c=0;c<=6;c++){
    const out=6-a-b-c;if(out<0||out>27)continue;
    const ways=choose(6,a)*choose(6,b)*choose(6,c)*choose(27,out),m=Math.max(a,b,c);
    dist[m]+=ways/den;s.max_hits+=m*ways/den;s.winning_union_coverage+=(a+b+c)*ways/den;
    for(let h=2;h<=6;h++)if(m>=h)s["any"+h]+=ways/den;
  }
  return {metrics:s,max_hit_distribution:dist,probability_sum:dist.reduce((x,y)=>x+y,0)};
}
function mean(a){return a.reduce((s,x)=>s+x,0)/a.length;}
function rng32(seed){const r=xorshift(seed);return n=>r.int(n);}
function movingBlockCi(values,seed,alpha=ALPHA){
  const sizes=Array(Math.floor(values.length/BLOCK)).fill(BLOCK),rem=values.length%BLOCK;if(rem)sizes.push(rem);
  const pick=rng32(seed),means=[];
  for(let r=0;r<BOOT;r++){const sample=[];for(const size of sizes){const start=pick(values.length-size+1);for(let j=0;j<size;j++)sample.push(values[start+j]);}means.push(mean(sample));}
  means.sort((a,b)=>a-b);
  return [means[Math.floor((alpha/2)*(BOOT-1))],means[Math.floor((1-alpha/2)*(BOOT-1))]];
}
function run(){
  const dataPath=process.argv[2];if(!dataPath)throw new Error("Usage: node runner.js DATA.csv OUTDIR");
  const raw=fs.readFileSync(dataPath,"utf8"),rows=parseCsv(raw),draws=rows.map(x=>x.nums),h={};
  for(let end=100;end<=1251;end++)h[end]=hhi(rows,end);
  const outcomeRegime={};for(let u=301;u<=1252;u++)outcomeRegime[u]=regimeAt(u,h).regime;
  const exposure=[0,0],success=[Array(46).fill(0),Array(46).fill(0)];
  for(let u=301;u<=400;u++){const r=outcomeRegime[u];exposure[r]++;for(const n of draws[u-1])success[r][n]++;}
  const targetRows=[],randomRows=[],blockRows=[],lineDist=Array(7).fill(0),unionDist=Array(7).fill(0);
  for(let t=401;t<=1252;t++){
    const rg=regimeAt(t,h).regime,scores={};
    for(let n=1;n<=45;n++)scores[n]=(success[rg][n]+6)/(exposure[rg]+45);
    const ranked=rankScores(scores),bank=ranked.slice(0,30),actual=new Set(draws[t-1]);
    const recall={};for(const k of TOP_K)recall[k]=bank.slice(0,k).filter(n=>actual.has(n)).length;
    const lines=buildPortfolio(scores,bank),m=metrics(lines,actual);
    for(const x of m.overlaps)if(x!==0)throw new Error("Overlap violation");
    lineDist[m.max_hits]++;unionDist[m.winning_union_coverage]++;
    const rand=matchedRandom(bank,actual,20261201088+t*1009);
    const row={target_round:t,regime:rg,candidate_recall_hits:recall,portfolio:m,matched_random_mean:rand,candidate_bank_size:30,selected_union_size:18};
    targetRows.push(row);randomRows.push({target_round:t,...rand});
    const rNext=outcomeRegime[t];exposure[rNext]++;for(const n of draws[t-1])success[rNext][n]++;
  }
  const nulls=exactNull(),strictMetrics=["max_hits","any2","any3","winning_union_coverage"],inference={};
  for(let i=0;i<strictMetrics.length;i++){
    const k=strictMetrics[i],d=targetRows.map(r=>r.portfolio[k]-nulls.metrics[k]);
    inference[k]={observed_mean:mean(targetRows.map(r=>r.portfolio[k])),exact_null:nulls.metrics[k],delta_mean:mean(d),adjusted_ci:movingBlockCi(d,20261201088+i*9001),lower_bound_gt_zero:movingBlockCi(d,20261201088+i*9001)[0]>0};
  }
  const recallInference={};
  for(let i=0;i<TOP_K.length;i++){
    const k=String(TOP_K[i]),vals=targetRows.map(r=>r.candidate_recall_hits[k]/6-k/45);
    recallInference[k]={observed_recall:mean(targetRows.map(r=>r.candidate_recall_hits[k]/6)),exact_uniform_expectation:k/45,delta:mean(vals),adjusted_ci:movingBlockCi(vals,20261202088+i*9001,0.01)};
  }
  const matchedInference={};
  for(let i=0;i<strictMetrics.length;i++){
    const k=strictMetrics[i],d=targetRows.map(r=>r.portfolio[k]-r.matched_random_mean[k]);
    matchedInference[k]={observed_minus_conditional_random:mean(d),adjusted_ci:movingBlockCi(d,20261203088+i*9001)};
  }
  const blocks=[];
  for(let start=0;start<targetRows.length;start+=50){
    const part=targetRows.slice(start,start+50),d=mean(part.map(r=>r.portfolio.any2-nulls.metrics.any2));
    blocks.push({start_target:part[0].target_round,end_target:part[part.length-1].target_round,n:part.length,mean_any2_delta:d,positive:d>0});
  }
  const pos=blocks.filter(b=>b.positive).length,share=pos/blocks.length;
  const gate=Object.values(inference).every(x=>x.lower_bound_gt_zero)&&share>=0.65;
  const results={study_id:"E088_TOP30_FIXED_BANK_THREE_LINE_ALLOCATOR_v1",evidence_class:"HISTORICAL_CUTOFF_SAFE_ROLLING_DIAGNOSTIC_NOT_CLEAN_HOLDOUT_NOT_PROSPECTIVE",data:{cutoff:1252,rows:1252,sha256:sha256(raw)},target_range:[401,1252],targets:targetRows.length,candidate_stage:{top_k:recallInference},portfolio_stage:{geometry:{lines:3,numbers_per_line:6,pairwise_disjoint:true,union_size:18},metrics:inference,any2_positive_50_target_block_share:share,positive_blocks:pos,total_blocks:blocks.length,block_lengths:blocks.map(x=>x.n),max_hit_distribution:lineDist,union_coverage_distribution:unionDist},matched_random:matchedInference,exact_geometry_matched_null:nulls,strict_historical_gate_pass:gate,prospective_confirmation:{required:true,minimum_target_count:null,completion_rule:null,status:"UNSPECIFIED_IN_POLICY"},strict_pass_ready:false,promotion:false,purchase_lines_generated:false,candidate_values_emitted:false,random_fallback:false};
  fs.mkdirSync(OUT,{recursive:true});
  fs.writeFileSync(OUT+"/RESULTS.json",JSON.stringify(results,null,2)+"\n");
  fs.writeFileSync(OUT+"/PER_TARGET_METRICS.csv",toCsv(targetRows));
  fs.writeFileSync(OUT+"/MATCHED_RANDOM_SUMMARY.csv",toCsv(randomRows));
  fs.writeFileSync(OUT+"/BLOCK_SUMMARY.csv",toCsv(blocks));
  fs.writeFileSync(OUT+"/VERIFICATION.json",JSON.stringify({data_sha256:results.data.sha256,rows:rows.length,rounds_contiguous:true,cutoff_violations:0,target_count:targetRows.length,portfolio_geometry_violations:0,candidate_bank_violations:0,random_geometry_violations:0,bootstrap_replicates:BOOT,block_length:BLOCK,final_remainder_included:true,prospective_confirmation:false,candidate_values_written:false,purchase_lines_generated:false},null,2)+"\n");
}
function toCsv(rows){
  const keys=Object.keys(rows[0]),esc=v=>{const s=typeof v==="object"?JSON.stringify(v):String(v);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
  return [keys.join(","),...rows.map(r=>keys.map(k=>esc(r[k])).join(","))].join("\n")+"\n";
}
run();
