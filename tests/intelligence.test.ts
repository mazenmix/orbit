import test from 'node:test';
import assert from 'node:assert/strict';
import {limitSkyEvents,travelZones} from '../src/intelligence.ts';
import type {WholeSkyOccurrence} from '../src/wholeSkyBroadcast.ts';
const at=new Date('2026-12-28T12:00Z');
const event=(h:number,kind:WholeSkyOccurrence['kind']='aspect'):WholeSkyOccurrence=>({kind,at:new Date(+at+h*3600000),first:'Moon',second:'Sun',angle:90});
test('radar limits verified events, keeps boundaries and orders by direction',()=>{
 const rows=[event(49),event(12),event(-10),event(24),event(0),event(25),event(-24),event(-25)];
 assert.deepEqual(limitSkyEvents(rows,at,24,'future','all').map(e=>+e.at),[event(0),event(12),event(24)].map(e=>+e.at));
 assert.deepEqual(limitSkyEvents(rows,at,24,'past','all').map(e=>+e.at),[event(0),event(-10),event(-24)].map(e=>+e.at));
 assert.equal(limitSkyEvents(rows,at,48,'future','station').length,0);
});
test('Baghdad and Manila display the same instant in correct IANA zones',()=>{
 const fmt=(zone:string)=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',hourCycle:'h23'}).format(at);
 assert.equal(fmt(travelZones[0].zone),'15');assert.equal(fmt(travelZones[1].zone),'20');
});
