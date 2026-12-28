import {scanMotionCycles,type MotionCycle} from './planetMotion.ts';
import type {Point} from './math.ts';
export async function backgroundMotion(at:Date,read:(at:Date)=>readonly Point[]):Promise<MotionCycle[]>{
 if(typeof Worker!=='undefined'){
  try{return await new Promise<MotionCycle[]>((resolve,reject)=>{
   const worker=new Worker(new URL('./motionWorker.ts',import.meta.url),{type:'module'});
   const timer=setTimeout(()=>{worker.terminate();reject(Error('Worker timeout'))},20000);
   const finish=()=>{clearTimeout(timer);worker.terminate()};
   worker.onmessage=event=>{finish();if(event.data?.ok&&Array.isArray(event.data.cycles))resolve(event.data.cycles);else reject(Error('Worker calculation unavailable'))};
   worker.onerror=()=>{finish();reject(Error('Worker unavailable'))};
   worker.postMessage(+at);
  })}catch{/* Same engine, cooperative fallback on unsupported browsers. */}
 }
 return scanMotionCycles(at,read,()=>new Promise<void>(resolve=>setTimeout(resolve,0)));
}
