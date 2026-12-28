export type TravelPlace={name:string;lat:number;lon:number;zone:string};
export type TravelLocation={kind:'unset'}|{kind:'birth'}|{kind:'place';place:TravelPlace};
export const TRAVEL_LOCATION_KEY='mx.travel.location.v1';
export function validCoordinates(lat:unknown,lon:unknown):boolean{
 return typeof lat==='number'&&typeof lon==='number'&&Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180;
}
export function validZone(zone:unknown):zone is string{
 if(typeof zone!=='string'||!zone.trim()||zone.length>80)return false;
 try{new Intl.DateTimeFormat('en',{timeZone:zone});return true}catch{return false}
}
export function parseTravelPlace(raw:unknown):TravelPlace|null{
 if(!raw||typeof raw!=='object')return null;
 const p=raw as Partial<TravelPlace>&{label?:string};
 if(typeof p.name!=='string'||!p.name.trim()||!validCoordinates(p.lat,p.lon)||!validZone(p.zone))return null;
 return {name:(typeof p.label==='string'&&p.label.trim()?p.label:p.name).trim().slice(0,180),lat:p.lat!,lon:p.lon!,zone:p.zone};
}
export function readTravelLocation(raw:string|null):TravelLocation{
 try{const x=JSON.parse(raw??'null');if(x?.kind==='birth')return {kind:'birth'};if(x?.kind==='place'){const p=parseTravelPlace(x.place);if(p)return {kind:'place',place:p}}}catch{}
 return {kind:'unset'};
}
export function resolvedTravelLocation(location:TravelLocation,birth:TravelPlace):TravelPlace|null{
 return location.kind==='place'?location.place:location.kind==='birth'?birth:null;
}
export function coordinateLabel(lat:number,lon:number):string{
 return lat.toFixed(5)+', '+lon.toFixed(5);
}
