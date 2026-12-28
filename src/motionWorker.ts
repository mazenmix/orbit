import {chart,defaultProfile,initEngine} from './engine.ts';
import {scanMotionCycles} from './planetMotion.ts';
const workerScope=globalThis as unknown as {onmessage:((event:MessageEvent<number>)=>void)|null;postMessage:(value:unknown)=>void};
workerScope.onmessage=async event=>{
 try{
  const url='/vendor/swiss/src/swisseph.js';
  await initEngine(import(/* @vite-ignore */ url));
  const cycles=await scanMotionCycles(new Date(event.data),at=>chart(at,defaultProfile,false,false).points);
  workerScope.postMessage({ok:true,cycles});
 }catch{workerScope.postMessage({ok:false})}
};
