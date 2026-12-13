// Reproducible rolling rank calibration. Usage: node this_file.js lotto_data.csv
// CSV must be the verified 1..1253 repository snapshot. The 1254 row is
// appended from the preserved post-draw review and is not part of snapshot SHA.
const fs = require("fs");
const csv = fs.readFileSync(process.argv[2], "utf8");
const rows = csv.trim().split(/\r?\n/).slice(1).filter(x=>x.trim()).map(s=>s.split(","));
rows.push(["1254","2026.12.12","24","33","36","39","41","43","23"]);
const draws=rows.map(r=>({round:+r[0],nums:r.slice(2,8).map(Number)}));
if(draws.length!==1254||draws.some((d,i)=>d.round!==i+1||d.nums.length!==6||new Set(d.nums).size!==6||d.nums.some(n=>n<1||n>45))) throw Error("integrity failure");
const hits=Array(45).fill(0); let top=0,bottom=0; const blocks=[]; let bt=0,bb=0,bn=0;
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const sd=a=>Math.sqrt(a.reduce((s,x)=>s+(x-mean(a))**2,0)/a.length);
for(let t=31;t<=1254;t++){
 const prior=draws.slice(t-31,t-1),cnt=Array(45).fill(0),last=Array(45).fill(-1);
 prior.forEach((d,j)=>d.nums.forEach(n=>{cnt[n-1]++;last[n-1]=j;}));
 const gap=last.map(x=>x<0?30:29-x),mc=mean(cnt),mg=mean(gap),sc=sd(cnt),sg=sd(gap);
 const ranked=cnt.map((c,i)=>({n:i+1,s:.5*(sc?(c-mc)/sc:0)+.5*(sg?(gap[i]-mg)/sg:0)})).sort((a,b)=>b.s-a.s||a.n-b.n);
 const win=new Set(draws[t-1].nums); let h1=0,h2=0;
 ranked.forEach((x,r)=>{if(win.has(x.n)){hits[r]++;if(r<10)h1++;if(r>=35)h2++;}});
 top+=h1;bottom+=h2;bt+=h1;bb+=h2;bn++;
 if(bn===50){blocks.push({n:50,top:bt,bottom:bb,topDelta:bt/500-6/45});bn=0;bt=0;bb=0;}
}
if(bn)blocks.push({n:bn,top:bt,bottom:bb,topDelta:bt/(10*bn)-6/45});
console.log(JSON.stringify({targets:1224,rankBandHits:Array.from({length:9},(_,b)=>({rank:(b*5+1)+"-"+(b*5+5),hits:hits.slice(b*5,b*5+5).reduce((a,x)=>a+x,0)})),top10Rate:top/(1224*10),bottom10Rate:bottom/(1224*10),blocks},null,2));
