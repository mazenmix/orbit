import test from 'node:test';
import assert from 'node:assert/strict';
import {dropdownPlacement,matchingDropdownOptions,normalizeDropdownText} from '../src/dropdown.ts';
const view={left:0,top:0,width:390,height:844};
test('dropdown matches select width and stays inside the viewport',()=>{
 const result=dropdownPlacement({left:10,right:380,top:120,bottom:164,width:370},view,360,220);
 assert.equal(result.width,366);assert.equal(result.left,12);assert.equal(result.top,171);assert.equal(result.upward,false);
});
test('dropdown flips above a trigger near the bottom and supports RTL alignment',()=>{
 const result=dropdownPlacement({left:180,right:370,top:765,bottom:809,width:190},view,300,220,true);
 assert.equal(result.upward,true);assert.equal(result.left,150);assert.equal(result.top,458);assert.equal(result.maxHeight,300);
});
test('search handles Arabic diacritics, mixed case, display name and time-zone value',()=>{
 const rows=[{label:'بَغْداد',value:'Asia/Baghdad'},{label:'Manila',value:'Asia/Manila'}];
 assert.equal(normalizeDropdownText('بَغْداد'),'بغداد');
 assert.deepEqual(matchingDropdownOptions(rows,'بغداد'),[rows[0]]);
 assert.deepEqual(matchingDropdownOptions(rows,'ASIA/MANILA'),[rows[1]]);
 assert.equal(matchingDropdownOptions(rows,'nothing').length,0);
});
