import fs from 'node:fs';
import {programGuides} from './program-guides.mjs';
import {guyGuides} from './guy-guides.mjs';
import {coachingGuides} from './coaching-guides.mjs';
const dir='dist/guides';fs.mkdirSync(dir,{recursive:true});
// Explicit anatomical joints and independent cable-to-grip endpoints.
const skin='#cb9470',far='#a8b9aa',green='#28614f',dark='#233e34',metal='#9cae9e';
const line=(ps,c,w=6,extra='')=>`<polyline points="${ps.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const dot=(p,r=4,c=skin)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}"/>`;
const between=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const arrow=d=>`<path d="${d}" fill="none" stroke="#ba6235" stroke-width="2.7" marker-end="url(#arrow)"/>`;
const ring=p=>`<circle cx="${p[0]}" cy="${p[1]}" r="10" fill="none" stroke="#ba6235" stroke-width="2"/>`;
const db=(p,angle=0)=>`<g transform="translate(${p}) rotate(${angle})"><path d="M-14 0H14" stroke="#748574" stroke-width="6"/><rect x="-20" y="-11" width="8" height="22" rx="2" fill="${dark}"/><rect x="12" y="-11" width="8" height="22" rx="2" fill="${dark}"/></g>`;
function leg(h,k,a,back=false,toe=false){return line([h,k,a],back?far:skin,13)+line([h,between(h,k,.55)],back?'#859e8d':'#344c44',20)+dot(k,4,back?'#859e8d':'#a87354')+line(toe?[[a[0]-3,a[1]-8],[a[0]+9,a[1]+3],[a[0]+18,a[1]+3]]:[[a[0]-6,a[1]+2],[a[0]+17,a[1]+2]],back?far:dark,9);}
function arm(s,e,w,back=false){return line([s,e,w],back?far:skin,11)+line([s,between(s,e,.28)],back?'#7d9e8b':green,17)+dot(e,3.2,back?'#859e8d':'#a87354')+dot(w,5,back?far:skin);}
function head(h,side=true){return dot(h,16)+`<path d="M${h[0]-15} ${h[1]-3}q-3-18 13-18q17-1 18 15q-15-9-31 3" fill="#344e3d"/>`+(side?`<path d="M${h[0]+13} ${h[1]-1}l7 7-7 3" fill="${skin}"/>`:'')+dot([h[0]+(side?10:6),h[1]],1.6,dark);}
function person({s,h,p,legs,arms,farLeg,farArm,toe=false,lying=false}){return (farLeg?leg(...farLeg,true,toe):'')+(farArm?arm(...farArm,true):'')+legs.map(l=>leg(p,...l)).join('')+line([s,p],green,29)+line([s,lying?[h[0]+12,h[1]]:[h[0],h[1]+12]],skin,11)+(lying?`<g transform="rotate(-90 ${h})">${head(h)}</g>`:head(h))+arms.map(a=>arm(s,...a)).join('');}
function front({arms,legs,hip=190,shoulder=103,headY=66}){return legs.map((l,i)=>leg([i?169:151,hip],...l)).join('')+`<path d="M137 ${shoulder-5} Q160 ${shoulder-14} 183 ${shoulder-5} L175 ${hip+2} H145 Z" fill="${green}"/>`+line([[160,shoulder],[160,headY+12]],skin,11)+head([160,headY],false)+arms.map((a,i)=>arm([i?177:143,shoulder],...a)).join('');}
const standing=[[[145,233],[139,281]],[[175,233],[181,281]]];
const chair=()=>line([[78,131],[78,211],[147,211]],metal,7)+line([[87,211],[87,281]],metal,7)+line([[143,211],[143,281]],metal,7);
const mat=()=>'<rect x="25" y="286" width="303" height="9" rx="4" fill="#d3dfca"/>';
const cable=(a,b)=>line([a,b],'#607b6a',2.4);
const grip=w=>line([[w[0]-5,w[1]-6],[w[0]+5,w[1]+6]],dark,5);
const step=(caption,detail,svg)=>({caption,detail,svg});
const seated=(s,h,p,arms)=>person({s,h,p,arms,legs:[[[208,214],[212,281]]],farLeg:[[p[0]-6,p[1]-4],[194,209],[196,281]],farArm:[[s[0]-5,s[1]-4],...arms[0].map(v=>[v[0]-6,v[1]-5])]});
function press(push){const w=push?[262,139]:[191,144],e=push?[208,135]:[143,180];return line([[74,102],[74,282]],metal,7)+line([[74,139],[102,139]],metal,6)+dot([102,139],8,'#607b6a')+dot([89,130],7,'#607b6a')+line([[128,140],[128,214],[190,214],[190,282]],metal,7)+cable([89,130],[w[0]-6,w[1]-5])+cable([102,139],w)+seated([153,131],[154,91],[150,207],[[e,w]])+grip(w)+grip([w[0]-6,w[1]-5]);}
function floor(raised=false,lift=0){const near=lift===1?[[223,207],[265,254]]:[[223,213],[261,279]],back=lift===2?[[166,266],[217,198],[255,247]]:[[166,266],[215,207],[251,279]];return mat()+person({s:[80,268],p:raised?[165,240]:[166,270],h:[47,263],lying:true,legs:[raised?[[230,219],[261,279]]:near],farLeg:raised?[[164,234],[223,216],[251,279]]:back,arms:[[[117,278],[158,279]]]});}
function row(pull){const s=[198,134],p=[119,180],e=pull?[146,127]:[190,181],w=pull?[168,172]:[185,229];return line([[231,189],[320,189],[310,283]],metal,8)+line([[244,189],[244,283]],metal,8)+person({s,h:[219,107],p,farLeg:[[117,175],[99,226],[87,281]],legs:[[[161,224],[182,281]]],farArm:[s,[223,160],[244,185]],arms:[[e,w]]})+db(w);}
function split(down){const p=down?[159,213]:[159,179],s=down?[163,135]:[163,101],h=down?[167,95]:[167,61];return line([[296,58],[296,286]],metal,8)+person({s,h,p,toe:true,farLeg:down?[p,[134,263],[92,279]]:[p,[118,221],[92,279]],legs:[down?[[224,224],[222,281]]:[[202,228],[222,281]]],arms:[[[224,125],[292,123]]]});}
function pulldown(down){const y=down?145:45,arms=down?[[[112,191],[101,y]],[[208,191],[219,y]]]:[[[119,94],[101,y]],[[201,94],[219,y]]];return line([[289,283],[289,30],[160,30]],metal,7)+dot([160,30],7,'#607b6a')+cable([160,30],[160,y])+line([[120,214],[200,214]],metal,9)+line([[131,214],[131,282]],metal,7)+line([[191,214],[191,282]],metal,7)+front({shoulder:142,headY:104,hip:210,arms,legs:[[[126,231],[126,281]],[[194,231],[194,281]]]})+line([[113,224],[207,224]],'#8ca08e',13)+line([[91,y+5],[111,y],[209,y],[229,y+5]],dark,6);}
function curl(up){const arms=up?[[[136,155],[123,110]],[[184,155],[197,110]]]:[[[136,155],[129,204]],[[184,155],[191,204]]];return front({arms,legs:standing})+db(arms[0][1])+db(arms[1][1]);}
function triceps(down){const w=down?[199,221]:[234,169];return line([[296,282],[296,52],[268,52]],metal,7)+dot([268,52],7,'#607b6a')+cable([268,52],[w[0]+3,w[1]])+person({s:[177,117],h:[178,76],p:[171,196],legs:[[[180,240],[183,281]]],farLeg:[[164,191],[143,237],[137,281]],farArm:[[173,113],[181,165],[w[0]-6,w[1]-4]],arms:[[[186,169],w]]})+line([[w[0]-10,w[1]],[w[0]+16,w[1]]],dark,6);}
function carry(left){const arms=[[[134,155],[128,207]],[[186,155],[192,207]]];return front({arms,legs:standing})+db(arms[left?0:1][1])+line([[160,40],[160,286]],'#8b9d7a',1.4,'stroke-dasharray="4 5"');}
function lateral(up){const arms=up?[[[100,113],[51,123]],[[220,113],[269,123]]]:[[[129,155],[116,205]],[[191,155],[204,205]]];return front({arms,legs:standing})+db(arms[0][1],up?8:0)+db(arms[1][1],up?-8:0);}
const guides={
 squat:[step('坐好，腳踩穩','椅子靠牆固定。雙腳與肩同寬，腳跟踩地。',chair()+seated([130,135],[138,96],[125,206],[[[179,159],[221,171]]])),step('身體前傾，再站起來','胸口往前移，雙腳往地板踩，屁股離開椅子。',chair()+seated([170,117],[185,81],[139,184],[[[208,145],[245,155]]])+arrow('M107 190Q105 150 127 124')),step('站直，再慢慢坐回去','站直就好，不用往後挺腰。坐回椅子才算一次。',chair()+person({s:[209,97],h:[212,57],p:[209,183],legs:[[[211,232],[212,281]]],farLeg:[[197,179],[196,230],[196,281]],arms:[[[247,132],[280,163]]]})+arrow('M310 194L310 139'))],
 bridge:[step('躺好，膝蓋彎起來','雙腳踩地，手放身體兩旁，頭和肩膀放鬆。',floor()),step('屁股抬起來','屁股出力，抬到肩膀、屁股、大腿大致一直線，腰別往上拱。',floor(true)+arrow('M171 214L171 185')),step('慢慢放回地墊','屁股回到地墊再做下一次，不用憋氣。',floor()+arrow('M174 214L174 246'))],
 press:[step('坐穩，握把放胸前兩側','背靠椅背，雙手各握一個握把；兩條拉索都從身後過來。',press(false)),step('雙手一起往前推','吐氣，推到手臂快伸直。手肘別用力頂死，肩膀別聳起。',press(true)+arrow('M225 105L273 105')),step('慢慢收回胸前','手肘彎回來，重量慢慢放，別讓配重片撞下去。',press(false)+arrow('M273 105L225 105'))],
 row:[step('一手扶穩，另一手拿啞鈴','扶穩固的平台，屁股往後，背保持自然平直。啞鈴垂在肩膀下方。',row(false)),step('手肘往後拉','把啞鈴拉到腰旁，手肘貼近身體。胸口不要跟著轉向天花板。',row(true)+arrow('M205 228Q230 189 203 169')),step('慢慢放下，再換手','手伸回去算一次。一手做 6 次，再換另一手 6 次。',row(false)+arrow('M219 171L219 222'))],
 march:[step('躺好，兩腳踩地','肚子稍微收緊，腰和屁股保持穩定，正常呼吸。',floor()),step('先抬一腳','膝蓋維持彎曲，腳離地一小段就好，另一腳留在地上。',floor(false,1)+ring([265,254])+arrow('M295 278L295 250')),step('先放回原位','這隻腳踩回地板後，才換另一腳，別把兩腳一起抬起。',floor()+arrow('M295 250L295 278')),step('換另一腳抬起','左右輪流，每邊各 6 次，總共 12 次。屁股不要左右晃。',floor(false,2)+ring([255,247])+arrow('M295 278L295 247'))],
 curl:[step('拿好啞鈴，手肘靠身體','站穩，手心朝前，手腕保持直，不要往後折。',curl(false)),step('彎手肘，把啞鈴抬起','兩手一起抬，上半身不要後仰，手肘別跟著往前跑。',curl(true)+arrow('M92 192Q76 148 94 116')),step('慢慢放下','回到手臂自然下垂。兩手一起抬起再放下，算 1 次，共 12 次。',curl(false)+arrow('M92 116Q76 160 94 192'))],
 split:[step('扶牆，雙腳前後站','手輕扶牆。前腳整個踩地，後腳腳跟抬起；左右留一點寬度。',split(false)),step('兩邊膝蓋一起彎','身體往下，前腳踩穩，後膝往地板靠近。先蹲一點點就好。',split(true)+arrow('M55 154L55 204')),step('踩地站回去，再換邊','腳不換位置，站回來算 1 次。這邊 6 次，再前後換腳做 6 次。',split(false)+arrow('M55 204L55 154'))],
 pulldown:[step('坐穩，雙手握上方長桿','調好座位和大腿固定墊，握距略比肩寬；手臂伸長但不硬頂直。',pulldown(false)),step('往胸口上方拉','手肘往下帶，長桿走臉的前面，拉到上胸附近，不用硬碰胸口。',pulldown(true)+arrow('M59 73L59 124')),step('慢慢讓長桿回上方','手臂慢慢伸回去。上半身保持穩定，不要前後甩。',pulldown(false)+arrow('M59 124L59 73'))],
 carry:[step('單手拿啞鈴，站穩','肩膀放鬆，身體站直，不要往拿啞鈴的那邊歪。',carry(false)),step('保持呼吸，再換手','每邊先做 20 秒。放下啞鈴再換手，兩邊都做完才勾選。',carry(true))],
 triceps:[step('面向滑輪，手肘靠身旁','雙手握好短握把，手肘彎曲。拉索從前上方接到握把。',triceps(false)),step('把握把往下壓','手肘留在原位，只讓前臂往下伸，身體不要跟著往下壓。',triceps(true)+arrow('M231 184L231 224')),step('慢慢彎回手肘','握把回到肚子上方附近，再開始下一次，肩膀別跟著晃。',triceps(false)+arrow('M247 224L247 184'))],
 lateral:[step('站穩，啞鈴放身體兩旁','用輕啞鈴，手肘微彎，肩膀自然放鬆。',lateral(false)),step('慢慢往兩側抬','手肘保持微彎，抬到肩膀高度以下就好，不聳肩、不甩手。',lateral(true)+arrow('M71 206Q43 179 43 144')+arrow('M249 206Q277 179 277 144')),step('慢慢放下','維持原來的姿勢放回兩側。抬起再放下算 1 次。',lateral(false)+arrow('M43 144Q43 179 71 206')+arrow('M277 144Q277 179 249 206'))]
};
Object.assign(guides,programGuides({line,dot,arrow,db,person,front,standing,chair,mat,cable,step,skin,far,green,dark,metal}));
Object.assign(guides,guyGuides({line,dot,arrow,db,person,front,standing,mat,step,skin,far,green,dark}));
Object.assign(guides,coachingGuides({line,person,front,standing,mat,step,dark,metal}));
const metadata={};
for(const [id,steps] of Object.entries(guides)){metadata[id]=steps.map((s,i)=>{const file=`${id}-${i+1}.svg`;fs.writeFileSync(`${dir}/${file}`,`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="320" viewBox="0 0 360 320" role="img" aria-label="${s.caption}"><defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5 1 9" fill="none" stroke="#ba6235" stroke-width="1.6"/></marker></defs><rect width="360" height="320" rx="16" fill="#f3f6ed"/><path d="M23 288H337" stroke="#ccd8c0" stroke-width="2"/>${s.svg}<circle cx="27" cy="27" r="15" fill="#fff"/><text x="27" y="32" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#496844">${i+1}</text></svg>`);return {src:`guides/${file}`,caption:s.caption,detail:s.detail};});}
fs.writeFileSync('dist/guides.js','export const GUIDES = '+JSON.stringify(metadata,null,2)+';\n');
console.log(`Generated ${Object.values(guides).flat().length} panels for ${Object.keys(guides).length} movements.`);
