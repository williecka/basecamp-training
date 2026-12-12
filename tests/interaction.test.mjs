// Application event-handler tests using a minimal DOM harness, not browser/visual QA.
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {GUIDES} from '../dist/guides.js';import {EXERCISES} from '../dist/data.js';
const handlers={},elements=new Map(),storage=new Map();
function element(){return {innerHTML:'',textContent:'',firstChild:{textContent:''},style:{},hidden:false,open:false,scrollTop:0,events:{},classList:{add(){},remove(){},toggle(){}},addEventListener(name,fn){this.events[name]=fn;},showModal(){this.open=true;},close(){this.open=false;},querySelector(){return element();},querySelectorAll(){return []},setAttribute(){},removeAttribute(){},focus(){}};}
globalThis.document={querySelector(s){if(!elements.has(s))elements.set(s,element());return elements.get(s)},querySelectorAll(){return []},addEventListener(type,fn){handlers[type]=fn}};
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}});
globalThis.window={scrollTo(){},addEventListener(){}};globalThis.confirm=()=>true;
// Toasts should not keep the unit-test process running.
globalThis.setTimeout=()=>0;globalThis.clearTimeout=()=>{};
await import('../dist/app.js');
const saved=()=>JSON.parse(storage.get('basecamp-training-v1'));
const click=(dataset,extra={})=>{const b={dataset,tagName:'BUTTON',...extra};handlers.click({target:{closest:()=>b}});};
const change=target=>handlers.change({target});
test('application appends templates, presets 12 or per-side 6, and never marks presets done',()=>{
 change({id:'date-input',value:'2026-11-17',dataset:{}});
 click({action:'add-template',template:'A'});click({action:'add-template',template:'easy'});click({action:'add-template',template:'A'});
 const d=saved();assert.equal(d.sessions.length,2);const a=d.sessions[0];assert.equal(a.items.find(i=>i.exId==='squat').sets[0].value,'12');assert.equal(a.items.find(i=>i.exId==='march').sets[0].value,'6');assert.ok(a.items.every(i=>!i.sets[0].done));assert.equal(d.sessions[1].items[0].sets[0].value,'5');
});
test('plus/minus edits side value, total caption and persistence; new sets use same convention',()=>{
 const s=saved().sessions[0],idx=s.items.findIndex(i=>i.exId==='march'),box={value:''},label={textContent:''};const row={querySelector:q=>q==='.side-total'?label:box};
 click({action:'step-value',id:s.id,item:String(idx),set:'0',delta:'1'},{closest:()=>row});assert.equal(saved().sessions[0].items[idx].sets[0].value,'7');assert.equal(box.value,'7');assert.match(label.textContent,/合計 14 次/);
 click({action:'step-value',id:s.id,item:String(idx),set:'0',delta:'-1'},{closest:()=>row});assert.equal(saved().sessions[0].items[idx].sets[0].value,'6');
 click({action:'add-set',id:s.id,item:String(idx)});assert.equal(saved().sessions[0].items[idx].sets[1].value,'6');assert.equal(saved().sessions[0].items[idx].sets[1].done,false);
});
test('completion checkbox and finish persist only after explicit user actions',()=>{
 const s=saved().sessions[0];const target={dataset:{record:'done',id:s.id,item:'0',set:'0'},checked:true,closest:()=>({querySelector:()=>({validity:{valid:true},focus(){}})})};change(target);assert.equal(saved().sessions[0].finished,false);assert.equal(saved().sessions[0].items[0].sets[0].done,true);click({action:'finish',id:s.id});assert.equal(saved().sessions[0].finished,true);
});
test('how-to renders step images inline and preserves records',()=>{
 const before=JSON.stringify(saved());for(const id of Object.keys(EXERCISES)){click({action:'exercise-guide',ex:id});const html=elements.get('#dialog').innerHTML;assert.match(html,/movement-steps/);assert.equal((html.match(/<img /g)||[]).length,GUIDES[id].length);assert.ok(GUIDES[id].length>=2);for(const step of GUIDES[id])assert.ok(fs.existsSync(new URL('../dist/'+step.src,import.meta.url)));}assert.equal(JSON.stringify(saved()),before);
});
test('typing a value does not rebuild the whole page and steal the next checkbox click',()=>{
 const s=saved().sessions[0],page=elements.get('#app').innerHTML,checkbox={checked:true},row={classList:{toggle(){}},querySelector:()=>checkbox};
 handlers.input({target:{dataset:{record:'value',id:s.id,item:'0',set:'0'},value:'10',validity:{valid:true},removeAttribute(){},closest:()=>row}});
 assert.equal(saved().sessions[0].items[0].sets[0].value,'10');assert.equal(elements.get('#app').innerHTML,page);
});
test('bike minutes are editable; fill-empty keeps custom minutes and completion flags',()=>{
 const s=saved().sessions.find(s=>s.type==='bike');const row={classList:{toggle(){}},querySelector:q=>q==='.side-total'?null:{checked:false}};
 function type(item,value){handlers.input({target:{dataset:{record:'value',id:s.id,item:String(item),set:'0'},value,validity:{valid:true},removeAttribute(){},closest:()=>row}});}
 type(0,'4.5');type(1,'');click({action:'fill-bike',id:s.id});const ride=saved().sessions.find(x=>x.id===s.id);assert.deepEqual(ride.items.map(i=>i.sets[0].value),['4.5','10','5']);assert.ok(ride.items.every(i=>!i.sets[0].done));assert.equal(ride.finished,false);
});
test('movement back button and X restore exact parent menu and scroll without changing records',()=>{const before=JSON.stringify(saved()),dialog=elements.get('#dialog');for(const action of ['back-menu','dismiss-dialog']){click({action:'template-guide',template:'dumbbell_start_A'});const html=dialog.innerHTML;dialog.scrollTop=173;click({action:'exercise-guide',ex:'floor_press',template:'dumbbell_start_A'});assert.equal(dialog.open,true);assert.match(dialog.innerHTML,/回到菜單/);assert.match(dialog.innerHTML,/floor_press-1.svg/);click({action});assert.equal(dialog.innerHTML,html);assert.equal(dialog.scrollTop,173);assert.equal(dialog.open,true);}assert.equal(JSON.stringify(saved()),before);});
test('Escape returns to menu first, then closes; daily guide returns to the existing workout',()=>{const dialog=elements.get('#dialog');click({action:'template-guide',template:'machine_start_B'});click({action:'exercise-guide',ex:'leg_extension',template:'machine_start_B'});let prevented=false;dialog.events.cancel({preventDefault(){prevented=true;}});assert.equal(prevented,true);assert.match(dialog.innerHTML,/機器日 B/);assert.equal(dialog.open,true);dialog.events.cancel({preventDefault(){}});assert.equal(dialog.open,false);const page=elements.get('#app').innerHTML;click({action:'exercise-guide',ex:'squat',id:saved().sessions[0].id});click({action:'back-menu'});assert.equal(dialog.open,false);assert.equal(elements.get('#app').innerHTML,page);});
test('equipment and level choices persist, filter menus and preserve existing sessions',()=>{const before=JSON.stringify(saved().sessions);change({id:'equipment',value:'machine',dataset:{}});change({id:'phase',value:'challenge',dataset:{}});click({action:'nav',view:'menus'});const html=elements.get('#app').innerHTML;assert.match(html,/機器日 A｜挑戰/);assert.match(html,/啞鈴日 A｜挑戰/);assert.doesNotMatch(html,/id="equipment"/);assert.doesNotMatch(html,/data-guy-extra/);assert.equal(saved().settings.equipment,'machine');assert.equal(saved().settings.phase,'challenge');assert.equal(JSON.stringify(saved().sessions),before);});
test('Guy menu selection, source disclosure, back navigation and level-based insertion work together',()=>{
 const before=JSON.stringify(saved().sessions);change({id:'equipment',value:'guy',dataset:{}});change({id:'phase',value:'challenge',dataset:{}});click({action:'nav',view:'menus'});
 click({action:'filter',filter:'guy'});const html=elements.get('#app').innerHTML;assert.match(html,/蓋伊啞鈴｜上肢日/);assert.match(html,/蓋伊啞鈴｜下肢與核心日/);assert.doesNotMatch(html,/機器日 A｜挑戰/);assert.equal(JSON.stringify(saved().sessions),before);
 click({action:'template-guide',template:'guy_upper'});const dialog=elements.get('#dialog'),parent=dialog.innerHTML;assert.match(parent,/主動作 3 組/);assert.match(parent,/D5giZ7eSaYc/);assert.match(parent,/尚未直接核對影片畫面/);
 click({action:'exercise-guide',ex:'guy_floor_press',template:'guy_upper'});assert.match(dialog.innerHTML,/guy_floor_press-2.svg/);click({action:'back-menu'});assert.equal(dialog.innerHTML,parent);
 click({action:'add-template',template:'guy_upper'});const s=saved().sessions.find(s=>s.templateId==='guy_upper');assert.equal(s.items[0].sets.length,3);assert.equal(s.items[0].sets[0].value,'12');assert.equal(s.items.find(i=>i.exId==='guy_alt_curl').sets[0].value,'6');assert.match(elements.get('#app').innerHTML,/休息計時 60 秒/);
});
test('optional movement checkboxes update new menus without changing saved workouts',()=>{const before=JSON.stringify(saved().sessions);change({id:'',dataset:{guyExtra:'guy_rear_raise'},checked:true});change({id:'',dataset:{guyExtra:'guy_bridge'},checked:true});assert.deepEqual(saved().settings.guyExtras,['guy_rear_raise','guy_bridge']);assert.equal(JSON.stringify(saved().sessions),before);click({action:'template-guide',template:'guy_upper'});assert.match(elements.get('#dialog').innerHTML,/guy_rear_raise/);assert.doesNotMatch(elements.get('#dialog').innerHTML,/data-ex="guy_bridge"/);click({action:'exercise-guide',ex:'guy_rear_raise',template:'guy_upper'});click({action:'back-menu'});assert.match(elements.get('#dialog').innerHTML,/guy_rear_raise/);change({id:'',dataset:{guyExtra:'guy_rear_raise'},checked:false});assert.deepEqual(saved().settings.guyExtras,['guy_bridge']);assert.equal(JSON.stringify(saved().sessions),before);});
test('follow-along entry creates an unchecked draft only after Start and includes selected extras',()=>{
 document.removeEventListener=()=>{};click({action:'nav',view:'menus'});assert.match(elements.get('#app').innerHTML,/data-action="play-template"/);change({id:'date-input',value:'2026-11-24',dataset:{}});const before=JSON.stringify(saved().sessions);click({action:'play-template',template:'guy_lower'});const p=elements.get('#follow-player');p.removeEventListener=name=>delete p.events[name];assert.equal(p.open,true);assert.equal(JSON.stringify(saved().sessions),before);assert.match(p.innerHTML,/開始跟練/);const nativeSet=globalThis.setInterval,nativeClear=globalThis.clearInterval;globalThis.setInterval=()=>1;globalThis.clearInterval=()=>{};
 try{p.events.click({target:{closest:()=>({dataset:{player:'start'}})}});const s=saved().sessions.find(s=>s.date==='2026-11-24'&&s.templateId==='guy_lower');assert.ok(s);assert.ok(s.items.some(i=>i.exId==='guy_bridge'));assert.ok(s.items.every(i=>i.sets.every(r=>!r.done)));assert.equal(s.finished,false);p.events.cancel({preventDefault(){}});assert.equal(p.open,false);}finally{globalThis.setInterval=nativeSet;globalThis.clearInterval=nativeClear;}
});

test('finished player saves all rows atomically only on click, and storage failure can be retried',async()=>{change({id:'date-input',value:'2026-12-02',dataset:{}});click({action:'play-template',template:'easy'});const host=elements.get('#follow-player');host.removeEventListener=name=>delete host.events[name];const oldSet=globalThis.setInterval,oldClear=globalThis.clearInterval;globalThis.setInterval=()=>1;globalThis.clearInterval=()=>{};const act=async action=>{await host.events.click({target:{closest:()=>({dataset:{player:action}})}});await Promise.resolve();};try{await act('start');const s=saved().sessions.find(s=>s.date==='2026-12-02'&&s.templateId==='easy');assert.ok(s);for(let i=0;i<100&&!host.innerHTML.includes('data-player="complete"');i++)await act('next');assert.match(host.innerHTML,/data-player="complete"/);assert.ok(saved().sessions.find(x=>x.id===s.id).items.every(i=>i.sets.every(r=>!r.done)));const before=storage.get('basecamp-training-v1'),original=localStorage.setItem;localStorage.setItem=()=>{throw Error('quota');};await act('complete');assert.equal(storage.get('basecamp-training-v1'),before);localStorage.setItem=original;await act('complete');const final=saved().sessions.find(x=>x.id===s.id);assert.equal(final.finished,true);assert.ok(final.items.every(i=>i.sets.every(r=>r.done)));assert.deepEqual(final.items.map(i=>i.sets[0].value),['5','10','5']);assert.equal(saved().sessions.filter(x=>x.id!==s.id).length,JSON.parse(before).sessions.length-1);await act('close');}finally{globalThis.setInterval=oldSet;globalThis.clearInterval=oldClear;}});
test('roll guide, date filtering, history and saved daily seconds',()=>{
 const page=()=>elements.get('#app').innerHTML;
 change({id:'date-input',value:'2030-04-30',dataset:{}});
 click({action:'nav',view:'menus'});click({action:'filter',filter:'roll'});
 assert.match(page(),/全身滾輪放鬆/);
 click({action:'template-guide',template:'full_roll'});
 click({action:'exercise-guide',ex:'roll_calf',template:'full_roll'});
 assert.match(elements.get('#dialog').innerHTML,/roll_calf-1.svg/);
 click({action:'back-menu'});
 assert.match(elements.get('#dialog').innerHTML,/坐姿呼吸/);
 click({action:'add-template',template:'full_roll'});
 assert.equal((page().match(/class="set-row roll-row/g)||[]).length,11);
 const s=saved().sessions.at(-1);
 change({dataset:{record:'done',id:s.id,item:'0',set:'0'},checked:true,closest:()=>({querySelector:()=>({validity:{valid:true}})})});
 click({action:'finish',id:s.id});
 click({action:'nav',view:'history'});
 assert.match(page(),/總累積/);assert.match(page(),/40 秒 · 1 段/);
 change({id:'date-input',value:'2030-05-01',dataset:{}});
 click({action:'period',period:'month'});assert.doesNotMatch(page(),/全身滾輪放鬆/);
 click({action:'period',period:'week'});assert.match(page(),/全身滾輪放鬆/);
 click({action:'period',period:'all'});assert.match(page(),/全身滾輪放鬆/);
});
