import {guyItems} from './guy-program.js';
export const LEVELS={start:{name:'入門',summary:'先把動作做穩，每項 1 組，可自行加組。',time:'30–40',effort:'做完還能再做約 4 下'},build:{name:'標準',summary:'動作熟悉後，每項 2 組，加入髖折疊與分腿動作。',time:'35–50',effort:'做完還能再做約 3 下'},challenge:{name:'挑戰',summary:'前 4 項 3 組，其餘 2 組；不需要做到完全沒力。',time:'45–60',effort:'做完至少還能再做 2～3 下'}};
export const EQUIPMENT={guy:'蓋伊啞鈴菜單（兩天）',alternating:'啞鈴日＋機器日交替',dumbbell:'只排啞鈴日',machine:'只排機器日',mixed:'原本的混合器材菜單'};
export function extendPrograms(E,T){
 const add=(id,name,muscle,equipment,unit,cue,easier,baseball,url,source,extra={})=>E[id]={name,muscle,equipment,reps:unit.startsWith('秒')?'10–30':unit.includes('側')?'6–12':'8–12',unit,weight:equipment.includes('啞鈴')?'每手公斤（單顆填該顆重量）':equipment.includes('408')?'機台標示公斤':'重量公斤（徒手填 0）',cue,easier,baseball,url,source,...extra};
 add('goblet','抱一顆啞鈴深蹲','大腿・屁股','單顆啞鈴','次','啞鈴抱在胸前，屁股往後下方坐，膝蓋和腳尖同方向，踩穩再站起。','先拿輕啞鈴，蹲到能穩住的深度。不穩就先做椅子坐站。','練跑壘起步、守備蹲低時需要的腿部力量。','https://www.acefitness.org/resources/everyone/exercise-library/362/goblet-squat/','ACE 抱鈴深蹲教學',{weight:'單顆啞鈴公斤'});
 add('rdl','啞鈴硬舉（屁股往後推）','屁股・大腿後側','兩顆啞鈴','次','膝蓋微彎，屁股往後推，啞鈴貼近腿往下。背保持自然，大腿後側有拉緊感就站回來。','先空手學屁股往後推，不必讓啞鈴碰地。','練屁股和大腿後側出力，幫跑、跳打基礎。','https://www.nasm.org/resource-center/exercise-library/dumbbell-romanian-deadlift','NASM 啞鈴羅馬尼亞硬舉');
 add('floor_press','躺地板啞鈴胸推（左右輪流）','胸部・手臂後側','啞鈴＋地墊','次／側','躺好、雙腳踩地。一次推起一手，再慢慢放回，上臂輕碰地面後換手。手腕保持直。','先用能安全拿起、放下的輕啞鈴；也可先扶牆做伏地挺身。','練往前推的力量，同時讓身體保持穩定。','https://novushealth.co.uk/wp-content/uploads/2024/09/NOVUS-Health-Shoulder-Course-Intermediate-Advanced.pdf','Novus Health 交替地板胸推圖文');
 add('hammer','啞鈴槌式彎舉','手臂前側・前臂','啞鈴','次','手心朝身體，像握槌子。手肘留在身旁，兩手一起彎起再慢慢放下。','減輕重量，身體別往後甩。','補強手臂與握持力量。','https://www.acefitness.org/resources/everyone/exercise-library/10/hammer-curl/','ACE 槌式彎舉教學');
 add('calf','扶穩踮腳尖','小腿','牆面或穩固扶手，徒手','次','扶穩，腳掌踩地。兩腳腳跟慢慢抬起，再慢慢放回，不彈跳。','先徒手，不需要站在階梯邊。','練小腿出力，幫跑步蹬地打基礎。','https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/calf-raise/vid-20084681','Mayo Clinic 踮腳教學');
 add('kickback','啞鈴往後伸（練手臂後側）','手臂後側','單顆啞鈴＋穩固扶手','次／側','一手扶穩、身體前傾，上臂靠身體。手肘位置固定，把啞鈴往後伸，再彎回來。','用很輕的啞鈴，別把整條手臂往後甩。','補強伸直手臂的力量，不用模仿投球。','https://www.acefitness.org/resources/everyone/exercise-library/55/triceps-kickback/','ACE 三頭後踢教學',{weight:'單手公斤'});
 add('bird_dog','四足跪姿伸對側手腳','肚子・屁股・身體穩定','地墊，徒手','次／側','手掌在肩膀下、膝蓋在屁股下。伸出右手和左腳，收回後換邊；腰別往下塌。','先只伸一隻腳，穩定後再加對側手。','練手腳動作時身體不亂晃。','https://www.acefitness.org/resources/everyone/exercise-library/14/bird-dog/','ACE 鳥狗式教學');
 add('side_plank','屈膝側撐','肚子側邊・屁股','地墊，徒手','秒／側','側躺彎膝，手肘在肩膀下。用前臂和膝蓋撐住，把屁股抬起，肩、屁股、膝蓋大致一直線。','每邊先 10 秒也可以，肩膀不舒服就先放下。','練身體側向穩定，幫轉身、傳球打基礎。','https://www.ruh.nhs.uk/patients/services/physiotherapy/documents/PHY067_Lateral_hip_pain.pdf','NHS 屈膝側撐圖文');
 add('leg_extension','坐姿把小腿抬起（機器）','大腿前側','TORUS 408 腿部滾墊','次','坐穩靠好，滾墊放在腳踝上方的小腿前側。慢慢伸膝到接近直，再慢慢放下。','先請現場人員調好座位、滾墊和膝蓋轉軸。重量放輕，不用力踢或頂死膝蓋。','補強大腿前側，搭配屁股和大腿後側一起練。','https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/knee-extension/vid-20084686','Mayo Clinic 腿伸展教學');
 add('cable_curl','低滑輪彎舉（練手臂前側）','手臂前側','TORUS 408 低滑輪＋原有握把','次','依 408 指南設定座椅和踏板，面向機台站穩，手肘靠身旁，把握把彎起再慢慢放回。','先請現場人員確認拆座椅、踏板、接頭和站位。未確認前先不排這個動作。','補強手臂彎曲的力量。','https://manualzz.com/doc/13350459/exercise-guide-torus-408','TORUS 408 原廠指南轉載・第 23 頁',{lowPulley:true});
 add('cable_row','坐地板低滑輪划船','背部・手臂前側','TORUS 408 低滑輪＋原有雙握把','次','依指南拆下座椅、立起踏板，坐地踩穩。手肘往後拉到身旁，再慢慢伸回，身體別前後甩。','必須先確認機台設定，不是坐在原座椅上直接拉。未確認就先做高位下拉。','練背部、握力和拉動手臂時的穩定。','https://manualzz.com/doc/13350459/exercise-guide-torus-408','TORUS 408 原廠指南轉載・第 30 頁',{lowPulley:true});
 add('wall_push','扶牆伏地挺身','胸部・手臂後側','牆面，徒手','次','雙手扶牆，身體保持一直線。彎手肘讓胸口靠近牆，再推回來。','腳站得離牆近一點會更輕鬆。','先建立推的力量，熟練後再換啞鈴或機器胸推。','https://www.nhs.uk/live-well/exercise/strength-exercises/','NHS 扶牆伏地挺身');
 add('db_split','扶穩拿啞鈴前後腳蹲','大腿・屁股','單顆啞鈴＋穩固扶手','次／側','一手扶穩，另一手拿啞鈴。前腳踩平、後腳跟抬起，兩膝一起彎，再站回去；腳的位置不變。','先不拿啞鈴。扶穩了再加輕重量，不需要放開支撐。','練前後腳支撐和出力。','https://www.myplannedcare.nhs.uk/wp-content/uploads/2024/01/ACLR-Targeted-Support-Offer-Template-v2.pdf','NHS 分腿蹲圖解・本課加手持啞鈴變化',{weight:'單顆啞鈴公斤'});
 const lists={
 dumbbell:{
 start:[['squat','bridge','floor_press','row','curl','carry','calf'],['goblet','bridge','floor_press','row','hammer','kickback','march']],
 build:[['goblet','rdl','floor_press','row','lateral','curl','bird_dog'],['db_split','bridge','floor_press','row','hammer','kickback','side_plank']],
 challenge:[['goblet','rdl','floor_press','row','calf','hammer','side_plank'],['db_split','rdl','floor_press','row','lateral','kickback','carry']]},
 machine:{
 start:[['squat','bridge','press','pulldown','cable_curl','march','calf'],['leg_extension','bridge','press','pulldown','triceps','bird_dog']],
 build:[['leg_extension','bridge','press','pulldown','cable_row','cable_curl','side_plank','calf'],['split','bridge','press','pulldown','triceps','calf','bird_dog']],
 challenge:[['split','leg_extension','press','cable_row','bridge','cable_curl','side_plank','calf'],['leg_extension','bridge','press','pulldown','cable_row','triceps','bird_dog','calf']]}
 };
 for(const gear of ['dumbbell','machine'])for(const level of Object.keys(LEVELS))for(let index=0;index<2;index++){
 const variant=index?'B':'A',id=`${gear}_${level}_${variant}`,l=LEVELS[level],name=gear==='dumbbell'?'啞鈴日':'機器日';
 T[id]={name:`${name} ${variant}｜${l.name}`,shortName:`${name} ${variant}`,type:'strength',gear,level,variant,tag:`${l.name}・${gear==='dumbbell'?'啞鈴＋徒手':'複合機＋徒手'}`,duration:l.time,intro:gear==='dumbbell'?'拿好啞鈴就能練一整套，搭配徒手、地墊和穩固扶手，不需要重訓椅或其他機台。':'用 TORUS 408 練推、拉與手臂，徒手補足腿臀和核心，不需要啞鈴。',items:lists[gear][level][index],sets:level==='start'?1:2,effort:l.effort,accent:'green'};
 }
 for(const gear of ['dumbbell','machine']){const base=T[`${gear}_start_A`];T[`${gear}_light`]={...base,name:`${gear==='dumbbell'?'啞鈴':'機器'}日｜輕量補練`,shortName:'輕量補練',optional:true,tag:'可選第 3 次・每項 1 組',duration:'25–35',items:gear==='dumbbell'?['goblet','bridge','floor_press','row','curl','carry']:['leg_extension','bridge','press','pulldown','triceps','march'],intro:'有精神、恢復得不錯再加。每項 1 組、重量放輕，也可以直接休息。',sets:1};}
 for(const id of ['A','B','C']){T[id].gear='mixed';T[id].legacy=true;}
 T.C.optional=true;
}
export function programDuration(t,settings={}){if(t.series!=='guy')return t.duration;const sets=plannedItems(t,settings).reduce((n,id,index)=>n+plannedSets(t,index,settings.phase,settings),0);return `約 ${10+sets*2}–${15+sets*3}`;}
export function plannedItems(t,settings={}){const result=[];for(let id of guyItems(t,settings)){if(!settings.lowPulleyReady){if(id==='cable_curl')continue;if(id==='cable_row')id='pulldown';}if(!result.includes(id))result.push(id);}return result;}
export function plannedSets(t,index,phase,settings={}){if(t.optional)return 1;if(t.series==='guy'&&!t.items.includes(plannedItems(t,settings)[index]))return phase==='start'?1:2;if(t.setsByPhase)return t.setsByPhase[phase]||1;if(t.level){if(phase==='start')return 1;return t.level==='challenge'&&index<4?3:t.sets;}return t.sets===1||phase==='start'?1:2;}
