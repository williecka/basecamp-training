import {EXERCISES} from './data.js';
export const BUILTIN_VOICES=[{id:'hanhan',label:'涵涵・女聲',gender:'female'},{id:'yating',label:'雅婷・女聲',gender:'female'},{id:'zhiwei',label:'志偉・男聲',gender:'male'}];
export const SAMPLE_RATE=16000;
export const fixedSpeech={test:'你好，現在是語音試聽。動作慢慢做，保持呼吸。',finish:'跟練結束。全部都有做完，可以按全部完成並儲存；有跳過的部分，請回紀錄調整。',five:'還有五秒。',start:'開始。',left:'左側。',right:'右側。',alternate:'左右各',reps:'次。',seconds:'秒。',minutes:'分鐘。',hundred:'百',point:'點'};
export function numberKeys(value){const [whole,decimal]=String(Number(value)).split('.');const n=Number(whole);let keys=n<100?['n'+n]:['n'+Math.floor(n/100),'hundred',...(n%100===0?[]:n%100<10?['n0','n'+n%100]:['n'+n%100])];if(decimal)keys.push('point',...decimal.split('').map(n=>'n'+n));return keys;}
export function narration(s){
 if(s.kind==='roll')return {keys:[...(s.side?[s.side]:[]),'roll:'+s.exId,...numberKeys(s.seconds),'seconds'],tip:'rollTip:'+s.exId};
 if(s.kind==='work')return {keys:['name:'+s.exId,'set'+(s.setIndex+1),...(s.alternating?['alternate']:s.side?[s.side]:[]),...numberKeys(s.value),s.timed?'seconds':'reps','start'],tip:'tip:'+s.exId};if(s.kind==='bike'&&s.minutes!=null)return {keys:['text:'+s.title,...numberKeys(Number(s.minutes)<2?Number(s.minutes)*60:s.minutes),Number(s.minutes)<2?'seconds':'minutes'],tip:'text:'+s.instruction};return {keys:['text:'+s.cue]};}
export function rollingSpeech(course){
 const entries={};
 for(const s of course.segments){
  if(s.kind==='roll'){
   entries['roll:'+s.exId]=s.title.split('・')[0]+'。';
   entries['rollTip:'+s.exId]=s.motion;
  }else if(s.kind!=='switch')entries['text:'+s.cue]=s.cue;
 }
 return entries;
}
export function joinBanks(base,extra){
 const offset=base.pcm.length,pcm=new Uint8Array(offset+extra.pcm.length);
 pcm.set(base.pcm);pcm.set(extra.pcm,offset);
 const clips={...base.meta.clips};
 for(const [key,[start,n]] of Object.entries(extra.meta.clips))clips[key]=[start+offset,n];
 return {meta:{...base.meta,clips},pcm};
}
export function speechEntries(courses){const entries={...fixedSpeech};for(let n=0;n<100;n++)entries['n'+n]=String(n);for(let n=1;n<=6;n++)entries['set'+n]='第'+n+'組。';for(const [id,e]of Object.entries(EXERCISES)){entries['name:'+id]=e.name+'。';entries['tip:'+id]=e.cue.replace('左右各做 6 次，共 12 次。','左右輪流，次數依提示。').replace('每側 6 次，共 12 次；','次數依提示；');}for(const c of courses.filter(c=>c.type!=='roll'))for(const s of c.segments){if(s.kind==='work')continue;if(s.kind==='bike'&&s.minutes!=null){entries['text:'+s.title]=s.title+'。';entries['text:'+s.instruction]=s.instruction.replace(/([0-9～]+)／10/g,'$1，滿分十分');}else entries['text:'+s.cue]=s.cue;}return entries;}
export function wavHeader(length){const b=new ArrayBuffer(44),v=new DataView(b);const str=(at,s)=>[...s].forEach((c,i)=>v.setUint8(at+i,c.charCodeAt(0)));str(0,'RIFF');v.setUint32(4,36+length,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,SAMPLE_RATE,true);v.setUint32(28,SAMPLE_RATE,true);v.setUint16(32,1,true);v.setUint16(34,8,true);str(36,'data');v.setUint32(40,length,true);return b;}
// One continuous audio file: cues and quiet rests share the media timeline, even if JS timers are throttled.
export function makeTrack(course,bank,pcm){if(course.totalSeconds*SAMPLE_RATE>150*1024*1024)throw Error('這堂課太長，請減少組數或改用裝置語音。');const parts=[],silence=new Uint8Array(SAMPLE_RATE).fill(128);let bytes=0;const quiet=n=>{for(let left=n;left>0;){const count=Math.min(left,SAMPLE_RATE);parts.push(silence.subarray(0,count));bytes+=count;left-=count;}};const clip=key=>{const range=bank.clips[key];if(!range)throw Error('缺少語音：'+key);return pcm.subarray(range[0],range[0]+range[1]);};for(const s of course.segments){const length=Math.round(s.seconds*SAMPLE_RATE),plan=narration(s),required=plan.keys.map(clip);let used=0;for(const data of required){if(used+data.length>length)break;parts.push(data);bytes+=data.length;used+=data.length;}if(plan.tip){const tip=clip(plan.tip);if(used+tip.length+SAMPLE_RATE<length){quiet(SAMPLE_RATE/3|0);used+=SAMPLE_RATE/3|0;parts.push(tip);used+=tip.length;bytes+=tip.length;}}const last=clip('five'),at=length-5*SAMPLE_RATE;if(s.seconds>10&&used<at&&last.length<=5*SAMPLE_RATE){quiet(at-used);parts.push(last);bytes+=last.length;used=at+last.length;}quiet(length-used);}const ending=clip('finish');parts.push(ending);bytes+=ending.length;if(bytes>160*1024*1024)throw Error('這堂課太長，請減少組數或改用裝置語音。');return new Blob([wavHeader(bytes),...parts],{type:'audio/wav'});}
export class RecordedTrack{
 constructor(onState=()=>{}){this.audio=new Audio();this.audio.preload='auto';this.audio.setAttribute('playsinline','');this.onState=onState;for(const e of ['play','pause','ended','error','waiting','playing'])this.audio.addEventListener(e,()=>onState(e));this.cache=new Map();this.token=0;}
 async bank(id){
  if(!this.rolling)return this.loadBank(id);
  if(!this.cache.has(id+'-both'))this.cache.set(id+'-both',Promise.all([this.loadBank(id),this.loadBank(id+'-roll')]).then(([base,extra])=>joinBanks(base,extra)).catch(e=>{this.cache.delete(id+'-both');throw e;}));
  return this.cache.get(id+'-both');
 }
 async loadBank(id){if(!this.cache.has(id))this.cache.set(id,(async()=>{const r=await fetch('voices/'+id+'.json');if(!r.ok)throw Error('語音檔載入失敗');const meta=await r.json(),b=await fetch('voices/'+id+'.pcm');if(!b.ok)throw Error('語音檔載入失敗');return {meta,pcm:new Uint8Array(await b.arrayBuffer())};})().catch(e=>{this.cache.delete(id);throw e;}));return this.cache.get(id);}
 async prepare(course,id,position=0){const token=++this.token;this.audio.pause();const {meta,pcm}=await this.bank(id);if(token!==this.token)return false;const blob=makeTrack(course,meta,pcm);this.revoke();this.url=URL.createObjectURL(blob);this.audio.src=this.url;this.audio.currentTime=position;return true;}
 async sample(id,key='test'){const token=++this.token;this.audio.pause();const {meta,pcm}=await this.bank(id);if(token!==this.token)return;const r=meta.clips[key],clip=pcm.subarray(r[0],r[0]+r[1]);this.revoke();this.url=URL.createObjectURL(new Blob([wavHeader(clip.length),clip],{type:'audio/wav'}));this.audio.src=this.url;await this.audio.play();}
 play(){return this.audio.play();} pause(){this.token++;this.audio.pause();} seek(seconds){this.audio.currentTime=seconds;} get position(){return this.audio.currentTime;}set volume(v){this.audio.volume=v;}
 revoke(){if(this.url)URL.revokeObjectURL(this.url);this.url=null;}close(){this.token++;this.audio.pause();this.audio.removeAttribute('src');this.audio.load();this.revoke();this.cache.clear();}
}
