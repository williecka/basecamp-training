// Original schematic warm-up/cool-down poses; held stretches are not animated repetitions.
export function coachingGuides({line,person,front,standing,mat,step,dark,metal}){
 function walk(other){return front({arms:other?[[[114,150],[99,174]],[[190,153],[200,208]]]:[[[130,155],[120,208]],[[206,150],[221,174]]],legs:other?[[[130,218],[114,275]],[[179,235],[196,281]]]:[[[141,235],[124,281]],[[195,218],[210,275]]]});}
 function mobility(up){return front({arms:up?[[[111,129],[97,103]],[[209,129],[223,103]]]:[[[130,155],[124,207]],[[190,155],[196,207]]],legs:standing});}
 function shoulder(){return front({arms:[[[188,125],[223,119]],[[196,148],[181,121]]],legs:standing});}
 function hamstring(){return mat()+person({s:[80,268],p:[166,270],h:[47,263],lying:true,legs:[[[196,190],[210,126]]],farLeg:[[166,266],[232,219],[268,279]],arms:[[[123,227],[187,217]]],farArm:[[75,264],[114,223],[180,210]]});}
 function calf(){return line([[298,75],[298,285]],metal,8)+person({s:[216,126],p:[176,202],h:[235,89],legs:[[[221,230],[226,281]]],farLeg:[[168,198],[130,238],[93,281]],arms:[[[253,139],[293,125]]],farArm:[[211,121],[248,132],[287,120]]});}
 function quad(){return mat()+person({s:[102,255],p:[187,266],h:[64,237],lying:true,legs:[[[254,268],[215,216]]],farLeg:[[185,269],[239,277],[301,279]],arms:[[[157,225],[216,217]]],farArm:[[100,259],[77,280],[67,250]]});}
 function bike(other){const ankle=other?[206,262]:[225,232],knee=other?[229,199]:[220,178];return `<circle cx="243" cy="263" r="21" fill="none" stroke="${metal}" stroke-width="7"/>`+line([[135,207],[193,271],[270,271]],metal,8)+line([[120,207],[167,207]],dark,10)+line([[265,271],[285,153],[260,151]],metal,8)+person({s:[204,112],p:[147,199],h:[226,83],legs:[[knee,ankle]],farLeg:[[144,194],other?[211,175]:[221,204],other?[216,228]:[204,263]],arms:[[[237,147],[261,149]]],farArm:[[198,108],[230,142],[255,143]]});}
 const hold=(caption,detail,pose)=>[step(caption,detail,pose),step('保持呼吸，輕輕伸展',detail,pose)];
 return {
 coach_walk:[step('慢慢踏步，手自然擺','保持能說話的速度，腳輕輕落地。',walk(false)),step('左右交替，不用抬很高','收操時逐漸放慢，讓呼吸平緩。',walk(true))],
 coach_mobility:[step('肩膀放鬆，輕輕擺手','慢慢繞肩，不要用力甩。',mobility(false)),step('手臂抬到舒服的高度','活動範圍小一點也可以，呼吸保持自然。',mobility(true))],
 coach_shoulder:hold('手臂輕靠胸前','另一手扶上臂，不壓手肘。左右各做一次，兩肩都放低。',shoulder()),
 coach_hamstring:hold('躺好，扶住抬起那腳的大腿後側','另一腳彎曲踩地。膝蓋可以微彎，不要硬拉到痛；另一側照相同方式。',hamstring()),
 coach_calf:hold('扶牆，後腳跟踩地','前膝微彎，後腿伸長。先做畫面指定的那側，換邊時交換前後腳。',calf()),
 coach_quad:hold('側躺，輕扶上面那腳的腳背','兩膝靠近，腳跟往屁股靠，腰別拱。換邊時慢慢翻身；碰不到腳就略過。',quad()),
 coach_bike:[step('坐穩，肩膀放鬆','用自己的阻力刻度，別追示意圖的踩踏速度。',bike(false)),step('穩穩踩，保持呼吸','踩踏節奏由自己控制，畫面只示意姿勢。',bike(true))]
 };
}
