import fs from 'node:fs';
import {rollFrames} from '../dist/rolling.js';
const teal='#1c6358',pants='#203c37',skin='#be7954',far='#94aba2',gold='#ce602b';
const line=(points,color,width)=>`<polyline points="${points}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const face=(x,y,rotation=0)=>`<g transform="translate(${x} ${y}) rotate(${rotation})">${dot(0,0,14,skin)}${dot(13,1,3,skin)}<path fill="${pants}" d="M-10 11Q-22 0-11-12Q0-22 15-11L11-6H2L-5 3Z"/>${dot(8,-2,1.4,pants)}</g>`;
const limb=p=>line(p,skin,10),leg=p=>line(p,pants,18),torso=p=>line(p,teal,30);
function body(id){
 const seated=limb('117,76 110,55')+face(109,46)+torso('117,76 139,142')+limb('118,79 93,130 81,185 92,186');
 const foot=line('291,149 304,129',teal,12);
 switch(id){
  case 'calf':case 'ham':return line('139,142 191,95 232,185 245,185',far,15)+seated+leg('140,142 216,147 291,149')+foot;
  case 'glute':return line('140,142 210,117 260,185 276,185',far,16)+seated+leg('140,143 204,95 230,184')+line('230,184 249,185',teal,12);
  case 'quad':return line('182,142 262,178 314,174',far,15)+limb('110,133 89,121')+face(80,114,147)+torso('110,133 182,141')+leg('182,141 250,151 312,179')+line('312,179 327,186',teal,12)+limb('112,134 105,185 52,185');
  case 'lat':return line('190,170 235,130 285,183 300,184',far,17)+limb('114,133 91,131')+face(78,129,10)+torso('114,133 187,170')+leg('187,170 255,181 321,182')+line('321,182 329,165',teal,12)+limb('114,139 66,151 22,163')+limb('118,128 156,152 126,185 114,185');
  case 'back':return line('175,148 234,101 289,184 307,184',far,16)+limb('99,138 73,131')+face(63,127,-77)+torso('99,138 176,152')+leg('176,152 222,93 267,184')+line('267,184 286,184',teal,12)+limb('102,137 99,85 53,137');
  case 'breathe':return limb('175,79 175,55')+face(175,47)+torso('175,79 175,172')+leg('175,172 226,132 196,183 155,183')+limb('175,82 189,125 225,126');
 }
}
const pos={calf:255,ham:178,glute:139,quad:217,lat:132,back:112,breathe:98};
for(const [key,frames] of Object.entries(rollFrames)){
 const id=key.slice(5);
 frames.forEach((frame,i)=>{
  const x=pos[id]+i*5;
  const arrow=i?line('151,52 209,52',gold,4)+line('160,43 151,52 160,61',gold,4)+line('200,43 209,52 200,61',gold,4):'';
  const roller=dot(x,174,18,gold)+dot(x,174,13,'#f9ad6a')+dot(x,174,7,'#873f24');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 240" width="360" height="240"><title>${frame.caption}・${frame.detail}</title><rect width="360" height="240" rx="18" fill="#f1f5ea"/>${line('16,195 344,195','#aac3b6',6)}${arrow}<g transform="translate(${i*10} 0)">${body(id)}</g>${roller}</svg>`;
  fs.writeFileSync('dist/'+frame.src,svg+'\n');
 });
}
