// Run with Node.js 18+ from any directory. Only the arithmetic function is loaded.
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const html = readFileSync(new URL('index.html', import.meta.url),'utf8');
const source = html.match(/function calculate\([^]*?\n\}/)[0];
const calculate = runInNewContext('('+source+')');
let cases = 0;
for (const gb of [0, .2, 2, 20])
for (const reserve of [0,10,100])
for (const minutes of [1,30,60])
for (const goal of [1,5,7])
for (const video of [.01,.1,2])
for (const audio of [64,128,256]) {
  const args = [gb,reserve,minutes,goal,video,audio];
  const result = calculate(...args);
  // Independent oracle in bits. Enumerate every mix and favor more video on a tie.
  const budget = Math.round(gb*8e9*(100-reserve)/100);
  const v = Math.round(video*1e6)*minutes*60;
  const a = audio*1000*minutes*60;
  let best = 0, count = 0;
  for(let i=0;i<=goal;i++) for(let j=0;j<=goal-i;j++){
    if(i*v+j*a<=budget && i+j>=best){best=i+j;count=i}
  }
  assert.deepEqual([result.achievable,result.x,result.y,result.videos,result.audios],
    [best,count,best-count,Math.floor(budget/v),Math.floor(budget/a)],JSON.stringify(args));
  cases++;
}
console.log(cases+' planner cases passed');
