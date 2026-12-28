// E1262 fixed-lag overlap audit. Deterministic; no model or ticket generation.
export function runE1262(draws) {
  const lags = [2,3,4,5,6,7,8,9,10];
  const targets = Array.from({length:1246}, (_,i)=>i+11);
  const byLag = {};
  for (const lag of lags) {
    const values = targets.map(t => {
      const current = new Set(draws[t-1].main);
      return draws[t-lag-1].main.filter(n => current.has(n)).length;
    });
    const blocks = [];
    for (let i=0; i<values.length; i+=50) blocks.push(values.slice(i,i+50));
    byLag[lag] = {values, blocks};
  }
  let seed = 2026122901;
  const random = () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let x = Math.imul(seed ^ seed >>> 15, 1 | seed);
    x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x;
    return ((x ^ x >>> 14) >>> 0) / 4294967296;
  };
  const quantile = (a,p) => {
    const x=(a.length-1)*p, lo=Math.floor(x), hi=Math.ceil(x);
    return a[lo] + (a[hi]-a[lo])*(x-lo);
  };
  return lags.map(lag => {
    const {values,blocks}=byLag[lag], complete=blocks.slice(0,24), remainder=blocks[24];
    const blockMeans=blocks.map(b=>b.reduce((s,v)=>s+v,0)/b.length);
    const mean=values.reduce((s,v)=>s+v,0)/values.length;
    const boot=[];
    for(let b=0;b<20000;b++){
      let sum=remainder.reduce((s,v)=>s+v,0), n=remainder.length;
      for(let j=0;j<24;j++){
        const chosen=complete[Math.floor(random()*24)];
        sum+=chosen.reduce((s,v)=>s+v,0); n+=chosen.length;
      }
      boot.push(sum/n-0.8);
    }
    boot.sort((a,b)=>a-b);
    const positive=blockMeans.filter(x=>x>0.8).length;
    return {lag,n:values.length,mean,delta:mean-0.8,blockMeans,positiveBlocks:positive,totalBlocks:25,positiveShare:positive/25,adjustedCI:[quantile(boot,0.05/18),quantile(boot,1-0.05/18)]};
  });
}
