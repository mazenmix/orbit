/** Shared dropdown enhancement. The real native select is never replaced:
 * forms, validation, programmatic changes and existing change handlers remain authoritative. */
type Bounds={left:number;right:number;top:number;bottom:number;width:number};
type View={left:number;top:number;width:number;height:number};
export function dropdownPlacement(anchor:Bounds,view:View,desiredHeight:number,preferredWidth:number,rtl=false){
 const margin=12,gap=7;
 const width=Math.max(0,Math.min(Math.max(anchor.width,preferredWidth),view.width-margin*2));
 const bottom=view.top+view.height-margin,top=view.top+margin;
 const below=Math.max(0,bottom-anchor.bottom-gap),above=Math.max(0,anchor.top-gap-top);
 const upward=below<Math.min(desiredHeight,180)&&above>below;
 const maxHeight=Math.max(0,Math.min(desiredHeight,upward?above:below));
 const left=Math.max(view.left+margin,Math.min(rtl?anchor.right-width:anchor.left,view.left+view.width-margin-width));
 return {left,top:upward?anchor.top-gap-maxHeight:anchor.bottom+gap,width,maxHeight,upward};
}
export function normalizeDropdownText(value:string){return value.normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase().trim()}
export function matchingDropdownOptions<T extends {label:string;value:string}>(options:readonly T[],query:string){
 const q=normalizeDropdownText(query);return q?options.filter(o=>normalizeDropdownText(o.label+' '+o.value).includes(q)):[...options];
}
type Option={index:number;label:string;value:string;group:string;disabled:boolean};
type OpenState={select:HTMLSelectElement;menu:HTMLDivElement;list:HTMLDivElement;search:HTMLInputElement|null;dialog:HTMLDialogElement|null;options:Option[];pointer:boolean};
let active:OpenState|null=null,installed=false;
let lastPointer:HTMLSelectElement|null=null,lastPointerAt=0;
const translate=(ar:string,en:string)=>document.documentElement.lang.startsWith('ar')?ar:en;
const eligible=(node:EventTarget|null):node is HTMLSelectElement=>node instanceof HTMLSelectElement&&!node.multiple&&node.size<=1&&!node.disabled&&!node.matches(':disabled')&&Boolean(node.closest('#app'));
function getViewport():View{
 const v=window.visualViewport;
 return v?{left:v.offsetLeft,top:v.offsetTop,width:v.width,height:v.height}:{left:0,top:0,width:document.documentElement.clientWidth,height:window.innerHeight};
}
function place(state:OpenState){
 if(!state.select.isConnected||(state.dialog&&!state.dialog.open)){closeDropdown();return}
 const rect=state.select.getBoundingClientRect(),view=getViewport();
 if(rect.bottom<view.top||rect.top>view.top+view.height){closeDropdown();return}
 // Menus match the control but allow names and time zones their full width.
 const prefer=state.options.length>12?290:220;
 const desired=Math.min(360,(state.search?54:0)+state.options.length*46+18);
 const pos=dropdownPlacement(rect,view,desired,prefer,getComputedStyle(state.select).direction==='rtl');
 Object.assign(state.menu.style,{left:pos.left+'px',top:pos.top+'px',width:pos.width+'px',maxHeight:pos.maxHeight+'px'});
 state.menu.dataset.upward=String(pos.upward);
}
export function closeDropdown(restore=false){
 const state=active;if(!state)return;
 active=null;
 state.select.removeAttribute('aria-expanded');state.select.removeAttribute('aria-controls');
 state.select.classList.remove('mx-dd-open');
 if(typeof state.menu.hidePopover==='function'&&state.menu.matches(':popover-open'))state.menu.hidePopover();
 state.menu.remove();
 if(restore&&state.select.isConnected)state.select.focus({preventScroll:true});
}
export function dropdownIsOpen(){if(active&&(!active.select.isConnected||(active.dialog&&!active.dialog.open)))closeDropdown();return Boolean(active)}
function makeOption(o:Option,state:OpenState){
 const button=document.createElement('button');button.type='button';button.className='mx-dd-option';button.setAttribute('role','option');button.tabIndex=-1;
 button.setAttribute('aria-selected',String(state.select.selectedIndex===o.index));button.disabled=o.disabled;button.dataset.index=String(o.index);
 const name=document.createElement('span');name.className='mx-dd-option-name';name.textContent=o.label||o.value;button.append(name);
 const check=document.createElement('span');check.className='mx-dd-check';check.setAttribute('aria-hidden','true');check.textContent='✓';button.append(check);
 button.onclick=()=>choose(state,o);
 return button;
}
function choose(state:OpenState,o:Option){
 if(active!==state||o.disabled||!state.select.isConnected)return;
 const select=state.select,changed=select.selectedIndex!==o.index;
 select.selectedIndex=o.index;
 closeDropdown(true);
 if(changed){select.dispatchEvent(new Event('input',{bubbles:true}));select.dispatchEvent(new Event('change',{bubbles:true}));}
}
function draw(state:OpenState){
 const rows=matchingDropdownOptions(state.options,state.search?.value??'');state.list.replaceChildren();
 let group='';
 for(const o of rows){if(o.group&&o.group!==group){const heading=document.createElement('div');heading.className='mx-dd-group';heading.setAttribute('role','presentation');heading.textContent=o.group;state.list.append(heading)}group=o.group;state.list.append(makeOption(o,state))}
 if(!rows.length){const empty=document.createElement('div');empty.className='mx-dd-empty';empty.setAttribute('role','status');empty.textContent=translate('ماكو نتائج','No results');state.list.append(empty)}
 state.list.scrollTop=0;
}
function enabledRows(state:OpenState){return Array.from(state.list.querySelectorAll<HTMLButtonElement>('.mx-dd-option:not(:disabled)'))}
function focusRow(state:OpenState,last=false){const rows=enabledRows(state);const selected=rows.find(b=>b.getAttribute('aria-selected')==='true');(selected??(last?rows.at(-1):rows[0]))?.focus({preventScroll:true});selected?.scrollIntoView({block:'nearest',inline:'nearest'})}
function keyInMenu(event:KeyboardEvent,state:OpenState){
 if(event.key==='Escape'){event.preventDefault();event.stopPropagation();closeDropdown(true);return}
 if(event.key==='Tab'){closeDropdown(true);return}
 const rows=enabledRows(state);if(!rows.length)return;
 const focused=document.activeElement,idx=rows.indexOf(focused as HTMLButtonElement);
 if(focused===state.search&&event.key==='Enter'){event.preventDefault();rows[0]?.click();return}
 if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
  if(focused===state.search&&['Home','End'].includes(event.key))return;
  event.preventDefault();let next=event.key==='Home'?0:event.key==='End'?rows.length-1:event.key==='ArrowDown'?Math.min(idx+1,rows.length-1):idx<0?rows.length-1:idx-1;
  if(next<0&&state.search){state.search.focus({preventScroll:true});return}next=Math.max(0,next);
  rows[next]?.focus({preventScroll:true});rows[next]?.scrollIntoView({block:'nearest',inline:'nearest'});
 }else if(focused!==state.search&&event.key.length===1&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&event.key!==' '){
  if(state.search){event.preventDefault();state.search.focus();state.search.value=event.key;draw(state)}
  else{const q=normalizeDropdownText(event.key);const hit=rows.find((row,i)=>i>idx&&normalizeDropdownText(row.textContent??'').startsWith(q))??rows.find(row=>normalizeDropdownText(row.textContent??'').startsWith(q));if(hit){event.preventDefault();hit.focus();hit.scrollIntoView({block:'nearest'})}}
 }
}
function open(select:HTMLSelectElement,pointer=false){
 if(active?.select===select){closeDropdown(true);return}
 closeDropdown();
 const options=Array.from(select.options).map((o,index)=>({index,label:o.label||o.text,value:o.value,group:o.parentElement instanceof HTMLOptGroupElement?o.parentElement.label:'',disabled:o.disabled||(o.parentElement instanceof HTMLOptGroupElement&&o.parentElement.disabled)}));
 if(!options.length)return;
 const menu=document.createElement('div');menu.className='mx-dd-menu';menu.id='mx-dd-popup';menu.dir=getComputedStyle(select).direction;
 menu.setAttribute('aria-label',select.getAttribute('aria-label')||select.labels?.[0]?.textContent?.trim()||translate('اختيار','Choose option'));
 const list=document.createElement('div');list.className='mx-dd-list';list.setAttribute('role','listbox');list.setAttribute('aria-label',menu.getAttribute('aria-label')!);
 const dialog=select.closest<HTMLDialogElement>('dialog[open]');
 let search:HTMLInputElement|null=null;
 if(options.length>=9){const wrap=document.createElement('label');wrap.className='mx-dd-search';const icon=document.createElement('span');icon.textContent='⌕';icon.setAttribute('aria-hidden','true');search=document.createElement('input');search.type='search';search.placeholder=translate('بحث…','Search…');search.setAttribute('aria-label',translate('بحث داخل القائمة','Search options'));search.autocomplete='off';wrap.append(icon,search);menu.append(wrap)}
 menu.append(list);
 const state:OpenState={select,menu,list,search,dialog,options,pointer};active=state;
 select.setAttribute('aria-expanded','true');select.setAttribute('aria-controls',menu.id);select.classList.add('mx-dd-open');
 (dialog??document.body).append(menu);
 if(typeof menu.showPopover==='function'){try{menu.setAttribute('popover','manual');menu.showPopover()}catch{menu.removeAttribute('popover')}}
 draw(state);place(state);
 if(search){search.addEventListener('input',()=>draw(state))}
 menu.addEventListener('keydown',e=>keyInMenu(e,state));
 // Avoid raising the mobile keyboard until the search field is actually chosen.
 if(search&&!pointer)search.focus({preventScroll:true});else focusRow(state);
}
export function installDropdowns(){
 if(installed)return;installed=true;
 document.addEventListener('pointerdown',event=>{
  const node=event.target;
  if(active&&node instanceof Node&&active.menu.contains(node))return;
  if(eligible(node)&&event.button===0){event.preventDefault();lastPointer=node;lastPointerAt=Date.now();node.focus({preventScroll:true});open(node,true);return}
  if(active)closeDropdown();
 },true);
 document.addEventListener('mousedown',event=>{if(eligible(event.target)&&event.button===0)event.preventDefault()},true);
 document.addEventListener('click',event=>{
  if(!eligible(event.target))return;
  event.preventDefault();
  if(event.target===lastPointer&&Date.now()-lastPointerAt<900)return;
  event.target.focus({preventScroll:true});open(event.target,true);
 },true);
 document.addEventListener('keydown',event=>{
  if(!eligible(event.target))return;
  if([' ','Enter','ArrowDown','ArrowUp','F4'].includes(event.key)){
   event.preventDefault();event.stopPropagation();open(event.target,false);
  }
 },true);
 document.addEventListener('scroll',event=>{if(active&&!(event.target instanceof Node&&active.menu.contains(event.target)))place(active)},true);
 window.addEventListener('resize',()=>{if(active)place(active)});
 window.visualViewport?.addEventListener('resize',()=>{if(active)place(active)});
 window.visualViewport?.addEventListener('scroll',()=>{if(active)place(active)});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)closeDropdown()});
 document.addEventListener('close',event=>{if(active?.dialog===event.target)closeDropdown()},true);
}
