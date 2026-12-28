import type {WholeSkyOccurrence} from './wholeSkyBroadcast.ts';
export const travelZones=[
 {key:'baghdad',ar:'بغداد',en:'Baghdad',zone:'Asia/Baghdad',lat:33.3152,lon:44.3661},
 {key:'manila',ar:'مانيلا',en:'Manila',zone:'Asia/Manila',lat:14.5995,lon:120.9842}
] as const;
/** Keep only verified events inside the chosen elapsed-time window. */
export function limitSkyEvents(events:readonly WholeSkyOccurrence[],at:Date,hours:24|48,direction:'future'|'past',kind:'all'|WholeSkyOccurrence['kind']){
 const now=+at,span=hours*3600000;
 return events.filter(e=>Number.isFinite(+e.at)&&(kind==='all'||e.kind===kind)&&(direction==='future'?+e.at>=now&&+e.at<=now+span:+e.at<=now&&+e.at>=now-span)).sort((a,b)=>direction==='future'?+a.at-+b.at:+b.at-+a.at);
}
