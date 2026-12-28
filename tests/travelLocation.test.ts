import test from 'node:test';
import assert from 'node:assert/strict';
import {readTravelLocation,resolvedTravelLocation,parseTravelPlace,validCoordinates,coordinateLabel} from '../src/travelLocation.ts';
import {onRequestGet} from '../functions/api/places.ts';
const birth={name:'Baghdad',lat:33.3,lon:44.4,zone:'Asia/Baghdad'};
const travel={name:'Tokyo',lat:35.68,lon:139.69,zone:'Asia/Tokyo'};
test('selected observer survives reload without rewriting natal data',()=>{
 const restored=readTravelLocation(JSON.stringify({kind:'place',place:travel}));
 assert.deepEqual(resolvedTravelLocation(restored,birth),travel);
 assert.deepEqual(resolvedTravelLocation(readTravelLocation('{"kind":"birth"}'),birth),birth);
 assert.equal(new Intl.DateTimeFormat('en',{timeZone:travel.zone,hour:'numeric',hourCycle:'h23'}).format(new Date('2026-12-28T12:00Z')),'21');
});
test('missing or invalid saved data has no default observer; explicit birth choice remains selected',()=>{
 assert.deepEqual(readTravelLocation(null),{kind:'unset'});
 assert.equal(resolvedTravelLocation(readTravelLocation(null),birth),null);
 assert.deepEqual(readTravelLocation('not JSON'),{kind:'unset'});
 assert.deepEqual(readTravelLocation(JSON.stringify({kind:'place',place:{...travel,zone:'unknown'}})),{kind:'unset'});
 assert.deepEqual(readTravelLocation('{"kind":"birth"}'),{kind:'birth'});
 assert.equal(parseTravelPlace({...travel,label:'Tokyo, Japan'})?.name,'Tokyo, Japan');
 assert.equal(validCoordinates(0,0),true);assert.equal(validCoordinates(91,0),false);
 assert.equal(coordinateLabel(0,0),'0.00000, 0.00000');
});
test('arbitrary coordinates resolve timezone and preserve original coordinates',async()=>{
 const original=globalThis.fetch;
 try{
  globalThis.fetch=async()=>new Response(JSON.stringify({timezone:'Etc/UTC'}));
  const response=await onRequestGet({request:new Request('https://a.test/api/places?lat=0&lon=0')});
  assert.equal(response.status,200);assert.equal(response.headers.get('Cache-Control'),'private, no-store');
  assert.deepEqual(await response.json(),{name:'0.00000, 0.00000',lat:0,lon:0,zone:'Etc/UTC'});
  assert.equal((await onRequestGet({request:new Request('https://a.test/api/places?lat=&lon=1')})).status,400);
  assert.equal((await onRequestGet({request:new Request('https://a.test/api/places?lat=99&lon=1')})).status,400);
 }finally{globalThis.fetch=original}
});
