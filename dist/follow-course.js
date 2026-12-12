import {EXERCISES,TEMPLATES} from './data.js';
import {GUIDES} from './guides.js';
import {rollFrames,addRollingStages} from './rolling.js';
export const ALTERNATING=new Set(['march','bird_dog','floor_press','guy_alt_curl','guy_twist']);
export const STRETCHES=[
 {id:'coach_shoulder',name:'肩膀後側放鬆',cue:'一隻手橫放胸前，另一手輕扶上臂，慢慢往身體靠。肩膀放低，不要壓手肘；微微拉緊就好。'},
 {id:'coach_hamstring',name:'躺姿大腿後側伸展',cue:'躺好，一腳彎曲踩地，另一腳抬起。雙手扶大腿後側，膝蓋可微彎，不要硬拉直。'},
 {id:'coach_calf',name:'扶牆小腿伸展',cue:'雙手扶牆，一腳在前，一腳在後。前膝微彎，後腳跟踩地，身體輕輕往前，不要彈震。'},
 {id:'coach_quad',name:'側躺大腿前側伸展',cue:'側躺，下面的手支撐頭。上面那腳往後彎，輕扶腳背，腳跟靠近屁股。兩膝靠近，腰不要拱；碰不到腳就略過。'}
];
export function clockText(seconds){const n=Math.max(0,Math.ceil(seconds));return `${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;}
const positive=(v,label)=>{const n=Number(v);if(!Number.isFinite(n)||n<=0||n>999)throw Error(`${label}還沒有有效的次數或時間，請回紀錄填好。`);return n;};
export function buildCourse(session,options={}){
 const t=TEMPLATES[session.templateId];if(!t)throw Error('找不到這份菜單。');
 const pace=[3,4,5,6].includes(Number(options.pace))?Number(options.pace):4,rest=[30,60,90,120].includes(Number(options.rest))?Number(options.rest):(t.restSeconds||90),skip=options.skipCompleted!==false;
 const segments=[];const add=(kind,title,seconds,cue,extra={})=>segments.push({kind,title,seconds,cue,...extra});
 const todo=session.items.map((item,itemIndex)=>({...item,itemIndex,sets:item.sets.map((r,setIndex)=>({...r,setIndex})).filter(r=>!skip||!r.done)})).filter(i=>i.sets.length);
 if(!todo.length)throw Error('這堂課已全部勾選。若想重播，取消「略過已勾選的組」。');
 if(t.type==='roll'){
  addRollingStages(todo,add,positive);
  return {title:t.name,sessionId:session.id,type:t.type,segments,totalSeconds:segments.reduce((n,s)=>n+s.seconds,0),totalSets:todo.length};
 }
 let totalSets=0;
 if(t.type==='strength'){
  add('warmup','暖身：輕鬆走、慢慢踏步',180,'先把器材放好。輕鬆走動或原地踏步，手自然擺動，讓呼吸慢慢加快。',{exId:'coach_walk'});
  add('warmup','暖身：肩膀輕繞、活動手臂',60,'肩膀慢慢往後繞，再輕鬆擺手。幅度小一點，別用力甩，保持呼吸。',{exId:'coach_mobility'});
  add('warmup','暖身：先空手練一次',60,'先不拿重量，照第一個動作慢慢試做幾次。如果是機器，先確認座位、握把和插銷，再用最輕可控制的阻力熟悉路線。',{exId:todo[0].exId});
  todo.forEach((item,itemIndex)=>{
   const e=EXERCISES[item.exId];if(!e||!GUIDES[item.exId])throw Error('這個動作還沒有教學，請回菜單確認。');
   const cue=e.cue.replace('左右各做 6 次，共 12 次。','左右輪流，次數依畫面提示。').replace('每側 6 次，共 12 次；','每側次數依畫面提示；');
   add('prepare','調整器材，準備開始',15,'先調整好器材和重量。還沒準備好可以按暫停，不用趕。',{exId:item.exId});
   item.sets.forEach((set,localIndex)=>{
    const value=positive(set.value,e.name),timed=e.unit.startsWith('秒'),sided=e.unit.includes('側'),alternating=ALTERNATING.has(item.exId),label=`第 ${set.setIndex+1} 組`;
    if(!timed&&!Number.isInteger(value))throw Error(`${e.name}的次數請填整數。`);
    const base={instruction:cue,exId:item.exId,setLabel:label,value,pace,timed,alternating,itemIndex:item.itemIndex,setIndex:set.setIndex,weight:set.weight};totalSets++;
    if(sided&&!alternating){
     for(const [side,sideLabel] of [['left','左側'],['right','右側']]){
      if(side==='right')add('switch','放穩器材，再換右側',15,'左側先放鬆。安全放下啞鈴或調好姿勢，再換右側。',{exId:item.exId});
      add('work',e.name,timed?value:value*pace,`${label}，${sideLabel}，${value}${timed?'秒':'次'}。開始。`,{...base,side,sideLabel,reps:timed?null:value});
     }
    }else add('work',e.name,timed?value:value*pace*(alternating?2:1),`${label}，${alternating?'左右各 '+value+' 次':value+(timed?'秒':'次')}。開始。`,{...base,reps:timed?null:value*(alternating?2:1),sideLabel:alternating?'左右輪流':''});
    if(localIndex<item.sets.length-1||itemIndex<todo.length-1)add('rest','休息，喝一小口水',rest,`這組播放結束，休息 ${rest} 秒。還很喘可以加三十秒，恢復好再繼續。`,{exId:item.exId});
   });
  });
 }else{
  add('prepare','調整飛輪，準備騎車',30,'調好座椅，確認鞋子和踏板固定。先坐姿騎，肩膀放鬆，踏板最低時膝蓋微彎。',{exId:'coach_bike'});
  for(const item of todo){const p=t.phases[Number(item.exId.slice(5))];for(const set of item.sets){const seconds=positive(set.value,p[0])*60;add('bike',p[0],seconds,`${p[0]}，${set.value} 分鐘。${p[2]}。不要追求別人的阻力刻度。`,{exId:'coach_bike',instruction:p[2],minutes:set.value,isCooldown:Number(item.exId.slice(5))===t.phases.length-1,sourceLinks:t.sourceLinks,phaseIndex:Number(item.exId.slice(5)),itemIndex:item.itemIndex,setIndex:set.setIndex});totalSets++;}}
  if(!segments.some(s=>s.isCooldown))add('bike','補上慢踩收操',180,'逐漸減輕阻力、慢慢踩三分鐘，再下車伸展。這段是收操提示，不會改寫原本的飛輪紀錄。',{exId:'coach_bike',phaseIndex:t.phases.length-1,isCooldown:true,sourceLinks:t.sourceLinks});
 }
 // Roughly six minutes, allowing setup, both sides and unhurried position changes.
 add('cooldown','收操：先慢慢走',60,t.type==='bike'?'先慢踩到踏板停穩，再安全下車。慢慢走，讓呼吸平緩下來。':'放下重量，慢慢走一走，讓呼吸平緩下來，不要突然坐下。',{exId:'coach_walk'});
 for(const stretch of STRETCHES){
  add('cooldown',`準備：${stretch.name}`,Math.max(20,Math.ceil(stretch.cue.length/3)+2),stretch.cue,{exId:stretch.id});
  add('stretch',`${stretch.name}・左側`,20,'先做左側，維持二十秒，正常呼吸。只有輕微拉緊感就好，不要拉到痛。',{exId:stretch.id,side:'left',sideLabel:'左側'});
  add('switch','慢慢放鬆，再換邊',10,'慢慢放鬆，再換右側。還沒準備好就按暫停。',{exId:stretch.id});
  add('stretch',`${stretch.name}・右側`,20,'右側二十秒，正常呼吸，不要彈震。',{exId:stretch.id,side:'right',sideLabel:'右側'});
 }
 return {title:t.name,sessionId:session.id,type:t.type,segments,totalSeconds:segments.reduce((n,s)=>n+s.seconds,0),totalSets,pace,rest};
}
export function frameAt(segment,elapsed){
 const roll=rollFrames[segment.exId];
 if(roll)return roll[segment.kind==='roll'&&Math.floor(elapsed/4)%2?1:0];
 const frames=GUIDES[segment.exId]||[];if(!frames.length)return null;
 if(segment.kind==='stretch'||segment.timed)return frames[segment.exId==='carry'&&segment.side==='right'?1:Math.min(1,frames.length-1)];
 if(['rest','prepare','switch'].includes(segment.kind))return frames[0];
 const cycle=segment.kind==='work'?segment.pace*(segment.alternating?2:1):8;
 const order=segment.alternating?(frames.length===3?[0,1,0,2,0]:[0,1,2,3,0]):frames.map((_,i)=>i);
 return frames[order[Math.min(order.length-1,Math.floor((elapsed%cycle)/cycle*order.length))]];
}
export class CourseClock{
 constructor(course){this.course=course;this.index=0;this.elapsed=0;this.running=false;this.last=null;this.finished=false;this.skipped=new Set();this.extra=0;}
 get segment(){return this.course.segments[this.index];}
 get duration(){return this.segment.seconds+this.extra;}
 get remaining(){return Math.max(0,this.duration-this.elapsed);}
 start(now){if(this.finished)return;this.running=true;this.last=now;}
 pause(){this.running=false;this.last=null;}
 tick(now){if(!this.running)return 'paused';const dt=Math.max(0,(now-this.last)/1000);this.last=now;const before=this.index;this.seek(this.position+dt);return this.finished?'finished':this.index!==before?'segment':'tick';}
 get position(){return this.course.segments.slice(0,this.index).reduce((n,s)=>n+s.seconds,0)+this.elapsed;}
 seek(seconds){let t=Math.max(0,seconds),i=0;while(i<this.course.segments.length-1&&t>=this.course.segments[i].seconds){t-=this.course.segments[i].seconds;i++;}this.index=i;this.elapsed=Math.min(t,this.course.segments[i].seconds);this.finished=i===this.course.segments.length-1&&t>=this.course.segments[i].seconds;if(this.finished)this.pause();}

 next(skipped=true,now=0){if(skipped)this.skipped.add(this.index);if(this.index===this.course.segments.length-1){this.finished=true;this.pause();return;}this.index++;this.elapsed=0;this.extra=0;this.last=now;}
 previous(now=0){this.index=Math.max(0,this.index-1);this.elapsed=0;this.extra=0;this.finished=false;this.last=now;}
 extend(){if(['rest','switch','prepare'].includes(this.segment.kind)){if((this.segment.added||0)>=600)return;this.segment.added=(this.segment.added||0)+30;this.segment.seconds+=30;this.course.totalSeconds+=30;}}
}
