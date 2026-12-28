import './style.css';
import './refinement.css';
import './soul.css';
import './observatory.css';
import {eclipseCountdownParts} from './eclipseCountdown.ts';
import {heatmapBand} from './heatmapBands.ts';
import {eclipseEventBounds,eclipseEventPhase,eclipseLiveCountdown,lunarViewingCountries} from './eclipseVisibility.ts';
import './security.css';
import './mychart.css';
import './premium.css';
import {moonSignReading} from './moonSignNarrative.ts';
import {moonHumanReading} from './moonHuman.ts';
import {moonPersonalSummary} from './moonPersonal.ts';
import {natalPortrait} from './natalPortrait.ts';
import {precisionChartStories} from './chartPrecisionNarrative.ts';
import './astroCalendar.css';
import './typography.css';
import './focus.css';
import './peopleCards.css';
import './lifeGauges.css';
import './now.css';
import './moonMansions.css';
import './navAlignment.css';
import './intelligence.css';
import './dropdown.css';
import {installDropdowns,closeDropdown,dropdownIsOpen} from './dropdown.ts';
import {backgroundMotion} from './backgroundMotion.ts';
import {limitSkyEvents} from './intelligence.ts';
import {TRAVEL_LOCATION_KEY,readTravelLocation,resolvedTravelLocation,parseTravelPlace,validCoordinates,validZone,coordinateLabel,type TravelLocation,type TravelPlace} from './travelLocation.ts';
import './travelLocation.css';
import {lunarMansionWindow,type LunarMansionWindow} from './moonMansions.ts';
import {astroCalendarFullMonths,astroCalendarGridPosition,shouldAdvanceCalendarAnchor,calendarDaySynthesis,calendarMomentEvidence,CALENDAR_SAMPLE_HOURS,type AstroCalendarDay,type AstroCalendarRating,type CalendarDayRating} from './astroCalendar.ts';
import {optionalComparison,distinctParagraphs} from './reading.ts';
import {narrativeEvidence} from './narrativeEvidence.ts';
import {CALCULATION_VERSION} from './engine.ts';
import {distinctHighlights} from './highlights.ts';
import {rankPrioritySignals,distinctPriority,conciseInterpretation} from './focusPriority.ts';
import {currentFocus} from './liveFocus.ts';
import {shiftGoTime,type GoTimeStep} from './goTimeNavigation.ts';

import {todaySkyBrief,todayEventPlain,type TodaySkyBrief} from './todaySkyBrief.ts';
import {scanWholeSky,wholeSkyBroadcast,occurrenceLanguage,type WholeSkyOccurrence,type WholeSkyBroadcast} from './wholeSkyBroadcast.ts';
import {sameSkyOccurrence,isLunarOccurrence} from './skyEventIdentity.ts';
import {remainingMotionPercent,type MotionCycle} from './planetMotion.ts';
import {personalSkyStory,type PersonalSkyStory} from './personalSkyNarrative.ts';
import type {FocusReadingInput} from './focusEventReading.ts';
import {refineNatalTransit} from './precision.ts';
import {scanLunations,type Lunation} from './eclipse.ts';
import type {ConfirmedEclipse} from './realEclipses.ts';
import {namedAsteroids,asteroidSourcePath,featuredSkyAsteroidNumbers} from './asteroids.ts';
import {remainingAsteroidSignGauge} from './asteroidSignGauge.ts';
import {loadNamedAsteroids,mountedAsteroidCount,namedAsteroidPositions} from './asteroidRuntime.ts';
import {asteroidReading,currentAsteroidReading,namedAsteroidContacts} from './asteroidInterpretation.ts';
import {partnerInsights,partnerInsightAvailable,gaugeLevel} from './peopleInsights.ts';
import {partnerCardStory} from './partnerCardStory.ts';
import {personalTransitPlainReading} from './relationshipPlain.ts';
import {relationshipBrief} from './relationshipBrief.ts';
import {relationshipEditorial} from './relationshipEditorial.ts';
import {signalStory} from './readingNarrative.ts';
import {humanPlanet,humanSoul} from './humanReading.ts';
import {decodePrivateSetup} from './privateSetup.ts';
import {readJournal,writeJournal,parseJournalBackup} from './journal.ts';
import {reviewEvidence,reviewSignal} from './decision.ts';
import {resolveDecisions,decisionExplanation,type DecisionDetail} from './decisionUltra.ts';
import {calculateHeatmap,sampledHeatmap,heatSummary,type HeatCell} from './heatmap.ts';
import {soulRender,type SoulAI} from './soulUI.ts';
import {soulReading} from './soulEngine.ts';
import {soulCategories,soulTopics} from './soulData.ts';
import {relationshipWindows,bestWindows} from './relationshipWindows.ts';
import {relationshipDayReading} from './relationshipDayNarrative.ts';
import {lunarWindow,type LunarWindow} from './timing.ts';
import {displayProgressPercent,vocPhase,vocColorState,elapsedPercent,vocDisplayProgress} from './liveVoc.ts';
import {calendarEvent,calendarDownload} from './calendar.ts';
import {encryptBackup,decryptBackup} from './secureBackup.ts';
import {isVaultConfigured,vaultOpened,setupVault,flushVault,vaultPending,unlockVaultWithUI,replaceVaultContents} from './vault.ts';
import {createSyncCode,parseSyncCode,uploadEncrypted,downloadEncrypted,syncStatus} from './syncClient.ts';
import {subscribeBackgroundPush,unsubscribeBackgroundPush,sendBackgroundPushTest,getPushStatus,pushAvailableOnThisDevice,backgroundPushOptedIn,refreshBackgroundPushIfNeeded,type MoonPushEvent} from './pushClient.ts';
import {secondaryInstant,solarArcDegrees,directedNatal,solarReturnNear,anniversaryInstant} from './progressions.ts';
import {loadEyeSettings,saveEyeSettings,dueEyeEvents,type EyeClock,type EyeEvent} from './eye.ts';
import {derivedMetrics,goModes,reviewContextGoMode,contextGoScoreBasis,type GoDomain,type ContextGoReview,type MetricResult} from './metrics.ts';
import {skyContext,contextGaugeNarrative,contextGaugeContactKey,type SkyContext} from './skyContext.ts';
import {skyAspectExplanation,moonSignExplanation,sameSkyContact,type SkyNote} from './skyAtmosphere.ts';
import {travelMetricsByGroup,travelMetricReading} from './travelMode.ts';
import {renderGoLifeGauges} from './lifeGaugesUI.ts';
import {goLifeGauges} from './lifeGauges.ts';
import {degreesInSign,supportive,difficult} from './math.ts';
import {initEngine,report,defaultProfile,compatibility,chart,sunMoonState,confirmedEclipses,asteroidSwissRuntime,birthInstant,targets,localValue,zonedInstant,validateProfile,type Profile,type Report,type Chart} from './engine.ts';
import {categories,category as evidenceCategory,aspects,angles,aspectNames,type Category,type Signal,type Evidence,type Dimension} from './math.ts';
import {lang,setLang,t,cat,categoryLabels,planet,signSymbols,signsAr,signsEn,signName,copy as sourceCopy,tone,notice,technical,aspect} from './i18n.ts';
import {loadProfiles,saveProfiles,download,parseBackup,StoredProfilesError,recoverStoredProfiles} from './storage.ts';
import {wheel} from './chart.ts';
import {chartStories,profileAddress,transitOverview,actionForGender,partnerArabic} from './chartNarrative.ts';
import {timezoneCityLabel,placeCityLabel} from './placeDisplay.ts';
const root=document.querySelector<HTMLDivElement>('#app')!;
installDropdowns();
await unlockVaultWithUI(root);
window.addEventListener('beforeunload',ev=>{if(vaultPending()){ev.preventDefault();ev.returnValue='Encrypted vault save is still in progress.'}});
let profiles:Profile[];
try{profiles=loadProfiles()}catch(e){if(!(e instanceof StoredProfilesError))throw e;profiles=await recoverStoredProfiles(root)}
try{
 const oneTime=decodePrivateSetup(location.hash);
 if(oneTime){
  const existing=profiles.find(p=>p.kind==='self'&&p.name.trim().toLowerCase()===oneTime.name.trim().toLowerCase());
  const seeded={...oneTime,id:existing?.id??crypto.randomUUID()};
  profiles=profiles.filter(p=>p.id!==(existing?.id??'')&&p.id!=='demo');
  profiles.unshift(seeded);saveProfiles(profiles);localStorage.setItem('mx.active',seeded.id);
  history.replaceState(null,'',location.pathname+location.search+'#settings');
 }
}catch(e){console.warn('Invalid private setup link; no profiles were replaced',e)}

// Correct the old sample UTC zone on previously saved Baghdad profiles, without altering birth data.
if(profiles.some(p=>['baghdad','بغداد'].includes(p.city.toLowerCase().trim())&&p.zone==='Etc/UTC')){profiles=profiles.map(p=>['baghdad','بغداد'].includes(p.city.toLowerCase().trim())&&p.zone==='Etc/UTC'?{...p,zone:'Asia/Baghdad'}:p);saveProfiles(profiles)}
let active=profiles.find(p=>p.id===localStorage.getItem('mx.active'))??profiles[0];
function routeFromHash(hash:string){return hash.replace(/^#\/?/,'')||'today'}
let screen=routeFromHash(location.hash),selected=new Date(),data:Report|undefined,ready=false,engineVersion='',error='',toastTimer:ReturnType<typeof setTimeout>,installPrompt:any;
let aiConnection={checked:false,configured:false,provider:'none',model:'Qwen3'};
async function refreshAIConnection(){try{const response=await fetch('/api/explain',{cache:'no-store',signal:AbortSignal.timeout(8000)});const result=await response.json();aiConnection={checked:true,configured:result.configured===true,provider:String(result.provider??'none'),model:String(result.model??'Qwen3')};}catch{aiConnection={checked:true,configured:false,provider:'none',model:'Qwen3'}}if(screen==='ai'){updateLiveQwenCard();void refreshLiveQwen(true)}}
let compactLayout=localStorage.getItem('mx.layout.compact')==='yes';
let radarHours:24|48=24,radarDirection:'future'|'past'='future',radarKind:'all'|'aspect'|'ingress'|'station'='all';
let travelLocation=readTravelLocation(localStorage.getItem(TRAVEL_LOCATION_KEY));
const travelObserver=()=>resolvedTravelLocation(travelLocation,{name:active.city,zone:active.zone,lat:active.lat,lon:active.lon});
const deviceZone=()=>{const z=Intl.DateTimeFormat().resolvedOptions().timeZone;return validZone(z)?z:'Etc/UTC'};
const observedZone=()=>screen==='travelmode'?(travelObserver()?.zone??deviceZone()):active.zone;
const travelObserverLabel=()=>{const z=travelObserver();return z?placeCityLabel(z.name):''};
function setTravelLocation(next:TravelLocation){
 travelLocation=next;
 try{localStorage.setItem(TRAVEL_LOCATION_KEY,JSON.stringify(next))}catch{toast(t('تعذّر حفظ الموقع بهذا المتصفح.','This browser could not save the location.'))}
 render();
}
let uiMode:'simple'|'pro'=localStorage.getItem('mx.uiMode')==='pro'?'pro':'simple';
type FocusEvent={name:string;at:Date;mark:string;personal:boolean;reading:FocusReadingInput};
let focusScan:{key:string;events:FocusEvent[];running:boolean;done:boolean}|null=null;
let focusMoonEvents:FocusEvent[]=[];
let compareId='',chartMode='natal',soulPersonId='',soulCategory=1,soulTopic=1,soulQuery='',filter:Category|'all'='all',aiAnswer='',aiBusy=false;
let aiAnswerAt='',aiResponseSignature='',aiScope='',aiNextRequestAt=0,aiLastCheckMinute=-1,aiErrorMessage='',aiRequestId=0;
let aiAnswerQuality:'reviewed-model'|'grounded-fallback'|null=null;
const AI_MIN_INTERVAL_MS=5*60_000;
const profileCopy=(signal:Signal,owner:Profile,reading:Report|undefined,preferred?:Evidence)=>{
 const source=sourceCopy(signal);
 const story=signalStory(signal,reading?.natal,owner.known,lang,preferred);
 const result=story?{...source,...story}:source;
 if(lang!=='ar'||owner.sex!=='female')return result;
 return {...result,good:actionForGender(result.good,'female'),careful:actionForGender(result.careful,'female'),action:actionForGender(result.action,'female')};
};
const copy=(signal:Signal,preferred?:Evidence)=>profileCopy(signal,active,data,preferred);
const readingContext=()=>JSON.stringify([active,selected.toISOString(),lang]);
const cache=new Map<string,Report>();
let heatmapCategory:Category|'average'='average';
let heatmapSpan:30|90|365=30;
let calendarAnchor='',calendarVersion='',calendarDays:AstroCalendarDay[]=[],calendarCursor=0,calendarGeneration=0,calendarRunning=false,calendarSelected='';
type CalendarSnapshot=CalendarDayRating & {at:Date};
let calendarNatal:Chart|null=null;
const calendarSnapshots=new Map<string,CalendarSnapshot>();
const calendarFailures=new Map<string,string>();
let asteroidCategory:Category|'all'='all';
let asteroidLoading=false,asteroidAutoAttempted=false,asteroidProgress='',asteroidFailures:{name:string;reason:string}[]=[];
let featuredSkyAttempted=false;
let featuredSkyLoading=false;
let featuredSkyRetryAt=0;
let heatmapCache:{key:string;cells:HeatCell[]}|null=null;
let lunationCache:{key:string;items:Lunation[]}|null=null;
let realEclipseCache:{checked:number;items:ConfirmedEclipse[]}|null=null;
function getRealEclipses(now=liveTimePinned?+selected:Date.now()){

 // Search from two days ago so an eclipse remains visible *after maximum* until last contact.
 if(!realEclipseCache||now<realEclipseCache.checked||now-realEclipseCache.checked>300000||realEclipseCache.items.some(e=>eclipseEventBounds(e).end<=now)){
  const possible=confirmedEclipses(new Date(now-2*86400000),2).filter(e=>eclipseEventBounds(e).end>now);
  const next=['solar','lunar'].map(kind=>possible.find(e=>e.kind===kind)).filter((e):e is ConfirmedEclipse=>!!e);
  if(next.length!==2)throw Error('Upcoming solar or lunar eclipse is unavailable');
  realEclipseCache={checked:now,items:next.sort((a,b)=>+a.maximum-+b.maximum)};
 }
 return realEclipseCache.items;
}
function getLunations(){const key=readingContext();if(!lunationCache||lunationCache.key!==key)lunationCache={key,items:scanLunations(selected,90,sunMoonState)};return lunationCache.items}
let moonCache:{key:string;value:LunarWindow}|null=null;
let syncCode='',syncRevisions=new Map<string,number>();
let eyeSettings=loadEyeSettings(),eyeCached:{checked:number;result:LunarWindow}|null=null;
function moonWindow(){
 const key=JSON.stringify(active);
 // An exact Moon sign interval has stable ingress/aspect roots. Only the current
 // instant and VOC state change within it, so avoid hundreds of WASM scans per tick.
 const existing=moonCache?.key===key?moonCache.value:null;
 if(existing&&+selected>=+existing.enteredAt&&+selected<+existing.ingressAt){
  return {...existing,at:selected,isVoid:+selected>=+existing.vocStartsAt};
 }
 const value=lunarWindow(selected,d=>chart(d,active,false,false).points);
 moonCache={key,value};
 return value;
}
let mansionCache:{key:string;value:LunarMansionWindow}|null=null;
function currentMansionWindow():LunarMansionWindow {
 const key=JSON.stringify(active);
 const cached=mansionCache?.key===key?mansionCache.value:null;
 if(cached&&+selected>=+cached.enteredAt&&+selected<+cached.exitsAt)return cached;
 const found=lunarMansionWindow(selected,at=>{
  const moon=chart(at,active,false,false).points.find(p=>p.id==='Moon');
  if(!moon||!Number.isFinite(moon.longitude))throw Error('Moon longitude unavailable');
  return moon.longitude;
 });
 mansionCache={key,value:found};
 return found;
}
const esc=(v:unknown)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const personHue=(id:string)=>{const ids=profiles.map(p=>p.id).sort();return Math.round((Math.max(0,ids.indexOf(id))*137.508+28)%360)};
const icon=(name:string)=>({today:'✦',signals:'⌁',people:'♧',now:'◉',chart:'◎',settings:'⚙',time:'◷',lunar:'☾',eclipses:'◑',asteroids:'✧',advanced:'◈',intel:'✦',go:'➤',travelmode:'<svg class="mx-plane-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5L21 16Z"/></svg>',calendar:'▦',more:'☷',ai:'✧',evidence:'⎔'}[name]??'·');
const labels:Record<string,()=>string>={today:()=>t('اليوم','Today'),signals:()=>t('الإشارات','Signals'),people:()=>t('الناس','People'),now:()=>t('Now','Now'),chart:()=>t('خارطتي','My chart'),settings:()=>t('الإعدادات','Settings'),time:()=>t('آلة الزمن','Time Machine'),lunar:()=>t('القمر','Moon'),eclipses:()=>t('الكسوف والخسوف','Eclipses'),asteroids:()=>t('الكويكبات','Named asteroids'),advanced:()=>t('التوقيت المتقدم','Advanced timing'),calendar:()=>t('التقويم','Calendar'),more:()=>t('المزيد','More'),go:()=>t('Go Mode','Go Mode'),travelmode:()=>t('Travel Mode','Travel Mode'),intel:()=>t('Go Mode','Go Mode'),ai:()=>t('شرح Ai','Ai explanations'),evidence:()=>t('الدليل الفلكي','Astrological evidence'),radar:()=>t('رادار السماء','Astro Radar')};
let clockFormat: '24'|'12'=localStorage.getItem('mx.clockFormat')==='12'?'12':'24';
let liveTimePinned=false,liveLastRender=0,liveMinute=-1,moonNarrativeLastMinute=-1,liveSkyLastTick=0;
const LIVE_SKY_INTERVAL_MS=5000;
const LIVE_CONTENT_INTERVAL_MS:Record<string,number>={today:10000,radar:30000,signals:20000,go:15000,intel:15000,travelmode:15000,lunar:15000,chart:20000,people:30000,now:15000,time:30000,eclipses:60000,asteroids:45000,advanced:60000,evidence:25000,ai:30000,more:60000};

const natalAsteroidHtmlCache=new Map<string,string>();
const formatterCache=new Map<string,Intl.DateTimeFormat>();
const dateText=(d:Date,options:Intl.DateTimeFormatOptions={dateStyle:'full',timeStyle:'short'})=>{
 const locale=lang==='ar'?'ar-IQ':'en-GB',settings={...options,timeZone:options.timeZone??(screen==='chart'?chartOwnerProfile().zone:observedZone()),numberingSystem:'latn',hour12:clockFormat==='12'};
 const key=JSON.stringify([locale,settings]);let fmt=formatterCache.get(key);
 if(!fmt){fmt=new Intl.DateTimeFormat(locale,settings);formatterCache.set(key,fmt);if(formatterCache.size>64)formatterCache.delete(formatterCache.keys().next().value!)}
 return fmt.format(d)
};
function getReport(at=selected){const key=active.id+JSON.stringify(active)+at.toISOString();let r=cache.get(key);if(!r){r=report(active,at);cache.set(key,r);if(cache.size>150)cache.delete(cache.keys().next().value!)}return r}
function average(r:Report){const supported=[...new Set(r.signals.map(s=>s.category))];return supported.length?Math.round(supported.reduce((sum,c)=>sum+r.scores[c],0)/supported.length):null}
function getHeatmap(){const key=readingContext()+heatmapSpan;if(!heatmapCache||heatmapCache.key!==key)heatmapCache={key,cells:heatmapSpan===30?calculateHeatmap(selected,30,at=>getReport(at),active.zone):sampledHeatmap(selected,heatmapSpan,at=>getReport(at),active.zone)};return heatmapCache.cells}
function heatmapUI(){try{const cells=getHeatmap(),key=heatmapCategory;const score=(c:HeatCell)=>key==='average'?c.average:c.indices[key];const label=key==='average'?t('المعدل الرمزي','Symbolic average'):cat(key);return `<section class="panel heatmap-panel"><div class="section-title"><div><span class="eyebrow">TIME MACHINE · 30 / 90 / 365 DAYS</span><h2>${t('خارطة المؤشرات خلال شهر أو سنة','Month and year symbolic heatmaps')}</h2></div>${tag(t('مؤشرات رمزية','Symbolic indices'))}</div><label class="heat-label">${t('المجال','Category')} <select id="heat-category"><option value="average" ${key==='average'?'selected':''}>${t('معدل المجالات المتاحة','Available-category average')}</option>${categories.map(c=>`<option value="${c}" ${key===c?'selected':''}>${cat(c)}</option>`).join('')}</select></label><label class="heat-label">${t('المدة','Period')} <select id="heat-span"><option value="30" ${heatmapSpan===30?'selected':''}>30 ${t('يوم','days')}</option><option value="90" ${heatmapSpan===90?'selected':''}>90 ${t('يوم','days')}</option><option value="365" ${heatmapSpan===365?'selected':''}>365 ${t('يوم','days')}</option></select></label><p class="mx-heatmap-method">${heatmapSpan===30?t('عينة واحدة بكل يوم، مو تقييم لكل ساعات اليوم.','One sample per calendar day, not a rating of every hour.'):heatmapSpan===90?t('عينة كل 3 أيام؛ الأيام بين العينات مو محسوبة.','One sample every 3 calendar days; dates between samples are not calculated.'):t('عينة كل 7 أيام؛ الأيام بين العينات مو محسوبة.','One sample every 7 calendar days; dates between samples are not calculated.')} ${t('التوقيت: ','Time zone: ')}${esc(timezoneCityLabel(active.zone))}</p><div class="heatmap-grid">${cells.map(c=>{const raw=score(c),v=raw===null?null:Math.max(0,Math.min(100,Math.round(raw))),d=dateText(c.instant,{day:'2-digit',month:'short'}),sampleLabel=dateText(c.instant,{year:'numeric',month:'short',day:'2-digit',hour:'2-digit',minute:'2-digit'})+' · '+timezoneCityLabel(active.zone),coverage=key==='average'?c.coverage.present+'/'+c.coverage.total:'';const detail=v===null?t('غير متاح: لا توجد مؤشرات محسوبة لهذا المجال','Unavailable: no calculated evidence for this category'):v+'/100'+(coverage?' · '+t('المجالات المتاحة ','Available categories ')+coverage:'');return `<button class="heatmap-cell ${v===null?'heatmap-unavailable':'heatmap-'+heatmapBand(v)}" data-heat-at="${+c.instant}" aria-label="${esc(sampleLabel+' '+label+' '+detail)}" title="${esc(sampleLabel+' · '+label+' · '+detail)}"><small>${esc(d)}</small><b>${v===null?'—':v}</b>${coverage?`<small class="heatmap-coverage">${coverage}</small>`:''}</button>`}).join('')}</div></section>`}catch(e){return `<p class="alert">${t('تعذر حساب الـHeatmap: ','Could not calculate heatmap: ')}${esc(String(e))}</p>`}}

/** Now is in the Today navigation group, following Moon. */
const primaryRoutes=['today','chart','people','go','travelmode','calendar','more'];
function primarySection(route:string):string{
 if(route==='signals'||route==='lunar'||route==='now')return 'today';
 if(route==='asteroids')return 'chart';
 if(['time','eclipses','advanced'].includes(route))return 'calendar';
 if(route==='intel')return 'go'; // Keep legacy #intel bookmarks working.
 if(['ai','evidence','settings','radar'].includes(route))return 'more';
 return primaryRoutes.includes(route)?route:'today';
}
const sectionRoutes:Record<string,string[]>={
 chart:['chart','asteroids'],
 calendar:['calendar','time','eclipses','advanced'],
 more:['more','radar','ai','evidence','settings']
};
function sectionTabs(){
 // Today and Moon are full-sized navigation options, never duplicate page tabs.
 const current=primarySection(screen);
 if(uiMode==='simple'||current==='today')return '';
 const routes=sectionRoutes[current];
 if(!routes||routes.length<2)return '';
 return '<nav class="mx-section-tabs" aria-label="'+t('تبويبات القسم','Section tabs')+'">'+routes.map(route=>
  '<button type="button" class="mx-section-tab '+(screen===route?'is-current':'')+'" data-go="'+route+'" '+(screen===route?'aria-current="page"':'')+'><span class="mx-tab-icon" aria-hidden="true">'+icon(route)+'</span>'+labels[route]()+'</button>'
 ).join('')+'</nav>';
}
function nav(names:string[],mobile=false){
 return `<nav class="${mobile?'mobile-nav':'nav'}" aria-label="${t('التنقل الرئيسي','Main navigation')}">${names.map(n=>{
  // Moon and Now are full-sized choices under Today, on desktop and mobile.
  const active=n==='today'?(screen==='today'||screen==='signals'):primarySection(screen)===n;
  const main=`<button type="button" data-go="${n}" class="nav-item ${active?'active':''}" ${active?'aria-current="page"':''}><span>${icon(n)}</span><b>${labels[n]()}</b></button>`;
  if(n!=='today')return main;
  const moonActive=screen==='lunar';
  const moon=`<button type="button" data-go="lunar" class="nav-item ${moonActive?'active':''}" ${moonActive?'aria-current="page"':''}><span>${icon('lunar')}</span><b>${labels.lunar()}</b></button>`;
  const nowActive=screen==='now';
  const now=`<button type="button" data-go="now" class="nav-item ${nowActive?'active':''}" ${nowActive?'aria-current="page"':''}><span>${icon('now')}</span><b>${labels.now()}</b></button>`;
  return main+moon+now;
 }).join('')}</nav>`;
}
function demoNotice(){
 const viewed=screen==='chart'?chartOwnerProfile():active;
 if(!(viewed.id==='demo'&&viewed.name==='Demo'&&viewed.city==='Greenwich'&&viewed.date==='2000-01-01'))return '';
 return `<section class="demo-notice" role="note"><div><strong>${t('هذه خارطة تجربة، مو خارطتك الشخصية.','This is a demo chart, not your personal reading.')}</strong><p>${t('القراءة هسّه محسوبة لبيانات Greenwich التجريبية. أدخل بيانات ميلادك الحقيقية حتى تطلع حساباتك إنت؛ بياناتك تبقى بهذا المتصفح.','The current reading uses the Greenwich sample profile. Enter your birth details for your own calculation; your details stay in this browser.')}</p></div><button class="secondary" data-go="settings">${t('ضبط بيانات ميلادي','Set up my chart')} ↗</button></section>`;
}
function render(){
 closeDropdown();
 if(!Object.hasOwn(labels,screen))screen='today';
 liveLastRender=Date.now();
 // These top-level routes use compact headings: preserve time, location and profile tools.
 const hidePageHeadingTitle=['travelmode','go','people','now','chart','today','lunar','calendar','more','ai','settings','eclipses'].includes(screen);
 document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.documentElement.lang=lang==='ar'?'ar-IQ':'en';
 document.documentElement.dataset.uiMode=uiMode;
 document.documentElement.dataset.mxCompact=compactLayout?'yes':'no';
 root.innerHTML=`<div class="shell ${uiMode==='simple'?'mx-simple':'mx-professional'}"><aside class="sidebar"><a class="brand" href="#today"><span class="brand-wordmark"><i>MX</i> Astro</span></a>${nav(primaryRoutes)}</aside><div class="workspace"><header class="topbar"><a class="mobile-brand" href="#today"><b class="brand-wordmark"><i>MX</i> Astro</b></a><div class="top-actions"><button id="mx-compact" class="mx-compact-toggle" aria-pressed="${compactLayout}" aria-label="${t('عرض مضغوط','Compact layout')}" title="${t('عرض مضغوط','Compact layout')}">▤</button><button class="language" id="language">${lang==='ar'?'EN':'عربي'}</button><button id="tools" class="icon-button mobile-tools" aria-label="${t('أدوات أكثر','More tools')}">⋯</button><button class="avatar" style="--mx-avatar-hue:${personHue(active.id)}" data-go="settings" aria-label="${t('الملف الشخصي','Profile')}">${esc(active.name.slice(0,1))}</button></div></header><main id="main"><div class="page-heading"><div>${hidePageHeadingTitle?'':`<div class="eyebrow">MX ASTRO · ${labels[primarySection(screen)]?.()??labels.today()}</div>${screen==='chart'||screen==='evidence'?'':`<h1>${labels[screen]?.()??labels.today()}</h1>`}`}<p><span id="live-page-clock">${dateText(selected)}</span> <span class="location">${screen==='travelmode'&&!travelObserverLabel()?'':'⌖ '+esc(placeCityLabel(screen==='chart'?chartOwnerProfile().city:screen==='travelmode'?travelObserverLabel():active.city))}</span></p></div><div class="heading-actions"><label class="sr-only" for="active-profile">${t('الملف النشط','Active profile')}</label><select id="active-profile">${topProfileOptions()}</select><button class="icon-button" id="refresh" aria-label="${t('تحديث','Refresh')}">↻</button></div></div>${demoNotice()}${error?`<div class="alert">${esc(error)}</div>`:''}<div id="live-view-body">${!ready?`<section class="loading panel"><div class="orbital-loader">◎</div><h2>${t('لحظة ونفتح خارطتك…','Opening your observatory…')}</h2><p>${t('دا نحسب مواقع الكواكب للوقت اللي اخترته.','Loading the local engine and ephemeris data.')}</p></section>`:content()}</div></main>${nav(primaryRoutes,true)}</div></div><dialog id="detail"><div id="dialog-content"></div></dialog><div class="toast" role="status" aria-live="polite" id="toast"></div>`;
 bind();
 if(screen==='eclipses')tickEclipseCountdowns(Date.now());
 // Today uses the cached whole-sky event scan; no natal-only background scan.
 if(screen==='lunar'&&ready)updateLiveVocClock(+selected);
 if(screen==='today'&&ready)updateTodayMoonGauges(+selected);
 if(screen==='ai'&&ready)void refreshLiveQwen(false);
 if(screen==='calendar'&&ready)startCalendarWork();
 if(['asteroids','go','travelmode'].includes(screen)&&ready&&!asteroidAutoAttempted&&mountedAsteroidCount()<namedAsteroids.length&&location.hostname.endsWith('.pages.dev')){asteroidAutoAttempted=true;void refreshAsteroidEphemerides();}
 if(screen==='today'&&ready&&!featuredSkyAttempted&&location.hostname.endsWith('.pages.dev')){void activateFeaturedSkyAsteroids();}
}
function content(){if(!data)return screen==='settings'?settingsPage():screen==='more'?morePage():'<section class="panel"><p>'+t('الحساب غير متاح لهذي البيانات. راجع الملف قبل عرض نتائج جديدة.','Calculation unavailable for these inputs. Review the profile before showing new results.')+'</p><button class="secondary" data-go="settings">'+t('مراجعة بيانات الميلاد','Review birth details')+'</button></section>';let inner:string;switch(screen){case 'radar':inner=radarPage();break;case 'today':inner=uiMode==='simple'?focusedToday():today();break;case 'signals':inner=signalsPage();break;case 'chart':inner=chartPage();break;case 'time':inner=uiMode==='simple'?focusedTime():timePage();break;case 'lunar':inner=lunarPage();break;case 'calendar':inner=uiMode==='simple'?focusedCalendar():astroCalendarPage();break;case 'eclipses':inner=eclipsesPage();break;case 'asteroids':inner=asteroidsPage();break;case 'advanced':inner=advancedPage();break;case 'intel':case 'go':inner=goModePage();break;case 'travelmode':inner=travelModePage();break;case 'people':inner=peoplePage();break;case 'now':inner=nowPage();break;case 'evidence':inner=evidencePage();break;case 'ai':inner=aiPage();break;case 'settings':inner=settingsPage();break;case 'more':inner=morePage();break;default:screen='today';inner=today()}return sectionTabs()+(data.current.missing.length&&screen!=='settings'&&screen!=='now'?'<p class="subtle" role="status">'+t('حسبنا القراءة بالمواضع المتاحة. ما توفّرت بيانات ','Unavailable supplementary bodies omitted: ')+data.current.missing.map(id=>esc(planet(id))).join(' · ')+'</p>':'')+inner}
function tag(text:string,cls=''){return `<span class="tag ${cls}">${text}</span>`}
function symbolicIndexNote(){return '<p class="mx-symbolic-index-note subtle">'+t('مؤشرات السماء تجمع مواقع واتصالات أوسع. قرار Go يجمع عدة مؤشرات، ودرجات الاتصالات القريبة إلها حساب أضيق، فممكن تختلف. كلها درجات رمزية، مو احتمالات.','Sky indices use a wider set of positions and aspects. GO combines several indices, while close-contact scores use a narrower calculation, so values can differ. These scores are symbolic, not probabilities.')+'</p>'}

/** Restore the four daily gauges from existing calculated symbolic indices.
 * Their values must track the selected person's report, not a hard-coded score. */
/** One compact gauge component is used by Today, Go Mode's four primary
 * meters and all twelve Travel Mode cards. */
let lastSkyContext:{key:string;value:SkyContext}|null=null;
function liveGaugeSky():SkyContext{
 const r=data!;
 const key=JSON.stringify([active,r.at.toISOString(),r.natal.points.length,r.current.points.length]);
 if(!lastSkyContext||lastSkyContext.key!==key)lastSkyContext={key,value:skyContext(r.natal,r.current,active.known)};
 return lastSkyContext.value;
}
function quickGaugeCard(m:MetricResult,symbol:string,override?:readonly [string,string],travelId?:string,seenTravelContacts?:Set<string>,showBasis=true){
 const label=override?t(override[0],override[1]):t(m.ar,m.en),amount=m.value;
 const travel=travelId?travelMetricReading(m,liveGaugeSky(),lang==='en'):null;
 const repeated=Boolean(travel?.contactKey&&seenTravelContacts?.has(travel.contactKey));
 if(travel?.contactKey)seenTravelContacts?.add(travel.contactKey);
 const travelSummary=travel?.summary??'';
 const travelDetail=travel?(repeated?travel.conciseDetail:travel.detail):'';
 return '<article class="mx-focus-metric '+gaugeLevel(amount)+'"'+
  (travelId?' data-travel-metric="'+travelId+'"':' data-today-gauge="'+m.id+'"')+
  ' data-indicator-id="'+m.id+'">'+
  '<span class="mx-today-gauge-icon" aria-hidden="true">'+symbol+'</span><b>'+label+'</b>'+
  '<strong>'+amount+'<small>/100</small></strong>'+
  '<div class="mx-today-gauge-track" role="progressbar" aria-label="'+esc(label)+'" aria-valuemin="1" aria-valuemax="99" aria-valuenow="'+amount+'"><i style="width:'+amount+'%"></i></div>'+
  (travel?'<p class="mx-travel-gauge-summary">'+esc(travelSummary)+'</p>'+
   '<details class="mx-travel-gauge-detail"><summary>'+t('سبب الدرجة','Why this score')+'</summary><p>'+esc(travelDetail)+'</p></details>':'')+
  '</article>';
}

/** Brief, calculated explanations of the current sky, shared by Today and Now. */
function skyWeatherPanel(compact=false,heroEvent?:WholeSkyOccurrence,explainedAspects?:Set<string>){
 const climate=liveGaugeSky().climate;
 // Match the actual two bodies and aspect, independent of localized prose.
 // A translated or editorially rewritten hero headline must not duplicate
 // its astronomical claim among the current-sky explanation cards.
 const visibleNotes=climate.notes.filter(n=>!sameSkyContact(n,heroEvent));
 // Current contacts replace older ones as their orbs widen or new aspects form.
 // Reserve room for exact sky aspects, the live Moon sign and an active retrograde.
 const ordered=(kind:SkyNote['kind'])=>visibleNotes.filter(n=>n.kind===kind)
  .sort((a,b)=>b.strength-a.strength||a.id.localeCompare(b.id));
 const aspectNotes=ordered('aspect'),retroNotes=ordered('retrograde'),moonNote=ordered('moon-sign')[0];
 const selectedNotes:SkyNote[]=[];
 const add=(note:SkyNote|undefined)=>{if(note&&!selectedNotes.some(x=>x.id===note.id))selectedNotes.push(note);};
 for(const note of aspectNotes.slice(0,2))add(note);
 add(retroNotes[0]);
 add(moonNote);
 const limit=compact?4:5;
 for(const note of [...aspectNotes.slice(2),...retroNotes.slice(1),...visibleNotes].sort((a,b)=>b.strength-a.strength||a.id.localeCompare(b.id))){
  if(selectedNotes.length>=limit)break;
  add(note);
 }
 selectedNotes.length=limit;
 for(const note of selectedNotes){
  if(note.kind!=='aspect')continue;
  const [,a,b,angle]=note.id.split(':');
  if(a&&b&&angle)explainedAspects?.add([a,b].sort().join('|')+':'+angle);
 }
 const rows=selectedNotes.map(note=>'<article class="mx-sky-weather-note"><strong>'+esc(t(note.arTitle,note.enTitle))+'</strong><span>'+esc(t(note.arMeaning,note.enMeaning))+'</span></article>').join('');
 return '<section class="panel mx-sky-weather" aria-label="'+t('قراءة اتصالات السماء','Current sky connections')+'">'+
  (compact?'<details class="mx-weather-disclosure"><summary>'+t('ليش تتغير الكيجات؟ · اتصالات السماء','Why the gauges change · Sky connections')+'</summary>':
   '<h2>'+t('شنو دا يصير بالسماء؟','What is happening in the sky?')+'</h2>')+
  '<div class="mx-sky-weather-list">'+rows+'</div>'+
  ''+
  (compact?'</details>':'')+'</section>';
}
function newRelationshipGauges(){
 const rows=derivedMetrics(liveGaugeSky().scores);
 const selectedIds=['dialogue','relationStability','composure','personalBalance'];
 const cards=selectedIds.map(id=>{
  const metric=rows.find(x=>x.id===id);
  if(!metric)throw Error('Missing specialist atmosphere indicator: '+id);
  return quickGaugeCard(metric,'✦',undefined,undefined,undefined,false);
 }).join('');
 return '<section class="panel mx-today-gauges mx-quick-gauges mx-sky-new-indicators">'+
  '<div class="mx-today-gauge-header"><h2>'+t('التفاهم وردود الفعل','Understanding & reactions')+'</h2></div>'+
  '<div class="mx-focus-metrics">'+cards+'</div></section>';
}

function todayQuickGauges(r:Report,insideGo=false){
 const available=derivedMetrics(liveGaugeSky().scores);
 const items=[
  {id:'sexuality',ar:'الجنس',en:'Sex / intimacy',symbol:'✧'},
  {id:'love',ar:'الحب',en:'Love',symbol:'♥'},
  {id:'emotional',ar:'العاطفة',en:'Emotions',symbol:'☾'},
  {id:'career',ar:'العمل',en:'Work',symbol:'▣'}
 ] as const;
 const gauges=items.map(item=>{
  const found=available.find(row=>row.id===item.id);
  if(!found)throw Error('Missing daily gauge: '+item.id);
  return quickGaugeCard(found,item.symbol,[item.ar,item.en]);
 }).join('');
 return '<section class="panel mx-today-gauges mx-quick-gauges" aria-label="'+t('مؤشرات اليوم المختصرة','Today quick indicators')+'">'+
  (insideGo?'':'<div class="mx-today-gauge-header"><h2>'+t('مؤشرات اليوم','Today at a glance')+'</h2><button type="button" class="text-button" data-go="intel">'+t('كل المؤشرات','All indicators')+' ↗</button></div>')+
  '<div class="mx-focus-metrics">'+gauges+'</div>'+
  '</section>';
}
/** A single, source-grounded view of the selected time; no invented success probabilities. */
/** Match the professional My Chart wheel while showing the actual current sky.
 * This is an ephemeris chart for the active location, not a natal wheel. */
function todaySkyWheel(r:Report){
 return '<div class="chart-layout chart-expanded mx-today-sky-layout">'+
  '<section class="panel large-wheel mx-today-sky" aria-label="'+t('خارطة السماء بهاللحظة','Current sky wheel')+'">'+
  '<div class="mx-today-sky-heading"><h2>'+t('سماء اللحظة حسب مدينة الميلاد','Current sky at birth-city coordinates')+'</h2>'+
  '<button type="button" class="secondary mx-today-sky-expand" id="expand-sky-wheel-link" aria-label="'+t('كبّر دائرة السماء','Expand sky wheel')+'">⤢ '+t('تكبير','Expand')+'</button></div>'+
  '<button type="button" id="expand-sky-wheel" class="mx-today-sky-open" aria-label="'+t('تكبير خارطة السماء الحالية','Expand current sky wheel')+'">'+wheel(r.current,undefined,featuredSkyPositions(r.at))+'</button>'+featuredSkyLegend(r.at)+
  '</section></div>';
}
// Full-sky exact-event scan is expensive; recalc its roots every six minutes.
// Headlines and all planetary positions still recompute every ten seconds.
let fullSkyCache:{key:string;events:WholeSkyOccurrence[]}|null=null;
function verifiedWholeSkyEvents():WholeSkyOccurrence[]{
 const key=JSON.stringify(active)+':'+Math.floor(+selected/360000);
 if(fullSkyCache?.key===key)return fullSkyCache.events;
 // Include genuine recent sky changes across three days, not just 18 hours.
 // Keep the 48-hour future window; the renderer creates one card per verified event.
 const events=scanWholeSky(selected,at=>chart(at,active,false,false).points,72,48);
 fullSkyCache={key,events};
 return events;
}
function currentWholeSky(){return wholeSkyBroadcast(data!.current.points,verifiedWholeSkyEvents(),selected,lang)}
// Exact event sky positions are stable across live ticks; avoid recomputing
// ten ephemeris bodies for every card on every dashboard refresh.
const skyEventPositionsCache=new Map<string,Chart['points']>();
function personalEventStory(event:WholeSkyOccurrence,precomputed?:Chart['points']):PersonalSkyStory{
 const key=JSON.stringify(active)+':'+event.at.toISOString();
 let points=precomputed??skyEventPositionsCache.get(key);
 if(!points){
  points=chart(event.at,active,false,false).points;
  skyEventPositionsCache.set(key,points);
  if(skyEventPositionsCache.size>70)skyEventPositionsCache.delete(skyEventPositionsCache.keys().next().value!);
 }
 return personalSkyStory({
  event,at:selected,natal:data!.natal,skyAtEvent:points,knownBirthTime:active.known,lang
 });
}
function mainPersonalEvent(brief:WholeSkyBroadcast):(PersonalSkyStory & {sourceEvent:WholeSkyOccurrence})|null{
 const now=+selected,earlier=brief.recent,later=brief.next;
 const past=earlier&&now-+earlier.at<=6*3600000?earlier:null;
 const next=later&&+later.at-now<=6*3600000?later:null;
 const event=past&&(!next||now-+past.at<+next.at-now)?past:
   next??(brief.contacts[0]?{
    kind:'aspect' as const,at:selected,first:brief.contacts[0].first as WholeSkyOccurrence['first'],
    second:brief.contacts[0].second as WholeSkyOccurrence['second'],angle:brief.contacts[0].angle
   }:null);
 if(!event)return null;
 try{return {...personalEventStory(event,event.at.valueOf()===selected.valueOf()?data!.current.points:undefined),sourceEvent:event}}
 catch(err){console.warn('Personal sky context unavailable',err);return null}
}
function wholeSkyEventItems(events:readonly WholeSkyOccurrence[],empty:string,compact=false,heroEvent?:WholeSkyOccurrence,explainedAspects?:Set<string>){
 if(!events.length)return '<p class="mx-focus-note">'+empty+'</p>';
 return events.map(e=>{
  const story=personalEventStory(e);
  const time=dateText(e.at,{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
  // Moon windows are hours long; do not repeat an unrelated canned "next stage" paragraph.
  const lunarAspect=e.kind==='aspect'&&isLunarOccurrence(e);
  // Keep the event and timestamp; the hero owns this event's full narrative.
  const aspectId=e.kind==='aspect'&&e.second&&e.angle!==undefined?[e.first,e.second].sort().join('|')+':'+e.angle:'';
  // Moon events have a dedicated exhaustive Lunar timeline and are often listed
  // simultaneously as current-sky notes. Keep their exact timestamps here, not
  // duplicate their paragraphs and calls-to-action across Today.
  const shownInHero=sameSkyOccurrence(e,heroEvent);
  const shownInWeather=Boolean(aspectId&&explainedAspects?.has(aspectId));
  const lunarTimelineOnly=Boolean(compact&&lunarAspect&&!shownInHero&&!shownInWeather);
  const alreadyExplained=Boolean((compact&&lunarAspect)||shownInHero||shownInWeather);
  const more=alreadyExplained?(lunarTimelineOnly?
    '<p class="mx-sky-feed-source">'+t('تفاصيل هذا الاتصال القمري موجودة بقسم القمر.','This Moon contact is explained in the Lunar section.')+'</p><button type="button" class="secondary" data-go="lunar">'+t('افتح القمر','Open Lunar')+'</button>':
    '<p class="mx-sky-feed-source">'+t('شرح هذا الاتصال موجود أعلى الصفحة.','This contact is explained above.')+'</p>'):
   '<p class="mx-sky-feed-now"><b>'+t('هسه:','Now:')+'</b> '+esc(story.now)+'</p>'+
   (!lunarAspect&&story.next?'<p class="mx-sky-feed-next"><b>'+t('المرحلة الجاية:','Next:')+'</b> '+esc(story.next)+'</p>':'')+
   '<p class="mx-sky-feed-action"><strong>'+t('شنو تسوي؟','What to do:')+'</strong> '+esc(story.action)+'</p>';
  return '<article class="mx-sky-feed-item'+(compact?' mx-sky-feed-compact':'')+'" data-sky-event="'+esc(e.kind+':'+e.first+':'+(e.second??''))+'">'+
   '<div><strong>'+esc(story.title)+'</strong><time datetime="'+e.at.toISOString()+'">'+esc(time)+'</time></div>'+
   (e.kind==='aspect'?'':'<p class="mx-sky-feed-context">'+esc(story.focus)+'</p>')+
   (compact?(alreadyExplained?'':'<details class="mx-sky-event-details"><summary>'+t('اقرأ التفاصيل','Read details')+'</summary>'+more+'</details>'):more)+'</article>';
 }).join('');
}
// Station timelines are shared by all ten cards and retained between live
// ten-second text updates. The first calculation yields between batches.
let planetMotionCache:{key:string;cycles:MotionCycle[]}|null=null;
let planetMotionPending='';
let planetMotionError:{key:string;time:number}|null=null;
function currentPlanetMotionCycles():MotionCycle[]|null{
 const now=+selected,key=String(Math.floor(now/86400000));
 if(planetMotionCache?.key===key){
  // An unresolved station is a real missing result, not an excuse to repeat
  // an expensive multi-year search every ten seconds.
  const crossed=planetMotionCache.cycles.some(c=>
   c.startedAt&&c.endsAt&&!(+c.startedAt<=now&&now<+c.endsAt));
  if(!crossed)return planetMotionCache.cycles;
 }
 if(planetMotionPending!==key&&(!planetMotionError||planetMotionError.key!==key||Date.now()-planetMotionError.time>300000)){
  planetMotionPending=key;
  void backgroundMotion(selected,at=>chart(at,defaultProfile,false,false).points)
   .then(cycles=>{
    if(planetMotionPending!==key)return;
    planetMotionCache={key,cycles};planetMotionError=null;
    if(planetMotionPending===key)planetMotionPending='';
    if(screen==='today'&&ready&&document.visibilityState==='visible')refreshLiveBody(Date.now());
   }).catch(e=>{
    console.warn('Verified planetary stations unavailable',e);
    if(planetMotionPending!==key)return;
    planetMotionError={key,time:Date.now()};
    if(planetMotionPending===key)planetMotionPending='';
    if(screen==='today'&&ready&&document.visibilityState==='visible')refreshLiveBody(Date.now());
   });
 }
 return null;
}
/** Format the *computed station instant* in the active profile's zone, not a countdown. */
function planetMotionStationText(at:Date):string{
 const parts=new Intl.DateTimeFormat('en-GB',{
  timeZone:active.zone,numberingSystem:'latn',year:'2-digit',month:'2-digit',
  day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'
 }).formatToParts(at);
 const get=(name:string)=>parts.find(part=>part.type===name)?.value??'';
 return get('day')+'/'+get('month')+'/'+get('year')+' · '+get('hour')+':'+get('minute');
}
function planetLiveStatus(brief:WholeSkyBroadcast){
 const current=currentPlanetMotionCycles(),at=+selected;
 return '<section class="panel mx-sky-planets"><h2>'+t('حركة كل الكواكب هسه','Every planet right now')+'</h2>'+
  '<div class="mx-sky-planet-grid">'+brief.planets.map(item=>{
   const isPermanent=item.id==='Sun'||item.id==='Moon';
   const period=current?.find(p=>p.id===item.id);
   const actualSpeed=data!.current.points.find(p=>p.id===item.id)?.speed;
   const isRetro=isPermanent?false:(actualSpeed??0)<0;
   const motionColor=isRetro?'is-retrograde':'is-direct';
   const motionText=isRetro?t('متراجع','Retrograde'):t('مباشر','Direct');
   let gauge='';
   if(!isPermanent&&period?.startedAt&&period?.endsAt&&+period.startedAt<=at&&at<+period.endsAt){
    const pct=remainingMotionPercent(+period.startedAt,+period.endsAt,at)!;
    gauge='<div class="mx-motion-meter" data-motion-start="'+(+period.startedAt)+'" data-motion-end="'+(+period.endsAt)+'" data-motion-mode="'+(isRetro?'retro':'direct')+'">'+
     '<div class="mx-motion-meter-head"><b data-motion-percent>'+pct+'%</b></div>'+
     '<progress max="100" value="'+pct+'" aria-label="'+t('النسبة المتبقية من الحركة الحالية','Current motion period remaining')+'"></progress>'+
     '<div class="mx-motion-end">'+
     '<time data-motion-station datetime="'+period.endsAt.toISOString()+'" title="'+esc(timezoneCityLabel(active.zone))+'">'+esc(planetMotionStationText(period.endsAt))+'</time></div></div>';
   }else if(!isPermanent){
    gauge='<div class="mx-motion-meter mx-motion-loading" role="status">'+
      ((planetMotionError&&planetMotionError.key===active.id+':'+Math.floor(at/86400000))||(planetMotionCache?.key===active.id+':'+Math.floor(at/86400000) && !!current)
       ?t('موعد تغيّر الاتجاه غير متاح حالياً','Station timing unavailable')
       :t('دا أحسب موعد تغيّر الاتجاه…','Calculating verified station…'))+'</div>';
   }
   return '<article class="mx-sky-planet '+motionColor+(isPermanent?' is-permanent':'')+'"><strong>'+esc(item.label)+'</strong><span>'+esc(item.sign)+'</span>'+
    (isPermanent?'':'<small class="'+motionColor+'">'+motionText+'</small>')+gauge+'</article>';
  }).join('')+'</div></section>';
}
/** Update motion percentages each second; the station date stays fixed until the next computed phase. */
function tickPlanetMotionGauges(now:number){
 if(screen!=='today')return;
 root.querySelectorAll<HTMLElement>('.mx-sky-planet [data-motion-start][data-motion-end]').forEach(meter=>{
  const start=Number(meter.dataset.motionStart),end=Number(meter.dataset.motionEnd);
  const pct=remainingMotionPercent(start,end,now);
  if(pct===null)return;
  const value=meter.querySelector<HTMLElement>('[data-motion-percent]');
  if(value&&value.textContent!==pct+'%')value.textContent=pct+'%';
  const progress=meter.querySelector<HTMLProgressElement>('progress');
  if(progress&&progress.value!==pct)progress.value=pct;
 });
}
function focusedToday(){
 const r=data!,time=(d:Date)=>dateText(d,{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
 let brief:WholeSkyBroadcast|null=null,skyFailure='';
 try{brief=currentWholeSky()}catch(error){skyFailure=String(error);console.warn('Verified whole-sky feed unavailable',error)}
 let moon='<p class="mx-focus-note">'+t('حركة القمر غير متاحة الآن.','Moon timing unavailable.')+'</p>';
 let moonIsVoid=false,moonVocStart=NaN,moonVocEnd=NaN;
 try{
  const w=moonWindow(),now=+selected;
  moonIsVoid=w.isVoid;moonVocStart=+w.vocStartsAt;moonVocEnd=+w.ingressAt;
  const percent=(from:Date,to:Date)=>displayProgressPercent(elapsedPercent(+from,+to,now));
  const vocEnd=w.isVoid?w.ingressAt:w.vocStartsAt,vocStart=w.isVoid?w.vocStartsAt:w.enteredAt;
  moon='<div class="mx-focus-moon"><article><small>☾ '+t('القمر الآن','Current Moon')+'</small><strong>'+signName(w.sign*30)+'</strong><small>'+t('الانتقال القادم','Next ingress')+'</small><time datetime="'+w.ingressAt.toISOString()+'">'+time(w.ingressAt)+'</time><progress max="100" aria-label="'+t('الوقت المنقضي ببرج القمر','Time elapsed in Moon sign')+'" data-moon-progress="sign" data-progress-start="'+(+w.enteredAt)+'" data-progress-end="'+(+w.ingressAt)+'" value="'+percent(w.enteredAt,w.ingressAt)+'"></progress></article>'+
   '<article><small>◌ VOID OF COURSE</small><strong>'+(w.isVoid?t('خالي المسار','VOC active'):t('ماشي عدل','Moon on course'))+'</strong><small>'+(w.isVoid?t('نهاية الفترة','Period ends'):t('بداية الفترة','Period begins'))+'</small><time datetime="'+vocEnd.toISOString()+'">'+time(vocEnd)+'</time><progress max="100" data-moon-progress="voc" data-progress-start="'+(+vocStart)+'" data-progress-end="'+(+vocEnd)+'" value="'+percent(vocStart,vocEnd)+'"></progress></article></div>';
 }catch(e){console.warn('Moon timing unavailable',e)}
 const eventCard=(label:string,event:WholeSkyOccurrence|null)=>{
  if(!event)return '<div class="mx-sky-activity-card"><small>'+label+'</small><strong>'+t('بهالفترة ما طلع حدث ضمن الحساب','No verified event in the search window')+'</strong></div>';
  const line=occurrenceLanguage(event,lang,+event.at>+selected?'future':'past');
  return '<div class="mx-sky-activity-card"><small>'+label+'</small><strong>'+esc(line.title)+'</strong><time datetime="'+event.at.toISOString()+'">'+time(event.at)+'</time></div>';
 };
 const activity=brief?'<div class="mx-sky-activity">'+
  eventCard(t('آخر حدث بالسماء','Last sky event'),brief.recent)+eventCard(t('أقرب حدث بالسماء','Next sky event'),brief.next)+'</div>':'';
 const clock=t('الحساب الفلكي: ','Sky calculated: ')+dateText(r.at,{hour:'2-digit',minute:'2-digit',second:'2-digit'});
 const personalized=brief?mainPersonalEvent(brief):null;
 const explainedAspects=new Set<string>();
 const message=personalized?.now??brief?.meaning??t('تعذّر التحقق من موقع واحد أو أكثر من الكواكب؛ ما راح نعرض حدث غير محسوب.','One or more sky positions could not be verified. Unverified events are not shown.');
 return '<div class="mx-focused-dashboard mx-full-sky-today"><div class="mx-focus-main">'+
 '<section class="panel mx-focus-hero" data-sky-reading-id="'+esc(brief?.identity??'unavailable')+'">'+
 '<div class="mx-focus-heading"><span class="mx-focus-eyebrow">✦ '+t('بث حركة السماء هسه','WHOLE-SKY LIVE')+'</span><span class="tag cyan">'+(liveTimePinned?t('وقت مختار','SELECTED'):'LIVE')+'</span></div>'+
 '<h2>'+esc(brief?.title??t('رصد السماء غير متاح','Sky report unavailable'))+'</h2>'+
 ''+
 '<p class="mx-sky-meaning"><b>'+t('هسه: ','Now: ')+'</b>'+esc(message)+'</p>'+
 (personalized&&!isLunarOccurrence(personalized.sourceEvent)&&personalized.next?'<p class="mx-sky-reading-next"><b>'+t('المرحلة الجاية: ','Next: ')+'</b>'+esc(personalized.next)+'</p>':'')+
 (brief?'<p class="mx-focus-story-action"><strong>'+t('شنو تسوي؟ ','What to do: ')+'</strong>'+esc(personalized?.action??brief.action)+'</p>':'')+
 activity+'<small class="mx-sky-live-checked" aria-label="'+t('وقت آخر حساب','Last calculation')+'">'+esc(clock)+'</small>'+
 '</section>'+
 (brief?planetLiveStatus(brief):'<p role="status">'+esc(skyFailure)+'</p>')+
 newRelationshipGauges()+skyWeatherPanel(false,personalized?.sourceEvent,explainedAspects)+
 '<section class="panel mx-focus-panel mx-sky-events-panel"><h2>'+t('الأحداث الفلكية القادمة · كل الكواكب','Upcoming events · all planets')+'</h2><button type="button" class="secondary mx-events-radar-link" data-go="radar">'+t('رادار السماء','Astro Radar')+'</button><button type="button" class="secondary mx-events-lunar-link" data-go="lunar">'+t('اتصالات القمر بالتفصيل','Detailed Moon aspects')+'</button>'+
 '<div class="mx-sky-feed mx-sky-feed-grid mx-sky-feed-upcoming">'+(brief?wholeSkyEventItems(brief.upcoming,t('لا توجد أحداث دقيقة قريبة.','No nearby exact events.'),true,personalized?.sourceEvent,explainedAspects):'')+'</div></section>'+
 '<section class="panel mx-focus-panel mx-sky-events-panel"><h2>'+t('آخر ما تغير بالسماء','Recent sky changes')+'</h2>'+
 '<div class="mx-sky-feed mx-sky-feed-grid mx-sky-feed-recent">'+(brief?wholeSkyEventItems(brief.latest,t('ماكو حدث دقيق مسجل بالفترة الحالية.','No recent exact event.'),true,personalized?.sourceEvent,explainedAspects):'')+'</div></section>'+
 '</div><aside class="mx-focus-aside">'+todaySkyWheel(r)+
 '<button type="button" class="panel time-shortcut mx-today-time-shortcut" data-go="time"><span>◷</span><div><b>'+t('آلة الزمن','Time Machine')+'</b><p>'+t('اختار يوم وساعة وشوف شنو يتغيّر.','Another date. A new perspective.')+'</p></div><b>↗</b></button>'+
 '<section class="panel mx-focus-panel mx-focus-lunar-status '+(moonIsVoid?'is-voc':'is-clear')+'" data-voc-start="'+moonVocStart+'" data-voc-end="'+moonVocEnd+'"><h2>☾ '+t('القمر وخلو المسار','Moon & Void of Course')+'</h2>'+moon+
 '<button class="secondary mx-focus-subaction" data-go="lunar">'+t('تفاصيل القمر','Moon details')+' ↗</button></section>'+
 '</aside></div>';
}

/** A stable daily scan, deferred until the home view is painted. Bounded to the
 * three strongest eligible contacts, never predicting exact times from orb/speed.
 * Missing ephemeris roots are omitted, not replaced by synthetic timings. */
function focusCandidates(){
 const report=data;
 if(!report)return [];
 const chosen:typeof report.evidence=[];
 const seen=new Set<string>();
 const priorities=rankPrioritySignals({signals:report.signals,natal:report.natal,knownBirthTime:active.known,complete:report.complete});
 for(const row of priorities){
  const e=row.factor;
  if(!e.applying||e.orb>3.5||chosen.length>=3)continue;
  const id=e.transit.id+':'+e.natal.id+':'+e.angle;
  if(seen.has(id))continue;
  if(e.transit.id==='Moon'&&chosen.some(p=>p.transit.id==='Moon'))continue;
  seen.add(id);chosen.push(e);
 }
 return chosen;
}
function focusEventKey(){
 const candidates=focusCandidates();
 return JSON.stringify([active.id,active.date,active.time,active.zone,localValue(selected,active.zone).slice(0,10),candidates.map(e=>e.id)]);
}
function focusEventMarkup(events:FocusEvent[]){
 const unique:FocusEvent[]=[];
 for(const e of events.filter(e=>+e.at>+selected).sort((a,b)=>+a.at-+b.at||Number(b.personal)-Number(a.personal))){
  // Merge only a duplicate of the SAME exact contact; separate simultaneous
  // Moon and natal events deserve separate interpretations.
  const existing=unique.find(x=>Math.abs(+x.at-+e.at)<60000&&x.reading.kind===e.reading.kind&&
   x.reading.transit===e.reading.transit&&x.reading.target===e.reading.target&&x.reading.angle===e.reading.angle);
  if(existing)continue;
  unique.push({...e});
 }
 return unique.slice(0,3).map(e=>{
  const reading=todayEventPlain(e.reading,lang);
  return '<div class="mx-focus-event"><span class="mx-event-mark" aria-hidden="true">'+e.mark+'</span><div class="mx-focus-event-body"><strong>'+esc(reading.label)+'</strong>'+
   '<small>'+dateText(e.at,{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})+' · '+esc(timezoneCityLabel(active.zone))+(e.personal?' · '+t('شخصي','Personal'):'')+'</small>'+
   '<p class="mx-focus-event-meaning"><b>'+t('دلالته:','Meaning:')+'</b> '+esc(reading.description)+'</p>'+
   '<p class="mx-focus-event-step"><b>'+t('شنو تسوي:','What to do:')+'</b> '+esc(reading.action)+'</p></div></div>';
 }).join('')||'<p>'+t('ماكو أحداث دقيقة ضمن فترة البحث الحالية.','No exact events found in the current search interval.')+'</p>';
}
function startFocusEventScan(){
 if(!ready||!data||screen!=='today'||uiMode!=='simple')return;
 const key=focusEventKey();
 if(focusScan?.key===key)return;
 const items=focusCandidates(),at=new Date(+selected);
 focusScan={key,events:[],running:true,done:false};
 if(!items.length){focusScan.running=false;focusScan.done=true;return}
 let idx=0;
 const step=()=>{
  if(focusScan?.key!==key)return;
  if(idx>=items.length){
   focusScan.running=false;focusScan.done=true;
   if(screen==='today'&&uiMode==='simple'&&focusEventKey()===key){
    const display=root.querySelector<HTMLElement>('#focus-events');
    if(display)display.innerHTML=focusEventMarkup([...focusScan.events,...focusMoonEvents]);
   }
   return;
  }
  const e=items[idx++];
  try{
   const window=refineNatalTransit(e,at,d=>chart(d,active,true,false).points,e.transit.id==='Moon'?3:21);
   const future=window.events.filter(event=>+event.time>=+at);
   for(const peak of future){
    focusScan.events.push({name:planet(e.transit.id)+' '+aspect(e.angle)+' '+planet(e.natal.id),at:peak.time,mark:'✧',personal:true,reading:{kind:'personal-aspect',transit:e.transit.id,target:e.natal.id,angle:e.angle}});
   }
  }catch(err){console.warn('Cannot verify personal transit peak',e.id,err)}
  setTimeout(step,60);
 };
 setTimeout(step,350);
}
function focusedCalendar(){
 const title=t('التقويم الفلكي','Astrological calendar');
 return '<section class="panel mx-focus-panel"><h2>'+title+'</h2><div class="mx-focus-calendar-actions"><button class="secondary" data-go="time">'+t('آلة الزمن','Time Machine')+' ↗</button><button class="secondary" data-go="eclipses">'+t('الكسوف والخسوف','Eclipses')+'</button></div></section>'+
 '<div class="mx-calendar-compact is-expanded">'+astroCalendarPage()+'</div>';
}
function focusedTime(){
 const major=new Set(['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto']);
 const short=distinctPriority(rankPrioritySignals({signals:data!.signals,natal:data!.natal,knownBirthTime:active.known,complete:data!.complete}),3,copy).map(({signal,factor})=>{
  const info=copy(signal,factor);
  const hasExactContact=Boolean(factor&&major.has(factor.transit.id)&&major.has(factor.natal.id)&&[0,60,90,120,180].includes(factor.angle));
  const title=factor?planet(factor.transit.id)+' '+aspect(factor.angle)+' '+planet(factor.natal.id):info.title;
  // For a major calculated pair use its distinct authored concrete meaning.
  // For supplementary bodies the category-specific first action is more
  // informative than speculative planet-pair text or repeated metacommentary.
  const meaning=hasExactContact?skyAspectExplanation(factor!.transit.id,factor!.natal.id,factor!.angle,lang==='en'):
   info.action.split(/(?<=[.!؟])\s+/)[0];
  return '<div class="mx-focus-event"><span class="mx-event-mark">'+categoryLabels[signal.category][2]+'</span><div><strong>'+esc(title)+'</strong><small>'+esc(meaning)+'</small></div></div>';
 }).join('');
 return '<section class="panel time-controls mx-time-compact"><div><span class="eyebrow">TIME MACHINE</span><h2>'+t('اختار يوم وساعة','Select a date and time')+'</h2><p>'+t('الحسابات تنعاد لموعدك المختار، بدون تخمين أيام غير محسوبة.','Calculations update to the selected moment; unsampled times are not guessed.')+'</p></div><form id="time-form"><label>'+t('التاريخ والوقت','Date & time')+'<input required name="moment" id="time-input" type="datetime-local" min="1800-01-01T00:00" max="2399-12-31T23:59" value="'+localValue(selected,active.zone)+'"></label><small>'+esc(timezoneCityLabel(active.zone))+'</small><button class="primary">'+t('احسب اللحظة','Calculate moment')+' ↗</button></form><div class="quick-times">'+[-24,-6,6,24,168].map(h=>'<button class="chip" data-shift="'+h+'">'+(h>0?'+':'')+h+' '+t('ساعة','h')+'</button>').join('')+'<button class="chip" data-now>'+t('هسه','Now')+'</button></div></section>'+
 '<section class="panel mx-focus-panel"><h2>'+t('أبرز 3 نتائج لهذا الوقت','Top 3 results for this moment')+'</h2>'+short+'<p class="mx-focus-note">'+t('هذه تفسيرات رمزية لاتصالات محسوبة، وليست توقعات مؤكدة.','These are symbolic readings of calculated aspects, not certain forecasts.')+'</p><div class="mx-focus-actions"><button class="secondary" data-go="evidence">'+t('التفصيل الحسابي','Evidence')+' ↗</button><button class="secondary" data-go="calendar">'+t('التقويم','Calendar')+'</button></div></section>';
}
function radarPage(){
 let events:WholeSkyOccurrence[]=[];let failed=false;try{events=limitSkyEvents(verifiedWholeSkyEvents(),selected,radarHours,radarDirection,radarKind)}catch{failed=true}
 const navButton=(key:string,value:string,caption:string,activeValue:string)=>'<button type="button" class="secondary" data-radar-'+key+'="'+value+'" aria-pressed="'+(value===activeValue)+'">'+caption+'</button>';
 const rows=events.map((event,index)=>{
  const label=occurrenceLanguage(event,lang,+event.at>+selected?'future':'past').title;
  const distance=Math.max(1,Math.ceil(Math.abs(+event.at-+selected)/60000));
  const offset=Math.floor(distance/60)+'h '+distance%60+'m';
  return '<article class="mx-radar-row"><span class="mx-radar-dot" aria-hidden="true"></span><div><strong>'+esc(label)+'</strong><time datetime="'+event.at.toISOString()+'">'+esc(dateText(event.at))+'</time></div><small>'+offset+'</small><button type="button" class="secondary" data-radar-at="'+(+event.at)+'">'+t('اعرض','Explore')+'</button><button type="button" class="secondary mx-radar-reminder" data-radar-reminder="'+index+'" data-radar-time="'+(+event.at)+'" data-radar-title="'+esc(label)+'" aria-label="'+t('صدّر تذكير للتقويم','Export calendar reminder')+'">'+t('تذكير','Reminder')+'</button></article>';
 }).join('');
 const personal=[...data!.evidence].filter(x=>Number.isFinite(x.orb)).sort((a,b)=>a.orb-b.orb).slice(0,12);
 return '<div class="mx-intelligence"><section class="panel mx-radar-hero"><div class="section-title"><h2>'+t('رادار السماء','Astro Radar')+'</h2>'+tag('SWISS EPHEMERIS','cyan')+'</div>'+sharedModeTimeNavigation()+
 '<div class="mx-radar-controls">'+navButton('direction','future',t('القادم','Upcoming'),radarDirection)+navButton('direction','past',t('السابق / Replay','Past / Replay'),radarDirection)+navButton('hours','24','24h',String(radarHours))+navButton('hours','48','48h',String(radarHours))+'</div>'+
 '<div class="mx-radar-controls">'+navButton('kind','all',t('الكل','All'),radarKind)+navButton('kind','aspect',t('الاتصالات','Aspects'),radarKind)+navButton('kind','ingress',t('انتقال برج','Ingress'),radarKind)+navButton('kind','station',t('تغير الاتجاه','Stations'),radarKind)+'</div>'+
 '<p class="subtle">'+t('أوقات محسوبة من المحرك الفلكي، مو توقعات أحداث شخصية.','Times calculated from the ephemeris, not predictions of personal events.')+'</p><div class="mx-radar-list">'+(rows||'<p>'+ (failed?t('الحساب غير متاح لهالوقت.','Calculation unavailable for this moment.'):t('ماكو أحداث مطابقة ضمن الفترة.','No matching verified events in this window.'))+'</p>')+'</div></section>'+
 '<section class="panel mx-personal-transits"><h2>'+t('أقرب اتصالات خارطتي','Closest personal transits')+'</h2><p class="subtle">'+t('فرق الزاوية محسوب بالدرجات. الاتجاه حسب حركة الجسم، وليس ضماناً لتأثير معين.','Orb is calculated in degrees. Direction follows the body motion, not a guaranteed effect.')+'</p><div class="mx-radar-list">'+(personal.map(x=>'<article class="mx-radar-row"><span class="mx-radar-dot" aria-hidden="true"></span><div><strong>'+esc(planet(x.transit.id))+' · '+esc(aspect(x.angle))+' · '+esc(planet(x.natal.id))+'</strong><small>'+t('الفارق','Orb')+' '+x.orb.toFixed(2)+'°</small></div><small>'+ (x.orb<.001?t('دقيق','Exact'):x.applying?t('مقترب','Applying'):t('مبتعد','Separating'))+'</small></article>').join('')||'<p>'+t('ماكو اتصال متاح ضمن حدود الحساب.','No available contacts within calculation limits.')+'</p>')+'</div><button class="secondary" data-go="evidence">'+t('الدليل الحسابي الكامل','Full calculation evidence')+'</button></section></div>';
}
function morePage(){
 const card=(route:string,ar:string,en:string,descAr:string,descEn:string)=>'<button type="button" data-go="'+route+'"><strong>'+icon(route)+' '+t(ar,en)+'</strong><small>'+t(descAr,descEn)+'</small></button>';
 const group=(ar:string,en:string,cards:string)=>'<section class="panel mx-focus-panel"><h2>'+t(ar,en)+'</h2><div class="mx-more-grid">'+cards+'</div></section>';
 return '<section class="panel mx-focus-panel"><div class="mx-mode-choices"><button class="secondary" data-ui-mode="simple" aria-pressed="'+(uiMode==='simple')+'">✦ '+t('بسيط','Simple')+'</button><button class="secondary" data-ui-mode="pro" aria-pressed="'+(uiMode==='pro')+'">◎ '+t('محترفين','Professional')+'</button></div></section>'+
 group('الرصد والتوقيت','Sky & timing',
  card('radar','رادار السماء','Astro Radar','أحداث دقيقة واتصالات شخصية','Exact events and personal transits')+
  card('time','آلة الزمن','Time Machine','تاريخ ووقت تختاره','Calculate a chosen moment')+
  card('eclipses','الكسوف والخسوف','Eclipses','الأحداث الفلكية المؤكدة','Certified astronomical events'))+
 group('القراءة والشرح','Reading & explanation',
  card('signals','الإشارات','Signals','حركة الكواكب المؤثرة الآن','Current celestial signals')+
  card('ai','شرح Ai','Ai explanation','مختصر موثق والتفاصيل عند الطلب','Short grounded reading with optional detail')+
  card('evidence','الدليل الحسابي','Calculation evidence','درجة وزاوية ووزن الاتصال','Source contacts, orbs and weights'))+
 group('أدوات المحترفين والإعدادات','Professional tools & settings',
  card('asteroids','الكويكبات','Asteroids','التحليل الموسع للأجرام الثانوية','Supplementary body calculations')+
  card('advanced','التوقيت المتقدم','Advanced timing','التقدّمات والعودة الشمسية','Progressions and solar return')+
  card('settings','الإعدادات','Settings','بيانات الميلاد والخصوصية والمزامنة','Birth profile, privacy and sync'));
}
function scoresHTML(r:Report){
 return '<p class="subtle mx-close-score-note">'+t('درجات الاتصالات القريبة · حسابها يختلف عن مؤشرات السماء في Go Mode.','Close-contact scores · calculated differently from Go Mode sky indices.')+'</p><div class="scores-grid rich-scores">'+categories.map(c=>{
  const signal=r.signals.find(s=>s.category===c),available=!!signal,v=r.scores[c];
  const line=signal?copy(signal).action:t('ماكو اتصال شخصي محسوب كافي بهالمجال.','Insufficient calculated personal contact in this area.');
  return '<button class="score-card '+(available?gaugeLevel(v):'mx-unavailable')+'" data-category="'+c+'">'+
   '<span class="score-symbol '+c+'">'+categoryLabels[c][2]+'</span>'+
   '<span class="score-number">'+(available?v+'<small>/100</small>':'—')+'</span><b>'+cat(c)+'</b><p>'+esc(line)+'</p>'+
   (available?'<div class="meter"><i style="width:'+v+'%"></i></div>':'')+'</button>';
 }).join('')+'</div>';
}
function signalCard(s:Signal,index:number){const text=copy(s);return `<button class="signal-card ${s.tone}" data-signal="${index}"><span class="signal-icon">${categoryLabels[s.category][2]}</span><div><div class="signal-meta">${cat(s.category)} <span>·</span> ${tone(s)}</div><h3>${text.title}</h3><div class="direct-advice"><p class="good"><b>${t("الزين","Good")}</b>${text.good}</p><p class="careful"><b>${t("انتبه","Watch out")}</b>${text.careful}</p><p class="do"><b>${t("سوي هالشي","Do this")}</b>${text.action}</p></div><small>${t('اعرض الدليل','See evidence')} <span class="arrow">↗</span></small></div></button>`}
/** Reuse the Moon page's exact ephemeris rings in Today's narrow left rail. */
function todayMoonGaugePanel(){
 try{
  const w=moonWindow(),isVoid=w.isVoid;
  return '<section class="panel mx-today-moon-gauges '+(isVoid?'is-voc':'is-clear')+'" data-voc-start="'+(+w.vocStartsAt)+'" data-voc-end="'+(+w.ingressAt)+'" data-sign-end="'+(+w.ingressAt)+'" aria-label="'+t('عدادات القمر وخلو المسار','Moon and void-of-course gauges')+'">'+
   '<header class="mx-today-moon-gauges-head"><h2>☾ '+t('القمر وخلو المسار','Moon & Void of Course')+'</h2><span class="mx-today-gauges-live"><i class="status-dot"></i>LIVE</span></header>'+
   '<div class="mx-today-moon-gauges-stack">'+
    '<div class="mx-today-moon-gauge-unit"><div class="mx-today-moon-gauge-title"><span>'+t('القمر الآن','Current Moon')+'</span><strong>'+signName(w.sign*30)+'</strong></div>'+
     lunarGaugeMarkup('moon',w.enteredAt,w.ingressAt,w.enteredAt,w.vocStartsAt)+'</div>'+
    '<div class="mx-today-moon-gauge-unit"><div class="mx-today-moon-gauge-title"><span>'+t('خلو المسار','Void of Course')+'</span><strong>'+(isVoid?t('خالي المسار','Active'):t('ماشي عدل','On course'))+'</strong></div>'+
     lunarGaugeMarkup('voc',w.vocStartsAt,w.ingressAt,w.enteredAt,w.vocStartsAt)+'</div>'+
   '</div></section>';
 }catch(e){
  console.warn('Today Moon gauges unavailable',e);
  return '<section class="panel mx-today-moon-gauges"><h2>☾ '+t('القمر وخلو المسار','Moon & Void of Course')+'</h2><p>'+t('حساب توقيت القمر غير متاح حالياً.','Moon timing is currently unavailable.')+'</p></section>';
 }
}
function today(){const r=data!,primary=r.signals[0],text=primary?copy(primary):null;let sky:WholeSkyBroadcast|null=null;try{sky=currentWholeSky()}catch(e){console.warn('Pro Today whole-sky brief unavailable',e)}const personal=sky?mainPersonalEvent(sky):null;return `<div class="dashboard-grid mx-today-compact"><div class="main-column"><section class="hero panel"><div class="hero-top"><span class="live-label"><i class="status-dot"></i>${t('بث السماء كلها · الآن','WHOLE-SKY LIVE')}</span><span class="subtle">${dateText(selected,{hour:'2-digit',minute:'2-digit'})}</span></div><div class="hero-copy">${tag(t('مرحباً','Welcome')+' '+esc(active.name),'violet')}<h2>${esc(sky?.title??t('القراءة الفلكية غير متاحة هسه','Sky brief unavailable'))}</h2><p><b>${t('هسه:','Now:')}</b> ${esc(personal?.now??sky?.meaning??t('رصد السماء ما اكتمل؛ ما نعرض قراءة قديمة على أنها مباشرة.','Sky verification is unavailable; no old reading is presented as live.'))}</p>${personal?'<p class="mx-sky-reading-next"><b>'+t('المرحلة الجاية:','Next:')+'</b> '+esc(personal.next)+'</p>':''}<p class="mx-focus-story-action"><b>${t('شنو تسوي؟','What to do:')}</b> ${esc(personal?.action??sky?.action??t('ارجع بعد تحديث الحسابات.','Retry once calculations are available.'))}</p><small class="mx-sky-live-checked">${t('آخر حساب للسماء:','Sky calculated:')} ${dateText(r.at,{hour:'2-digit',minute:'2-digit',second:'2-digit'})}</small><div class="hero-bottom"><button class="primary" data-go="evidence">${t('ليش هاي القراءة؟','Why this reading?')} <span>↗</span></button><button class="secondary mx-ai-context" data-go="ai">✧ ${t('شرح Ai','Explain with Ai')}</button></div></div><div class="hero-orbit" aria-hidden="true"><i></i><i></i><i></i><span>✦</span><b>☾</b><em>·</em></div></section>${scoresHTML(r)}${newRelationshipGauges()}${skyWeatherPanel()}<div class="section-title"><h2>${t('إشارات تستحق انتباهك','Signals worth your attention')}</h2><button class="text-button" data-go="signals">${t('كل الإشارات','All signals')} ↗</button></div><div class="signal-list">${distinctHighlights(r.signals,copy,3,1).map(({item,index})=>signalCard(item,index)).join('')||`<p class="empty panel">${t('ماكو إشارات إضافية مختلفة عن القراءة الرئيسية ضمن الأورب المحدد.','No additional distinct signals beyond the headline reading within the configured orbs.')}</p>`}</div></div><aside class="right-column">${todaySkyWheel(r)}<section class="panel lunar-card"><span class="moon-glyph">☾</span><span class="eyebrow">${t('القمر وخارطتك','THE MOON & YOUR CHART')}</span><h3>${signName(r.current.points.find(p=>p.id==='Moon')!.longitude)}</h3><p>${esc(moonPersonalSummary(r,active.known,lang))}</p><button class="text-button" data-go="evidence">${t('شوف التفاصيل','View details')} ↗</button></section><button class="panel time-shortcut" data-go="time"><span>◷</span><div><b>${t('آلة الزمن','Time Machine')}</b><p>${t('اختار يوم وساعة وشوف شنو يتغيّر.','Another date. A new perspective.')}</p></div><b>↗</b></button>${todayMoonGaugePanel()}</aside></div>`}
function trend(hours:number){
 const rows=Array.from({length:9},(_,i)=>{const at=new Date(Math.min(Date.UTC(2399,11,31,23,59),+selected+i*hours/8*3600000));return {at,value:average(getReport(at))}});
 let connected=false;
 const path=rows.map((r,i)=>{if(r.value===null){connected=false;return ''}const command=connected?'L':'M';connected=true;return `${command}${i*75},${130-r.value}`}).join(' ');
 if(!path.trim())return `<p class="subtle">${t('لا توجد مؤشرات محسوبة كافية لعرض منحنى هذه الفترة.','Not enough calculated evidence to plot this period.')}</p>`;
 return `<div class="trend"><svg viewBox="0 0 600 150" role="img" aria-label="${t('معدل رمزي للمجالات المتاحة عبر الوقت','Symbolic average of available categories over time')}">${[25,50,75,100].map(v=>`<line x1="0" x2="600" y1="${130-v}" y2="${130-v}" stroke="#292d43" stroke-dasharray="3 5"/><text x="3" y="${126-v}" fill="#727993" font-size="8">${v}</text>`).join('')}<path d="${path}" stroke="#a79aef" stroke-width="2" fill="none"/>${rows.map((r,i)=>r.value===null?'':`<circle cx="${i*75}" cy="${130-r.value}" r="3" fill="#c6bbff"><title>${dateText(r.at,{hour:'2-digit',minute:'2-digit'})}: ${r.value}/100</title></circle>`).join('')}</svg><div class="trend-labels" dir="ltr">${rows.filter((_,i)=>i%2===0).map(r=>`<span>${dateText(r.at,{hour:'2-digit',minute:'2-digit'})}</span>`).join('')}</div></div>`;
}
function signalsPage(){const r=data!;return `<div class="filter-row">${(['all',...categories] as const).map(c=>`<button data-filter="${c}" class="chip ${filter===c?'selected':''}">${c==='all'?t('الكل','All'):cat(c)}</button>`).join('')}</div><div class="signal-list wide">${r.signals.map((s,i)=>filter==='all'||filter===s.category?signalCard(s,i):'').join('')||`<div class="empty panel">${t('ماكو إشارة لهالمجال ضمن الأورب المحدد.','No signal in this category within the configured orbs.')}</div>`}</div>`}
const soulCharts=new Map<string,Chart>();
const soulAIResults=new Map<string,SoulAI>();
let soulAIBusy=false,soulAIActive='',soulAIError='';
const soulAIKey=(person:Profile,topic:number)=>JSON.stringify([person,topic,lang,'soul-v1']);
function soulViewProfile(){
 const person=profiles.find(p=>p.id===soulPersonId)??active;
 const key=JSON.stringify(person);
 if(soulCharts.size>16)soulCharts.clear();
 let natal=soulCharts.get(key);
 if(!natal){natal=chart(birthInstant(person),person,true,person.known);soulCharts.set(key,natal)}
 return {person,natal};
}
function chartOwnerProfile():Profile{return profiles.find(p=>p.id===soulPersonId)??active}
function topProfileOptions(){
 const items=screen==='chart'?profiles:profiles.filter(p=>p.kind==='self');
 const displayed=screen==='chart'?chartOwnerProfile():active;
 return items.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===displayed.id?'selected':'')+'>'+esc(p.name)+'</option>').join('');
}
function chartOwnerHeader(person:Profile){
 const ar=lang==='ar',self=person.kind==='self';
 const sex=person.sex==='male'?'Male':person.sex==='female'?'Female':t('غير محدد','Not specified');
 const avatar=esc(person.name.trim().slice(0,1).toLocaleUpperCase());
 const values=[
  {key:'profile',icon:'◈',label:t('الملف','PROFILE'),value:person.name,sub:self?t('حسابي الشخصي','My profile'):t('شخص من الناس','Saved person')},
  {key:'gender',icon:'◇',label:t('الجنس','GENDER'),value:sex,sub:t('إعدادات هذا الشخص','Person setting')},
  {key:'birth',icon:'◷',label:t('الميلاد','BIRTH DATE'),value:person.date,sub:t('تاريخ الميلاد','Date of birth')},
  {key:'time',icon:'◴',label:t('الوقت','BIRTH TIME'),value:person.known?person.time:t('غير معروف','Unknown'),sub:person.known?'24h · '+timezoneCityLabel(person.zone):t('البيوت والطالع غير متاحة','Houses & ASC unavailable')},
  {key:'place',icon:'⌖',label:t('المكان','BIRTH PLACE'),value:placeCityLabel(person.city),sub:timezoneCityLabel(person.zone)}
 ];
 const items=profiles.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===person.id?'selected':'')+'>'+esc(p.name)+'</option>').join('');
 return '<section class="panel mx-chart-owner"><div class="mx-chart-owner-top"><div class="mx-chart-owner-title"><span class="mx-profile-avatar" style="--mx-avatar-hue:'+personHue(person.id)+'">'+avatar+'</span><div><span class="eyebrow">MX ASTRO · NATAL DOSSIER</span><h2>'+esc(person.name)+'</h2></div></div><label class="mx-chart-person-picker"><span>'+t('خارطة مَن تحب تشوف؟','CHOOSE CHART OWNER')+'</span><select id="soul-person-select" aria-label="'+t('صاحب الخارطة','Chart owner')+'">'+items+'</select></label></div><div class="mx-chart-meta-grid">'+values.map(v=>'<div class="mx-chart-meta-card mx-meta-'+v.key+'"><span class="mx-meta-icon" aria-hidden="true">'+v.icon+'</span><div class="mx-meta-copy"><span class="mx-meta-label">'+v.label+'</span><b>'+esc(v.value)+'</b><small>'+esc(v.sub)+'</small></div></div>').join('')+'</div></section>';
}
function displayedNatalChart(natal:Chart,known:boolean):Chart{
 return known?natal:{...natal,points:natal.points.filter(point=>point.id!=='Moon')};
}
function chartPlanetIndex(c:Chart,transit?:Chart,baseLayer:'natal'|'transit'='natal'){
 const all=(list:typeof c.points,type:'natal'|'transit')=>list.map(p=>{
  const sign=Math.floor(((p.longitude%360)+360)%360/30),color=type==='transit'?'#78e4cd':'#d9b3ff';
  return '<div class="mx-wheel-planet-key '+type+'"><span class="mx-wheel-key-glyph" style="color:'+color+'">'+esc(p.symbol)+'</span><span><b>'+esc(planet(p.id))+'</b><small>'+esc(t(signsAr[sign],signsEn[sign]))+' · '+degreesInSign(p.longitude,2)+'°'+(p.speed<0?' · Rx':'')+'</small></span></div>';
 });
 return '<details class="mx-wheel-index"><summary>'+t('كل الكواكب بأسمائها ودرجاتها الدقيقة','All planets, names and exact degrees')+'</summary><div class="mx-wheel-planets">'+all(c.points,baseLayer).join('')+(transit?all(transit.points,'transit').join(''):'')+'</div></details>';
}

function natalAsteroidDetails(person:Profile,natal:Chart){
 const count=mountedAsteroidCount();
 if(count===0)return '<section class="panel mx-natal-asteroid-status"><h3>'+t('الكويكبات المحسوبة لصاحب الخارطة','Asteroids for this birth chart')+'</h3><button class="secondary" id="load-named-asteroids">'+t('حساب الكويكبات المتاحة','Calculate available asteroids')+' ↗</button><small id="asteroid-progress" role="status">'+esc(asteroidProgress)+'</small></section>';
 const key=JSON.stringify([person,natal.date.toISOString(),count,lang]);
 const cached=natalAsteroidHtmlCache.get(key);if(cached)return cached;
 try{
  const positions=namedAsteroidPositions(asteroidSwissRuntime(),birthInstant(person));
  const map=new Map(positions.map(pt=>[pt.id,pt]));
  const contacts=namedAsteroidContacts(positions,targets(natal).filter(pt=>person.known||!['Moon','Ascendant','MC'].includes(pt.id)),birthInstant(person));
  const closest=new Map<string,typeof contacts[number]>();
  for(const e of contacts)if(!closest.has(e.transit.id))closest.set(e.transit.id,e);
  const entries=namedAsteroids.map(a=>{
   const pos=map.get(a.name),near=closest.get(a.name);if(!pos)return '';
   const story=asteroidReading(a,near,lang==='en');
   const sign=t(signsAr[Math.floor((((pos.longitude%360)+360)%360)/30)],signsEn[Math.floor((((pos.longitude%360)+360)%360)/30)]);
   const literal=near?(t('أقرب اتصال محسوب: ','Closest natal aspect: ')+planet(near.natal.id)+' · '+aspect(near.angle)+' · '+near.orb.toFixed(2)+'°') : t('ماكو اتصال ولادي قوي ضمن حدّ الحساب.','No close natal contact within the calculation threshold.');
   return '<article class="mx-asteroid-dossier-item"><div><b>'+esc(a.name)+'</b><span>MPC '+a.number+' · '+sign+' '+degreesInSign(pos.longitude,2)+'°</span></div><p>'+esc(story.theme)+'</p><small>'+esc(literal)+'</small><p>'+esc(story.action)+'</p></article>';
  }).filter(Boolean);
  const html='<details class="panel mx-natal-asteroid-dossier"><summary>'+t('الكويكبات: مواقع صاحب الخارطة واتصالاته الخاصة','Asteroids: this person’s own positions and natal aspects')+' · '+entries.length+'/'+namedAsteroids.length+'</summary><p class="mx-asteroid-note">'+t('هذه المواضع محسوبة من ميلاد الشخص المختار، مو من ميلاد حسابك. تأويلاتها رمزية، ولا تكشف أسرار أو رغبات الشخص.','Positions belong to the selected person’s birth, not your account. Interpretations are symbolic; they cannot reveal private desires.')+'</p><div class="mx-asteroid-dossier-grid">'+entries.join('')+'</div></details>';
  natalAsteroidHtmlCache.set(key,html);if(natalAsteroidHtmlCache.size>10)natalAsteroidHtmlCache.delete(natalAsteroidHtmlCache.keys().next().value!);
  return html;
 }catch(e){return '<section class="panel"><p>'+t('تعذر تحليل الكويكبات المحسوبة لهذه الخارطة: ','Asteroid readings unavailable for this chart: ')+esc(String(e))+'</p></section>'}
}
function chartSpecificFingerprint(person:Profile,natal:Chart){
 const readings=precisionChartStories(natal,undefined,[],person.known).slice(0,4);
 return '<section class="panel mx-chart-fingerprint" data-chart-identity="'+esc(person.id)+'"><h3>'+t('ملامح شخصيتك بالحياة اليومية','Your real-life reflection themes')+'</h3><div class="mx-person-natal-portrait">'+natalPortrait(natal,person.known,lang).map((line,i)=>'<p data-portrait-line="'+i+'">'+esc(line)+'</p>').join('')+'</div><div class="mx-chart-fingerprint-grid">'+readings.map(r=>{const plain=humanPlanet(r);return '<article><b>'+t(plain.title.ar,plain.title.en)+'</b><p>'+t(plain.summary.ar,plain.summary.en)+'</p></article>'}).join('')+'</div></section>';
}

function chartPage(){
 if(chartMode==='details'){
  try{
   const {person,natal}=soulViewProfile();
   const profileSelect=chartOwnerHeader(person);
   const privateNote=person.kind==='self'?sessionStorage.getItem('mx.soul.discovery.v1:'+person.id+':'+soulTopic)??'':undefined;
   return '<div class="section-title chart-view-tabs"><div class="segmented"><button data-chart="natal">'+t('خارطة الولادة','Natal')+'</button><button data-chart="transit">'+t('العبور','Transits')+'</button><button data-chart="overlay">'+t('مقارنة العبور','Transit overlay')+'</button><button class="selected" data-chart="details">'+t('التفاصيل','Details')+'</button></div></div>'+profileSelect+chartSpecificFingerprint(person,natal)+soulRender({profile:person,chart:natal,categoryId:soulCategory,topicId:soulTopic,query:soulQuery,privateNote,ai:soulAIResults.get(soulAIKey(person,soulTopic)),aiBusy:soulAIBusy&&soulAIActive===soulAIKey(person,soulTopic),aiError:soulAIActive===soulAIKey(person,soulTopic)?soulAIError:''});
  }catch(e){return '<section class="panel"><h2>'+t('تعذر حساب تحليل الشخصية','Unable to calculate personality analysis')+'</h2><p>'+esc(String(e))+'</p></section>'}
 }
 const person=chartOwnerProfile();
 const r=person.id===active.id?data!:report(person,selected),c=chartMode==='transit'?r.current:displayedNatalChart(r.natal,person.known);
 const owner=profileAddress(person,lang==='ar'),now=transitOverview(r);
 const sex=person.sex==='male'?'Male':person.sex==='female'?'Female':t('مو محدد','Not specified');
 const chartLead=chartMode==='natal'?t('هاي خارطة الميلاد الثابتة؛ التفاصيل أدناه تخص صاحب أو صاحبة الخارطة، مو أحداث اليوم.','This is the fixed natal chart; its descriptions concern the owner, not events today.'):chartMode==='transit'?t('هنا حركة الكواكب في الوقت المختار؛ التفسير مرتبط بالحاضر مو بطباع الشخص الثابتة.','These are current transits for the chosen moment, not fixed personality traits.'):t('المقارنة تعرض حركة اليوم فوق مواضع الميلاد. الألوان والرموز توضح الطبقتين.','The overlay compares current transits with natal positions. Colored symbols distinguish the layers.');
 const lead=chartOwnerHeader(person);
 const natalPortraitLines=natalPortrait(r.natal,person.known,lang);
 const daily='<section class="panel chart-transit-summary"><h2>'+t('شنو تقول الحركة الفلكية عن اللحظة؟','What stands out at this moment?')+'</h2><p>'+t(now.ar,now.en)+'</p><div class="mini-trends">'+r.signals.slice(0,4).map(signal=>'<div class="trend-item"><b>'+cat(signal.category)+'</b><span class="reading-level '+gaugeLevel(r.scores[signal.category])+'">'+r.scores[signal.category]+'</span><small>'+esc(profileCopy(signal,person,r).action)+'</small></div>').join('')+'</div></section>';
 return '<div class="section-title"><div class="segmented"><button data-chart="natal" class="'+(chartMode==='natal'?'selected':'')+'">'+t('خارطة الولادة','Natal')+'</button><button data-chart="transit" class="'+(chartMode==='transit'?'selected':'')+'">'+t('العبور','Transits')+'</button><button data-chart="overlay" class="'+(chartMode==='overlay'?'selected':'')+'">'+t('مقارنة العبور','Transit overlay')+'</button><button data-chart="details" class="'+(chartMode==='details'?'selected':'')+'">'+t('التفاصيل','Details')+'</button></div></div>'+lead+
 (!person.known&&chartMode!=='transit'?'<div class="alert">'+t('ما عدنا ساعة الولادة. حسبنا مواقع الكواكب تقريبياً لظهر ذاك اليوم، واستبعدنا قمر الولادة والطالع والبيوت.','Birth time is unknown. Natal positions use an approximate noon chart. The natal Moon, ascendant and houses are omitted.')+'</div>':!c.cusps.length?'<div class="alert">'+t('البيوت والطالع مو متاحين لهالخارطة.','House and ascendant data are unavailable for this chart.')+'</div>':'')+
 '<div class="chart-layout chart-expanded"><section class="panel large-wheel">'+wheel(c,chartMode==='overlay'?r.current:undefined)+chartPlanetIndex(c,chartMode==='overlay'?r.current:undefined,chartMode==='transit'?'transit':'natal')+'<p>'+(chartMode==='natal'&&!person.known?dateText(r.natal.date,{dateStyle:'full'}):dateText(chartMode==='natal'?r.natal.date:selected,{dateStyle:'full',timeStyle:'short'}))+'</p><div class="wheel-guide"><span class="natal-dot">'+(chartMode==='transit'?t('مواقع العبور بالوقت المختار','Transiting planets'):t('كواكب الولادة','Natal planets'))+'</span>'+(chartMode==='overlay'?'<span class="transit-dot">'+t('العبور','Transits')+'</span>':'')+'</div><div class="mx-aspect-legend"><span class="harmonious">'+t('تثليث / تسديس','Trine / Sextile')+'</span><span class="challenging">'+t('تربيع / مقابلة','Square / Opposition')+'</span><span class="conjunction">'+t('اقتران','Conjunction')+'</span><span>Rx = '+t('تراجع','Retrograde')+'</span></div></section><section class="panel chart-side-reading">'+(chartMode==='natal'?'<h2>'+t('بصمة شخصية صاحب الخارطة','A portrait of this chart owner')+'</h2><div class="mx-person-natal-portrait" data-chart-owner="'+esc(person.id)+'">'+natalPortraitLines.map((line,i)=>'<p data-portrait-line="'+i+'">'+esc(line)+'</p>').join('')+'</div>':'<h2>'+t('شرح اللحظة','Moment summary')+'</h2><p>'+t(now.ar,now.en)+'</p>')+'</section></div>'+
 (chartMode==='natal'?'':daily)+natalAsteroidDetails(person,r.natal)+
 '<details class="panel chart-math"><summary>'+t('التفاصيل الرياضية: مواقع الكواكب والبيوت','Advanced technical positions and house cusps')+'</summary><h3>'+t('مواضع الكواكب','Celestial positions')+'</h3>'+positionTable(c.points)+(c.cusps.length?'<div class="house-grid">'+c.cusps.map((lon,i)=>'<div><small>'+t('البيت','House')+' '+(i+1)+'</small><b>'+signName(lon)+'</b><span>'+degreesInSign(lon,2)+'°</span></div>').join('')+'</div>':'')+'</details>';
}
function positionTable(points:Report['current']['points']){return `<div class="table-wrap"><table><thead><tr><th>${t('الجرم','Body')}</th><th>${t('البرج','Sign')}</th><th>${t('الدرجة','Degree')}</th><th>${t('السرعة / يوم','Speed / day')}</th></tr></thead><tbody>${points.map(p=>`<tr><td><span class="planet-symbol">${p.symbol}</span> ${planet(p.id)} ${p.speed<0?'<b class="retro">℞</b>':''}</td><td>${signName(p.longitude)}</td><td dir="ltr">${degreesInSign(p.longitude,4)}°</td><td dir="ltr">${p.speed.toFixed(4)}°</td></tr>`).join('')}</tbody></table></div>`}
function advancedPage(){
 try {
  const b=birthInstant(active),progress=secondaryInstant(b,selected);
  const natal=data!.natal,progressed=chart(progress.ephemerisTime,active,true,false);
  const natalSun=natal.points.find(p=>p.id==='Sun'),progSun=progressed.points.find(p=>p.id==='Sun');
  const progressedMoon=active.known?progressed.points.find(p=>p.id==='Moon'):undefined;
  const progressedMoonMeaning=progressedMoon?moonSignExplanation(progressedMoon.longitude,lang==='en'):'';
  if(!natalSun||!progSun)throw Error('Sun ephemeris unavailable');
  const arc=solarArcDegrees(natalSun.longitude,progSun.longitude),directed=directedNatal(natal.points,arc);
  const year=Number(new Intl.DateTimeFormat('en-GB',{year:'numeric',timeZone:active.zone}).format(selected));
  const approx=anniversaryInstant(b,year,active.zone);
  const solarSky=(d:Date)=>chart(d,active,false,false).points;
  const ret=active.known?solarReturnNear(approx,natalSun.longitude,solarSky):null;
  const followingApprox=year<2399?anniversaryInstant(b,year+1,active.zone):null;
  const nextRet=ret&&+ret>+selected?ret:active.known&&followingApprox?solarReturnNear(followingApprox,natalSun.longitude,solarSky):null;
  const table=(points:typeof directed)=>`<div class="table-wrap"><table><thead><tr><th>${t('الجرم','Body')}</th><th>${t('البرج','Sign')}</th><th>${t('الدرجة','Degree')}</th></tr></thead><tbody>${points.slice(0,10).map(p=>`<tr><td>${planet(p.id)}</td><td>${signName(p.longitude)}</td><td dir="ltr">${degreesInSign(p.longitude,3)}°</td></tr>`).join('')}</tbody></table></div>`;
  return `<div class="section-title"><div><span class="eyebrow">TIME MACHINE · ADVANCED TECHNIQUES</span><h2>${t('التسيير الثانوي والتوجيه الشمسي والعودة الشمسية','Secondary progressions, Solar Arc & Solar Return')}</h2></div>${tag('TROPICAL','violet')}</div><section class="panel"><h2>${t('أساس الحساب','Calculation basis')}</h2><p>${t('المدخل هو تاريخ آلة الزمن المحدد. اليوم الفلكي الواحد يقابل سنة استوائية (365.2422 يوم) من عمر الشخص. التوجيه الشمسي يضاف إلى درجات الولادة. هذه تقنيات تنجيمية رمزية، مو عبور كواكب حقيقي ولا توقع علمي.','Uses the selected Time Machine instant. One ephemeris day is mapped to a tropical year (365.2422 days) lived. The progressed solar arc is added to natal longitudes. These are symbolic techniques, not live transits or scientific predictions.')}</p><p><b>${t('العمر','Age')}: ${progress.ageYears.toFixed(3)} ${t('سنة','years')}</b> · ${t('تاريخ التسيير','Progressed ephemeris date')}: <b>${dateText(progress.ephemerisTime)}</b></p><p>${t('القوس الشمسي','Solar arc')}: <strong dir="ltr">${arc.toFixed(4)}°</strong></p></section><div class="advanced-grid"><section class="panel"><h2>${t('Secondary Progressions','Secondary Progressions')}</h2><p class="subtle">${t('المواضع محسوبة لوقت التسيير، وليست مواقع اليوم الحقيقي.','Planetary positions for the symbolic progression date, not current transits.')}</p>${progressedMoon?'<p class="mx-advanced-reading"><strong>'+t('القمر بالتسيير في ','Progressed Moon in ')+signName(progressedMoon.longitude)+':</strong> '+esc(progressedMoonMeaning)+' '+t('هذي قراءة للتسيير الرمزي، مو حركة القمر الفعلية هسه.','This concerns symbolic progression, not the current Moon position.')+'</p>':''}${table(progressed.points)}</section><section class="panel"><h2>Solar Arc Directions</h2><p class="subtle">${t('مواضع الولادة بعد إضافة القوس الشمسي المحسوب.','Natal longitudes advanced by the calculated solar arc.')}</p>${table(directed)}</section></div><section class="panel"><h2>${t('موعد العودة الشمسية',active.known?'Exact Solar Return':'Solar return unavailable')}</h2>${ret?`<p><small>${t('عودة الشمس قرب ذكرى الميلاد في السنة المحددة','Solar return near the selected year’s birthday')}</small><br><b>${dateText(ret)}</b></p>${nextRet?`<p><small>${t('العودة الشمسية القادمة بعد اللحظة المختارة','Next solar return after the selected moment')}</small><br><b>${dateText(nextRet)}</b></p>`:''}<p class="subtle">${t('وقت رجوع الشمس العابر لنفس الطول الاستوائي لشمس الولادة قرب ذكرى الميلاد المختارة؛ جرى البحث عن عبور فعلي وصقله عددياً.','Time when the transiting Sun returns to the natal tropical solar longitude near the selected birthday, refined from calculated positions.')}</p>`:`<p class="alert">${active.known?t('لم يُعثر على عبور دقيق في نافذة البحث.','No exact crossing in the bounded search window.'):t('وقت الولادة مو معروف؛ ما نعرض عودة شمسية بالدقيقة من وقت ظهر مفترض. مواضع التسيير بالجدول تقريبية، وقراءة القمر بالتسيير مستبعدة.','Birth time is unknown; no minute-precise solar return is inferred from assumed noon. Progressed positions are approximate, and the progressed Moon reading is omitted.')}</p>`}<div class="button-row"><button class="secondary" data-go="time">${t('ارجع لآلة الزمن','Return to Time Machine')}</button><button class="secondary" data-go="evidence">${t('الدليل الحسابي','Calculation receipt')}</button></div></section>`;
 }catch(e){return `<section class="panel"><h2>${t('الحساب المتقدم غير متاح لهذا الوقت','Advanced calculations unavailable at this date')}</h2><p class="alert">${esc(String(e))}</p></section>`}
}
function mxGoNarrative(domain:GoDomain,state:'go'|'check'|'hold',memo:ContextGoReview,detail=false){
 // One actionable sentence plus one short, chart-dependent cue; never embed the full signalStory.
 // Go scores are symbolic planning aids, not facts about future events or another person's feelings.
 const actions:Record<GoDomain,Record<'go'|'check'|'hold',[string,string]>>={
  work:{
   go:['شنو أهم شغلة تريد تخلّصها اليوم؟ ابدي بيها وخلّي الباقي ينتظر.','Start the highest-priority task and define one deliverable.'],
   check:['قبل ما تگول «إي» لموعد جديد، شوف شنو عندك بنفس الوقت.','Review priorities before taking on a new commitment.'],
   hold:['خلّص الشغل المفتوح ولا تضيف التزام جديد هسه.','Close open work before taking on more.']
  },
  social:{
   go:['مشتاق تحچي ويا أحد؟ دزّله رسالة خفيفة وخلّي السالفة تاخذ مجراها.','Reach out simply, and look for mutual engagement.'],
   check:['إذا ببالك أحد، اسأل عنه برسالة وخليه يرد براحته.','Connect with one person without pressure or assumptions.'],
   hold:['خفّف اللقاءات واختَر تواصل مريح وغير مرهق.','Keep social plans light and comfortable.']
  },
  relationships:{
   go:['إذا الاهتمام متبادل، اقترح موعد واضح وبسيط.','If interest is mutual, suggest a simple specific date.'],
   check:['إذا ودّك تشوفه، اسأله شنو الوقت اللي يناسبه. جوابه أوضح من التخمين.','Express interest clearly and notice the actual response.'],
   hold:['تأخّر الرد؟ خذ راحتك وكمّل يومك. من يرد، راح تعرف أكثر.','Do not assume feelings from silence or a delayed reply.']
  },
  travel:{
   go:['رتّب مشوارك بعد تأكيد الموعد والعنوان.','Confirm the time and destination before setting off.'],
   check:['قبل ما تدفع، شوف السعر الأخير وشكد يكلّفك إذا تغيّر الموعد.','Verify reservations, costs and change terms before paying.'],
   hold:['لا تغيّر حجوزات مهمة بسبب مؤشر رمزي؛ دقّق التفاصيل.','Do not change major reservations based on a symbolic score.']
  }
 };
 const limits:Record<GoDomain,{none:[string,string];missing:[string,string];sensitive:[string,string];mixed:[string,string]}>={
  work:{none:['ماكو دليل محسوب كافي لتقييم العمل هسه.','Not enough calculated evidence for work.'],missing:['بعض معطيات العمل ناقصة؛ لا تحسم عليها.','Some work evidence is missing; avoid firm conclusions.'],sensitive:['الترجيح مو ثابت؛ خلّ القرار قابل للتعديل.','The balance is fragile; keep decisions reversible.'],mixed:['المؤشرات متعارضة؛ جرّب خطوة صغيرة وقِس نتيجتها.','Signals conflict; test one small step.']},
  social:{none:['ماكو دليل محسوب كافي للتواصل الاجتماعي هسه.','Not enough calculated evidence for social plans.'],missing:['قراءة التواصل ناقصة؛ اعتمد على الرد الحقيقي.','Social evidence is incomplete; rely on real responses.'],sensitive:['الترجيح حساس؛ لا تبني توقع على رقم واحد.','The balance is sensitive; avoid single-score assumptions.'],mixed:['أكو عوامل متعارضة؛ خلي المبادرة خفيفة.','Signals are mixed; keep the invitation low pressure.']},
  relationships:{none:['ماكو دليل محسوب كافي لقراءة العلاقات هسه.','Not enough calculated evidence for relationships.'],missing:['القراءة ناقصة؛ مشاعر الطرف الثاني ما تنقاس هنا.','Evidence is incomplete; this cannot measure feelings.'],sensitive:['الترجيح غير مستقر؛ خلّي التواصل هو الفيصل.','The balance is unstable; direct communication matters.'],mixed:['العوامل متعارضة؛ لا تفترض انجذاب أو رفض.','Signals conflict; assume neither interest nor rejection.']},
  travel:{none:['ماكو دليل محسوب كافي لتوقيت السفر هسه.','Not enough calculated evidence for travel timing.'],missing:['بعض معطيات السفر ناقصة؛ اعتمد على الحجوزات.','Evidence is incomplete; rely on reservation details.'],sensitive:['الترجيح مو ثابت؛ حضّر خطة بديلة.','The balance is unstable; keep a backup plan.'],mixed:['العوامل متعارضة؛ خلّي خطتك مرنة.','Signals conflict; keep the itinerary flexible.']}
 };
 const pick=(pair:[string,string])=>t(pair[0],pair[1]);
 if(detail){
  // Only an expanded score explanation needs these qualifiers. Repeating
  // a paraphrase of "the score is fragile" inside every GO tile adds noise.
  if(!memo.strongest)return '';
  if(!memo.complete||memo.mixed)return '';
  if(memo.sensitive)return pick(limits[domain].sensitive);
  return '';
 }
 if(!memo.strongest)return pick(limits[domain].none);
 const first=pick(actions[domain][state]);
 if(!memo.complete)return pick(limits[domain].missing)+' '+first;
 if(memo.mixed)return pick(limits[domain].mixed)+' '+first;
 if(memo.sensitive)return first;
 const cues:Record<GoDomain,Record<string,[string,string]>>={
  work:{
   Mercury:['دقّق المراسلات والتعليمات.','Double-check messages and instructions.'],
   Saturn:['ثبّت المسؤولية والموعد كتابةً.','Confirm ownership and deadline in writing.'],
   Mars:['لا تستعجل قبل تدقيق التفاصيل.','Check details before acting fast.'],
   Jupiter:['لا توعد بأكثر من وقتك.','Avoid overpromising.'],
   Neptune:['اطلب توضيحاً للمعلومات المبهمة.','Clarify ambiguous details.'],
   default:['حدّد المطلوب ومنو مسؤول عنه.','Define the next deliverable and owner.']
  },
  social:{
   Mercury:['اسأل سؤال واضح واستمع للجواب.','Ask clearly and listen to the reply.'],
   Venus:['الود المباشر أنفع من التلميحات.','A kind direct approach beats hints.'],
   Mars:['لا تحوّل اختلاف بسيط إلى جدال.','Avoid turning a small difference into an argument.'],
   Saturn:['احترم وقت وحدود الآخرين.','Respect other people’s time and boundaries.'],
   Jupiter:['نوعية اللقاء أهم من عدد المعارف.','Connection quality beats contact quantity.'],
   default:['شوف إذا الطرف الثاني يبادر هم.','Notice whether they reciprocate.']
  },
  relationships:{
   Venus:['عبّر عن تقدير محدد بدون اختبار مشاعر.','Show specific appreciation without testing feelings.'],
   Mercury:['اسأل عن النية بدل تفسير التلميحات.','Ask rather than decode ambiguous hints.'],
   Mars:['هدّئ الاندفاع قبل طرح موضوع حساس.','Slow down before a sensitive conversation.'],
   Saturn:['احترم المساحة والحدود المتبادلة.','Respect mutual space and boundaries.'],
   Neptune:['افصل الواقع عن توقعاتك.','Separate facts from expectations.'],
   default:['قيّم الاهتمام من الأفعال، مو التخمين.','Judge interest by actions, not guesses.']
  },
  travel:{
   Mercury:['تأكد من التذاكر والعناوين.','Verify tickets and addresses.'],
   Saturn:['اترك وقت احتياطي للتأخير.','Allow a buffer for delays.'],
   Jupiter:['راجع الميزانية قبل أي إضافة.','Review budget before upgrading plans.'],
   Mars:['انتبه للتنقلات المستعجلة.','Avoid rushed transfers.'],
   Uranus:['جهّز خيار بديل للمشوار.','Keep an alternate route ready.'],
   default:['أكد المواعيد قبل التحرك.','Check timings before leaving.']
  }
 };
 // The additional cue varies with the actual strongest calculated transit.
 return first+' '+pick(cues[domain][memo.strongest.transit]??cues[domain].default);
}
/** Compact Go Mode indicator gauge: label, score and progress bar only. */
function indicatorGaugeCard(m:MetricResult,travelId?:string){
 const label=t(m.ar,m.en),amount=m.value;
 return '<div class="metric-card '+(travelId?'mx-travel-metric ':'')+gaugeLevel(amount)+'" data-indicator-id="'+m.id+'"'+
   (travelId?' data-travel-metric="'+travelId+'"':'')+'>'+
   '<small>'+label+'</small><b>'+amount+'<em>/100</em></b>'+
   '<div class="meter" role="progressbar" aria-label="'+esc(label)+'" aria-valuemin="1" aria-valuemax="99" aria-valuenow="'+amount+'"><i style="width:'+amount+'%"></i></div></div>';
}
/** Both Go Mode and Travel Mode share one date/time selector, the same calculation engine, and the same actions. */
function sharedModeTimeNavigation(){
 return '<section class="panel mx-go-time-nav" aria-label="'+t('اختيار وقت المؤشرات','Indicator time selection')+'">'+
  '<div class="mx-go-time-heading"><div><span class="mx-go-time-status '+(liveTimePinned?'is-selected':'is-live')+'">'+(liveTimePinned?t('وقت مختار','Selected time'):t('مباشر الآن','Live now'))+'</span>'+
  '<strong>'+dateText(selected,{weekday:'short',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})+'</strong>'+
  '<small>'+esc(screen==='travelmode'?(travelObserverLabel()||t('توقيت الجهاز','Device time')):timezoneCityLabel(observedZone()))+'</small></div>'+
  '<button type="button" class="secondary mx-go-now" data-now>'+t('هسّه ↻','Now ↻')+'</button></div>'+
  '<div class="mx-go-time-jumps">'+
  '<button type="button" data-go-time-shift="-day">'+t('− يوم','− Day')+'</button>'+
  '<button type="button" data-go-time-shift="-hour">'+t('− ساعة','− Hour')+'</button>'+
  '<button type="button" data-go-time-shift="+hour">'+t('+ ساعة','+ Hour')+'</button>'+
  '<button type="button" data-go-time-shift="+day">'+t('+ يوم','+ Day')+'</button></div>'+
  '<form id="go-time-form" class="mx-go-time-form">'+
  '<label for="go-time-input">'+t('تاريخ وساعة محددين','Choose date & time')+'</label>'+
  '<input id="go-time-input" name="moment" type="datetime-local" min="1800-01-01T00:00" max="2399-12-31T23:59" step="60" required value="'+(screen==='travelmode'?localValue(selected,observedZone()):localValue(selected,active.zone))+'">'+
  '<button class="primary" type="submit">'+t('اعرض المؤشرات','Show gauges')+'</button></form>'+
  '</section>';
}
/** Optional, computed minor-body evidence. Never invent contacts or mix
 * all 56 into the score as if they were independent predictions. */
function liveAsteroidContacts(limit=6):string{
 if(!mountedAsteroidCount())return '';
 try{
  const points=namedAsteroidPositions(asteroidSwissRuntime(),selected);
  const natalTargets=targets(data!.natal).filter(p=>active.known||!['Moon','Ascendant','MC'].includes(p.id));
  const contacts=namedAsteroidContacts(points,natalTargets,selected);
  const distinct=new Set<string>();
  const strongest=contacts.filter(c=>{
   if(distinct.has(c.transit.id))return false;
   distinct.add(c.transit.id);return true;
  }).slice(0,limit);
  if(!strongest.length)return '<section class="panel mx-live-asteroid-hits"><h2>'+t('اتصالات الكويكبات مع خارطتك','Asteroid contacts with your chart')+'</h2><p>'+t('انحسبت المواضع، بس ماكو زاوية قريبة ضمن 1.5° بهالوقت.','Positions are computed; no natal aspect falls within 1.5° at this time.')+'</p></section>';
  return '<section class="panel mx-live-asteroid-hits"><h2>'+t('الكويكبات الأقرب إلى خارطتك','Closest asteroid contacts with your chart')+'</h2>'+
   '<div class="mx-live-asteroid-hit-grid">'+strongest.map(c=>{
    const a=namedAsteroids.find(a=>a.name===c.transit.id)!;
    const reading=asteroidReading(a,c,lang==='en');
    return '<article><strong>'+esc(a.name)+'</strong><small>'+esc(planet(c.natal.id))+' · '+aspect(c.angle)+' · '+c.orb.toFixed(2)+'°</small><p>'+esc(reading.action)+'</p></article>';
   }).join('')+'</div></section>';
 }catch(e){console.warn('Named asteroid context unavailable',e);return ''}
}

/** Compact time navigation for Now. Uses the same actual ephemeris/time actions as Go Mode. */
function nowTimeNavigation(){
 const at=dateText(selected,{weekday:'short',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
 const controls=[
  ['-day',t('اليوم السابق','Previous day'),'−1d'],
  ['-hour',t('الساعة السابقة','Previous hour'),'−1h'],
  ['+hour',t('الساعة القادمة','Next hour'),'+1h'],
  ['+day',t('اليوم القادم','Next day'),'+1d']
 ] as const;
 return '<section class="panel mx-now-time" aria-label="'+t('التنقل بالوقت','Time navigation')+'">'+
  '<div class="mx-now-time-head"><div class="mx-now-time-readout">'+
   '<span class="mx-now-time-state '+(liveTimePinned?'is-selected':'is-live')+'">'+
    '<i aria-hidden="true"></i>'+(liveTimePinned?t('وقت مختار','Selected time'):t('مباشر الآن','Live now'))+'</span>'+
   '<time datetime="'+selected.toISOString()+'">'+esc(at)+'</time>'+
   '<small>'+esc(timezoneCityLabel(active.zone))+'</small></div>'+
   '<button type="button" data-now class="mx-now-live '+(liveTimePinned?'':'is-active')+'" aria-pressed="'+(!liveTimePinned)+'">● LIVE ↻</button></div>'+
  '<div class="mx-now-time-jumps">'+controls.map(([step,label,offset])=>
   '<button type="button" data-go-time-shift="'+step+'" aria-label="'+esc(label)+'"><span>'+offset+'</span><small>'+label+'</small></button>'
  ).join('')+'</div></section>';
}
/** Read-only Now dashboard: all the site's gauges in a compact list.
 * The eight headline domain meters use the same continuously calculated
 * broad-sky scores as Go Mode, rather than exact-contact-only Today scores
 * that may intentionally be unavailable when no tight natal contact exists.
 * The Today page and its original evidence model remain unchanged.
 * Travel and Today's shortcuts reuse the 29 metric IDs: no duplicates. */
function nowPage(){
 const sky=liveGaugeSky(),indicators=derivedMetrics(sky.scores),decisions=goModes(indicators);
 type NowRow={id:string;label:string;value:number|null;tone?:string};
 const decisionNames:Record<GoDomain,[string,string]>={
  work:['Go · العمل','Go · Work'],
  social:['Go · التواصل الاجتماعي','Go · Social'],
  relationships:['Go · العلاقات','Go · Relationships'],
  travel:['Go · السفر','Go · Travel']
 };
 const rows:NowRow[]=[
  ...categories.map(category=>({id:'today-'+category,label:category==='overview'?t('الصورة العامة · الأساسي','Overview · base'):cat(category),value:sky.scores[category]})),
  ...indicators.map(m=>({id:'metric-'+m.id,label:m.id==='overview'?t('الصورة العامة · المركّب','Overview · composite'):t(m.ar,m.en),value:m.value})),
  ...decisions.map(d=>({id:'go-'+d.domain,label:t(...decisionNames[d.domain]),value:d.value})),
  ...goLifeGauges(sky.scores).map(m=>({id:'life-'+m.id,label:t(m.name.ar,m.name.en),value:m.value}))
 ];
 try{
  const moon=moonWindow(),at=+selected;
  rows.push({id:'moon-sign',label:t('الوقت المنقضي ببرج القمر','Time elapsed in Moon sign')+' · '+signName(moon.sign*30),value:displayProgressPercent(elapsedPercent(+moon.enteredAt,+moon.ingressAt,at)),tone:'mx-now-moon'});
  const voc=vocDisplayProgress(+moon.enteredAt,+moon.vocStartsAt,+moon.ingressAt,at);
   rows.push({id:'moon-voc',label:voc.phase==='active'?t('تقدّم خلو المسار · فعّال','VOC progress · active'):t('التقدّم نحو خلو المسار · لم يبدأ','Progress toward VOC · not started'),value:displayProgressPercent(voc.percent),tone:'mx-now-void '+(voc.phase==='active'?'is-voc':'is-clear')});
 }catch(e){console.warn('Now Moon timing unavailable',e)}
 return '<section class="mx-now-page" data-section="now" aria-label="Now">'+nowTimeNavigation()+symbolicIndexNote()+'<div class="mx-now-list">'+
  rows.map(({id,label,value,tone})=>{
   const available=value!==null&&Number.isFinite(value);
   const percent=available?Math.max(0,Math.min(100,Math.round(value))):0,style=available?(tone??gaugeLevel(percent)):'mx-unavailable';
   const safeLabel=esc(label);
   return '<article class="metric-card mx-now-row '+style+'" data-now-gauge="'+esc(id)+'">'+
    '<div class="mx-now-head"><strong>'+safeLabel+'</strong><b>'+(available?percent+'<em>'+(id.startsWith('moon-')?'%':'/100')+'</em>':'—')+'</b></div>'+
    '<div class="meter"'+(available?' role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+percent+'"':'')+' aria-label="'+safeLabel+'"><i style="width:'+percent+'%"></i></div>'+
    '</article>';
  }).join('')+'</div></section>';
}
function goModePage(){
 const sky=liveGaugeSky(),indicators=derivedMetrics(sky.scores),go=goModes(indicators),r=data!;
 const names:Record<GoDomain,[string,string]>={work:['قرار العمل','Work decision'],social:['قرار التواصل','Social decision'],relationships:['قرار العلاقات','Relationship decision'],travel:['قرار السفر','Travel decision']};
 const gauges=todayQuickGauges(r,true);
 const timeNav=sharedModeTimeNavigation();
 const seenGoContacts=new Set<string>();
 const goCards='<section class="panel mx-go-mode-decisions">'+
  '<div class="go-grid">'+go.map(d=>{
   const memo=reviewContextGoMode(d,indicators,sky),state=memo.state;
   const advice=mxGoNarrative(d.domain,state,memo);
   const key=contextGaugeContactKey(sky,memo.sourceCategories);
   const alreadySeen=Boolean(key&&seenGoContacts.has(key));
   if(key)seenGoContacts.add(key);
   // Compact cards say what to do, once. Actual contributors and complete
   // score arithmetic remain inspectable behind one user-controlled detail.
   const context=alreadySeen?'':contextGaugeNarrative(sky,memo.sourceCategories,lang==='en');
   const basis=contextGoScoreBasis(d,indicators,sky,lang==='en');
   const qualifier=mxGoNarrative(d.domain,state,memo,true);
   const explanation=basis+(context?' '+context:'')+(qualifier?' '+qualifier:'');
   return '<div class="go-card '+state+' '+gaugeLevel(d.value)+'"><small>GO MODE</small><h3>'+t(...names[d.domain])+'</h3><strong>'+d.value+'<em>/100</em></strong><p class="go-decision">'+esc(advice)+'</p>'+
    '<details class="go-evidence"><summary>'+t('سبب الدرجة','Why this score')+'</summary><p>'+esc(explanation)+'</p></details></div>'
  }).join('')+'</div>'+
  '</section>';
 const allIndicators='<section class="panel mx-go-mode-indicators"><div class="metrics-grid">'+
  indicators.map(m=>indicatorGaugeCard(m)).join('')+
  '</div></section>';
 return '<div class="mx-go-mode-page" data-section="go">'+timeNav+symbolicIndexNote()+gauges+goCards+renderGoLifeGauges(sky.scores,categories)+allIndicators+liveAsteroidContacts()+'</div>';
}
/** Simple glyphs that correspond to the exact travel domains and keep the
 * same single-icon layout as the four quick Go Mode gauges. */
function travelSymbol(id:string){
 const icons:Record<string,string>={
  dating:'♥',newpeople:'✦',social:'☷',attraction:'✧',romance:'♡',chemistry:'◇',
  sexuality:'♥',desire:'✧',nightlife:'☾',travel:'✈',risk:'⚑',sleep:'◔'
 };
 return icons[id]??'✦';
}
/** Travel Mode is a concise Philippines-focused selection of the same live
 * twelve calculated indicators, not a new probability model. */
function travelLocationPanel(){
 const z=travelObserver(),city=z?(travelLocation.kind==='birth'?t('مدينة الميلاد','Birth city')+' · '+placeCityLabel(z.name):z.name):t('اختار موقع','Choose a location');
 const format=(angle:number|null)=>angle===null||!Number.isFinite(angle)?'—':signName(angle)+' '+degreesInSign(angle,2)+'°';
 let angles='ASC — · MC —';
 if(z)try{const c=chart(selected,{...active,lat:z.lat,lon:z.lon,known:true},false,true);angles='ASC '+format(c.asc)+' · MC '+format(c.mc)}catch{}
 return '<section class="panel mx-travel-location"><div class="section-title"><h2>'+t('توقيت وموقع الرصد','Travel time & observer location')+'</h2></div>'+
  '<details id="mx-travel-picker" class="mx-travel-picker"><summary aria-label="'+t('اختيار موقع الرصد','Choose observer location')+'"><span class="mx-location-summary-text">'+esc(city)+'</span><span class="mx-location-chevron" aria-hidden="true"></span></summary>'+
  '<div class="mx-location-popup"><form id="mx-travel-search" class="mx-location-search"><input type="search" id="mx-travel-query" aria-label="'+t('ابحث عن أي مكان بالعالم','Search any location worldwide')+'" placeholder="'+t('ابحث عن مدينة، منطقة، شارع…','Search a city, area, street…')+'" autocomplete="off" maxlength="80"><button type="submit" class="secondary">'+t('بحث','Search')+'</button></form>'+
  '<div id="mx-travel-results" class="mx-location-results" aria-live="polite"></div>'+
  '<button type="button" id="mx-travel-birth" class="mx-location-action">'+t('مدينة الميلاد','Birth city')+(travelLocation.kind==='birth'?' <span>✓</span>':'')+'</button>'+
  '<button type="button" id="mx-travel-device" class="mx-location-action">'+t('استخدم موقعي الحالي','Use my current location')+' <span>⌖</span></button>'+
  '<details class="mx-coordinate-panel"><summary>'+t('موقع غير موجود؟ أدخل الإحداثيات','Unlisted location? Enter coordinates')+'</summary><form id="mx-travel-coordinates">'+
  '<input name="name" maxlength="120" placeholder="'+t('اسم الموقع (اختياري)','Location name (optional)')+'" aria-label="'+t('اسم الموقع','Location name')+'">'+
  '<div class="mx-coordinate-grid"><label>'+t('خط العرض','Latitude')+'<input name="observer-lat" type="number" required step="any" min="-90" max="90" dir="ltr" placeholder="−90 … 90"></label><label>'+t('خط الطول','Longitude')+'<input name="observer-lon" type="number" required step="any" min="-180" max="180" dir="ltr" placeholder="−180 … 180"></label></div>'+
  '<label>'+t('المنطقة الزمنية','Time zone')+'<select name="zone"><option value="auto">'+t('تلقائي من الإحداثيات','Automatic from coordinates')+'</option></select></label><button type="submit" class="primary">'+t('اختيار الموقع','Select location')+'</button></form></details>'+
  '<div id="mx-travel-status" role="status" class="subtle"></div></div></details>'+
  (z?'<article class="mx-travel-city mx-travel-selected"><strong>'+esc(z.name)+'</strong><time datetime="'+selected.toISOString()+'">'+esc(dateText(selected,{timeStyle:'short',dateStyle:'medium',timeZone:z.zone}))+'</time><small>'+esc(z.zone)+' · <bdi>'+coordinateLabel(z.lat,z.lon)+'</bdi></small><small>'+esc(angles)+'</small></article>':'')+'</section>';
}
function travelModePage(){
 const calculated=derivedMetrics(liveGaugeSky().scores),groups=travelMetricsByGroup(calculated);
 const seenTravelContacts=new Set<string>();
 const sections=groups.map(group=>
  '<section class="panel mx-travel-group" data-travel-group="'+group.id+'">'+
  (group.id==='social'?'':'<div class="section-title"><h2>'+t(group.titleAr,group.titleEn)+'</h2>'+tag(group.rows.length+' '+t('مؤشرات','indicators'))+'</div>')+
  (group.id==='movement'?'<p class="mx-travel-score-direction">'+t('هنا كلما تعلى الدرجة، التوقيت يطلع أنسب بالقراءة. وإذا تريد تعرف وضع الطريق أو الجو، شيّك عليه قبل ما تطلع.','Every score: higher is more favorable, lower is less favorable; red does not predict actual danger.')+'</p>':'')+
  '<div class="mx-focus-metrics mx-travel-grid">'+group.rows.map(({id,metric})=>quickGaugeCard(metric,travelSymbol(id),undefined,id,seenTravelContacts)).join('')+'</div></section>'
 ).join('');
 return '<div class="mx-travel-mode-page mx-quick-gauges" data-section="travelmode">'+
  travelLocationPanel()+sharedModeTimeNavigation()+symbolicIndexNote()+sections+liveAsteroidContacts(5)+
  '</div>';
}
/** Calculate only the six requested bodies from valid Swiss SE1 files,
 * using the same time coordinate as the sky wheel; no approximate placeholders.
 */
function featuredSkyPositions(at:Date){
 if(!mountedAsteroidCount())return [];
 try{return namedAsteroidPositions(asteroidSwissRuntime(),at,featuredSkyAsteroidNumbers)}
 catch(e){console.warn('Live featured asteroid position unavailable',e);return []}
}
/** Compact, ordered, collision-free label rail for the six numbered bodies.
 * The matching 1–6 markers are anchored on the wheel at real longitudes.
 * Keep a stable wrapper so the existing five-second SVG ticker updates text in place.
 */
/** Six compact, ordered, collision-free asteroid chips, shared by the
 * small Today view and enlarged wheel; reconciled on each sky refresh. */
function featuredSkyLegend(at:Date){
 const positions=new Map(featuredSkyPositions(at).map(p=>[p.id,p]));
 return '<div class="mx-sky-asteroid-legend" role="list" aria-label="'+t('الكويكبات الستة ومواقعها','Six asteroids and actual positions')+'">'+
  featuredSkyAsteroidNumbers.map((number,index)=>{
   const asteroid=namedAsteroids.find(a=>a.number===number)!;
   const p=positions.get(asteroid.name);
   const degree=p?signName(p.longitude)+' · '+degreesInSign(p.longitude,1)+'°':featuredSkyLoading||asteroidLoading?t('دا نحسب الموقع…','Calculating position…'):t('الموقع مو متاح','Position unavailable');
   const gauge=p?remainingAsteroidSignGauge(p.longitude,p.speed):null;
   const meter=gauge
    ?'<div class="mx-sky-asteroid-gauge-meta"><strong class="'+gauge.tone+'">'+gauge.percent+'%</strong></div>'+
     '<div class="mx-sky-asteroid-gauge-track" role="progressbar" aria-label="'+esc(asteroid.name+' · '+t('النسبة الباقية من درجات البرج باتجاه الحركة','Share of sign degrees remaining in the direction of motion'))+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+gauge.percent+'"><i class="mx-sky-asteroid-gauge-fill '+gauge.tone+'" style="width:'+gauge.percent+'%"></i></div>'
    :'<div class="mx-sky-asteroid-gauge-meta"><strong>—</strong></div>'+
     '<div class="mx-sky-asteroid-gauge-track is-pending" aria-hidden="true"></div>';
   return '<div class="mx-sky-asteroid-chip'+(p?'':' mx-pending')+'" role="listitem" data-legend-asteroid="'+esc(asteroid.name)+'">'+
    '<div class="mx-sky-asteroid-top"><span class="mx-sky-asteroid-index" aria-hidden="true">'+(index+1)+'</span>'+
    '<span class="mx-sky-asteroid-info"><span class="mx-sky-asteroid-name"><b>'+esc(asteroid.name)+'</b>'+(p&&p.speed<0?'<span class="mx-sky-asteroid-retrograde" role="img" aria-label="'+t('متراجع','Retrograde')+'" title="'+t('متراجع','Retrograde')+'">↶</span>':'')+'</span><small dir="auto">'+esc(degree)+'</small></span></div>'+
    meter+'</div>';
  }).join('')+'</div>';
}
async function activateFeaturedSkyAsteroids(){
 if(!ready||featuredSkyLoading||featuredSkyAttempted||Date.now()<featuredSkyRetryAt)return;
 featuredSkyAttempted=true;
 featuredSkyLoading=true;
 try{
  const result=await loadNamedAsteroids(asteroidSwissRuntime(),undefined,undefined,featuredSkyAsteroidNumbers);
  if(result.failed.length){
   console.warn('Some numbered asteroid ephemerides are unavailable',result.failed);
   featuredSkyAttempted=false;
   featuredSkyRetryAt=Date.now()+60000;
  }
 }catch(e){
  console.warn('Featured sky asteroid loading failed',e);
  featuredSkyAttempted=false;
  featuredSkyRetryAt=Date.now()+60000;
 }
 finally{
  featuredSkyLoading=false;
  // Refresh SVGs in place; preserve the enlarged modal, clock and scroll.
  if(screen==='today'){
   if(liveTimePinned){
    const chips=featuredSkyLegend(selected);
    for(const el of root.querySelectorAll<HTMLElement>('.mx-sky-asteroid-legend'))reconcileLiveHTML(el,chips);
    const sky=data?.current;
    if(sky){
     const graphic=wheel(sky,undefined,featuredSkyPositions(sky.date));
     for(const el of root.querySelectorAll<SVGElement>('.mx-today-sky svg.chart-wheel, #detail[open] .mx-expanded-wheel svg.chart-wheel'))reconcileLiveHTML(el,graphic);
    }
   }else updateLiveSkyWheel(Date.now());
  }
 }
}
async function refreshAsteroidEphemerides(){
 if(asteroidLoading)return;
 asteroidAutoAttempted=true;asteroidLoading=true;asteroidFailures=[];
 asteroidProgress=t('جار حساب المواقع من ملفات Swiss…','Calculating positions from Swiss ephemeris files…');
 const status=root.querySelector('#asteroid-progress');if(status)status.textContent=asteroidProgress;
 const button=root.querySelector<HTMLButtonElement>('#load-named-asteroids');
 if(button){button.disabled=true;button.textContent=t('جار تحميل الحسابات…','Calculating…')}
 try{
  const result=await loadNamedAsteroids(asteroidSwissRuntime(),progress=>{
   asteroidProgress=progress.ready+' / '+progress.total+' '+t('مواضع جاهزة','ready')+' · '+progress.failed+' '+t('فشلت','failed');
   const node=root.querySelector('#asteroid-progress');if(node)node.textContent=asteroidProgress;
  });
  asteroidFailures=result.failed;
  asteroidProgress=result.ready+' / '+namedAsteroids.length+' '+t('مواقع محمّلة ومفحوصة','verified positions')+(result.failed.length?' · '+result.failed.length+' '+t('غير متاحة','unavailable'):'');
 }catch(e){asteroidProgress=t('فشل تحميل المواقع: ','Position loading failed: ')+String(e)}
 finally{asteroidLoading=false;render()}
}
function asteroidsPage(){
 const count=mountedAsteroidCount(),positions=count?namedAsteroidPositions(asteroidSwissRuntime(),selected):[];
 const map=new Map(positions.map(p=>[p.id,p]));
 const filtered=asteroidCategory==='all'?namedAsteroids:namedAsteroids.filter(a=>a.areas.includes(asteroidCategory as Category));
 const contacts=positions.length?namedAsteroidContacts(positions,targets(data!.natal).filter(p=>active.known||!['Moon','Ascendant','MC'].includes(p.id)),selected):[];
 const activated=new Map<string,typeof contacts[number]>();
 for(const contact of contacts)if(!activated.has(contact.transit.id))activated.set(contact.transit.id,contact);
 return '<div class="section-title"><div><span class="eyebrow">MX ASTRO · ASTEROID STORIES</span><h2>'+t('الكويكبات: شنو تعني إلك؟','Asteroids: what do these themes mean?')+'</h2></div></div>'+
 '<section class="panel asteroid-intro"><h2>'+t('تفسير مختلف لكل كويكب','A unique reading for every asteroid')+'</h2><p>'+t('الموقع والدرجة والحركة محسوبة للوقت المختار. إذا أكو اتصال قريب ويا خارطتك نعرضه بالزاوية والفارق، وإذا ماكو نوضح هذا بدون اختراع تأثير شخصي.','Positions, degrees and motion are calculated for the selected time. Close natal contacts show the angle and orb; without one, no personal effect is invented.')+'</p><div class="button-row"><button class="primary" id="load-named-asteroids" '+(asteroidLoading?'disabled':'')+'>'+(asteroidLoading?t('جار تحميل الحسابات…','Loading calculations…'):count===56?t('حدّث حسابات الكويكبات','Refresh asteroid calculations'):t('فعّل حساباتي للكويكبات الـ56','Calculate my 56 asteroid positions'))+'</button><button class="secondary" data-go="time">'+t('غيّر وقت القراءة','Change reading time')+'</button></div><small id="asteroid-progress" role="status">'+(asteroidProgress?esc(asteroidProgress):count+' / 56 '+t('مواقع فلكية متاحة للحساب','ephemerides currently loaded'))+'</small>'+(asteroidFailures.length?'<details><summary>'+t('بعض البيانات غير متاحة؛ شوف التفاصيل','Some data is unavailable; see details')+'</summary>'+asteroidFailures.map(x=>'<p>'+esc(x.name)+': '+esc(x.reason)+'</p>').join('')+'</details>':'')+'</section>'+
 '<section class="panel"><div class="section-title"><h2>'+t('مواقع الكويكبات واتصالاتها ويا خارطتك','Asteroid positions and natal contacts')+'</h2><label class="heat-label">'+t('اختار المجال','Filter by theme')+' <select id="asteroid-category"><option value="all">'+t('الكل','All')+'</option>'+categories.map(c=>'<option value="'+c+'" '+(asteroidCategory===c?'selected':'')+'>'+cat(c)+'</option>').join('')+'</select></label></div><div class="asteroids-grid reading-asteroids">'+filtered.map(a=>{const point=map.get(a.name),near=activated.get(a.name),r=currentAsteroidReading(a,point,near,lang==='en');return '<article class="asteroid-item meaning-card'+(featuredSkyAsteroidNumbers.some(number=>number===a.number)?' mx-featured-asteroid-card':'')+'"><div class="meaning-head"><h3>'+esc(a.name)+'</h3>'+(point?'<small class="asteroid-position">'+signName(point.longitude)+' · '+degreesInSign(point.longitude,2)+'°</small>':'')+'</div>'+(near&&r.action?'<p class="advice-action">'+esc(r.action)+'</p>':'')+(near?'<p class="mx-asteroid-evidence">'+esc(r.emphasis)+'</p>':point?'<p class="asteroid-contact-muted">'+t('ماكو اتصال قريب ويا خارطتك','No close natal aspect')+'</p>':'<p class="asteroid-contact-muted">'+t('بانتظار حساب الموقع','Awaiting position calculation')+'</p>')+(point?'<details><summary>'+t('الموضع المحسوب','Actual ephemeris position')+'</summary><small>MPC '+a.number+' · '+signName(point.longitude)+' · '+degreesInSign(point.longitude,3)+'°</small></details>':'')+'</article>'}).join('')+'</div></section>'+
 (contacts.length?'<details class="panel asteroid-technical"><summary>'+t('الاتصالات المحسوبة مع خارطة الميلاد (للتدقيق فقط)','Calculated natal aspects (advanced details)')+' · '+contacts.length+'</summary><div class="eclipse-contacts">'+contacts.slice(0,60).map(e=>'<span><b>'+esc(e.transit.id)+' → '+esc(planet(e.natal.id))+'</b> '+aspect(e.angle)+' · '+e.orb.toFixed(2)+'°</span>').join('')+'</div></details>':'');
}
const eclipseCountryNames=new Map<string,string>();
const eclipseCountryPending=new Set<string>();
/** Look up a land country for the greatest-solar-eclipse point. No country is invented for ocean points. */
function refreshEclipseCountryNames(){
 if(screen!=='eclipses')return;
 root.querySelectorAll<HTMLElement>('[data-eclipse-geo]').forEach(node=>{
  const coords=node.dataset.eclipseGeo!,parts=coords.split(',').map(Number);
  if(parts.length!==2||!parts.every(Number.isFinite))return;
  const key=(lang==='ar'?'ar':'en')+':'+coords;
  const cached=eclipseCountryNames.get(key);
  if(cached!==undefined){if(cached)node.textContent=cached;return}
  if(eclipseCountryPending.has(key))return;
  eclipseCountryPending.add(key);
  const url='https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=3&addressdetails=1&lat='+encodeURIComponent(parts[0])+'&lon='+encodeURIComponent(parts[1])+'&accept-language='+(lang==='ar'?'ar':'en');
  fetch(url,{signal:AbortSignal.timeout(9000)}).then(r=>r.ok?r.json():null).then(result=>{
   const address=result?.address;
   const country=typeof address?.country==='string'?address.country:typeof address?.ocean==='string'?address.ocean:typeof address?.sea==='string'?address.sea:'';
   // Cache empty / ocean and failed responses too: never flood a public geocoder.
   eclipseCountryNames.set(key,country);
   if(country)root.querySelectorAll<HTMLElement>('[data-eclipse-geo]').forEach(el=>{if(el.dataset.eclipseGeo===coords)el.textContent=country});
  }).catch(()=>{eclipseCountryNames.set(key,'')}).finally(()=>{eclipseCountryPending.delete(key)});
 });
}
function eclipsesPage(){
 try{
  const reference=liveTimePinned?+selected:Date.now();
  const eclipses=getRealEclipses(reference);
  const kind=(e:ConfirmedEclipse)=>e.kind==='solar'?t('كسوف الشمس','Solar eclipse'):t('خسوف القمر','Lunar eclipse');
  const subtype=(e:ConfirmedEclipse)=>({total:t('كلي','Total'),annular:t('حلقي','Annular'),hybrid:t('هجين','Hybrid'),partial:t('جزئي','Partial'),penumbral:t('شبه الظل','Penumbral'),unknown:t('غير محدد','Unclassified')} as Record<string,string>)[e.type];
  const time=(at:Date)=>dateText(at,{weekday:'short',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
  const stage=(label:string,at:Date|null)=>'<div class="eclipse-stage '+(at?'':'not-available')+'"><small>'+label+'</small>'+(at?'<time datetime="'+at.toISOString()+'">'+time(at)+'</time>':'<span>—</span>')+'</div>';
  const countdown=(e:ConfirmedEclipse)=>{
   const parts=eclipseCountdownParts(reference,+e.maximum);
   const fields=([['months',t('شهر','MONTHS')],['days',t('يوم','DAYS')],['hours',t('ساعة','HOURS')],['minutes',t('دقيقة','MINUTES')],['seconds',t('ثانية','SECONDS')]] as const);
   return '<div class="eclipse-countdown" data-eclipse-to="'+(+e.maximum)+'" role="timer" aria-label="'+(reference>=+e.maximum?t('وصلت الذروة','Maximum reached'):t('المتبقي حتى ذروة الكسوف أو الخسوف','Time until eclipse maximum'))+'"><div class="eclipse-countdown-heading"><span class="eclipse-countdown-dot" aria-hidden="true"></span><span data-eclipse-countdown-label>'+(reference>=+e.maximum?t('الذروة صارت','MAXIMUM REACHED'):t('المتبقي حتى الذروة','COUNTDOWN TO MAXIMUM'))+'</span></div><div class="eclipse-countdown-grid">'+fields.map(([unit,label])=>'<div class="eclipse-countdown-unit"><span class="eclipse-countdown-number" data-eclipse-unit="'+unit+'">'+String(parts[unit]).padStart(2,'0')+'</span><small>'+label+'</small></div>').join('')+'</div></div>';
  };
  return (liveTimePinned?'<p class="panel">'+t('دا تشوف الأحداث من الوقت اللي اخترته.','Events are shown from your selected time.')+' <button type="button" class="text-button" data-now>'+t('ارجع لهسّه','Return to now')+'</button></p>':'')+'<div class="confirmed-eclipses eclipse-premium-grid">'+eclipses.map((e,i)=>{
    const solar=e.kind==='solar';
    const eclipseStory=solar?
      e.type==='annular'?t('بهالكسوف الحلقي، القمر يغطي وسط الشمس وتبقى حلقة ضوئية بالمناطق اللي تشوفه حلقي. إذا تفكر ببداية جديدة، شنو أول خطوة بسيطة تگدر تسويها؟ وإذا تشوف الكسوف، استخدم نظارات كسوف معتمدة.','Annular eclipse: the Moon leaves a bright ring around the Sun. Symbolically review a new direction with a small practical step, not a major decision. Use certified solar viewers.'):
      e.type==='total'?t('بهالكسوف الكلي، القمر يغطي الشمس لفترة قصيرة بالمناطق الواقعة بمسار الكلية. إذا عندك شي جديد ببالك، خذ لحظة ورتّب أولوياتك. واتبع إرشادات حماية العين عند مشاهدة الكسوف.','Total eclipse: the Moon briefly covers the Sun where visible. Symbolically review your priorities without predicting life changes. Follow eclipse eye-safety instructions.'):
      e.type==='hybrid'?t('هذا كسوف هجين. يبين كلي بمناطق وحلقي بمناطق ثانية على مساره. إذا تشوفه، اتبع إرشادات حماية العين للمنطقة اللي أنت بيها.','A hybrid eclipse appears total along some parts of its path and annular along others. Follow local eclipse eye-safety guidance.'):
      t('القمر يمر بين الأرض والشمس، وتختلف رؤيته حسب موقعك. عندك خطة مشغلتك؟ ارجع لتفاصيلها وشوف الخطوة اللي تگدر ترتّبها هسّه. إذا تشوف الكسوف، استخدم نظارات كسوف معتمدة.','The Moon passes between Earth and the Sun. Visibility varies by location. Use certified solar viewers.'):
      e.type==='penumbral'?t('القمر يمرّ بمنطقة شبه ظل الأرض، ولهذا التغيّر بضوئه ممكن يكون خفيف. إذا أكو كلام بقى مبهم بينك وبين أحد، سؤال هادئ يگدر يوضّح السالفة.','Penumbral lunar eclipse: the Moon crosses Earth’s faint outer shadow. Symbolically clarify a misunderstanding rather than assuming intent.'):
      e.type==='total'?t('القمر يدخل ظل الأرض، وممكن تشوفه بلون نحاسي بمناطق الرؤية. إذا موقف شاغل بالك، خذ وقتك تعرف شنو حاسّ وشنو تحتاج توضّحه.','Total lunar eclipse: the Moon enters Earth’s shadow and may appear copper-colored. Symbolically review a feeling or boundary, not predict relationships.'):
      t('القمر يمرّ بظل الأرض. إذا عندك موضوع مأجّله، فكّر شنو تحب تكول عنه واختار وقت ترتاح تحچي بيه.','Lunar eclipse: the Moon enters Earth’s shadow. Symbolically revisit a postponed emotional issue without predicting the outcome of a relationship.');
    const status=eclipseEventPhase(e,reference),bounds=eclipseEventBounds(e);
    const place=solar
     ?e.globalCoordinates
      ?'<div class="eclipse-geography"><span>'+t('موقع أعظم الكسوف عالمياً','Greatest global solar eclipse point')+'</span><strong data-eclipse-geo="'+e.globalCoordinates.lat.toFixed(4)+','+e.globalCoordinates.lon.toFixed(4)+'">'+e.globalCoordinates.lat.toFixed(2)+'°, '+e.globalCoordinates.lon.toFixed(2)+'°</strong><small>'+t('الدولة إذا كانت نقطة الذروة على اليابسة؛ وقد تكون فوق البحر','Country if the maximum falls on land; it may be over the ocean')+'</small></div>'
      :'<div class="eclipse-geography"><span>'+t('موقع أعظم الكسوف','Greatest-eclipse location')+'</span><strong>'+t('الموقع غير متاح حسابياً','Location is unavailable')+'</strong></div>'
     :(()=>{
      const moon=sunMoonState(e.maximum);
      const countries=lunarViewingCountries(e.maximum,moon.moonLongitude,moon.moonLatitude);
      return '<div class="eclipse-geography"><span>'+t('دول يكون القمر مرتفعاً فيها وقت الذروة','Sample countries with high Moon elevation at maximum')+'</span><strong>'+esc(countries.map(c=>lang==='ar'?c.ar:c.en).join(' · ')||t('مناطق الرؤية غير متاحة','Viewing regions unavailable'))+'</strong><small>'+t('الرؤية تمتد إلى بلدان أكثر؛ مو دولة واحدة فقط، وتعتمد على الجو والأفق','The eclipse spans more countries; visibility also depends on weather and horizon')+'</small></div>';
     })();
    return '<section class="panel eclipse-premium '+(solar?'eclipse-solar':'eclipse-lunar')+' eclipse-'+status+'" data-eclipse-start="'+bounds.start+'" data-eclipse-end="'+bounds.end+'"><div class="eclipse-premium-head"><div class="eclipse-icon-art '+(solar?'sun':'moon')+'">'+(solar?'<svg viewBox="0 0 80 80"><defs><radialGradient id="sunflare"><stop stop-color="#ffdba1"/><stop offset="1" stop-color="#bc773c"/></radialGradient></defs><circle cx="40" cy="40" r="29" fill="url(#sunflare)" opacity=".2"/><circle cx="40" cy="40" r="18" fill="#f3be74"/><circle cx="44" cy="38" r="17" fill="#1e2239"/></svg>':'<svg viewBox="0 0 80 80"><defs><linearGradient id="moonshade"><stop stop-color="#d7c2fa"/><stop offset="1" stop-color="#7460a8"/></linearGradient></defs><circle cx="40" cy="40" r="24" fill="url(#moonshade)"/><circle cx="47" cy="37" r="23" fill="#181f39" opacity=".7"/></svg>')+'</div><div><span class="eyebrow">'+(solar?'SOLAR ECLIPSE':'LUNAR ECLIPSE')+'</span><h2>'+kind(e)+'</h2></div><span class="eclipse-type">'+subtype(e)+'</span></div>'+place+'<div class="eclipse-maximum"><span>'+t('وقت الذروة','GLOBAL MAXIMUM')+'</span><time datetime="'+e.maximum.toISOString()+'">'+time(e.maximum)+'</time><small>'+esc(timezoneCityLabel(active.zone))+'</small></div>'+countdown(e)+'<div class="eclipse-live-countdown" data-eclipse-end-timer="'+bounds.end+'" aria-hidden="'+(status==='live'?'false':'true')+'" role="timer" aria-label="'+t('الوقت الباقي لنهاية الحدث','Time until the eclipse ends')+'"><div class="eclipse-live-title">'+(liveTimePinned?t('الحدث مستمر بالوقت المختار · الباقي للنهاية','In progress at the selected time · time until end'):t('الحدث جارٍ الآن · الوقت المتبقي للنهاية','LIVE ECLIPSE · TIME UNTIL END'))+'</div><div class="eclipse-live-grid">'+([['hours',t('ساعة','HOURS')],['minutes',t('دقيقة','MINUTES')],['seconds',t('ثانية','SECONDS')]] as const).map(([unit,label])=>'<div class="eclipse-live-unit"><span data-live-unit="'+unit+'">00</span><small>'+label+'</small></div>').join('')+'</div></div>'+ '<p class="eclipse-narrative">'+eclipseStory+'</p><details class="eclipse-steps"><summary>'+t('أوقات بداية ونهاية المراحل','Start and end of eclipse phases')+' ▿</summary><div class="eclipse-phase-grid">'+stage(t('بداية الحدث','First contact'),e.contacts.first)+stage(t('بداية المرحلة الوسطى','Second contact'),e.contacts.second)+stage(t('نهاية المرحلة الوسطى','Third contact'),e.contacts.third)+stage(t('نهاية الحدث','Last contact'),e.contacts.fourth)+'</div></details><button class="secondary eclipse-open-time" data-eclipse-at="'+(+e.maximum)+'">'+t('افتح الذروة في آلة الزمن','Explore this moment in Time Machine')+' →</button></section>'
   }).join('')+'</div>'+
   '<div class="eclipse-actions"><button id="check-local-eclipses" class="secondary">'+t('تحقق من رؤية المدينة المحفوظة','Check visibility from saved city')+'</button></div>'+
   '<details class="panel eclipse-secondary"><summary>'+t('الفحص الأولي للمحاق والبدر وقرب العقدة','Preliminary new/full Moon node scan')+'</summary>'+lunarPhaseScreen()+'</details>';
 }catch(e){return '<section class="panel"><h2>'+t('تعذر حساب الكسوف والخسوف','Eclipse calculation unavailable')+'</h2><p class="alert">'+esc(String(e))+'</p></section>'}
}
function lunarPhaseScreen(){
 try{
  const items=getLunations(),near=items.filter(x=>x.nearNode);
  return `<div class="section-title"><div><span class="eyebrow">LUNATION ROOT SCAN · 90 DAYS</span><h2>${t('المحاق والبدر وفحص مواسم الكسوف','New & full Moon: eclipse-season screening')}</h2></div>${tag(t('حساب أولي فقط','Preliminary screening'),'violet')}</div><section class="panel"><h2>${t('شنو يحسب المحرك؟','What the engine calculates')}</h2><p>${t('يحسب وقت اقتران الشمس والقمر (المحاق) أو مقابلتهما (البدر) من Swiss Ephemeris، ويفحص عرض القمر الكسوفي وقتها. إذا العرض 2° أو أقل نعلّم الموعد قريب من مستوى العقدة، مو نؤكد حدوث كسوف أو خسوف.','Computes geocentric tropical Sun–Moon conjunction (new Moon) and opposition (full Moon) from Swiss Ephemeris, then samples lunar ecliptic latitude. Values within ±2° are flagged as near-node lunations, NOT confirmed eclipses.')}</p><p class="subtle">${t('هاي معلومات عن المحاق والبدر وقرب العقدة فقط، مستقلة عن حساب الكسوف المؤكد المعروض فوق.','This is only phase and node-proximity screening, separate from the verified eclipse calculations above.')}</p><div class="receipt">${tag(items.length+' '+t('اقترانات ومقابلات','lunations'))}${tag(near.length+' '+t('قريبة من العقدة للفحص','near-node candidates'))}</div></section><section class="panel"><h2>${t('التواريخ القادمة خلال 90 يوم','Upcoming 90-day phase events')}</h2><div class="lunation-events">${items.length?items.map(e=>`<div class="lunation-item"><div><b>${e.phase==='new'?t('☀ محاق · اقتران','☀ New Moon · conjunction'):t('☾ بدر · مقابلة','☾ Full Moon · opposition')}</b><p>${dateText(e.at)}</p><small>${t('عرض القمر الكسوفي','Moon ecliptic latitude')}: ${e.moonLatitude.toFixed(3)}° · ${e.nearNode?t('قريب من العقدة (ليس كسوفاً مؤكداً)','Near node (NOT a confirmed eclipse)'):t('بعيد نسبياً عن العقدة','Not near node by this screening')}</small></div><button class="secondary" data-lunation-at="${+e.at}">${t('افتح اللحظة','Inspect moment')} ↗</button></div>`).join(''):`<p>${t('لا توجد لحظات محاق أو بدر ضمن النافذة المختارة.','No new/full Moon roots found in the selected window.')}</p>`}</div></section>`;
 }catch(e){return `<section class="panel"><h2>${t('تعذر فحص المحاق والبدر','Lunation scan unavailable')}</h2><p class="alert">${esc(String(e))}</p></section>`}
}

/** Today is in the active profile's time zone, not UTC or the PC's arbitrary locale. */
function astroCalendarToday(){
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:active.zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const number=(type:string)=>parts.find(p=>p.type===type)?.value??'';
 return number('year')+'-'+number('month')+'-'+number('day');
}
function initializeAstroCalendar(){
 const today=astroCalendarToday(),version=JSON.stringify([active,today]);
 if(version===calendarVersion)return;
 calendarVersion=version;calendarAnchor=today;calendarDays=astroCalendarFullMonths(today);
 calendarSnapshots.clear();calendarFailures.clear();calendarNatal=null;calendarCursor=0;calendarGeneration++;calendarRunning=false;calendarSelected=today;
}
function calendarColorLabel(color:AstroCalendarRating['color']){
 return color==='green'?t('مرتفع · 71–99','High · 71–99'):color==='yellow'?t('متوسط · 30–70','Moderate · 30–70'):t('منخفض · 1–29','Low · 1–29');
}
function astroCalendarPage(){
 initializeAstroCalendar();
 const months=new Map<string,AstroCalendarDay[]>();
 for(const day of calendarDays){const items=months.get(day.monthKey)??[];items.push(day);months.set(day.monthKey,items)}
 const weekdays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
 const groups=[...months.entries()].map(([key,days])=>{
  const initial=days[0],title=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',month:'long',year:'numeric',numberingSystem:'latn'}).format(new Date(Date.UTC(initial.year,initial.month-1,1)));
  // Every date gets a fixed grid-column and grid-row, independent of Arabic RTL.
  return '<section class="astro-cal-month panel" dir="ltr" style="direction:ltr!important"><div class="astro-cal-month-head"><span>✦</span><h3>'+esc(title)+'</h3><small>'+String(initial.month).padStart(2,'0')+'/'+initial.year+'</small></div><div class="astro-cal-weekdays" dir="ltr" style="direction:ltr!important">'+weekdays.map(x=>'<span>'+x+'</span>').join('')+'</div><div class="astro-cal-days" dir="ltr" style="direction:ltr!important;grid-auto-flow:row">'+days.map((d,dayIndex)=>{
   const v=calendarSnapshots.get(d.iso),usable=!!v&&v.considered>0,color=usable?v!.color:v?'unavailable':calendarFailures.has(d.iso)?'unavailable':'pending',selected=d.iso===calendarSelected,today=d.iso===calendarAnchor;
   const text=usable?calendarColorLabel(v!.color):v?t('لا توجد اتصالات محسوبة كافية','Insufficient calculated contacts'):calendarFailures.has(d.iso)?t('حساب غير متاح','Calculation unavailable'):t('قيد الحساب','Calculating');
   const position=astroCalendarGridPosition(initial.weekday,dayIndex);
   return '<button class="astro-cal-day astro-'+color+(selected?' is-selected':'')+(today?' is-today':'')+'" type="button" data-calendar-date="'+d.iso+'" aria-pressed="'+(selected?'true':'false')+'" style="grid-column:'+position.column+';grid-row:'+position.row+';direction:ltr" aria-label="'+d.iso+' · '+text+(usable?' · '+v!.value+'/100':'')+' · '+t('افتح بآلة الزمن','Open in Time Machine')+'" title="'+t('افتح بآلة الزمن','Open in Time Machine')+' · '+text+'"><span class="astro-cal-number">'+d.day+'</span><small class="astro-cal-index">'+(usable?v!.value:'·')+'</small></button>'
  }).join('')+'</div></section>';
 }).join('');
 return '<p class="subtle astro-calendar-method">'+t('درجة اليوم ملخّص حسابات ٤ صباحاً و١٢ ظهراً و٨ مساءً بتوقيت ملفك. الضغط على اليوم يفتح قراءة الظهر، وممكن درجتها تختلف.','Each daily score summarizes 04:00, 12:00 and 20:00 in your profile time zone. Opening a day shows the noon reading, which can have a different score.')+'</p><div class="astro-cal-months" dir="ltr" style="direction:ltr!important;grid-auto-flow:row">'+groups+'</div>';
}
/** Incrementally calculate three verified local-time checkpoints per day. DOM cells are patched
 * in place, so chart navigation, scrolling and month positions are not reset. */
function calendarTargetDays():number{return calendarDays.length;}
function startCalendarWork(){
 if(calendarRunning||!ready||screen!=='calendar'||!calendarDays.length||calendarCursor>=calendarTargetDays())return;
 calendarRunning=true;
 const generation=calendarGeneration;
 const tick=()=>{
  if(generation!==calendarGeneration)return;
  if(screen!=='calendar'||document.visibilityState==='hidden'){calendarRunning=false;return}
  const limit=Math.min(calendarTargetDays(),calendarCursor+2);
  for(;calendarCursor<limit;calendarCursor++){
   const day=calendarDays[calendarCursor];
   try{
    const at=zonedInstant(day.iso+'T12:00',active.zone);
    const natal=calendarNatal??(calendarNatal=chart(birthInstant(active),active));
    const samples=CALENDAR_SAMPLE_HOURS.map(hour=>{
     const label=day.iso+'T'+String(hour).padStart(2,'0')+':00';
     const sampledAt=hour===12?at:zonedInstant(label,active.zone);
     if(localValue(sampledAt,active.zone).slice(0,16)!==label)throw Error('Local astronomical sample differs from expected time: '+label);
     const current=chart(sampledAt,active,false,false);
     return {hour,evidence:calendarMomentEvidence(current,natal,sampledAt,active.known)};
    });
    const rating=calendarDaySynthesis(samples);
    calendarSnapshots.set(day.iso,{...rating,at});
    const el=root.querySelector<HTMLButtonElement>('[data-calendar-date="'+day.iso+'"]');
    if(el){
     el.classList.remove('astro-pending');
     el.classList.add('astro-'+(rating.considered>0?rating.color:'unavailable'));
     el.setAttribute('aria-label',day.iso+' · '+(rating.considered>0?calendarColorLabel(rating.color)+' · '+rating.value+'/100 · '+t('المدى اليومي','day range')+' '+rating.minimum+'–'+rating.maximum:t('لا توجد اتصالات محسوبة كافية','Insufficient calculated contacts')));
     el.title=rating.considered>0?calendarColorLabel(rating.color)+' · '+rating.value+'/100 · '+rating.minimum+'–'+rating.maximum:t('لا توجد اتصالات محسوبة كافية','Insufficient calculated contacts');
     const index=el.querySelector('.astro-cal-index');if(index)index.textContent=rating.considered>0?String(rating.value):'·';
    }

   }catch(e){const message=String(e);calendarFailures.set(day.iso,message);const cell=root.querySelector<HTMLButtonElement>('[data-calendar-date="'+day.iso+'"]');if(cell){cell.classList.remove('astro-pending');cell.classList.add('astro-unavailable');cell.title=t('حساب غير متاح: ','Calculation unavailable: ')+message;cell.setAttribute('aria-label',day.iso+' · '+cell.title)}console.warn('Daily ephemeris unavailable',day.iso,e)}
  }
  const progress=root.querySelector('#astro-calendar-progress');
  if(progress)progress.textContent=calendarSnapshots.size+'/'+calendarTargetDays()+' '+t('محسوب فعلياً','calculated')+(calendarFailures.size?' · '+calendarFailures.size+' '+t('غير متاح','unavailable'):'');
  if(calendarCursor<calendarTargetDays())setTimeout(tick,20);
  else calendarRunning=false;
 };
 setTimeout(tick,10);
}
function bindAstroCalendar(){
 root.querySelectorAll<HTMLButtonElement>('[data-calendar-date]').forEach(button=>button.onclick=()=>{
  const iso=button.dataset.calendarDate;
  if(!iso)return;
  calendarSelected=iso;
  const at=zonedInstant(iso+'T12:00',active.zone);
  navigate('time');updateTime(at,true);
 });
}

function moonAspectNarrative(event:LunarWindow['events'][number]){
 const meaning=skyAspectExplanation('Moon',event.target,event.angle,lang==='en');
 const names:Record<string,[string,string]>={Sun:['الشمس','Sun'],Mercury:['عطارد','Mercury'],Venus:['الزهرة','Venus'],Mars:['المريخ','Mars'],Jupiter:['المشتري','Jupiter'],Saturn:['زحل','Saturn'],Uranus:['أورانوس','Uranus'],Neptune:['نبتون','Neptune'],Pluto:['بلوتو','Pluto']};
 const anglesAr:Record<number,string>={0:'اقتران',60:'تسديس',90:'تربيع',120:'تثليث',180:'مقابلة'};
 const anglesEn:Record<number,string>={0:'conjunction',60:'sextile',90:'square',120:'trine',180:'opposition'};
 const who=names[event.target]??[event.target,event.target];
 return t('القمر '+(anglesAr[event.angle]??'اتصال')+' '+who[0]+': ', 'Moon '+(anglesEn[event.angle]??'aspect')+' '+who[1]+': ')+meaning;
}
function moonMomentNarrative(window:LunarWindow){
 const future=window.events.find(e=>+e.time>+selected);
 if(window.isVoid)return t('إذا عندك شغلة بديتها، هسّه تگدر ترجع إلها وتكمّلها على راحتك. وموعدك إذا مناسبك، خليه بوقته.','Use this interval for routine tasks and reviewing details; it does not make the day bad or determine your decisions.');
 if(future){
  const suggestions:Record<string,[string,string]>={
   Sun:['التفاهم بين قرارك ومزاجك يحتاج هدوء قبل الحسم.','Keep an important decision separate from temporary mood.'],
   Mercury:['خلي رسالتك واضحة قبل ما تتفاعل ويا كلام مبهم.','Clarify an ambiguous message before reacting.'],
   Venus:['الاهتمام اللطيف يكفي؛ لا تقرأ التجاوب على كيفك.','Show care without assuming how someone feels.'],
   Mars:['فرغ التوتر بحركة أو مهمة بدل المواجهة السريعة.','Use a task to release energy rather than rushing into conflict.'],
   Jupiter:['لا تكبّر الخطة قبل ما تعرف شكد تحتاج وقت وجهد.','Check the time and energy before expanding the plan.'],
   Saturn:['رتّب مسؤولية معلقة وحدد موعد واقعي لإنجازها.','Organize one obligation and give it a realistic deadline.']
  };
  const advice=suggestions[future.target]??['حدد خطوة واحدة تگدر تراجع نتيجتها.','Choose one step you can evaluate.'];
  return t('اتصال القمر الجاي ويا '+planet(future.target)+'. '+advice[0],
    'The next Moon aspect concerns '+planet(future.target)+'. '+advice[1]);
 }
 return t('ماكو اتصال قمري رئيسي قادم ضمن هذا البرج.','No further exact major Moon aspect occurs in this sign.');
}

function moonSignLiveHtml(sign:number,r:Report):string{
 const lines=moonHumanReading(sign,r,active.known,lang);
 return lines.slice(3).map((line,i)=>'<p class="mx-moon-sign-line'+(i===1?' mx-moon-personal':'')+'"><span aria-hidden="true">'+(i===1?'✧':'◦')+'</span>'+esc(line)+'</p>').join('');
}
function updateLiveMoonSign(now:number){
 if(screen!=='lunar'||liveTimePinned||document.visibilityState==='hidden')return;
 const minute=Math.floor(now/60000);
 if(minute===moonNarrativeLastMinute)return;
 moonNarrativeLastMinute=minute;
 const at=new Date(now),r=getReport(at),moon=r.current.points.find(pt=>pt.id==='Moon');
 if(!moon)return;
 const sign=Math.floor((((moon.longitude%360)+360)%360)/30);
 const box=root.querySelector<HTMLElement>('#mx-moon-sign-reading');
 if(!box||Number(box.dataset.moonSign)!==sign){selected=at;recalculate();refreshLiveBody(now);return}
 const html=moonSignLiveHtml(sign,r);
 if(box.innerHTML!==html)box.innerHTML=html;
}

function lunarUiIcon(type:'moon'|'void'|'entered'|'next'|'voc-start'|'voc-end'){
 const paths={
  moon:'<path d="M20.5 14A8.5 8.5 0 0 1 9.7 3.2 8.5 8.5 0 1 0 20.5 14Z"/><path d="M18 3.5v5m-2.5-2.5h5" stroke-width="1.3"/>',
  void:'<circle cx="12" cy="12" r="7.4" stroke-dasharray="1.2 3.2"/><circle cx="12" cy="12" r="2.1"/>',
  entered:'<circle cx="12" cy="12" r="7.5"/><path d="m8.5 12 2.5 2.5 5-5"/>',
  next:'<circle cx="12" cy="12" r="7.5"/><path d="m9 14 5-5m-4.2 0H14v4.2"/>',
  'voc-start':'<circle cx="12" cy="12" r="7.5" stroke-dasharray="3 3"/><path d="M12 7.5v5l3 2"/>',
  'voc-end':'<path d="M5 12a7 7 0 0 1 12-4m2 4a7 7 0 0 1-12 4"/><path d="m15 5 2 3-3 1m-5 10-2-3 3-1"/>'
 };
 return '<svg class="mx-lunar-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">'+paths[type]+'</svg>';
}

/** Ring data is derived exclusively from computed Moon timing boundaries. */
function lunarGaugeMarkup(kind:'moon'|'voc',start:Date,end:Date,signStart:Date=start,vocStart:Date=start){
 const label=kind==='moon'?t('الوقت المنقضي ببرج القمر','Time elapsed in Moon sign'):t('التقدّم لحد بداية خلو المسار','Progress toward VOC');
 return '<div class="mx-lunar-gauge '+vocColorState(+vocStart,+end,+selected)+'" data-gauge-voc-start="'+(+vocStart)+'" data-lunar-gauge="'+kind+'" data-gauge-start="'+(+start)+'" data-gauge-end="'+(+end)+'" data-gauge-sign-start="'+(+signStart)+'">'+
  '<div class="mx-lunar-gauge-ring" role="progressbar" aria-label="'+esc(label)+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">'+
  '<svg viewBox="0 0 76 76" aria-hidden="true" focusable="false"><circle class="mx-lunar-gauge-track" cx="38" cy="38" r="30"/><circle class="mx-lunar-gauge-progress" cx="38" cy="38" r="30"/></svg><strong data-gauge-percent>—</strong></div>'+
  '<div class="mx-lunar-gauge-copy"><span data-gauge-label>'+label+'</span><strong data-gauge-time>—</strong></div></div>';
}
function lunarMansionMarkup(){
 try{
  const interval=currentMansionWindow(),m=interval.entry;
  const arrival=dateText(interval.exitsAt,{weekday:'short',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
  return '<section class="mx-mansion-panel" data-mansion-end="'+(+interval.exitsAt)+'" aria-label="'+t('منزلة القمر الحالية','Current lunar mansion')+'">'+
   '<div class="mx-mansion-identity">'+

    '<div class="mx-mansion-name"><h3>'+esc(t(m.arName,m.enName))+'</h3><span class="mx-mansion-english" lang="en">'+esc(m.enName)+'</span></div>'+
    '<div class="mx-mansion-transition"><span>'+t('بداية المنزلة القادمة','Next mansion begins')+'</span><time datetime="'+interval.exitsAt.toISOString()+'">'+esc(arrival)+'</time><strong class="mx-mansion-clock" data-mansion-clock>—</strong></div>'+
   '</div>'+
   '<div class="mx-mansion-grid">'+
    '<div class="mx-mansion-line theme"><span>'+t('الطابع التقليدي','Traditional essence')+'</span><strong>'+esc(t(m.arTheme,m.enTheme))+'</strong></div>'+
    '<div class="mx-mansion-line good"><span>✓ '+t('مناسب تقليدياً','Traditionally favorable')+'</span><strong>'+esc(t(m.arGood,m.enGood))+'</strong></div>'+
    '<div class="mx-mansion-line avoid"><span>'+(m.number===11||m.number===28?t('ملاحظة','Note'):'− '+t('غير مناسب تقليدياً','Traditionally unfavorable'))+'</span><strong>'+esc(t(m.arAvoid,m.enAvoid))+'</strong></div>'+
   '</div><p class="subtle mx-mansion-method">'+t('28 قطاعاً متساوياً من طول القمر الاستوائي، مو مواقع النجوم المسماة نفسها. الارتباطات تراثية؛ ما تثبت نجاح نشاط أو صلاحية توقيت للرعاية الصحية.','28 equal sectors of tropical lunar longitude, not the positions of the named stars. Associations are historical; they do not establish activity outcomes or medical timing.')+'</p>'+
   '</section>';
 }catch(e){
  console.warn('Lunar mansion is temporarily unavailable',e);
  return '<p class="mx-mansion-error">'+t('هسّه ما گدرنا نحسب منزلة القمر.','Lunar mansion calculation currently unavailable.')+'</p>';
 }
}
function lunarPage(){
 try{
  const w=moonWindow(),last=w.lastAspect,when=w.isVoid?w.ingressAt:w.vocStartsAt;
  const date=(at:Date)=>dateText(at,{weekday:'short',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
  const tile=(label:string,at:Date,cls:string,symbol:'entered'|'next'|'voc-start'|'voc-end')=>'<div class="premium-time-tile '+cls+'"><div class="time-tile-top"><span class="mx-lunar-tile-icon">'+lunarUiIcon(symbol)+'</span><small>'+label+'</small></div><time datetime="'+at.toISOString()+'">'+date(at)+'</time><span class="time-tile-zone">'+esc(timezoneCityLabel(active.zone))+'</span></div>';
  const lastLabel=last?planet('Moon')+' '+aspect(last.angle)+' '+planet(last.target):t('ماكو اتصال قمري دقيق إضافي بهالفترة.','No additional exact Moon aspect in this interval.');
  return '<div class="lunar-premium-grid"><section class="panel lunar-premium-card"><div class="lunar-card-heading"><span class="lunar-emblem" aria-hidden="true">'+lunarUiIcon('moon')+'</span><div><small>'+(liveTimePinned?t('القمر بالوقت المختار','MOON SIGN · SELECTED TIME'):t('موقع القمر الحالي · بث حي','CURRENT MOON SIGN · LIVE'))+'</small><h2>'+signName(w.sign*30)+'</h2></div></div>'+lunarGaugeMarkup('moon',w.enteredAt,w.ingressAt,w.enteredAt,w.vocStartsAt)+'<div class="mx-moon-sign-reading" id="mx-moon-sign-reading" data-moon-sign="'+w.sign+'">'+moonSignLiveHtml(w.sign,data!)+'</div><div class="premium-time-pair">'+tile(t('دخل البرج الحالي','Entered current sign'),w.enteredAt,'lunar-muted','entered')+tile(t('يدخل البرج القادم','Next sign ingress'),w.ingressAt,'lunar-teal','next')+'</div></section>'+
   '<section class="panel lunar-premium-card mx-voc-status '+(w.isVoid?'is-voc':'is-clear')+'" data-voc-start="'+(+w.vocStartsAt)+'" data-voc-end="'+(+w.ingressAt)+'"><div class="lunar-card-heading"><span class="lunar-emblem violet" aria-hidden="true">'+lunarUiIcon('void')+'</span><div><small>VOID OF COURSE</small><h2>'+ (w.isVoid?(liveTimePinned?t('القمر خالي المسار بالوقت المختار','Moon is void-of-course at selected time'):t('القمر خالي المسار الآن','Moon is void-of-course')):t('القمر ماشي عدل','Moon is on course'))+'</h2></div></div>'+lunarGaugeMarkup('voc',w.vocStartsAt,w.ingressAt,w.enteredAt,w.vocStartsAt)+'<p>'+(w.isVoid?t('خلو المسار مستمر لحد دخول القمر للبرج القادم؛ ما راح يكتمل اتصال رئيسي ثاني قبل هالانتقال.','Moon is void-of-course until the next sign ingress, with no further exact major aspect under this convention.'):t('خلو المسار بعده ما بدا. آخر اتصال رئيسي قبل دخول البرج الجاي محسوب بالتوقيت أدناه.','Void-of-course has not begun. The last exact major aspect before the next sign is listed below.'))+'</p><div class="premium-time-pair">'+tile(t('بداية خلو المسار','VOC begins'),w.vocStartsAt,'lunar-violet','voc-start')+tile(t('نهاية خلو المسار','VOC ends'),w.ingressAt,'lunar-gold','voc-end')+'</div></section></div>'+lunarMansionMarkup()+
   '<section class="panel lunar-advice-card"><div class="lunar-advice-head"><div><span class="eyebrow">MX EYE · EXPLAINED TIMING</span><h2>'+t('شنو معناه بهاللحظة؟','How to use this timing')+'</h2></div><span class="lunar-advice-badge">'+(w.isVoid?t('خلو المسار فعّال','Void-of-course active'):t('القمر يتحرك باتجاه اتصالاته','Moon approaching aspects'))+'</span></div><p class="mx-lunar-explained">'+moonMomentNarrative(w)+'</p><div class="lunar-last-aspect"><small>'+t('آخر اتصال دقيق قبل الانتقال','Last exact major aspect')+'</small><strong>'+lastLabel+'</strong>'+(last?'<time datetime="'+last.time.toISOString()+'">'+date(last.time)+'</time>':'')+'</div><div class="button-row"><button id="export-lunar-calendar" class="primary">'+(w.isVoid?t('أضف موعد انتقال القمر للتقويم','Add next ingress to calendar'):t('أضف بداية خلو المسار للتقويم','Add VOC start to calendar'))+'</button><button class="secondary" data-go="time">'+t('افتح آلة الزمن','Open Time Machine')+'</button></div><small>'+t('تذكير التقويم: ','Calendar reminder: ')+date(when)+'</small></section>'+
   '<section class="panel lunar-timeline"><div class="section-title"><div><span class="eyebrow">EXACT EPHEMERIS · MEANING</span><h2>'+t('شنو يتغير خلال هالفترة؟','How the timing themes change')+'</h2></div></div><div class="premium-timeline">'+(w.events.length?w.events.map(e=>{const words=moonAspectNarrative(e),separator=words.indexOf(': '),headline=separator>=0?words.slice(0,separator):words,meaning=separator>=0?words.slice(separator+2):'';return '<div class="timeline-entry '+(+e.time<=+selected?'mx-aspect-past':'mx-aspect-upcoming')+'"><span class="timeline-dot"></span><div><b>'+esc(headline)+'</b><p class="mx-lunar-event-meaning">'+esc(meaning)+'</p><span class="mx-aspect-phase">'+(+e.time<=+selected?t('صار بالفعل','Already exact'):t('قادم','Upcoming'))+'</span><time datetime="'+e.time.toISOString()+'">'+date(e.time)+'</time><details class="mx-lunar-aspect-story"><summary>'+t('الدليل الحسابي','Calculation details')+'</summary>'+planet(e.transit)+' · '+aspect(e.angle)+' · '+planet(e.target)+'</details></div></div>';}).join(''):'<p>'+t('ماكو زاوية كلاسيكية دقيقة ضمن التعريف المحدد.','No exact classical aspects under the chosen convention.')+'</p>')+'</div><details><summary>'+t('طريقة الحساب الفلكي','Astronomical calculation convention')+'</summary><p>'+t('يستخدم آخر زاوية رئيسية دقيقة للقمر مع الشمس أو عطارد أو الزهرة أو المريخ أو المشتري أو زحل، حتى لحظة دخوله البرج التالي.','Uses the last exact major aspect of the Moon to the Sun, Mercury, Venus, Mars, Jupiter or Saturn until its next sign ingress.')+'</p></details></section>';
 }catch(e){return '<section class="panel"><h2>'+t('تعذر حساب القمر','Moon calculation unavailable')+'</h2><p class="alert">'+esc(String(e))+'</p></section>'}
}
function timePage(){return `<section class="panel time-controls mx-time-compact"><div><span class="eyebrow">TIME MACHINE</span><h2>${t('اختار لحظة… واستكشف مدارها','Choose a moment. Explore its orbit.')}</h2><p>${t('كل المواضع والاتصالات تنحسب من جديد للتاريخ اللي تختاره.','Positions and contacts are recalculated for your selected date.')}</p></div><form id="time-form"><label>${t('التاريخ والوقت','Date & time')}<input required name="moment" id="time-input" type="datetime-local" min="1800-01-01T00:00" max="2399-12-31T23:59" value="${localValue(selected,active.zone)}"></label><small>${esc(timezoneCityLabel(active.zone))}</small><button class="primary">${t('استكشف اللحظة','Explore moment')} ↗</button></form><div class="quick-times">${[-24,-6,6,24,168].map(h=>`<button class="chip" data-shift="${h}">${h>0?'+':''}${h} ${t('ساعة','h')}</button>`).join('')}<button class="chip" data-now>${t('هسّه','Now')}</button></div></section>${scoresHTML(data!)}<div class="chart-layout"><section class="panel large-wheel">${wheel(data!.natal,data!.current)}<p>${dateText(selected,{dateStyle:'full',timeStyle:'short'})}</p></section><section class="panel"><h2>${t('إشارات هاللحظة','Signals at this moment')}</h2><div class="signal-list compact">${data!.signals.slice(0,4).map(signalCard).join('')}</div></section></div>${heatmapUI()}`}
function evidencePage(){
 const r=data!,review=reviewEvidence(r.evidence);
 const mood=review.contradictory?t('إشارات متعاكسة: لا تتسرع بقرار واحد','Mixed signals: avoid a one-sided decision'):review.tone==='supportive'?t('أكو عناصر داعمة واضحة، لكن النتائج تعتمد على أفعالك','Supportive themes exist, but choices still matter'):review.tone==='challenging'?t('الوضع يدعو للتأني ومراجعة التفاصيل','The moment suggests slowing down and checking details'):t('ماكو عامل مهيمن واضح ضمن القراءة','No dominant theme stands out clearly');
 const resolutions=resolveDecisions(r.evidence,r.signals);
 const sections=distinctPriority(rankPrioritySignals({signals:r.signals,natal:r.natal,knownBirthTime:active.known,complete:r.complete}),6,copy);
 const shownDecisionReasons=new Set<string>();
 const narrative=sections.map(({signal:s})=>{const c=copy(s),digest=resolutions.find(d=>d.category===s.category)!;
 const strongest=[...s.factors].sort((a,b)=>b.weight-a.weight)[0];
 const decision=decisionExplanation(digest,lang==='ar');
 // Sensitive score changes share ONE page-wide explanation even if their
 // individual domains carry different introductory mixed-signal prefixes.
 const decisionKey=digest.sensitive?'source-sensitivity':decision;
 const uniqueDecision=!shownDecisionReasons.has(decisionKey);
 shownDecisionReasons.add(decisionKey);
 const why=strongest?t('السبب الفلكي: ','Astrological reason: ')+planet(strongest.transit.id)+' '+aspect(strongest.angle)+' '+planet(strongest.natal.id)+'؛ '+(strongest.applying?t('الاتصال يقترب من الاكتمال.','the contact is approaching.'):t('الاتصال يبتعد حالياً عن الدقة.','the contact is currently moving away from exactness.')):t('ماكو اتصال فلكي قوي لهذا المجال.','No strong contact for this area.');
 return '<article class="narrative-evidence"><div class="narrative-heading"><span>'+categoryLabels[s.category][2]+'</span><h3>'+cat(s.category)+'</h3><b class="reading-level '+gaugeLevel(r.scores[s.category])+'">'+r.scores[s.category]+'</b></div><h3>'+esc(c.title)+'</h3><p>'+esc(c.good)+'</p><p class="advice-action"><strong>'+t('شنو تسوي: ','What to do: ')+'</strong>'+esc(c.action)+'</p><p class="advice-caution">'+esc(c.careful)+'</p><small>'+esc(why)+'</small>'+(uniqueDecision?'<p class="decision-line '+(digest.mixed?'decision-mixed':'')+'">'+esc(decision)+'</p>':'')+'</article>'}).join('');
 return '<section class="panel insight-lead"><h2>'+mood+'</h2><p>'+t('هنا درجات اتصالاتك القريبة. افتح المجال اللي يهمّك وشوف شنو يرجّح الخطوة وشنو يدعوك تتريّث. حسابها يختلف عن مؤشرات السماء الأوسع في Go Mode.','These are close-contact scores. Explore the factors for each area. Go Mode uses a wider sky calculation, so its scores can differ.')+'</p><button class="secondary" id="export-report">'+t('نزّل تفاصيل الحساب إذا تحتاجها','Export technical calculation details')+'</button></section>'+
 '<div class="narrative-grid">'+(narrative||'<section class="panel">'+t('الاتصالات الحالية قليلة؛ اختار لحظة ثانية من آلة الزمن لقراءة مختلفة.','Few current contacts; select another moment in Time Machine.')+'</section>')+'</div>'+
 '<details class="panel evidence-technical"><summary>'+t('للمهتمين: الأرقام والزوايا الفلكية التفصيلية','For advanced users: detailed positions and aspect geometry')+'</summary><div class="eclipse-contacts">'+r.evidence.map(e=>'<span><b>'+esc(technical(e))+'</b></span>').join('')+'</div></details>';
}
function zoneChoices(current:string){
 const world=typeof Intl.supportedValuesOf==='function'?Intl.supportedValuesOf('timeZone'):[];
 return [...new Set(['Asia/Baghdad','Asia/Manila','America/Denver','Europe/Istanbul','Asia/Jakarta','Etc/UTC',current,...world])].sort((a,b)=>timezoneCityLabel(a).localeCompare(timezoneCityLabel(b))||a.localeCompare(b));
}
function profileForm(p:Profile,isNew=false){
 const choices=zoneChoices(p.zone).map(z=>'<option value="'+esc(z)+'" '+(z===p.zone?'selected':'')+'>'+esc(timezoneCityLabel(z))+'</option>').join('');
 return '<form id="profile-form" class="profile-form" data-place-selected="'+(isNew?'no':'yes')+'"><input name="id" type="hidden" value="'+esc(p.id)+'"><input name="isNew" type="hidden" value="'+isNew+'">'+
 '<div class="form-grid"><label>'+t('الاسم','Name')+'<input name="name" required maxlength="80" value="'+esc(p.name)+'"></label><label>'+t('نوع الملف','Profile type')+'<select name="kind">'+(['self','dating','work','friend','family'] as const).map((k,i)=>'<option value="'+k+'" '+(k===p.kind?'selected':'')+'>'+t(['ملفي الشخصي','علاقة عاطفية','عمل','صديق','عائلة'][i],['My profile','Dating','Work','Friend','Family'][i])+'</option>').join('')+'</select></label>'+
 '<label>'+t('الجنس','Gender')+'<select name="sex"><option value="" '+(!p.sex?'selected':'')+'>'+t('اختار الجنس','Select gender')+'</option><option value="male" '+(p.sex==='male'?'selected':'')+'>Male</option><option value="female" '+(p.sex==='female'?'selected':'')+'>Female</option></select></label>'+
 '<label>'+t('تاريخ الولادة','Birth date')+'<input name="date" type="date" required min="1800-01-01" max="2399-12-31" value="'+esc(p.date)+'" lang="en"></label><label>'+t('وقت الولادة','Birth time')+'<input name="time" type="time" '+(p.known?'required':'disabled')+' value="'+esc(p.known?p.time:'')+'" lang="en"></label>'+
 '<label class="checkbox"><input name="known" type="checkbox" '+(p.known?'checked':'')+'>'+t('وقت الولادة معروف','Birth time is known')+'</label>'+
 '<div class="place-picker"><label>'+t('اختار مدينة أو محافظة الولادة من أي مكان بالعالم','Find your birth city or province worldwide')+'<input type="search" id="place-search" autocomplete="off" value="'+esc(placeCityLabel(p.city))+'" placeholder="'+t('اكتب بغداد، Manila، Denver…','Type Baghdad, Manila, Denver…')+'"></label><p class="subtle">'+t('اختار نتيجة من القائمة؛ المنطقة الزمنية وخطوط الموقع تنحفظ أوتوماتيكياً.','Choose a result below; the timezone and location coordinates are filled automatically.')+'</p><button type="button" class="secondary detailed-search" id="place-detailed">'+t('بحث تفصيلي عن شارع أو مكان أو محافظة','Detailed search: street, landmark or province')+'</button><small class="geocoding-credit">Open-Meteo / © OpenStreetMap contributors</small><div id="place-results" class="place-results" role="listbox" aria-live="polite"></div><input type="hidden" name="city" value="'+esc(p.city)+'"><input type="hidden" name="lat" value="'+p.lat+'"><input type="hidden" name="lon" value="'+p.lon+'"><div id="chosen-place" class="chosen-place">'+(isNew?t('اختار مدينة حتى تكتمل بيانات المكان.','Select a city to confirm its coordinates.'):esc(placeCityLabel(p.city)))+'</div></div>'+
 '<label class="timezone-field">'+t('المنطقة الزمنية التاريخية — اختار من القائمة','Historical time zone — select from list')+'<select name="zone" id="timezone-list" required>'+choices+'</select><small>'+t('تتغير تلقائياً لما تختار المدينة، وتكدر تصححها من القائمة.','Automatically set from the chosen city. You can also change it here.')+'</small></label></div>'+
 '<button class="primary" type="submit">'+t('حفظ الملف','Save profile')+'</button><p class="form-error" role="alert"></p></form>';
}
function relationshipWindowUI(person:Profile){
 try{
  const match=compatibility(active,person);
   const period=relationshipWindows(selected,match.dimensions,at=>getReport(at),21,active.zone,{romantic:match.romantic,coverage:match.coverage});
  const cards=(kind:'message'|'date')=>{
   const used=new Set<string>();
   const ranked=bestWindows(period,kind,3);
   if(!ranked.length)return '<p class="mx-window-unavailable">'+t('ما عدنا أيام بيها معلومات كافية حتى نرشّحلك موعد.','No samples have sufficient calculated coverage for this ranking; missing evidence is not replaced with a score of 50.')+'</p>';
   return ranked.map(day=>{
    const reading=relationshipDayReading(day,kind,period,getReport(day.day).signals,used);
    const reminder=+day.day>Date.now()?'<button class="text-button" data-relationship-calendar="'+(+day.day)+'" data-relationship-kind="'+kind+'">'+t('تذكير بالـ 12 ظهراً','Reminder at 12 noon')+'</button>':'<small>'+t('وقت تذكير الظهر مضى','The noon reminder time has passed')+'</small>';
    return '<article class="relation-window metric-card '+gaugeLevel(day[kind]!)+'"><div class="relation-heading"><b>'+dateText(day.day,{weekday:'short',day:'numeric',month:'short'})+'</b><strong>'+day[kind]+'</strong></div><p>'+esc(t(reading.ar,reading.en))+'</p><div class="button-row"><button class="secondary" data-relationship-time="'+(+day.day)+'">'+t('افتح اليوم','Inspect day')+'</button>'+reminder+'</div></article>';
   }).join('');
  };
  return '<section class="panel relationship-calendar mx-people-section"><h2>'+t('نوافذ التواصل واللقاءات لهذا الشخص','Communication and meeting planning windows')+'</h2><p>'+t('نحسب كل يوم الساعة 12 ظهراً بتوقيت ملفك، ونقارن النتائج على مدى 21 يوم. إذا عجبك يوم، افتحه وشوف تفاصيله. تجاوب الشخص تعرفه من الحچي وياه.','Symbolic comparison of 12:00 noon samples in the profile zone across 21 days; not whole-day ratings or predictions of a response.')+'</p><h3>'+t('عينات التواصل المتاحة','Available communication samples')+'</h3><div class="relation-window-grid">'+cards('message')+'</div>'+(match.romantic?'<h3>'+t('عينات اقتراح اللقاء المتاحة','Available meeting samples')+'</h3><div class="relation-window-grid">'+cards('date')+'</div>':'')+'</section>';
 }catch(e){return '<p class="alert">'+esc(String(e))+'</p>'}
}
function relationshipFocus(person:Profile,c:ReturnType<typeof compatibility>){
 const brief=relationshipBrief(c.evidence);
 const reading=relationshipEditorial(brief);
 const text=(v:{ar:string;en:string})=>esc(t(v.ar,v.en));
 const romantic=c.romantic;
 const evidence=(note:typeof reading.attraction)=>
  note.source?'<small class="mx-brief-evidence">'+
   (note.sharedSource?t('نفس الاتصال المذكور بالجاذبية','Same aspect as attraction'):t('الاتصال المحسوب','Calculated contact')+': '+text(note.source))+'</small>':'';
 const card=(icon:string,labelAr:string,labelEn:string,note:NonNullable<typeof reading.harmony>)=>
  '<article class="mx-brief-card metric-card"><small>'+icon+' '+t(labelAr,labelEn)+'</small><h3>'+text(note.title)+'</h3>'+
  '<p>'+text(note.body)+'</p>'+evidence(note)+
  (note.step.ar?'<p class="mx-brief-advice">'+text(note.step)+'</p>':'')+'</article>';
 const attraction=romantic?
  '<article class="mx-brief-card mx-brief-sexual metric-card"><small>♥ '+t('الجاذبية والجنس','ATTRACTION & INTIMACY')+'</small>'+
   '<h3>'+t('الانجذاب والكيمياء الجنسية','Attraction & sexual chemistry')+'</h3>'+
   '<div class="mx-brief-fact"><b>'+t('الجاذبية','Attraction')+'</b><p>'+text(reading.attraction.body)+'</p>'+evidence(reading.attraction)+'</div>'+
   '<div class="mx-brief-fact"><b>'+t('الجنس','Sexual chemistry')+'</b><p>'+text(reading.sexual.body)+'</p>'+evidence(reading.sexual)+'</div></article>':'';
 const harmony=reading.harmony?card('✦','أقوى انسجام','MAIN HARMONY',reading.harmony):'';
 const challenge=reading.challenge?card('◇','أبرز تحدّي','MAIN CHALLENGE',reading.challenge):'';
 return '<section class="panel mx-partner-focus mx-relationship-brief"><div class="mx-brief-head"><h2>'+t('خلاصة العلاقة','Relationship snapshot')+'</h2>'+
  '<small>'+esc(active.name)+' × '+esc(person.name)+'</small></div>'+
  '<div class="mx-brief-grid'+(romantic?'':' mx-brief-nonromantic')+'">'+attraction+harmony+challenge+'</div>'+
  (!active.known||!person.known?'<p class="mx-brief-footnote">'+(active.known?t('وقت ميلاد الشخص الثاني مو معروف.','The other person’s birth time is unknown.'):person.known?t('وقت ميلادك مو معروف.','Your birth time is unknown.'):t('وقت الميلاد مو معروف للملفين.','Both birth times are unknown.'))+' '+t('بعض اتصالات القمر والطالع مستبعدة من الحساب.','Some lunar and angle contacts are excluded.')+'</p>':'')+'</section>';
}
function peoplePage(){
 const others=profiles.filter(p=>p.id!==active.id),partner=others.find(p=>p.id===compareId);
  let analysis='',focusSummary='',technical='';
 if(partner){
  const c=compatibility(active,partner),dailyReport=getReport(selected),indices=dailyReport.scores,insights=partnerInsights(c.dimensions,{love:indices.love,communication:indices.communication,energy:indices.energy},c.romantic);
  focusSummary=uiMode==='simple'?relationshipFocus(partner,c):'';
  const title=(k:string)=>t(({attraction:'الجاذبية',sexual:'الكيمياء الحميمية',emotional:'القرب العاطفي',communication:'التفاهم بالكلام',stability:'الاستمرارية',conflict:'هدوء الخلافات'} as Record<string,string>)[k],({attraction:'Attraction',sexual:'Intimate chemistry',emotional:'Emotional closeness',communication:'Communication',stability:'Steadiness',conflict:'Conflict resilience'} as Record<string,string>)[k]);
  const gauge=(value:number)=>'<div class="mx-people-gauge '+gaugeLevel(value)+'" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+value+'"><div class="mx-people-gauge-number"><b>'+value+'</b><small>/100</small></div><div class="mx-people-gauge-track"><i style="width:'+value+'%"></i></div></div>';
  const classic=Object.entries(c.dimensions).filter(([k])=>c.romantic||!['attraction','sexual'].includes(k)).map(([k,v])=>{
    const n=k==='conflict'?100-v:v,supported=c.coverage[k as Dimension];
    return '<div class="partner-score metric-card '+(supported?gaugeLevel(n):'mx-unavailable')+'"><span>'+title(k)+'</span>'+(supported?gauge(n):'<strong>—</strong>')+'</div>';
   }).join('');
  const usedEvidence=new Set<string>();
  const extended=insights.map(x=>{
   const title='<h3>'+t(x.arTitle,x.enTitle)+'</h3>';
   if(!partnerInsightAvailable(x.id,dailyReport.signals,c.coverage))return '<article class="partner-insight metric-card mx-unavailable" data-partner-insight="'+x.id+'">'+title+'<strong>—</strong><p>'+t('ماكو اتصالات محسوبة كافية لهالمجال، فما أگدر أعطيك درجة موثوقة.','Not enough calculated evidence is available for this score.')+'</p></article>';
   const story=partnerCardStory(x,c.dimensions,{love:indices.love,communication:indices.communication,energy:indices.energy},c.evidence,usedEvidence);
   return '<article class="partner-insight metric-card '+gaugeLevel(x.score)+'" data-partner-insight="'+x.id+'">'+title+gauge(x.score)+'<p class="mx-partner-reading">'+esc(t(story.ar,story.en))+'</p></article>';
  }).join('');
  analysis='<section class="panel partner-overview mx-people-section"><div class="section-title"><div><h2>'+esc(active.name)+' × '+esc(partner.name)+'</h2></div><div class="big-score '+(c.overallCovered?gaugeLevel(c.overall):'mx-unavailable')+'">'+(c.overallCovered?c.overall+'<small>/100</small>':'—')+'</div></div><h3>'+t('مقارنة خارطتي الميلاد','Natal chart comparison')+'</h3>'+(active.known&&partner.known?'':'<p class="alert">'+(active.known?t('وقت ميلاد الشخص الثاني مو معروف.','The other person’s birth time is unknown.'):partner.known?t('وقت ميلادك مو معروف.','Your birth time is unknown.'):t('وقت الميلاد مو معروف للملفين.','Both birth times are unknown.'))+' '+t('بعض اتصالات القمر والطالع مستبعدة من الحساب.','Some lunar and angle contacts are excluded.')+'</p>')+'<div class="dimension-grid clear-gauges">'+classic+'</div></section>'+
 (c.romantic&&c.overallCovered?'<section class="panel intimacy-section mx-people-section"><div class="partner-insights-grid">'+extended+'</div></section>':'')+
  '';
  technical='<details class="panel synastry-technical"><summary>'+t('التفاصيل الحسابية الفلكية للمتخصصين','Advanced mathematical aspect details')+' · '+c.evidence.length+'</summary>'+c.evidence.map(e=>'<p class="technical">'+planet(e.first.id)+' · '+aspect(e.angle)+' · '+planet(e.second.id)+' — '+e.orb.toFixed(3)+'°</p>').join('')+'</details>';
 }
 if(partner&&uiMode==='simple'){
  analysis=focusSummary+
   '<details class="panel mx-partner-deep"><summary>'+t('شوف مؤشرات التوافق والتفاصيل المتقدمة','Expand all compatibility indicators and technical details')+'</summary>'+analysis+'</details>';
 }
 return '<div class="mx-people-page"><div class="section-title"><button class="primary" id="add-person">＋ '+t('إضافة شخص','Add person')+'</button></div><div class="people-grid">'+(others.map(p=>'<section class="panel person-card metric-card"><span class="person-avatar" style="--mx-avatar-hue:'+personHue(p.id)+'">'+esc(p.name.slice(0,1))+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(placeCityLabel(p.city))+' · '+esc(p.date)+' · '+(p.sex==='female'?t('أنثى','Female'):p.sex==='male'?t('ذكر','Male'):t('غير محدد','Unspecified'))+'</p><small>'+ (p.known?t('وقت ولادة معروف','Known birth time'):t('وقت الولادة مو معروف','Birth time unknown')) +'</small><div><button class="secondary" data-compare="'+esc(p.id)+'">'+t('قراءة العلاقة','Relationship insights')+' ↗</button><button class="text-button" data-edit="'+esc(p.id)+'">'+t('تعديل','Edit')+'</button></div></section>').join('')||'<section class="panel empty"><h2>'+t('ضيف شخص حتى تشوف شلون تتقاطع خارطته ويا خارطتك','Add someone to explore your compatibility')+'</h2><button class="secondary" id="add-first">＋ '+t('إضافة شخص','Add person')+'</button></section>')+'</div>'+analysis+(partner?(uiMode==='simple'?'<details class="panel mx-partner-deep"><summary>'+t('أيام التواصل واللقاءات','Communication and meeting windows')+'</summary>'+relationshipWindowUI(partner)+'</details>':relationshipWindowUI(partner)):'')+technical+'</div>';
}

function aiPayload(){const contacts=(r:Report)=>r.evidence.map(e=>({transit:e.transit.id,natal:e.natal.id,angle:e.angle,orb:e.orb,applying:e.applying}));const current=contacts(data!);const asteroidContacts=mountedAsteroidCount()>0?namedAsteroidContacts(namedAsteroidPositions(asteroidSwissRuntime(),selected),targets(data!.natal).filter(p=>active.known||!['Moon','Ascendant','MC'].includes(p.id)),selected).slice(0,8).map(e=>({transit:e.transit.id,natal:e.natal.id,angle:e.angle,orb:e.orb,applying:e.applying})):[];const eclipseEvents=(()=>{try{return getRealEclipses().filter(e=>e.type!=='unknown'&&+e.maximum>=+selected&&+e.maximum<=+selected+100*86400000).slice(0,2).map(e=>({kind:e.kind,type:e.type,maximum:e.maximum.toISOString()}))}catch{return []}})();return {eclipseEvents,grammaticalGender:active.sex??null,extendedEvidence:asteroidContacts,comparison:{hour:optionalComparison(current,()=>contacts(getReport(new Date(+selected-3600000)))),day:optionalComparison(current,()=>contacts(getReport(new Date(+selected-86400000))))},language:lang,model:'qwen3',question:t('احچيلي مباشرة شنو أهم موضوع أراجعه هسه وليش، وبمثال من الحياة وخطوة عملية. بلا أسماء كواكب أو زوايا أو حسابات.','Speak directly to me about the most relevant everyday issue, why it matters, a realistic example and one action. No astronomical jargon.'),calculatedAt:selected.toISOString(),indices:Object.fromEntries(categories.filter(c=>data!.signals.some(s=>s.category===c)).map(c=>[c,data!.scores[c]])),evidence:narrativeEvidence(data!.evidence).map(e=>({id:e.id,transit:e.transit.id,natal:e.natal.id,angle:e.angle,orb:e.orb,applying:e.applying,weight:e.weight})),rules:'Translate the calculated evidence into a human situation, a plausible conditional example and one useful action. Never expose planet names, angles, zodiac names, degrees, orbs, dates inferred from aspects, or numerical interpretation details. Do not invent outcomes or private feelings. Use natural Iraqi Arabic for ar, English for en.'}}
function changeSummary(){const c=aiPayload().comparison;const strongest=[...data!.evidence].sort((a,b)=>b.weight-a.weight).slice(0,2);return `<section class="change-summary" aria-label="${t('مقارنة الوقت','Time comparison')}"><h3>${t('الدليل المباشر','Calculated evidence')}</h3>${strongest.map(e=>`<p>${esc(technical(e))}</p>`).join('')}<h3>${t('شنو تغيّر فعلياً؟','What actually changed?')}</h3>${(['hour','day'] as const).map(period=>{const d=c[period];if(!d)return `<p>${period==='hour'?t('الساعة السابقة غير متاحة؛ لا نفترض ثبات الاتصالات.','The previous hour is unavailable; no stability is assumed.'):t('اليوم السابق غير متاح؛ لا نفترض ثبات الاتصالات.','The previous day is unavailable; no stability is assumed.')}</p>`;return `<p><b>${period==='hour'?t('عن الساعة السابقة','Since the previous hour'):t('عن اليوم السابق','Since the previous day')}</b><span>${d.stable?t('ماكو فروقات بالاتصالات المحسوبة تتجاوز حد العرض.','No calculated contact changes exceed the display threshold.'):t(d.totals.changed+' اتصالات تغيّر قربها أو اتجاهها؛ '+d.totals.entered+' دخلت هامش الحساب و'+d.totals.exited+' غادرته.',d.totals.changed+' contacts changed orb or direction; '+d.totals.entered+' entered and '+d.totals.exited+' left the configured orbs.')}</span></p><details><summary>${t('اعرض فروقات الزوايا','Show angular changes')}</summary>${d.changed.length?d.changed.map(e=>{const [tr,na,a]=e.contact.split(':');return `<p class="orb-change">${esc(planet(tr))} · ${aspect(Number(a))} · ${esc(planet(na))}<span dir="ltr">${e.orbBefore.toFixed(3)}° → ${e.orbNow.toFixed(3)}°</span><small>${e.applying?t('حالياً يقترب من الدقة','Currently applying'):t('حالياً يبتعد عن الدقة','Currently separating')}</small></p>`}).join(''):t('ماكو فروقات تتجاوز حد العرض ضمن الاتصالات المشتركة.','No changes above display precision among shared contacts.')}<small>${t('الدخول والمغادرة محسوبان من كل الاتصالات ضمن الأورب المحدد؛ المعروض لحد 12 مثال من كل نوع.','Entry and exit use all contacts within configured orbs; up to 12 examples of each change type are shown.')}</small></details>`}).join('')}<small>${t('المقارنة لكل الاتصالات المحسوبة؛ حد تغيّر الفارق 0.02°. التفسير رمزي.','Comparison covers all calculated contacts; orb change threshold 0.02°. Interpretation is symbolic.')}</small></section>`}
function aiPage(){return '<section class="panel mx-qwen-live" aria-label="Ai" aria-live="polite"><div class="mx-qwen-live-copy" id="qwen-live-copy">'+qwenLiveMarkup()+'</div></section>'+skyWeatherPanel(true)}
function qwenLiveMarkup(){
 if(aiAnswer){
  const summary=conciseInterpretation(aiAnswer,4);
  const visible='<p class="mx-qwen-paragraph">'+esc(summary.brief)+'</p>';
  const expanded=summary.condensed?'<details class="mx-ai-expanded"><summary>'+t('اقرأ التحليل الكامل','Read full analysis')+'</summary><p class="mx-qwen-paragraph">'+esc(summary.full)+'</p></details>':'';
  const source=aiAnswerQuality==='grounded-fallback'?t('قراءة مباشرة من الدليل المحسوب','Reading composed from calculated evidence'):aiAnswerQuality==='reviewed-model'?t('شرح Ai مراجع','Reviewed Ai explanation'):t('شرح مستلم','Received explanation');
  return '<small class="mx-ai-source subtle" data-ai-quality="'+(aiAnswerQuality??'unknown')+'">'+source+'</small>'+(aiAnswerAt?'<small class="subtle">'+t('محسوب لـ: ','Calculated for: ')+esc(dateText(new Date(aiAnswerAt)))+'</small>':'')+visible+expanded;
 }
 return '<p class="mx-qwen-placeholder">'+esc(aiErrorMessage||(!aiConnection.checked?t('جار فحص الاتصال بـ Ai…','Checking Ai connection…'):!aiConnection.configured?t('خدمة Ai غير مفعّلة حالياً.','Ai is not currently configured.'):t('جار إعداد القراءة المباشرة من Ai…','Preparing the live Ai reading…')))+'</p>';
}
function updateLiveQwenCard(){
 if(screen!=='ai')return;
 const area=root.querySelector<HTMLElement>('#qwen-live-copy');
 if(!area)return;
 const html=qwenLiveMarkup();
 if(area.innerHTML!==html)area.innerHTML=html;
}
function liveQwenScope(){return JSON.stringify([active,lang,liveTimePinned?selected.toISOString():'live'])}
/** Actual calculated evidence changes trigger refreshed explanations. Five-minute
 * request spacing limits Workers AI usage; no requests run for a hidden AI page.
 */
function liveQwenSignature():string{
 return JSON.stringify([liveQwenScope(),data!.scores,narrativeEvidence(data!.evidence).map(e=>[
  e.id,e.transit.id,e.natal.id,e.angle,Math.round(e.orb*100)/100,e.applying,Math.round(e.weight*100)/100
 ])]);
}
async function refreshLiveQwen(force=false){
 if(!ready||!data||screen!=='ai'||document.visibilityState==='hidden')return;
 const now=Date.now(),minute=Math.floor(now/60000);
 if(!force&&minute===aiLastCheckMinute&&liveQwenScope()===aiScope)return;
 aiLastCheckMinute=minute;
 if(!liveTimePinned&&Math.abs(now-+selected)>30000){selected=new Date(now);recalculate()}
 const scope=liveQwenScope(),signature=liveQwenSignature();
 if(scope!==aiScope){
  aiScope=scope;aiAnswer='';aiAnswerAt='';aiAnswerQuality=null;aiResponseSignature='';aiErrorMessage='';aiBusy=false;aiNextRequestAt=0;
  aiRequestId++;updateLiveQwenCard();
 }
 if(!aiConnection.checked){updateLiveQwenCard();return}
 if(!aiConnection.configured){
  aiErrorMessage=t('خدمة Ai غير مفعّلة حالياً.','Ai is not currently configured.');
  updateLiveQwenCard();return;
 }
 if(aiBusy||signature===aiResponseSignature||now<aiNextRequestAt)return;
 const payload=aiPayload(),requestId=++aiRequestId;
 aiBusy=true;aiNextRequestAt=now+AI_MIN_INTERVAL_MS;
 aiErrorMessage='';updateLiveQwenCard();
 try{
  const response=await fetch('/api/explain',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(60000)});
  if(!response.headers.get('content-type')?.includes('application/json'))throw Error(t('تعذّر الاتصال بمحرك Ai.','Ai service returned an invalid response.'));
  const result=await response.json();
  if(!response.ok)throw Error(typeof result.error==='string'?result.error:'Ai unavailable');
  if(typeof result.explanation!=='string'||!result.explanation.trim())throw Error('Ai returned no explanation');
  if(requestId!==aiRequestId||scope!==liveQwenScope())return;
  aiAnswer=distinctParagraphs(result.explanation);aiAnswerAt=payload.calculatedAt;
  aiAnswerQuality=result.quality==='grounded-fallback'?'grounded-fallback':result.quality==='reviewed-model'?'reviewed-model':null;
  aiResponseSignature=signature;aiErrorMessage='';
 }catch(e){
  if(requestId!==aiRequestId||scope!==liveQwenScope())return;
  if(!aiAnswer)aiErrorMessage=String(e);
 }finally{
  if(requestId===aiRequestId){aiBusy=false;updateLiveQwenCard()}
 }
}
function moonPushSchedule():MoonPushEvent[]{
 const now=Date.now(),seen=new Set<string>(),events:MoonPushEvent[]=[];
 if(!eyeSettings.moon)return [];
 for(let i=0;i<24;i++){
  try{
   const current=new Date(now+i*86400000),window=lunarWindow(current,d=>chart(d,active,false,false).points);
   for(const [kind,date] of [['voc',window.vocStartsAt],['ingress',window.ingressAt]] as const){
    const at=date.toISOString(),id=kind+at;
    if(+date>now+60000&&+date<now+30*86400000&&!seen.has(id)){seen.add(id);events.push({kind,at})}
   }
  }catch{}
 }
 return events.sort((a,b)=>a.at.localeCompare(b.at)).slice(0,80);
}
function settingsPage(){return `<div class="settings-layout"><section class="panel"><div class="section-title"><h2>${t('ملفي الشخصي','My profile')}</h2>${tag(t('محلي فقط','Local only'),'cyan')}</div>${profileForm(active)}</section><div><section class="panel"><h2>${t('اللغة والمظهر','Language & appearance')}</h2><div class="setting-row"><span>${t('لغة الواجهة','Interface language')}</span><button class="secondary" id="settings-language">${lang==='ar'?'English':'العراقي'}</button></div><div class="setting-row"><label for="clock-format">${t('نظام الساعة','Clock format')}</label><select id="clock-format"><option value="24" ${clockFormat==='24'?'selected':''}>24-hour · 23:45</option><option value="12" ${clockFormat==='12'?'selected':''}>12-hour · 11:45 PM</option></select></div><div class="setting-row"><span>${t('المظهر','Appearance')}</span><b>${t('ليلي · MX Astro','Dark · MX Astro')}</b></div></section><section class="panel"><h2>${t('بياناتك تحت سيطرتك','Your data, your control')}</h2><p>${t('زر «تصدير نسخة احتياطية» ينزّل ملف JSON عادي، حتى لو خزنتك مشفّرة. إذا تريد الملف بكلمة سر، اختار «تصدير مشفّر».','Export backup downloads plain JSON, even with the local vault enabled. Choose Export encrypted for a password-protected file.')}</p><div class="button-row"><button class="secondary" id="backup">${t('تصدير نسخة احتياطية','Export backup')}</button><label class="secondary file-label">${t('استيراد نسخة','Import backup')}<input type="file" accept="application/json,.json" id="restore"></label></div><div class="secure-backup"><h3>${t("نسخة احتياطية مشفّرة","Encrypted backup")}</h3><p>${t("أدخل كلمة سر قوية من 12 حرف على الأقل. يتشفّر الملف بـAES-256-GCM على جهازك، وكلمة السر ما تنرسل للسيرفر ولا تنحفظ. إذا نسيتها ما نكدر نسترجع النسخة. إذا تريد تشفّر الملفات والسجل داخل المتصفح هم، استخدم الخزنة المحلية.","Enter a strong passphrase of at least 12 characters. The export is AES-256-GCM encrypted on your device; the passphrase is neither uploaded nor saved. A lost passphrase cannot be recovered. Use the local vault to encrypt profiles and the journal in this browser as well.")}</p><label class="secure-password">${t("كلمة سر النسخة المشفّرة","Encrypted backup passphrase")}<input id="secure-passphrase" type="password" minlength="12" maxlength="256" autocomplete="new-password" placeholder="${t("12 حرف على الأقل","At least 12 characters")}"></label><div class="button-row"><button class="secondary" id="secure-backup">${t("تصدير مشفّر","Export encrypted")}</button><label class="secondary file-label">${t("استيراد ملف مشفّر","Import encrypted")}<input id="secure-restore" type="file" accept=".json,application/json"></label></div></div><section class="vault-settings"><h3>${t('خزنة محلية مشفّرة · AES-256','Encrypted local vault · AES-256')}</h3><p>${vaultOpened()?t('الخزنة مفعّلة: ملفاتك وسجل علاقاتك محفوظة مشفّرة على هذا الجهاز، وكلمة السر مطلوبة بكل فتح جديد. إذا نسيتها لا يمكن استرجاع البيانات.','Vault enabled: profiles and private journal are stored encrypted at rest on this device. You must unlock on each new page load; losing your password means losing access.'):t('فعّل حماية بيانات هذا المتصفح نفسه، مو بس النسخ الاحتياطية. التفعيل يشفّر الملفات وسجل العلاقات ويتحقق من فكها قبل إزالة النسخ العادية. احتفظ بنسخة احتياطية مشفّرة قبل التفعيل.','Protect the browser data itself, not just exported backups. Migration encrypts and verifies before deleting legacy plaintext. Export an encrypted backup before enabling.')}</p>${!isVaultConfigured()?'<label class="secure-password">'+t('كلمة سر الخزنة · 12 حرف على الأقل','Vault passphrase · minimum 12 characters')+'<input id="vault-password" type="password" minlength="12" maxlength="256" autocomplete="new-password"></label><button class="secondary" id="vault-enable">'+t('فعّل التشفير المحلي','Enable encrypted local storage')+'</button>':'<span class="vault-enabled-indicator">'+t('التشفير المحلي فعّال','At-rest encryption enabled')+'</span>'}</section><section class="mx-sync-panel"><h3>${t('المزامنة المشفّرة بين الآيفون والكمبيوتر','Encrypted iPhone & computer sync')}</h3><p>${t('الملفات والسجل يتشفّرون على جهازك بكلمة سر ما تنرسل للسيرفر. أنشئ رمز مشاركة عشوائي وانسخه للجهاز الثاني، واستعمل نفس كلمة السر هناك. المزامنة تبدأ بإجراء منك، ولا تشتغل تلقائياً بالخلفية.','Profiles and journal are encrypted on your device with a passphrase never sent to the server. Create a random sync code, copy it to your other device and use the same passphrase there. Sync is manual, not automatic background sync.')}</p><label class="secure-password">${t('رمز الاتصال بين الأجهزة، احفظه بمكان خاص','Private cross-device connection code')}<textarea id="sync-code" rows="3" autocomplete="off" spellcheck="false" placeholder="${t('أنشئ رمز أو الصق رمز جهازك الثاني','Create or paste your other device’s code')}">${esc(syncCode)}</textarea></label><div class="button-row"><button class="secondary" id="sync-new">${t('أنشئ رمز جديد','Create new sync code')}</button><button class="secondary" id="sync-copy">${t('انسخ الرمز','Copy code')}</button><button class="secondary" id="sync-test">${t('افحص اتصال السيرفر','Check server connection')}</button></div><label class="secure-password">${t('كلمة سر تشفير النسخة المشتركة · 12 حرف على الأقل','Shared encryption passphrase · at least 12 characters')}<input type="password" id="sync-passphrase" minlength="12" maxlength="256" autocomplete="new-password"></label><div class="button-row"><button class="primary" id="sync-upload">${t('ارفع النسخة المشفّرة','Upload encrypted version')}</button><button class="secondary" id="sync-download">${t('نزّل وادمج النسخة المشفّرة','Download and merge encrypted version')}</button></div><small>${t('مهم: احتفظ بالرمز وكلمة السر منفصلين. فقدانهم يعني عدم القدرة على استرجاع النسخة. قبل رفع تعديل جديد من جهاز ثاني، نزّل آخر نسخة أولاً حتى ما تنمسح تغييراتك.','Important: keep the connection code and passphrase separate. They cannot be recovered. Download and merge the latest version before uploading from another device to prevent overwrites.')}</small></section><button class="text-button danger" id="delete-profile">${t('حذف الملف الحالي','Delete current profile')}</button></section><section class="panel"><h2>${t('نصّب MX Astro','Install MX Astro')}</h2><p>${t('على الآيفون: Safari ← مشاركة ← إضافة إلى الشاشة الرئيسية. بعد أول تحميل كامل، الحسابات تشتغل بدون إنترنت.','On iPhone: Safari → Share → Add to Home Screen. After the first complete load, calculations work offline.')}</p><button id="install" class="secondary">${t('التثبيت على الجهاز','Install on device')}</button></section><section class="panel"><div class="section-title"><h2>${t("MX Eye · تنبيهات المتصفح","MX Eye · Browser alerts")}</h2>${tag(eyeSettings.enabled?t("مفعّل","Enabled"):t("متوقف","Off"))}</div><p>${t("تنبيهات أثناء فتح الموقع فقط: دخول القمر، بداية خلو المسار، مراجعة كل ساعة أو كل يوم. على الآيفون تنبيهات الخلفية تحتاج تثبيت PWA وخدمة Web Push مستقلة. للتنبيه والنظام مغلق، استخدم تصدير الموعد إلى التقويم.","Alerts work while this page is open: Moon ingress/VOC and optional hourly/daily check-ins. Background iPhone alerts require an installed PWA and separate Web Push infrastructure. For reminders with the site closed, export events to your device calendar.")}</p><button class="secondary" id="eye-toggle">${eyeSettings.enabled?t("إيقاف MX Eye","Disable MX Eye"):t("تشغيل MX Eye","Enable MX Eye")}</button><div class="eye-options"><label><input type="checkbox" data-eye="moon" ${eyeSettings.moon?"checked":""}>${t("تنبيه القمر قبل 15 دقيقة","Moon alerts 15 minutes early")}</label><label><input type="checkbox" data-eye="hourly" ${eyeSettings.hourly?"checked":""}>${t("تذكير كل ساعة أثناء فتح الصفحة","Hourly check-in while page is open")}</label><label><input type="checkbox" data-eye="daily" ${eyeSettings.daily?"checked":""}>${t("مراجعة يومية الساعة 8 صباحاً حسب منطقتك الزمنية","Daily 8 AM check-in in your selected time zone")}</label></div><div class="push-settings-panel"><h3>${t('MX Eye · إشعارات الخلفية','MX Eye · Background Web Push')}</h3><p>${t('على الآيفون: ثبّت MX Astro على الشاشة الرئيسية وافتحه من الأيقونة. يحتاج اتصال بالإنترنت، إذن الإشعارات، اشتراك جهازك، وقاعدة D1 ومجدول Cloudflare مفعّلين. يُرسل فقط منطقتك الزمنية وأوقات أحداث القمر، مو اسمك أو تاريخ ميلادك.','On iPhone, install MX Astro on the Home Screen and launch the icon. Requires internet, notification permission, device subscription, and an active D1-backed Cloudflare scheduler. Only your timezone and upcoming Moon event times are stored, never your name or birth date.')}</p><div class="button-row"><button class="secondary" id="push-status">${t('تحقق من خدمة الخلفية','Check push service')}</button><button class="primary" id="push-subscribe">${t('تفعيل / تحديث تنبيهات الخلفية','Enable / update background push')}</button><button class="secondary" id="push-test">${t('إشعار تجريبي','Send test push')}</button><button class="text-button danger" id="push-unsubscribe">${t('إلغاء اشتراك هذا الجهاز','Unsubscribe this device')}</button></div><small>${t('الجدولة الخلفية كل 15 دقيقة تقريباً. إشعارات القمر القادمة تتجدد من الصفحة، لذلك افتحها دورياً لتجديد جدول الأسابيع القادمة.','Background delivery checks every 15 minutes. Upcoming Moon events are refreshed when you open the app and resubscribe; renew them periodically.')}</small></div></section></div></div>`}
function bindTravelLocation(){
 const node=root.querySelector<HTMLDetailsElement>('#mx-travel-picker');if(!node)return;
 const picker:HTMLDetailsElement=node;
 const search=picker.querySelector<HTMLFormElement>('#mx-travel-search')!,input=picker.querySelector<HTMLInputElement>('#mx-travel-query')!;
 const results=picker.querySelector<HTMLElement>('#mx-travel-results')!,status=picker.querySelector<HTMLElement>('#mx-travel-status')!;
 const coordinateForm=picker.querySelector<HTMLFormElement>('#mx-travel-coordinates')!;
 const coordinateDetails=coordinateForm.closest('details')!;
 const zoneField=coordinateForm.querySelector<HTMLSelectElement>('select[name="zone"]')!;
 function populateZones(){
  if(zoneField.options.length>1)return;
  for(const zone of zoneChoices(observedZone()))zoneField.add(new Option(zone.replaceAll('_',' '),zone));
 }
 coordinateDetails.addEventListener('toggle',()=>{if(coordinateDetails.open)populateZones()});
 let requestId=0,debounce=0,locationRequest=0;
 const choose=(place:TravelPlace)=>setTravelLocation({kind:'place',place});
 const activeRequest=(id:number)=>picker.isConnected&&picker.open&&id===requestId;
 async function find(detailed:boolean){
  const q=input.value.trim(),id=++requestId;
  results.replaceChildren();
  if(q.length<2)return;
  results.textContent=t('دا أبحث…','Searching…');
  try{
   const response=await fetch('/api/places?q='+encodeURIComponent(q)+(detailed?'&detailed=1':''),{signal:AbortSignal.timeout(25000)});
   if(!response.ok)throw Error('search');
   const body=await response.json() as {results?:unknown[]};
   if(!activeRequest(id))return;
   const matches=Array.isArray(body.results)?body.results.map(parseTravelPlace).filter((p):p is TravelPlace=>!!p):[];
   results.replaceChildren();
   if(!matches.length){results.textContent=t('ما لقيت المكان. جرّب اسم ثاني أو استخدم الإحداثيات.','No match. Try another name or use coordinates.');return}
   for(const place of matches){
    const button=document.createElement('button');button.type='button';button.className='mx-location-option';
    const title=document.createElement('strong');title.textContent=place.name;
    const subtitle=document.createElement('small');subtitle.textContent=place.zone+' · '+coordinateLabel(place.lat,place.lon);
    button.append(title,subtitle);button.onclick=()=>choose(place);results.append(button);
   }
  }catch{if(activeRequest(id))results.textContent=t('البحث غير متاح حالياً. تكدر تدخل الإحداثيات وتختار التوقيت يدوياً.','Search is unavailable. You can enter coordinates and choose the time zone manually.')}
 }
 input.oninput=()=>{clearTimeout(debounce);requestId++;results.replaceChildren();if(input.value.trim().length>=2)debounce=window.setTimeout(()=>void find(false),650)};
 search.onsubmit=e=>{e.preventDefault();clearTimeout(debounce);void find(true)};
 picker.querySelector<HTMLButtonElement>('#mx-travel-birth')!.onclick=()=>setTravelLocation({kind:'birth'});
 async function resolveCoordinates(lat:number,lon:number,name:string,zone:string,reverse=false){
  const id=++locationRequest;
  if(!validCoordinates(lat,lon)){status.textContent=t('تأكد من الإحداثيات.','Check the coordinates.');return}
  if(zone!=='auto'&&validZone(zone)){choose({name:name||coordinateLabel(lat,lon),lat,lon,zone});return}
  status.textContent=t('دا أحدد المنطقة الزمنية…','Resolving time zone…');
  try{
   const reply=await fetch('/api/places?'+new URLSearchParams({lat:String(lat),lon:String(lon),...(reverse?{reverse:'1'}:{})}),{signal:AbortSignal.timeout(17000)});
   if(!reply.ok)throw Error('timezone');
   const place=parseTravelPlace(await reply.json());
   if(!place)throw Error('timezone');
   if(picker.isConnected&&picker.open&&id===locationRequest)choose({...place,name:name||place.name});
  }catch{
   if(!picker.isConnected||!picker.open||id!==locationRequest)return;
   coordinateDetails.open=true;populateZones();
   const fields=coordinateForm.elements;
   (fields.namedItem('observer-lat') as HTMLInputElement).value=String(lat);
   (fields.namedItem('observer-lon') as HTMLInputElement).value=String(lon);
   status.textContent=t('ما تمكنت أحدد التوقيت تلقائياً. اختار المنطقة الزمنية من القائمة.','Automatic time zone unavailable. Select the time zone from the list.');
  }
 }
 coordinateForm.onsubmit=e=>{
  e.preventDefault();const f=new FormData(coordinateForm);
  const lat=String(f.get('observer-lat')??'').trim(),lon=String(f.get('observer-lon')??'').trim();
  if(!lat||!lon)return;
  void resolveCoordinates(Number(lat),Number(lon),String(f.get('name')??'').trim(),String(f.get('zone')??'auto'));
 };
 picker.querySelector<HTMLButtonElement>('#mx-travel-device')!.onclick=()=>{
  if(!navigator.geolocation){status.textContent=t('الموقع غير مدعوم بهذا الجهاز. استخدم البحث.','Location is not supported. Use search.');return}
  const id=++locationRequest;status.textContent=t('دا أحدد موقع الجهاز…','Finding device location…');
  navigator.geolocation.getCurrentPosition(p=>{
   if(picker.isConnected&&picker.open&&id===locationRequest)void resolveCoordinates(p.coords.latitude,p.coords.longitude,'','auto',true);
  },()=>{if(picker.isConnected&&picker.open&&id===locationRequest)status.textContent=t('الموقع غير متاح. استخدم البحث أو الإحداثيات.','Location unavailable. Use search or coordinates.')},{enableHighAccuracy:false,timeout:12000,maximumAge:300000});
 };
 picker.addEventListener('toggle',()=>{if(!picker.open){requestId++;locationRequest++;clearTimeout(debounce)}});
 picker.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dropdownIsOpen()){e.preventDefault();picker.open=false;picker.querySelector('summary')?.focus()}});
}
document.addEventListener('pointerdown',e=>{
 const picker=root.querySelector<HTMLDetailsElement>('#mx-travel-picker[open]');
 if(picker&&e.target instanceof Node&&!picker.contains(e.target)&&!dropdownIsOpen())picker.open=false;
});
function bind(){root.querySelectorAll<HTMLButtonElement>('[data-go]').forEach(b=>b.onclick=()=>navigate(b.dataset.go!));
 on('mx-compact',()=>{compactLayout=!compactLayout;localStorage.setItem('mx.layout.compact',compactLayout?'yes':'no');document.documentElement.dataset.mxCompact=compactLayout?'yes':'no';root.querySelector('#mx-compact')?.setAttribute('aria-pressed',String(compactLayout))});
 bindTravelLocation();
 root.querySelectorAll<HTMLButtonElement>('[data-radar-hours]').forEach(b=>b.onclick=()=>{radarHours=b.dataset.radarHours==='48'?48:24;render()});
 root.querySelectorAll<HTMLButtonElement>('[data-radar-direction]').forEach(b=>b.onclick=()=>{radarDirection=b.dataset.radarDirection==='past'?'past':'future';render()});
 root.querySelectorAll<HTMLButtonElement>('[data-radar-kind]').forEach(b=>b.onclick=()=>{radarKind=b.dataset.radarKind as typeof radarKind;render()});
 root.querySelectorAll<HTMLButtonElement>('[data-radar-reminder]').forEach(b=>b.onclick=()=>{const at=Number(b.dataset.radarTime),title=b.dataset.radarTitle;if(!Number.isFinite(at)||!title)return;calendarDownload(calendarEvent({start:new Date(at),end:new Date(at+60000),title,description:t('موعد فلكي محسوب؛ ليس توقعاً شخصياً.','Calculated celestial event, not a personal prediction.'),id:'mx-radar-'+at+'-'+b.dataset.radarReminder}),'mx-astro-event.ics')});
 root.querySelectorAll<HTMLButtonElement>('[data-radar-at]').forEach(b=>b.onclick=()=>{const at=Number(b.dataset.radarAt);if(Number.isFinite(at))updateTime(new Date(at),true)});

 root.querySelectorAll<HTMLButtonElement>('[data-go-time-shift]').forEach(button=>button.onclick=()=>{
  try{if(screen==='travelmode')updateTime(shiftGoTime(selected,observedZone(),button.dataset.goTimeShift as GoTimeStep),true);else updateTime(shiftGoTime(selected,active.zone,button.dataset.goTimeShift as GoTimeStep),true)}
  catch(err){toast(t('تعذّر حساب الوقت المحدد.','Could not calculate the selected time.')+' '+String(err))}
 });
 const goTimeForm=root.querySelector<HTMLFormElement>('#go-time-form');
 if(goTimeForm)goTimeForm.onsubmit=event=>{
  event.preventDefault();
  if(!goTimeForm.reportValidity())return;
  try{if(screen==='travelmode')updateTime(zonedInstant(String(new FormData(goTimeForm).get('moment')),observedZone()),true);else updateTime(zonedInstant(String(new FormData(goTimeForm).get('moment')),active.zone),true)}
  catch(err){toast(t('الساعة غير موجودة أو مكررة بسبب التوقيت الصيفي.','This local time is missing or ambiguous due to daylight saving.'))}
 };
 if(screen==='eclipses')refreshEclipseCountryNames();

 on('focus-refine-peak',()=>{
  const area=root.querySelector<HTMLElement>('#focus-peak-result'),button=root.querySelector<HTMLButtonElement>('#focus-refine-peak'),f=data?currentFocus(rankPrioritySignals({signals:data.signals,natal:data.natal,knownBirthTime:active.known,complete:data.complete}),data.evidence)?.factor:undefined;
  if(!area||!button||!f)return;button.disabled=true;area.textContent=t('جاري تدقيق لحظات الاتصال من بيانات الكواكب…','Checking exact contacts against ephemeris…');
  setTimeout(()=>{
   try{
    const result=refineNatalTransit(f,selected,at=>chart(at,active,true,false).points,21);
    const future=result.events.filter(e=>+e.time>=+selected).sort((a,b)=>+a.time-+b.time);
    area.textContent=future.length
     ?t('أقرب ذروة مؤكدة حسابياً ضمن 21 يوم: ','Next verified exact peak within 21 days: ')+dateText(future[0].time)
     :t('ما انوجد عبور دقيق قادم خلال 21 يوم. ما نعرض ساعة تخمينية.','No exact future crossing found within 21 days; no estimated time is shown.');
   }catch(e){area.textContent=t('التوقيت الدقيق غير متاح: ','Exact timing unavailable: ')+String(e)}
   finally{button.disabled=false}
  },10);
 });

 root.querySelectorAll<HTMLButtonElement>('[data-ui-mode]').forEach(b=>b.onclick=()=>{uiMode=b.dataset.uiMode==='pro'?'pro':'simple';localStorage.setItem('mx.uiMode',uiMode);render()});
 root.querySelectorAll<HTMLButtonElement>('[data-partner-peak]').forEach(button=>button.onclick=()=>{
 const person=profiles.find(p=>p.id===button.dataset.partnerPeak);
 const area=button.nextElementSibling as HTMLElement|null;
 if(!person||!area||!ready)return;
 const instant=new Date(+selected),profilesToCheck=[active,person];
 button.disabled=true;area.textContent=t('دا أتحقق من زوايا دقيقة لكل خارطة…','Verifying exact contacts against both natal charts…');
 setTimeout(()=>{
  const lines:string[]=[];
  for(const owner of profilesToCheck){
   try{
    const r=report(owner,instant),entry=rankPrioritySignals({signals:r.signals,natal:r.natal,knownBirthTime:owner.known,complete:r.complete}).find(x=>x.factor.applying);
    if(!entry){lines.push(esc(owner.name)+': '+t('لا يوجد اتصال مقترب محسوب','No calculated applying contact'));continue}
    const result=refineNatalTransit(entry.factor,instant,at=>chart(at,owner,true,false).points,21);
    const first=result.events.filter(e=>+e.time>=+instant).sort((a,b)=>+a.time-+b.time)[0];
    lines.push(esc(owner.name)+': '+(first?dateText(first.time):t('ماكو ذروة دقيقة قادمة ضمن 21 يوم','No exact future peak in 21 days')));
   }catch(e){lines.push(esc(owner.name)+': '+t('التحقق غير متاح','Verification unavailable'))}
  }
  if(!root.contains(button)||button.dataset.partnerPeak!==person.id)return;
  area.innerHTML=lines.map(line=>'<p>'+line+'</p>').join('');
  button.disabled=false;
 },30);
});
 

 const expandSky=()=>{if(!data)return;showDialog('<div class="mx-expanded-sky"><time class="mx-expanded-sky-time" datetime="'+data.current.date.toISOString()+'">'+dateText(data.current.date,{dateStyle:'full',timeStyle:'medium'})+'</time>'+featuredSkyLegend(data.current.date)+'<div class="mx-expanded-wheel">'+wheel(data.current,undefined,featuredSkyPositions(data.current.date))+'</div></div>');liveSkyLastTick=Date.now();updateLiveSkyWheel(liveSkyLastTick);tickLiveClocks(liveSkyLastTick);};
 on('expand-sky-wheel',expandSky);on('expand-sky-wheel-link',expandSky);
 if(screen==='calendar')bindAstroCalendar();
 root.querySelectorAll<HTMLButtonElement>('[data-signal]').forEach(b=>b.onclick=()=>showSignal(Number(b.dataset.signal)));
 root.querySelectorAll<HTMLButtonElement>('[data-category]').forEach(b=>b.onclick=()=>{filter=b.dataset.category as Category;navigate('signals')});
 root.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter as typeof filter;render()});
 root.querySelectorAll<HTMLButtonElement>('[data-chart]').forEach(b=>b.onclick=()=>{chartMode=b.dataset.chart!;render()});
 root.querySelectorAll<HTMLButtonElement>('[data-soul-category]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.soulCategory);const entry=soulCategories[id-1];if(!entry)return;soulCategory=id;soulTopic=entry.topics[0].id;render();root.querySelector('#soul-reading')?.scrollIntoView({behavior:'smooth',block:'start'})});
 root.querySelectorAll<HTMLButtonElement>('[data-soul-topic]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.soulTopic);if(!Number.isInteger(id)||id<1||id>200)return;soulCategory=Math.ceil(id/8);soulTopic=id;render();root.querySelector('#soul-reading')?.scrollIntoView({behavior:'smooth',block:'start'})});
 root.querySelectorAll<HTMLButtonElement>('[data-soul-scroll]').forEach(b=>b.onclick=()=>root.querySelector('#soul-reading')?.scrollIntoView({behavior:'smooth',block:'start'}));
 const soulPerson=root.querySelector<HTMLSelectElement>('#soul-person-select');if(soulPerson)soulPerson.onchange=()=>{soulPersonId=soulPerson.value;soulCategory=1;soulTopic=1;soulQuery='';render()};
 const searchSoul=root.querySelector<HTMLInputElement>('#soul-search');if(searchSoul)searchSoul.oninput=()=>{const current=searchSoul.value,pos=searchSoul.selectionStart;soulQuery=current;render();const next=root.querySelector<HTMLInputElement>('#soul-search');next?.focus({preventScroll:true});if(next&&pos!==null)next.setSelectionRange(pos,pos)};
 on('soul-ai',async()=>{
  let key='';
  try{
   const {person,natal}=soulViewProfile(),topic=soulTopics.find(x=>x.id===soulTopic);
   if(!topic)throw Error('Invalid Soul topic');
   key=soulAIKey(person,topic.id);soulAIActive=key;soulAIBusy=true;soulAIError='';render();
   const reading=soulReading(natal,topic,{knownTime:person.known});
   if(reading.basisStatus!=='available')throw Error(t('البيانات غير كافية لهالموضوع؛ ما نطلب استنتاج من Ai بلا أساس.','Insufficient evidence for this topic; Ai inference is disabled.'));
   const evidence=reading.basis;
   const response=await fetch('/api/soul',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({topicId:topic.id,language:lang,birthTimeKnown:person.known,evidence}),signal:AbortSignal.timeout(65000)});
   const result=await response.json();
   if(!response.ok)throw Error(result.error||'Ai structured response unavailable');
   if(result.topicId!==topic.id||typeof result.summary!=='string'||!Array.isArray(result.strengths))throw Error('Invalid Soul AI response');
   if(key===soulAIKey(person,topic.id)){
    soulAIResults.set(key,result as SoulAI);if(soulAIResults.size>24)soulAIResults.delete(soulAIResults.keys().next().value!);
   }
  }catch(e){if(key===soulAIActive)soulAIError=String(e)}
  finally{soulAIBusy=false;if(chartMode==='details')render()}
 });
 root.querySelectorAll<HTMLButtonElement>('[data-soul-save]').forEach(b=>b.onclick=()=>{const p=profiles.find(x=>x.id===soulPersonId)??active;if(p.kind!=='self')return;const text=root.querySelector<HTMLTextAreaElement>('#soul-personal-answer')?.value??'';try{sessionStorage.setItem('mx.soul.discovery.v1:'+p.id+':'+soulTopic,text.slice(0,1500));toast(t('انحفظت ملاحظتك لهالجلسة بس','Your note is saved for this session only'))}catch{toast(t('التخزين الخاص مو متاح بهذا المتصفح','Session storage is unavailable'))}});
 root.querySelectorAll<HTMLButtonElement>('[data-soul-clear]').forEach(b=>b.onclick=()=>{const p=profiles.find(x=>x.id===soulPersonId)??active;try{sessionStorage.removeItem('mx.soul.discovery.v1:'+p.id+':'+soulTopic)}catch{}const ta=root.querySelector<HTMLTextAreaElement>('#soul-personal-answer');if(ta)ta.value=''});

 root.querySelectorAll<HTMLButtonElement>('[data-shift]').forEach(b=>b.onclick=()=>updateTime(new Date(+selected+Number(b.dataset.shift)*3600000)));
 root.querySelectorAll<HTMLButtonElement>('[data-heat-at]').forEach(b=>b.onclick=()=>updateTime(new Date(Number(b.dataset.heatAt))));
 root.querySelectorAll<HTMLButtonElement>('[data-relationship-time]').forEach(b=>b.onclick=()=>{navigate('time');updateTime(new Date(Number(b.dataset.relationshipTime)))});
 root.querySelectorAll<HTMLButtonElement>('[data-relationship-calendar]').forEach(b=>b.onclick=()=>{try{const at=new Date(Number(b.dataset.relationshipCalendar));if(+at<Date.now())throw Error(t('هذا الوقت مضى.','This time has passed.'));const mode=b.dataset.relationshipKind,person=profiles.find(p=>p.id===compareId);if(!person||(mode!=='date'&&mode!=='message'))throw Error(t('ما لكينا ملف الشخص. افتح الملف وحاول مرة ثانية.','Person not found. Reopen their profile and try again.'));const title=(mode==='date'?t('فكرة لقاء مع ','Consider a meeting with '):t('فكرة رسالة إلى ','Consider a message to '))+person.name;const ics=calendarEvent({id:'mx-relationship-'+crypto.randomUUID(),start:at,end:new Date(+at+30*60000),title,description:t('تذكير للتخطيط فقط.','Planning reminder only.')},0);calendarDownload(ics,'mx-astro-relationship.ics');toast(t('صار ملف تذكير التقويم جاهز','Calendar reminder prepared'))}catch(e){toast(String(e))}});
 root.querySelectorAll<HTMLButtonElement>('[data-year-at]').forEach(b=>b.onclick=()=>{const date=new Date(Number(b.dataset.yearAt));navigate('time');updateTime(date)});
 root.querySelectorAll<HTMLButtonElement>('[data-lunation-at]').forEach(b=>b.onclick=()=>{navigate('time');updateTime(new Date(Number(b.dataset.lunationAt)))});
 root.querySelectorAll<HTMLButtonElement>('[data-eclipse-at]').forEach(b=>b.onclick=()=>{navigate('time');updateTime(new Date(Number(b.dataset.eclipseAt)))});
 on('check-local-eclipses',()=>{try{const shown=getRealEclipses();
  const first=Math.min(...shown.map(e=>+e.maximum));
  const local=confirmedEclipses(new Date(first-2*86400000),2,{lat:active.lat,lon:active.lon},true);
  const events=shown.map(global=>{
   const match=local.find(e=>e.kind===global.kind&&Math.abs(+e.maximum-+global.maximum)<60000);
   return match??global;
  });const rows=events.map(e=>`<div class="eclipse-local-row"><b>${e.kind==='solar'?t('كسوف','Solar'):t('خسوف','Lunar')} · ${dateText(e.maximum)}</b><p>${!e.local?t('الدالة المحلية غير متاحة','Local API unavailable'):e.local.visible?t('مرئي هندسياً من الإحداثيات المحفوظة','Geometrically visible from saved coordinates'):t('غير مرئي من هذه الإحداثيات','Not visible from these coordinates')}</p>${e.local?.maximum?`<small>${t('ذروة الحدث محلياً','Local maximum')}: ${dateText(e.local.maximum)}</small>`:''}</div>`).join('');showDialog(`<h2>${t('نتيجة الرؤية من الإحداثيات المحفوظة','Visibility from saved coordinates')}</h2><p>${esc(placeCityLabel(active.city))} · ${active.lat.toFixed(3)}, ${active.lon.toFixed(3)}</p><p>${t('هذه إحداثيات ملف الميلاد، مو GPS الحالي؛ نتائج الرؤية مشروطة بصحة الإحداثيات وخط الأفق وحالة الطقس.','This is the saved birth location, not live GPS. Visibility assumes accurate coordinates and unobstructed horizon; weather is not modeled.')}</p>${rows}`)}catch(err){toast(String(err))}});
  on('load-named-asteroids',()=>{void refreshAsteroidEphemerides()});
 const astSelect=root.querySelector<HTMLSelectElement>('#asteroid-category');if(astSelect)astSelect.onchange=()=>{const v=astSelect.value;if(v==='all'||categories.includes(v as Category)){asteroidCategory=v as Category|'all';render()}};
 const spanSelect=root.querySelector<HTMLSelectElement>('#heat-span');if(spanSelect)spanSelect.onchange=()=>{const span=Number(spanSelect.value);if(span===30||span===90||span===365){heatmapSpan=span;render()}};
 const heatSelect=root.querySelector<HTMLSelectElement>('#heat-category');if(heatSelect)heatSelect.onchange=()=>{const value=heatSelect.value;if(value==='average'||categories.includes(value as Category)){heatmapCategory=value as Category|'average';render()}};
 root.querySelectorAll<HTMLButtonElement>('[data-now]').forEach(b=>b.onclick=()=>updateTime(new Date(),false));
 root.querySelectorAll<HTMLButtonElement>('[data-compare]').forEach(b=>b.onclick=()=>{try{compareId=b.dataset.compare!;render()}catch(e){toast(String(e))}});
 root.querySelectorAll<HTMLButtonElement>('[data-edit]').forEach(b=>b.onclick=()=>editProfile(profiles.find(p=>p.id===b.dataset.edit)!));
 on('tools',()=>{showDialog(`<h2>${t('استكشف أكثر','Explore more')}</h2>${nav(primaryRoutes)}<div class="mx-tools-extra">${nav(['signals','asteroids','lunar','eclipses','advanced','evidence','ai'])}</div>`);root.querySelectorAll<HTMLButtonElement>('dialog [data-go]').forEach(b=>b.onclick=()=>{closeDialog();navigate(b.dataset.go!)});});
 const clockSelect=root.querySelector<HTMLSelectElement>('#clock-format');if(clockSelect)clockSelect.onchange=()=>{clockFormat=clockSelect.value==='12'?'12':'24';localStorage.setItem('mx.clockFormat',clockFormat);render()};
 on('language',()=>{setLang(lang==='ar'?'en':'ar');aiAnswer='';aiAnswerQuality=null;render()});on('settings-language',()=>{setLang(lang==='ar'?'en':'ar');aiAnswer='';aiAnswerQuality=null;render()});
 on('refresh',()=>{cache.clear();updateTime(new Date(),false);toast(t('تحدّثت الحسابات','Calculations refreshed'))});
 const select=root.querySelector<HTMLSelectElement>('#active-profile');if(select)select.onchange=()=>{if(screen==='chart'){if(!profiles.some(p=>p.id===select.value))return;soulPersonId=select.value;render();return}active=profiles.find(p=>p.id===select.value)!;localStorage.setItem('mx.active',active.id);compareId='';cache.clear();recalculate();render()};
 const tf=root.querySelector<HTMLFormElement>('#time-form');if(tf)tf.onsubmit=e=>{e.preventDefault();try{updateTime(zonedInstant(String(new FormData(tf).get('moment')),active.zone))}catch(err){toast(t('الوقت غير صالح أو ملتبس بسبب التوقيت الصيفي.','Invalid or ambiguous local time. Check daylight saving transitions.'))}};
 const newPerson=()=>editProfile({...defaultProfile,id:crypto.randomUUID(),name:'',date:'',time:'12:00',known:false,kind:'friend',sex:undefined},true);on('add-person',newPerson);on('add-first',newPerson);
 bindProfileForm(root);on('export-report',()=>download({schema:2,calculationVersion:CALCULATION_VERSION,conventions:{zodiac:'tropical',frame:'geocentric',houses:active.known&&data?.natal.cusps.length===12?'Placidus':'omitted',birthTimeKnown:active.known,timeZone:active.zone,calendarCheckpoints:[...CALENDAR_SAMPLE_HOURS],exactTimes:'numerical root search only',indices:'symbolic, not calibrated event probabilities'},sourcePortCommit:'5f9b1990f5f2ad154ee325e68fd229666b80ff5a',engine:engineVersion,notice:notice(),report:data},'mx-astro-calculation.json'));
 on('backup',()=>download({schema:1,exportedAt:new Date().toISOString(),profiles,journal:readJournal()},'mx-astro-private-backup.json'));
 on('push-status',async()=>{try{const state=await getPushStatus();toast(state.configured?(state.schedulerEnabled?t('خدمة الخلفية مفعّلة من السيرفر','Background push server and scheduler active'):t('الاشتراك موجود لكن مجدول الإرسال مو مفعّل بعد','Subscription backend exists but scheduled sending is not confirmed')):t('خدمة الخلفية بعد تحتاج ربط D1 ومفاتيح VAPID بـCloudflare','Cloudflare D1 and VAPID keys are not connected'))}catch(e){toast(String(e))}});
 on('push-subscribe',async()=>{try{
  if(!pushAvailableOnThisDevice())throw Error(t('هذا المتصفح ما يدعم Web Push. على الآيفون افتح أيقونة الموقع من الشاشة الرئيسية.','Web Push unsupported; on iPhone open the installed Home Screen app.'));
  const permission=Notification.permission==='granted'?'granted':await Notification.requestPermission();
  if(permission!=='granted')throw Error(t('إذن الإشعارات مرفوض','Notifications permission denied'));
  const schedule=moonPushSchedule();
  const response=await subscribeBackgroundPush(eyeSettings,active.zone,schedule);
  eyeSettings={...eyeSettings,enabled:true};saveEyeSettings(eyeSettings);
  toast(response.schedulerEnabled?t('تنبيهات الخلفية اشتركت. استعمل إشعار التجربة للتحقق من جهازك.','Background subscription saved. Send a test to verify this device.'):t('تم حفظ الاشتراك لكن إرسال الخلفية يحتاج تفعيل المجدول','Subscribed, but the background scheduler is not enabled yet'));
  render();
 }catch(e){toast(String(e))}});
 on('push-test',async()=>{try{const response=await sendBackgroundPushTest();toast(response.sent?t('انرسل اختبار حقيقي لخدمة الإشعارات','A real Web Push test was sent'):t('الاختبار ما تأكد','Push test unconfirmed'))}catch(e){toast(String(e))}});
 on('push-unsubscribe',async()=>{try{const response=await unsubscribeBackgroundPush();toast(response.remotelyRemoved===false?t('انلغى اشتراك المتصفح؛ إلغاء تسجيل السيرفر يتطلب اتصال','Unsubscribed browser; server record could not be removed now'):t('انلغى اشتراك تنبيهات الخلفية لهذا الجهاز','This device unsubscribed from background alerts'))}catch(e){toast(String(e))}});
 on('eye-toggle',async()=>{const disabling=eyeSettings.enabled;eyeSettings={...eyeSettings,enabled:!eyeSettings.enabled};saveEyeSettings(eyeSettings);if(disabling&&backgroundPushOptedIn()){try{const off=await unsubscribeBackgroundPush();if(!off.remotelyRemoved)toast(t('تنبيهات الجهاز توقفت؛ يحتاج اتصال لحذف الاشتراك من السيرفر.','Local notifications stopped; reconnect to remove the remote subscription.'))}catch(e){toast(String(e))}}if(eyeSettings.enabled&&typeof Notification!=='undefined'&&Notification.permission==='default'){try{await Notification.requestPermission()}catch{}}render();void runEyeCheck()});
 for(const field of root.querySelectorAll<HTMLInputElement>('[data-eye]'))field.onchange=()=>{const key=field.dataset.eye;if(key==='moon'||key==='hourly'||key==='daily'){eyeSettings={...eyeSettings,[key]:field.checked};saveEyeSettings(eyeSettings);if(backgroundPushOptedIn()&&eyeSettings.enabled&&ready)void refreshBackgroundPushIfNeeded(eyeSettings,active.zone,moonPushSchedule(),0).catch(e=>toast(String(e)))}};
 const syncField=root.querySelector<HTMLTextAreaElement>('#sync-code');if(syncField)syncField.oninput=()=>{syncCode=syncField.value.trim()};
 on('sync-new',()=>{if(syncCode&&!confirm(t('رح تغيّر رمز الاتصال الحالي. تأكد محتفظ بالقديم إذا عندك بيانات مرفوعة عليه.','This replaces the current connection code. Keep the previous one if data is synced to it.')))return;syncCode=createSyncCode();render();toast(t('انعمل رمز اتصال جديد، انسخه وخزّنه','New private sync code created. Copy and store it safely'))});
 on('sync-copy',async()=>{try{parseSyncCode(syncCode);await navigator.clipboard.writeText(syncCode);toast(t('انسخ الرمز للجهاز الثاني بدون كلمة السر','Connection code copied; share the passphrase separately'))}catch(e){toast(String(e))}});
 on('sync-test',async()=>{const status=await syncStatus();toast(status.configured?t('قاعدة المزامنة متصلة ومهيأة','Secure sync database is connected'):t('المزامنة السحابية تحتاج ربط MX_SYNC_DB من Cloudflare','Cloudflare D1 binding MX_SYNC_DB is not configured'))});
 on('sync-upload',async()=>{try{parseSyncCode(syncCode);const pass=root.querySelector<HTMLInputElement>('#sync-passphrase')?.value??'';if(vaultOpened())await flushVault();const rev=syncRevisions.get(syncCode)??0;const result=await uploadEncrypted(syncCode,pass,rev,{schema:1,exportedAt:new Date().toISOString(),profiles,journal:readJournal()});syncRevisions.set(syncCode,result.revision);const input=root.querySelector<HTMLInputElement>('#sync-passphrase');if(input)input.value='';toast(t('ارتفعت النسخة مشفّرة فقط. رقم النسخة: ','Encrypted backup uploaded. Version: ')+result.revision)}catch(e){toast(String(e))}});
 on('sync-download',async()=>{try{parseSyncCode(syncCode);const pass=root.querySelector<HTMLInputElement>('#sync-passphrase')?.value??'';const result=await downloadEncrypted(syncCode,pass);const restored=parseBackup(JSON.stringify(result.payload));const journal=parseJournalBackup((result.payload as any)?.journal,new Set(restored.map(x=>x.id)));const mergedProfiles=[...new Map([...restored,...profiles].map(p=>[p.id,p])).values()];if(mergedProfiles.length>100)throw Error('Merge would exceed 100 profiles');const mergedJournal=[...new Map([...journal,...readJournal()].map(e=>[e.id,e])).values()];if(mergedJournal.length>250)throw Error('Merge would exceed 250 journal entries');if(!confirm(t('النسخة موجودة: '+restored.length+' ملف و'+journal.length+' سجل. تريد تدمجها ويا ملفات هذا الجهاز؟ الملفات الموجودة ما تنحذف.','Remote backup contains '+restored.length+' profiles and '+journal.length+' notes. Merge into this device, preserving existing data?')))return;saveProfiles(mergedProfiles);writeJournal(mergedJournal);profiles=mergedProfiles;syncRevisions.set(syncCode,result.revision);const input=root.querySelector<HTMLInputElement>('#sync-passphrase');if(input)input.value='';toast(t('تم دمج النسخة المشفرة بدون مسح بيانات هذا الجهاز','Encrypted backup merged without discarding existing local data'));render()}catch(e){toast(String(e))}});
 on('vault-enable',async()=>{try{if(isVaultConfigured())return;const field=root.querySelector<HTMLInputElement>('#vault-password');const pass=field?.value??'';if(!confirm(t('راح تتشفّر الملفات والسجل، وتحتاج كلمة السر كل مرة تفتح الموقع. سوّيت نسخة احتياطية مشفّرة؟','Your browser profiles and journal will be encrypted. Every visit will require this passphrase. Do you have a separate encrypted backup?')))return;await setupVault(pass,profiles,readJournal());if(field)field.value='';toast(t('الخزنة المشفّرة تفعّلت بنجاح','Local encrypted vault enabled'));render()}catch(e){toast(String(e))}});
 on('secure-backup',async()=>{try{const field=root.querySelector<HTMLInputElement>('#secure-passphrase');const password=field?.value??'';const wrapped=await encryptBackup({schema:1,exportedAt:new Date().toISOString(),profiles,journal:readJournal()},password);download(wrapped,'mx-astro-encrypted-backup.json');if(field)field.value='';toast(t('انحفظت النسخة المشفّرة','Encrypted backup exported'))}catch(e){toast(String(e))}});
 const protectedInput=root.querySelector<HTMLInputElement>('#secure-restore');if(protectedInput)protectedInput.onchange=async()=>{try{
  const file=protectedInput.files?.[0];if(!file)return;if(file.size>1500000)throw Error('Encrypted backup is too large');
  const field=root.querySelector<HTMLInputElement>('#secure-passphrase');const password=field?.value??'';
  const raw=JSON.parse(await file.text());const decrypted=await decryptBackup(raw,password);const restored=parseBackup(JSON.stringify(decrypted));const restoredJournal=parseJournalBackup((decrypted as {journal?:unknown}).journal,new Set(restored.map(p=>p.id)));if(field)field.value='';
  showDialog(`<h2>${t('استيراد نسخة مشفّرة','Import encrypted backup')}</h2><p>${restored.length} ${t('ملف. هل تريد استبدال بياناتك الحالية؟','profiles. Replace existing browser profiles?')}</p><button class="primary" id="confirm-secure-restore">${t('نعم، استبدل','Confirm replacement')}</button>`);
  root.querySelector<HTMLButtonElement>('#confirm-secure-restore')!.onclick=async(event)=>{const button=event.currentTarget as HTMLButtonElement;if(button.disabled)return;button.disabled=true;try{if(vaultOpened())await replaceVaultContents(restored,restoredJournal);else{saveProfiles(restored);writeJournal(restoredJournal)}profiles=restored;active=profiles.find(p=>p.kind==='self')??profiles[0];localStorage.setItem('mx.active',active.id);cache.clear();moonCache=null;selected=new Date();closeDialog();recalculate();render();toast(t('تم استيراد النسخة المشفّرة','Encrypted backup imported'))}catch(e){toast(t('تعذر حفظ النسخة: ','Could not save backup: ')+String(e))}finally{button.disabled=false}};
 }catch(e){toast(t('فشل فك تشفير النسخة: ','Could not decrypt backup: ')+String(e))}};
 const restore=root.querySelector<HTMLInputElement>('#restore');if(restore)restore.onchange=async()=>{try{const file=restore.files?.[0];if(!file)return;if(file.size>1000000)throw Error('Backup too large');const rawText=await file.text();const restored=parseBackup(rawText);const restoredJournal=parseJournalBackup(JSON.parse(rawText).journal,new Set(restored.map(p=>p.id)));showDialog(`<h2>${t('استيراد النسخة','Import backup')}</h2><p>${restored.length} ${t('ملف. راح نستبدل الملفات الحالية بهالنسخة.','profiles. This replaces your current profiles.')}</p><button class="primary" id="confirm-restore">${t('استبدال الملفات','Replace profiles')}</button>`);document.querySelector<HTMLButtonElement>('#confirm-restore')!.onclick=async(event)=>{const button=event.currentTarget as HTMLButtonElement;if(button.disabled)return;button.disabled=true;try{if(vaultOpened())await replaceVaultContents(restored,restoredJournal);else{saveProfiles(restored);writeJournal(restoredJournal)}profiles=restored;active=profiles.find(p=>p.kind==='self')??profiles[0];localStorage.setItem('mx.active',active.id);cache.clear();closeDialog();recalculate();render();toast(t('تم الاستيراد','Backup imported'))}catch(e){toast(t('تعذر حفظ النسخة: ','Could not save backup: ')+String(e))}finally{button.disabled=false}}}catch(e){toast(t('النسخة غير صالحة: ','Invalid backup: ')+String(e))}};
 on('delete-profile',()=>{if(profiles.length===1)return toast(t('لازم يبقى ملف واحد على الأقل.','Keep at least one profile.'));showDialog(`<h2>${t('حذف الملف؟','Delete profile?')}</h2><p>${esc(active.name)}</p><button id="confirm-delete" class="primary">${t('حذف من هالمتصفح','Delete from this browser')}</button>`);document.querySelector<HTMLButtonElement>('#confirm-delete')!.onclick=()=>{writeJournal(readJournal().filter(x=>x.personId!==active.id));profiles=profiles.filter(p=>p.id!==active.id);saveProfiles(profiles);active=profiles.find(p=>p.kind==='self')??profiles[0];cache.clear();closeDialog();recalculate();render()}});
 on('export-lunar-calendar',()=>{try{const w=moonWindow();const moment=w.isVoid?w.ingressAt:w.vocStartsAt;if(+moment<Date.now())return toast(t('هذا الموعد مضى. اختار وقت حالي أو مستقبلي.','That event is in the past. Select a current or future moment.'));const ics=calendarEvent({id:'mx-lunar-'+(+moment),start:moment,end:w.isVoid?new Date(+moment+15*60000):w.ingressAt,title:w.isVoid?'MX Astro: Moon enters next sign':'MX Astro: Moon VOC begins',description:'Swiss Ephemeris calculation; classical six-planet convention. Symbolic astrological timing.'});calendarDownload(ics,'mx-astro-moon.ics');toast(t('تم تجهيز ملف التقويم للتنبيه','Calendar reminder file prepared'))}catch(e){toast(String(e))}});
 on('install',async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null}else toast(t('استخدم قائمة المتصفح ← تثبيت التطبيق، أو مشاركة ← إضافة إلى الشاشة الرئيسية على الآيفون.','Use your browser menu → Install app, or Share → Add to Home Screen on iPhone.'))});
}
function on(id:string,action:()=>void){const e=root.querySelector<HTMLElement>('#'+id);if(e)e.onclick=action}
function bindProfileForm(scope:ParentNode){
 const form=scope.querySelector<HTMLFormElement>('#profile-form');if(!form)return;
 const knownField=form.querySelector<HTMLInputElement>('[name=known]')!;
 const timeField=form.querySelector<HTMLInputElement>('[name=time]')!;
 knownField.onchange=()=>{
  timeField.disabled=!knownField.checked;
  timeField.required=knownField.checked;
 };
 const input=form!.querySelector<HTMLInputElement>('#place-search')!,options=form!.querySelector<HTMLDivElement>('#place-results')!;
 const chosen=form!.querySelector<HTMLDivElement>('#chosen-place')!,zone=form!.querySelector<HTMLSelectElement>('[name=zone]')!;
 let token=0,searchDelay=0;
 async function findPlaces(detailed=false){
  const query=input.value.trim(),request=++token;
  options.innerHTML='';if(query.length<2)return;
  options.textContent=t('دا أدوّر على المدن…','Searching for places…');
  try{
   const response=await fetch('/api/places?q='+encodeURIComponent(query)+(detailed?'&detailed=1':''),{signal:AbortSignal.timeout(12000)});
   if(!response.ok)throw Error(t('خدمة المدن غير متاحة حالياً.','City search is temporarily unavailable.'));
   const payload=await response.json() as {results?:{name:string;label:string;lat:number;lon:number;zone:string}[]};
   if(request!==token)return;
   const matches=payload.results??[];
   options.innerHTML=matches.length?'':t('ما لقيت مكان مطابق، جرّب اسم المحافظة أو الاسم بالإنكليزي.','No matching place. Try the province or English spelling.');
   for(const city of matches){
    const item=document.createElement('button');item.type='button';item.className='place-option';item.textContent=city.name;item.setAttribute('role','option');
    item.onclick=()=>{
     form!.querySelector<HTMLInputElement>('[name=city]')!.value=city.label;
     form!.querySelector<HTMLInputElement>('[name=lat]')!.value=String(city.lat);
     form!.querySelector<HTMLInputElement>('[name=lon]')!.value=String(city.lon);
     if(![...zone.options].some(o=>o.value===city.zone)){const o=new Option(timezoneCityLabel(city.zone),city.zone);zone.add(o)}
     zone.value=city.zone;form!.dataset.placeSelected='yes';input.value=city.name;chosen.textContent=city.name;
     options.innerHTML='';form!.querySelector('.form-error')!.textContent='';
    };options.appendChild(item);
   }
  }catch(e){if(request===token)options.textContent=String(e)}
 }
 input.addEventListener('input',()=>{form!.dataset.placeSelected='no';chosen.textContent=t('اختار مكان من نتائج البحث','Choose a result to confirm the location');window.clearTimeout(searchDelay);searchDelay=window.setTimeout(findPlaces,350)});
 input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();window.clearTimeout(searchDelay);void findPlaces()}});
 const detailed=form!.querySelector<HTMLButtonElement>('#place-detailed');if(detailed)detailed.onclick=()=>{window.clearTimeout(searchDelay);void findPlaces(true)};
 form.onsubmit=e=>{e.preventDefault();try{
  if(form!.dataset.placeSelected!=='yes')throw Error(t('اختار المدينة من النتائج حتى تنحط الإحداثيات تلقائياً.','Choose a city from search results so coordinates are set automatically.'));
  const f=new FormData(form);const p=validateProfile({id:String(f.get('id')),name:String(f.get('name')).trim(),date:String(f.get('date')),time:knownField.checked?timeField.value:'12:00',zone:String(f.get('zone')).trim(),lat:Number(f.get('lat')),lon:Number(f.get('lon')),city:String(f.get('city')).trim(),known:f.get('known')==='on',kind:String(f.get('kind')) as Profile['kind'],sex:(f.get('sex')||undefined) as Profile['sex']});
  const next=profiles.some(i=>i.id===p.id)?profiles.map(i=>i.id===p.id?p:i):[...profiles,p];
  if(!next.some(p=>p.kind==='self'))throw Error(t('لازم يبقى ملف شخصي واحد على الأقل.','Keep at least one My profile.'));
  saveProfiles(next);profiles=next;if(active.id===p.id)active=p.kind==='self'?p:profiles.find(p=>p.kind==='self')!;
  cache.clear();closeDialog();recalculate();render();toast(t('انحفظ الملف والمنطقة الزمنية والموقع','Profile, location and timezone saved'));
 }catch(err){form!.querySelector('.form-error')!.textContent=String(err)}};
}
function showDialog(html:string){const d=root.querySelector<HTMLDialogElement>('#detail')!;d.querySelector('#dialog-content')!.innerHTML=`<button id="close-dialog" class="icon-button close" aria-label="${t('إغلاق','Close')}">×</button>${html}`;d.querySelector<HTMLButtonElement>('#close-dialog')!.onclick=closeDialog;d.showModal()}
function closeDialog(){closeDropdown();root.querySelector<HTMLDialogElement>('#detail')?.close()}
function editProfile(p:Profile,isNew=false){showDialog(`<h2>${isNew?t('إضافة شخص','Add person'):t('تعديل الملف','Edit profile')}</h2>${profileForm(p,isNew)}${!isNew?`<button id="remove-person" class="text-button danger">${t('حذف الملف','Delete profile')}</button>`:''}`);bindProfileForm(root.querySelector('dialog')!);const remove=root.querySelector<HTMLButtonElement>('#remove-person');if(remove)remove.onclick=()=>{if(p.kind==='self'&&profiles.filter(p=>p.kind==='self').length===1)return toast(t('لازم يبقى ملف شخصي واحد.','Keep one My profile.'));showDialog(`<h2>${t('حذف الملف؟','Delete profile?')}</h2><p>${esc(p.name)}</p><button id="confirm-remove" class="primary">${t('حذف من هالمتصفح','Delete from this browser')}</button>`);root.querySelector<HTMLButtonElement>('#confirm-remove')!.onclick=()=>{profiles=profiles.filter(i=>i.id!==p.id);saveProfiles(profiles);if(active.id===p.id)active=profiles.find(p=>p.kind==='self')!;compareId='';cache.clear();closeDialog();recalculate();render();toast(t('انحذف الملف','Profile deleted'))}}}
function showSignal(i:number){const s=data!.signals[i],text=copy(s),review=reviewSignal(s);showDialog(`<span class="eyebrow">${cat(s.category)} · ${tone(s)}</span><h2>${text.title}</h2><div class="detail-score">${data!.scores[s.category]}<small>/100 · Tier ${s.tier}</small></div><div class="direct-advice"><p><b>${t('الزين','Good')}</b>${text.good}</p><p><b>${t('انتبه','Watch out')}</b>${text.careful}</p><p><b>${t('سوي هالشي','Do this')}</b>${text.action}</p></div>${review.contradictory?`<p class="intel-audit">${t('تنبيه: توجد إشارات داعمة ومتحدية معاً، فلا تعتبر اتجاه النصيحة مؤكداً.','Both supportive and challenging contacts coexist; this is not a confident one-sided reading.')}</p>`:''}<details class="evidence-technical"><summary>${t('تفاصيل الحساب','Calculation details')}</summary><h3>${t('الدليل المحسوب','Calculated evidence')}</h3>${s.factors.map(e=>`<div class="evidence-line"><p>${technical(e)}</p><small>${t('الوزن','Weight')}: ${e.weight.toFixed(4)} · ${t('أقصى أورب','Maximum orb')}: ${e.maximumOrb}°</small>${e.exact?`<small>${t('تقدير الذروة الخطي','Linear peak estimate')}: ${dateText(new Date(e.exact),{dateStyle:'medium',timeStyle:'short'})}</small>`:''}</div>`).join('')}<div class="precision-tool"><button class="secondary" id="refine-signal">${t('دقق أقوى اتصال بحساب الحركة الفعلية','Refine strongest contact from sampled ephemeris')} ↗</button><p class="subtle">${t('البحث يدقق اتصالاً واحداً ضمن ±21 يوم من الوقت المختار، وقد لا يجد ذروة ضمن النافذة. يختلف عن التقدير الخطي.','Searches one contact over a ±21-day window. An exact hit may not occur in that window. This differs from linear estimation.')}</p><div id="precision-result" role="status"></div></div></details>`);const button=root.querySelector<HTMLButtonElement>('#refine-signal');if(button)button.onclick=()=>{const area=root.querySelector('#precision-result');const first=s.factors[0];if(!area||!first)return;button.disabled=true;area.textContent=t('دا أحسب ذروة الاتصال…','Refining exact contact…');try{const result=refineNatalTransit(first,selected,at=>chart(at,active,true,false).points,21);area.innerHTML=result.nearest?`<p><b>${t('الذروة الفلكية الأقرب ضمن نافذة البحث','Nearest exact astronomical contact in search window')}: ${dateText(result.nearest.time)}</b></p><small>${result.events.length} ${t('لحظات دقيقة تم إيجادها (بحد تقريبي دقيقة واحدة)','exact crossings (about one-minute search tolerance)')}</small>`:`<p>${t('ماكو ذروة دقيقة خلال ±21 يوم. ما تم تخمين موعد.','No exact crossing within ±21 days; no time was invented.')}</p>`}catch(e){area.textContent=t('تعذر حساب الذروة: ','Could not refine contact: ')+String(e)}finally{button.disabled=false}}}
function toast(message:string){clearTimeout(toastTimer);const el=root.querySelector('#toast');if(el){el.textContent=message;el.classList.add('visible');toastTimer=setTimeout(()=>el.classList.remove('visible'),6500)}}
function recalculate(){if(!ready)return;try{data=getReport();error=''}catch(e){data=undefined;error=String(e);aiAnswer='';aiAnswerAt='';aiAnswerQuality=null;aiRequestId++;aiBusy=false}}
function updateTime(at:Date,pin=true){const before=selected;try{const r=getReport(at);selected=at;liveTimePinned=pin;data=r;error='';aiAnswer='';aiAnswerAt='';aiAnswerQuality=null;aiRequestId++;aiBusy=false;if(screen==='ai'){aiResponseSignature='';aiLastCheckMinute=-1;aiNextRequestAt=0}render()}catch(e){selected=before;toast(String(e))}}

/** Clock updates reuse the rendered shell; edits, scroll and navigation state are retained. */

/** Keep countdown rings in sync without rerendering, scrolling, or losing focus. */
function updateLunarGauge(kind:'moon'|'voc',now:number){
 const el=root.querySelector<HTMLElement>('[data-lunar-gauge="'+kind+'"]');if(!el)return;
 const start=Number(el.dataset.gaugeStart),end=Number(el.dataset.gaugeEnd),signStart=Number(el.dataset.gaugeSignStart);
 if(!Number.isFinite(now)||!Number.isFinite(start)||!Number.isFinite(end)||end<=start)return;
 const vocStart=Number(el.dataset.gaugeVocStart);
 el.classList.toggle('is-voc',vocColorState(vocStart,end,now)==='is-voc');
 el.classList.toggle('is-clear',vocColorState(vocStart,end,now)==='is-clear');
 const phase=kind==='voc'?vocPhase(start,end,now):'active';
 const a=kind==='voc'&&phase==='upcoming'?signStart:start;
 const b=kind==='voc'&&phase==='upcoming'?start:end;
 const percentage=elapsedPercent(a,b,now),rounded=displayProgressPercent(percentage);
 const label=kind==='moon'?t('الوقت المنقضي ببرج القمر','Time elapsed in Moon sign'):phase==='active'
  ?t('تقدّم مرحلة خلو المسار','Void-of-course progress')
  :phase==='upcoming'?t('التقدّم لحد بداية خلو المسار','Progress toward VOC'):t('اكتمل خلو المسار','VOC complete');
 const remaining=Math.max(0,Math.ceil((b-now)/1000));
 const timer=[Math.floor(remaining/3600),Math.floor(remaining%3600/60),remaining%60].map(n=>String(n).padStart(2,'0')).join(':');
 const pct=el.querySelector<HTMLElement>('[data-gauge-percent]'),lbl=el.querySelector<HTMLElement>('[data-gauge-label]');
 const tm=el.querySelector<HTMLElement>('[data-gauge-time]'),ring=el.querySelector<SVGCircleElement>('.mx-lunar-gauge-progress');
 const bar=el.querySelector<HTMLElement>('[role="progressbar"]');
 if(pct&&pct.textContent!==rounded+'%')pct.textContent=rounded+'%';
 if(lbl&&lbl.textContent!==label)lbl.textContent=label;
 if(tm&&tm.textContent!==timer)tm.textContent=timer;
 if(ring)ring.style.strokeDashoffset=String(60*Math.PI*(1-percentage/100));
 if(bar){bar.setAttribute('aria-label',label);bar.setAttribute('aria-valuenow',String(rounded))}
}
/** Tick the Today Moon/VOC rings every second and force a new ephemeris
 * window on ingress or when VOC changes state. Keeps lunar-page rings shared. */
function updateTodayMoonGauges(now:number):boolean{
 const card=root.querySelector<HTMLElement>('.mx-today-moon-gauges[data-sign-end]');
 if(!card)return false;
 const signEnd=Number(card.dataset.signEnd),vocStart=Number(card.dataset.vocStart),vocEnd=Number(card.dataset.vocEnd);
 if(!Number.isFinite(signEnd)||!Number.isFinite(vocStart)||!Number.isFinite(vocEnd))return false;
 const isVoid=vocColorState(vocStart,vocEnd,now)==='is-voc';
 const changed=card.classList.contains('is-voc')!==isVoid;
 card.classList.toggle('is-voc',isVoid);
 card.classList.toggle('is-clear',!isVoid);
 updateLunarGauge('moon',now);
 updateLunarGauge('voc',now);
 return changed||now>=signEnd;
}
/** Flip the Today lunar panel immediately on ephemeris VOC boundaries. */
function updateTodayVocStatus(now:number):boolean{
 const card=root.querySelector<HTMLElement>('.mx-focus-lunar-status');
 if(!card)return false;
 const start=Number(card.dataset.vocStart),end=Number(card.dataset.vocEnd);
 if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start)return false;
 const phase=vocPhase(start,end,now),active=vocColorState(start,end,now)==='is-voc';
 const changed=card.classList.contains('is-voc')!==active;
 if(changed){card.classList.toggle('is-voc',active);card.classList.toggle('is-clear',!active)}
 // The two Today gauges rise continuously through the real sign/VOC phase.
 card.querySelectorAll<HTMLProgressElement>('progress[data-moon-progress]').forEach(progress=>{
  const from=Number(progress.dataset.progressStart),to=Number(progress.dataset.progressEnd);
  const value=elapsedPercent(from,to,now);
  if(Math.abs(progress.value-value)>.001)progress.value=value;
 });
 // An expired sign window must be recalculated, even if it is now green.
 return changed||phase==='elapsed';
}
function updateLiveVocClock(now:number):boolean{
 updateLunarGauge('moon',now);updateLunarGauge('voc',now);
 const mansion=root.querySelector<HTMLElement>('[data-mansion-end]');
 const mansionEnd=mansion?Number(mansion.dataset.mansionEnd):NaN;
 let mansionExpired=false;
 if(Number.isFinite(mansionEnd)){
  mansionExpired=now>=mansionEnd;
  const left=Math.max(0,Math.ceil((mansionEnd-now)/1000));
  const clock=[Math.floor(left/3600),Math.floor(left%3600/60),left%60].map(n=>String(n).padStart(2,'0')).join(':');
  const target=mansion?.querySelector<HTMLElement>('[data-mansion-clock]');
  if(target&&target.textContent!==clock)target.textContent=clock;
 }
 const card=root.querySelector<HTMLElement>('.mx-voc-status');
 if(!card)return mansionExpired;
 const start=Number(card.dataset.vocStart),end=Number(card.dataset.vocEnd);
 if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start)return mansionExpired;
 const phase=vocPhase(start,end,now);
 if(phase==='elapsed'||card.classList.contains('is-voc')!==(phase==='active'))return true;
 return mansionExpired;
}

/** Reconcile live markup without replacing stable wheels, expanded details,
 * scroll containers or touched controls. Replacing innerHTML would reset zoom. */
function reconcileLiveNode(current:Node,incoming:Node,preserveLiveWheels=false):void{
 if(current.nodeType!==incoming.nodeType||current.nodeName!==incoming.nodeName){
  current.parentNode?.replaceChild(incoming.cloneNode(true),current);return;
 }
 if(current.nodeType===Node.TEXT_NODE||current.nodeType===Node.COMMENT_NODE){
  if(current.nodeValue!==incoming.nodeValue)current.nodeValue=incoming.nodeValue;
  return;
 }
 if(current.nodeType!==Node.ELEMENT_NODE)return;
 const element=current as Element,next=incoming as Element;
 // Only the ephemeris ticker updates SVGs; keep the last computed live
 // position through slower narrative ticks to prevent visual rewind.
 if(preserveLiveWheels&&element.matches('svg.chart-wheel'))return;
 const keepOpen=element.tagName==='DETAILS'&&element.hasAttribute('open');
 const keepWheelStyle=element.matches('svg.chart-wheel')?element.getAttribute('style'):null;
 for(const attr of Array.from(element.attributes)){
  if(!next.hasAttribute(attr.name)&&!(attr.name==='style'&&keepWheelStyle!==null))element.removeAttribute(attr.name);
 }
 for(const attr of Array.from(next.attributes)){
  if(attr.name==='style'&&keepWheelStyle!==null)continue;
  if(element.getAttribute(attr.name)!==attr.value)element.setAttribute(attr.name,attr.value);
 }
 if(keepOpen)element.setAttribute('open','');
 const currentChildren=Array.from(element.childNodes),nextChildren=Array.from(next.childNodes);
 for(let i=0;i<Math.max(currentChildren.length,nextChildren.length);i++){
  const oldChild=currentChildren[i],newChild=nextChildren[i];
  if(!oldChild){if(newChild)element.appendChild(newChild.cloneNode(true));continue}
  if(!newChild){oldChild.parentNode?.removeChild(oldChild);continue}
  reconcileLiveNode(oldChild,newChild,preserveLiveWheels);
 }
}
function reconcileLiveHTML(current:Element,html:string,preserveLiveWheels=false){
 const template=document.createElement('template');
 template.innerHTML=html;
 const next=template.content.firstElementChild;
 if(next)reconcileLiveNode(current,next,preserveLiveWheels);
}
/** Exact Swiss-Ephemeris positions are recalculated frequently even while a
 * sky wheel is enlarged. The existing SVG element is retained during updates. */
function updateLiveSkyWheel(now:number){
 if(!ready||liveTimePinned||document.visibilityState==='hidden')return;
 const small=root.querySelector<SVGElement>('.sky-card svg.chart-wheel');
 const todayWheel=screen==='today'?root.querySelector<SVGElement>('.mx-today-sky svg.chart-wheel'):null;
 const enlarged=root.querySelector<SVGElement>('#detail[open] .mx-expanded-wheel svg.chart-wheel');
 const chartWheel=screen==='chart'&&chartMode!=='natal'&&chartMode!=='details'
  ?root.querySelector<SVGElement>('.chart-layout svg.chart-wheel'):null;
 if(!small&&!todayWheel&&!enlarged&&!chartWheel)return;
 try{
  const at=new Date(now),sky=chart(at,active,true);
  if(small||todayWheel||enlarged){
   const html=wheel(sky,undefined,featuredSkyPositions(at));
   if(small)reconcileLiveHTML(small,html);
   if(todayWheel)reconcileLiveHTML(todayWheel,html);
   if(enlarged)reconcileLiveHTML(enlarged,html);
   const chips=featuredSkyLegend(at);
   const smallChips=root.querySelector<HTMLElement>('.mx-today-sky .mx-sky-asteroid-legend');
   const expandedChips=root.querySelector<HTMLElement>('#detail[open] .mx-expanded-sky .mx-sky-asteroid-legend');
   if(smallChips)reconcileLiveHTML(smallChips,chips);
   if(expandedChips)reconcileLiveHTML(expandedChips,chips);
  }
  if(chartWheel){
   const owner=chartOwnerProfile();
   const current=owner.id===active.id?sky:chart(at,owner,true);
   const natal=chartMode==='overlay'?displayedNatalChart(owner.id===active.id?data!.natal:chart(birthInstant(owner),owner),owner.known):null;
   reconcileLiveHTML(chartWheel,chartMode==='overlay'&&natal?wheel(natal,current):wheel(current));
  }
  // Stamp the completed Swiss Ephemeris refresh on every visible wheel, including
  // a modal left open on iOS or desktop. This is the calculation time, not a label.
  for(const element of [small,todayWheel,enlarged,chartWheel]){
   if(element)element.setAttribute('data-sky-calculated-at',at.toISOString());
  }
 }catch(e){console.warn('Live sky wheel update unavailable',e)}
}
/** A seconds clock independent of the Swiss Ephemeris and narrative DOM update.
 * Continue while the sky is enlarged on any visible tab; no fake ephemeris. */
function tickEclipseCountdowns(now:number){
 if(screen!=='eclipses')return;
 if(liveTimePinned)now=+selected;
 root.querySelectorAll<HTMLElement>('.eclipse-premium[data-eclipse-start][data-eclipse-end]').forEach(card=>{
  const start=Number(card.dataset.eclipseStart),end=Number(card.dataset.eclipseEnd);
  if(!Number.isFinite(start)||!Number.isFinite(end))return;
  const phase=now>=end?'finished':now>=start?'live':start-now<=21600000?'warning':'upcoming';
  for(const status of ['upcoming','warning','live','finished'])
   card.classList.toggle('eclipse-'+status,phase===status);
 });
 root.querySelectorAll<HTMLElement>('.eclipse-countdown[data-eclipse-to]').forEach(tile=>{
  const target=Number(tile.dataset.eclipseTo);
  if(!Number.isFinite(target))return;
  const passed=now>=target;
  const label=tile.querySelector<HTMLElement>('[data-eclipse-countdown-label]');
  const text=passed?t('الذروة صارت','MAXIMUM REACHED'):t('المتبقي حتى الذروة','COUNTDOWN TO MAXIMUM');
  if(label&&label.textContent!==text)label.textContent=text;
  tile.setAttribute('aria-label',passed?t('وصلت الذروة','Maximum reached'):t('المتبقي حتى ذروة الكسوف أو الخسوف','Time until eclipse maximum'));
  const parts=eclipseCountdownParts(now,target);
  for(const unit of ['months','days','hours','minutes','seconds'] as const){
   const el=tile.querySelector<HTMLElement>('[data-eclipse-unit="'+unit+'"]');
   const value=String(parts[unit]).padStart(2,'0');
   if(el&&el.textContent!==value)el.textContent=value;
  }
 });
 root.querySelectorAll<HTMLElement>('.eclipse-live-countdown[data-eclipse-end-timer]').forEach(tile=>{
  const end=Number(tile.dataset.eclipseEndTimer);
  const start=Number(tile.closest<HTMLElement>('.eclipse-premium')?.dataset.eclipseStart);
  if(!Number.isFinite(start)||!Number.isFinite(end))return;
  const remaining=eclipseLiveCountdown(now,start,end);
  tile.setAttribute('aria-hidden',remaining?'false':'true');
  // A future event gets no fake LIVE countdown with thousands of hours.
  const parts=remaining??{hours:0,minutes:0,seconds:0};
  for(const unit of ['hours','minutes','seconds'] as const){
   const el=tile.querySelector<HTMLElement>('[data-live-unit="'+unit+'"]');
   const value=String(parts[unit]).padStart(2,'0');
   if(el&&el.textContent!==value)el.textContent=value;
  }
 });
}
function tickLiveClocks(now:number){
 if(document.visibilityState==='hidden')return;
 tickEclipseCountdowns(now);
 if(liveTimePinned)return;
 const at=new Date(now),display=dateText(at,{dateStyle:'full',timeStyle:'medium'});
 const header=root.querySelector<HTMLElement>('#live-page-clock');
 if(header&&header.textContent!==display)header.textContent=display;
 for(const el of root.querySelectorAll<HTMLTimeElement>('#detail[open] .mx-expanded-sky-time')){
  if(el.textContent!==display)el.textContent=display;
  const iso=at.toISOString();
  if(el.dateTime!==iso)el.dateTime=iso;
 }
}
function refreshLiveBody(now:number){
 if(dropdownIsOpen()||root.querySelector('#mx-travel-picker[open]'))return false;
 const focused=document.activeElement as HTMLElement|null;
 const editing=focused&&root.contains(focused)&&(focused.matches('input,textarea,select,[contenteditable="true"]')||focused.isContentEditable);
 // Keep unfinished inputs intact. Viewing the sky enlarged must not
 // pause calculations and indicators on the underlying dashboard.
 if(editing)return false;
 const region=root.querySelector<HTMLElement>('#live-view-body');
 if(!region||error){render();return true}
 const scrollX=window.scrollX,scrollY=window.scrollY;
 const html=content();
 reconcileLiveHTML(region,'<div id="live-view-body">'+html+'</div>',true);
 bind();
 liveLastRender=now;
 if(screen==='lunar')updateLiveVocClock(now);
 if(screen==='today')updateTodayMoonGauges(now);
 if(Math.abs(scrollY-window.scrollY)>4)window.scrollTo({left:scrollX,top:scrollY,behavior:'instant'});
 return true;
}
function refreshLiveView(force=false){
 if(!ready||!data||document.visibilityState==='hidden')return;
 const now=Date.now(),minute=Math.floor(now/60000);
 if(screen==='today'&&!featuredSkyAttempted&&!featuredSkyLoading&&
    location.hostname.endsWith('.pages.dev')&&now>=featuredSkyRetryAt&&navigator.onLine){
  void activateFeaturedSkyAsteroids();
 }
 // Lightweight seconds ticker always runs first, including with sky enlarged.
 tickLiveClocks(now);
 if(screen==='today')tickPlanetMotionGauges(liveTimePinned?+selected:now);
 liveMinute=minute;
 if(screen==='calendar'){
  if(shouldAdvanceCalendarAnchor(calendarAnchor,astroCalendarToday(),liveTimePinned)){
   selected=new Date(now);recalculate();render();return;
  }
  if(!calendarRunning&&calendarCursor<calendarTargetDays())startCalendarWork();
  return;
 }
 if(!liveTimePinned&&(force||now-liveSkyLastTick>=LIVE_SKY_INTERVAL_MS)){
  liveSkyLastTick=now;updateLiveSkyWheel(now);
 }
 if(liveTimePinned)return; // Explicit Time Machine instants stay fixed.
 const todayBoundary=screen==='today'?updateTodayVocStatus(now):false;
 const todayGaugeBoundary=screen==='today'?updateTodayMoonGauges(now):false;
 const boundary=screen==='lunar'?updateLiveVocClock(now):(todayBoundary||todayGaugeBoundary);
 if(screen==='lunar'&&!boundary)updateLiveMoonSign(now);
 const cadence=LIVE_CONTENT_INTERVAL_MS[screen]??30000;
 if(dropdownIsOpen()||root.querySelector('#mx-travel-picker[open]'))return;
 // Settings fields are user-owned state, not an ephemeral sky calculation.
 if(screen==='settings')return;
 if(!(force||boundary||now-liveLastRender>=cadence))return;
 const focused=document.activeElement as HTMLElement|null;
 if(focused&&root.contains(focused)&&(focused.matches('input,textarea,select,[contenteditable="true"]')||focused.isContentEditable))return;
 try{
  const at=new Date(now),fresh=getReport(at);
  selected=at;data=fresh;error='';
  if(screen==='ai'){
   void refreshLiveQwen(force);
   liveLastRender=now;
   return;
  }
  refreshLiveBody(now);
 }catch(e){console.warn('Live calculations unavailable; keeping last valid view',e)}
}

function navigate(value:string){screen=Object.hasOwn(labels,value)?value:'today';if(!liveTimePinned||screen==='today'||screen==='now'||screen==='ai'){liveTimePinned=false;selected=new Date();recalculate()}location.hash=screen;render();if(screen==='ai'&&!aiConnection.checked)void refreshAIConnection();window.scrollTo({top:0,behavior:'instant'})}
window.addEventListener('hashchange',()=>{const requested=routeFromHash(location.hash),value=Object.hasOwn(labels,requested)?requested:'today';if(value!==screen){screen=value;if(!liveTimePinned||screen==='today'||screen==='now'||screen==='ai'){liveTimePinned=false;selected=new Date();recalculate()}render();if(screen==='ai'&&!aiConnection.checked)void refreshAIConnection()}});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
render();
initEngine().then(v=>{engineVersion=v;ready=true;recalculate();render();void refreshAIConnection();if('serviceWorker' in navigator&&import.meta.env.PROD){
 let refreshingNewVersion=false;
 // First install merely claims this page, not a newer app version.
 let alreadyControlled=Boolean(navigator.serviceWorker.controller);
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(!alreadyControlled){alreadyControlled=true;return;}
  if(refreshingNewVersion)return;
  refreshingNewVersion=true;
  // Preserve user input if a new release activates while a field is being edited.
  const input=document.activeElement as HTMLElement|null;
  if(input&&input.matches('input,textarea,select,[contenteditable="true"]')){
   input.addEventListener('blur',()=>location.reload(),{once:true});
  }else location.reload();
 });
 navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(reg=>{if(document.visibilityState==='visible')void reg.update().catch(()=>{});if(backgroundPushOptedIn()&&eyeSettings.enabled)void refreshBackgroundPushIfNeeded(eyeSettings,active.zone,moonPushSchedule()).catch(e=>console.warn('Background push renewal unavailable',e))}).catch(()=>toast(t('تعذر تفعيل العمل بدون إنترنت.','Offline support could not be activated.')))}}).catch(e=>{error=t('تعذر تحميل المحرك الفلكي: ','Could not load the calculation engine: ')+String(e);render()});
setInterval(()=>refreshLiveView(),1000);
window.addEventListener('focus',()=>refreshLiveView(true));
function eyeClock(now:Date,zone:string):EyeClock{
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now);
 const part=(name:string)=>parts.find(p=>p.type===name)?.value??'';
 return {date:[part('year'),part('month'),part('day')].join('-'),hour:Number(part('hour')),minute:Number(part('minute'))};
}
async function deliverEyeEvent(event:EyeEvent){
 const message=lang==='ar'?event.ar:event.en;
 try{if(typeof Notification!=='undefined'&&Notification.permission==='granted'&&'serviceWorker' in navigator){const reg=await navigator.serviceWorker.getRegistration();if(reg){await reg.showNotification(message,{body:t('موعد محسوب · افتح MX Astro للتفاصيل','Calculated timing · open MX Astro for details'),tag:event.id,icon:'/icon.svg'});return}}}catch{}
 toast(message);
}
async function runEyeCheck(){
 if(!ready||!eyeSettings.enabled||document.visibilityState!=='visible')return;
 const now=new Date();let moon:LunarWindow|null=null;
 if(eyeSettings.moon){try{if(!eyeCached||+now>=+eyeCached.result.ingressAt||+now-eyeCached.checked>2*3600000)eyeCached={checked:+now,result:lunarWindow(now,d=>chart(d,active,false,false).points)};moon=eyeCached.result}catch{moon=null}}
 let sent:string[]=[];try{const parsed=JSON.parse(localStorage.getItem('mx.orbit.eye.sent.v1')??'[]');if(Array.isArray(parsed))sent=parsed.filter((s:unknown)=>typeof s==='string').slice(-100)}catch{}
 for(const event of dueEyeEvents(now,eyeClock(now,active.zone),moon,eyeSettings)){
  if(sent.includes(event.id))continue;sent.push(event.id);localStorage.setItem('mx.orbit.eye.sent.v1',JSON.stringify(sent.slice(-100)));await deliverEyeEvent(event);
 }
}
setInterval(()=>{void runEyeCheck()},60000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){refreshLiveView(true);void runEyeCheck();if(ready&&backgroundPushOptedIn()&&eyeSettings.enabled)void refreshBackgroundPushIfNeeded(eyeSettings,active.zone,moonPushSchedule()).catch(e=>console.warn('Background push refresh unavailable',e))}});

