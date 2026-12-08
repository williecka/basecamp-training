import test from 'node:test';import assert from 'node:assert/strict';
import {TEMPLATES,EXERCISES} from '../dist/data.js';
import {initial,createSession,validateBackup,schedule,recommendation} from '../dist/engine.js';
import {GUY_EXTRAS} from '../dist/guy-program.js';
import {plannedItems,programDuration} from '../dist/programs.js';
test('Guy two-day movement order preserves bilateral chest press and alternating curl',()=>{
 assert.deepEqual(TEMPLATES.guy_upper.items,['guy_floor_press','row','lateral','guy_alt_curl','guy_overhead']);
 assert.deepEqual(TEMPLATES.guy_lower.items,['goblet','rdl','guy_twist']);
 assert.equal(EXERCISES.guy_floor_press.unit,'次');assert.equal(EXERCISES.floor_press.unit,'次／側');assert.equal(EXERCISES.guy_alt_curl.unit,'次／側');
});
test('Guy levels create 1/2/3 sets with editable 12 or 6-per-side defaults, all unchecked',()=>{
 for(const [phase,n] of Object.entries({start:1,build:2,challenge:3}))for(const id of ['guy_upper','guy_lower']){
 const s=createSession(id,'2026-11-21',phase,id);for(const i of s.items){assert.equal(i.sets.length,TEMPLATES[id].items.includes(i.exId)?n:Math.min(n,2));for(const set of i.sets){assert.equal(set.value,EXERCISES[i.exId].unit==='次／側'?'6':'12');assert.equal(set.done,false);}}}
});
test('Guy schedules both original days and clearly separate optional site light day',()=>{
 for(const strength of [2,3])for(const bike of [2,3]){const p=schedule({equipment:'guy',phase:'challenge',strength,bike}),ids=p.flat();assert.equal(ids.filter(i=>TEMPLATES[i].type==='strength').length,strength);assert.equal(ids.filter(i=>TEMPLATES[i].type==='bike').length,bike);assert.equal(ids.filter(i=>i==='guy_upper').length,1);assert.equal(ids.filter(i=>i==='guy_lower').length,1);assert.equal(ids.includes('dumbbell_light'),strength===3);}
});
test('Guy preference and modified workout survive backup; fatigue never rewrites prior records',()=>{
 const d=initial();d.settings.equipment='guy';d.settings.phase='challenge';d.sessions.push(createSession('guy_upper','2026-11-21','challenge','g'));
 d.sessions[0].items[1].sets[0]={value:'8',weight:'5',done:true};assert.deepEqual(validateBackup(JSON.parse(JSON.stringify(d))),d);
 const before=JSON.stringify(d.sessions);d.days['2026-11-23']={fatigue:'medium'};assert.ok(recommendation(d,'2026-11-23').ids.includes('guy_upper'));assert.equal(JSON.stringify(d.sessions),before);
});
test('all optional combinations insert extras on the right day and preserve main movement order',()=>{
 const extras=Object.keys(GUY_EXTRAS);for(let mask=0;mask<32;mask++){const settings={guyExtras:extras.filter((_,i)=>mask&(1<<i)),phase:'challenge'};
 for(const [id,day] of [['guy_upper','upper'],['guy_lower','lower']]){const t=TEMPLATES[id],list=plannedItems(t,settings);assert.deepEqual(list.filter(x=>t.items.includes(x)),t.items);assert.equal(new Set(list).size,list.length);for(const x of extras)assert.equal(list.includes(x),GUY_EXTRAS[x].day===day);const s=createSession(id,'2026-11-21','challenge',id,settings);for(const item of s.items)assert.equal(item.sets.length,t.items.includes(item.exId)?3:2);}}
 const settings={guyExtras:extras,phase:'challenge'};assert.equal(programDuration(TEMPLATES.guy_upper,settings),programDuration(TEMPLATES.guy_upper,{phase:'challenge'}));
});
test('optional preferences roundtrip while existing basic workouts retain their snapshots',()=>{
 const d=initial();d.sessions=[createSession('guy_lower','2026-11-21','build','prior')];const before=structuredClone(d.sessions);d.settings.guyExtras=['db_split','guy_bridge'];const restored=validateBackup(JSON.parse(JSON.stringify(d)));assert.deepEqual(restored.settings.guyExtras,d.settings.guyExtras);assert.deepEqual(restored.sessions,before);assert.equal(createSession('guy_lower','2026-11-22','build','next',restored.settings).items.length,5);
});
