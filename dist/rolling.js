const hss = {source:'HSS 運動醫學教學', url:'https://www.hss.edu/health-library/move-better/foam-roller-exercises'};
const ucsf = {source:'UCSF 運動復健圖解', url:'https://sportsrehab.ucsf.edu/sites/g/files/tkssra10961/files/doc/Foam_Rolling_Protocol_Nov2025.pdf'};
export const rollSafety = '請用瑜珈滾筒，先輕壓試幾秒，能自然呼吸再繼續。避開骨頭、關節、脖子、下背和受傷腫痛處。刺痛、發麻或越滾越痛就停下來。';
const regions = [
  ['calf','小腿後側','坐好，用雙手撐地，另一腳踩穩。','滾筒放在小腿肚，慢慢前後移，避開腳跟上方的筋和膝蓋後面。',hss],
  ['ham','大腿後側','坐姿，滾筒放在大腿後面，雙手往後撐。','用手跟另一腳幫忙，只滾大腿中段，別壓到膝窩或坐骨。',hss],
  ['glute','臀部','雙腳踩穩，手往後撐，坐在滾筒上。','身體稍微偏向要放鬆的那邊，在屁股有肉的地方小幅來回。避開尾椎和髖骨。',ucsf],
  ['quad','大腿前側','趴下，用前臂撐地，另一腿往旁邊彎，幫忙分擔重量。','滾筒墊在大腿前面，手肘帶動身體慢慢移。避開膝蓋和骨盆，腰別往下塌。',hss],
  ['lat','背部外側','要放鬆的那側朝下側躺，手往頭頂延伸，另一手撐地。','滾筒靠在腋下偏後方的肌肉，輕輕前後移一小段。別壓腋窩或肋骨，肩膀不舒服就跳過。',ucsf],
  ['back','上背','仰躺屈膝，雙腳踩地，雙手輕托後腦，滾筒橫放在上背。','用腳慢慢推，只在肩胛骨高度小幅來回。頭跟著身體動，不要拉脖子或拱腰。',hss]
];
export const rollMoves = {};
export const rollFrames = {};
const phases = [];
for (const [id,name,setup,motion,source] of regions) {
  const key = 'roll_'+id;
  rollMoves[key] = {name, cue:setup+motion, easier:rollSafety, ...source};
  rollFrames[key] = [setup,motion].map((detail,i)=>({
    src:'guides/'+key+'-'+i+'.svg',caption:i?'小範圍慢慢滾':'先找好支撐點',detail
  }));
  for (const side of id==='back'?['']:['左側','右側']) {
    phases.push([[name,side].filter(Boolean).join('・'),40,motion,key,side]);
  }
}
export const rollTemplate = {
  type:'roll',name:'全身滾輪放鬆',tag:'瑜珈滾筒＋地墊',effort:'輕壓、慢慢滾',duration:10,
  intro:'從小腿、大腿和臀部一路放鬆到背部。6 個部位，每段 40 秒，含換邊和最後的呼吸放鬆。',
  phases
};
export const rollFinish = '把滾筒移開，舒服坐好，慢慢吸氣、吐氣，等身體放鬆再起身。';
rollMoves.roll_breathe = {name:'坐姿呼吸',cue:rollFinish,easier:'肩膀放鬆，不用刻意憋氣。'};
rollFrames.roll_breathe = [{src:'guides/roll_breathe.svg',caption:'坐穩，放鬆肩膀',detail:rollFinish}];

export function addRollingStages(todo,add,positive) {
  let previous = '';
  for (const item of todo) {
    const [title,,motion,exId,sideLabel] = phases[Number(item.exId.slice(5))];
    const move = rollMoves[exId], swap = previous===exId;
    const cue = swap?'慢慢放鬆，再換右側。還沒準備好就按暫停。':'準備放鬆'+move.name+'。'+rollFrames[exId][0].detail;
    add(swap?'switch':'prepare',swap?'換到右側':'準備・'+move.name,swap?10:15,cue,{exId,instruction:move.cue,sideLabel});
    const set=item.sets[0], seconds=positive(set.value,title);
    if(!validRollSeconds(seconds))throw Error('請回紀錄把每段時間設為 1～90 秒的整數。');
    add('roll',title,seconds,[sideLabel,move.name,seconds+' 秒',motion].filter(Boolean).join('。'),{
      exId,motion,instruction:move.cue,itemIndex:item.itemIndex,setIndex:0,side:sideLabel==='左側'?'left':sideLabel?'right':''
    });
    previous=exId;
  }
  add('cooldown','坐姿呼吸',20,rollFinish,{exId:'roll_breathe'});
}
export const validRollSeconds = value=>Number.isInteger(Number(value))&&Number(value)>0&&Number(value)<=90;
