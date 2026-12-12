import {EXERCISES} from './data.js';import {STRETCHES} from './follow-course.js';
const warm='https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/';const cool='https://www.nhs.uk/live-well/exercise/how-to-stretch-after-exercising/';
export const COACH_GUIDES={coach_walk:{name:'慢慢走與原地踏步',cue:'身體站直，腳步放輕，雙手自然擺動，照自己的速度走。',url:warm,source:'NHS 暖身圖解'},coach_mobility:{name:'肩膀輕繞、活動手臂',cue:'肩膀慢慢往後繞，再輕鬆擺手，不要用力甩。',url:warm,source:'NHS 肩膀繞圈圖解'},coach_bike:{name:'坐姿飛輪',cue:'座椅調到踏板最低時膝蓋仍微彎。坐穩，肩膀和手臂放鬆，先低阻力慢踩。下車前逐漸放慢，等踏板停穩。'},...Object.fromEntries(STRETCHES.map(s=>[s.id,{...s,url:s.id==='coach_shoulder'?'https://www.orthoinfo.org/globalassets/pdfs/rotator-cuff-and-shoulder-conditioning-program-2025.pdf':cool,source:s.id==='coach_shoulder'?'AAOS 肩膀伸展圖解':'NHS 收操伸展圖解'}]))};
import {rollMoves} from './rolling.js';
export function movementInfo(id){return rollMoves[id]||EXERCISES[id]||COACH_GUIDES[id];}
export function movementLinks(id){const e=movementInfo(id);return e?[{url:'movement.html?exercise='+encodeURIComponent(id),label:'查看完整分解動作教學'},...(e.url?[{url:e.url,label:e.source||'參考動作教學'}]:[])]:[];}
