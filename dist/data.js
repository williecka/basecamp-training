import {extendCycling} from './cycling-programs.js';
import {extendPrograms} from './programs.js';
import {extendGuyProgram} from './guy-program.js';
export const EXERCISES = {
  "squat": {
    "name": "椅子坐站（入門深蹲）",
    "muscle": "大腿前側・屁股",
    "equipment": "穩固、沒有輪子的椅子",
    "reps": "8–12",
    "unit": "次",
    "weight": "總重量 公斤",
    "cue": "腳踩穩，身體稍微往前，再站起來。站直後慢慢坐回去，膝蓋和腳尖朝同方向。",
    "easier": "先徒手做，椅子靠牆固定。熟練後再考慮胸前抱啞鈴深蹲。",
    "baseball": "練腿和屁股的力量，幫跑壘起步、守備站穩打基礎。",
    "url": "https://www.nhs.uk/live-well/exercise/strength-exercises/",
    "source": "NHS 圖解・Sit-to-stand"
  },
  "bridge": {
    "name": "躺姿抬屁股（臀橋）",
    "muscle": "屁股・大腿後側",
    "equipment": "地墊",
    "reps": "10–15",
    "unit": "次",
    "weight": "重量 公斤（徒手 0）",
    "cue": "躺著把膝蓋彎起來，雙腳踩地。屁股出力抬起，頭和肩膀留在地上，別往上拱腰。",
    "easier": "先不拿重量，抬一小段就好，能穩穩做再慢慢加高。",
    "baseball": "練習用屁股出力，讓跑、跳和轉身有更好的基礎。",
    "url": "https://www.acefitness.org/resources/everyone/exercise-library/49/glute-bridge/",
    "source": "ACE 動作圖解"
  },
  "press": {
    "name": "坐姿胸推（滑輪）",
    "muscle": "胸部・肩膀前側・手臂後側",
    "equipment": "TORUS 408／牆面",
    "reps": "8–12",
    "unit": "次",
    "weight": "機台標示 公斤",
    "cue": "背靠好，雙手各握一個握把，往正前方推，再慢慢收回。拉索從身後過來，腰不要往前挺。",
    "easier": "先請現場人員確認插銷、滑輪臂和握把。還不熟時，可以先改做扶牆伏地挺身。",
    "baseball": "練胸部和手臂往前推的力量，也搭配背部訓練。",
    "url": "https://manualzz.com/doc/13350459/exercise-guide-torus-408",
    "source": "Horizon 教學轉載・Chest Press"
  },
  "row": {
    "name": "單手啞鈴划船（另一手扶穩）",
    "muscle": "背部・手臂前側・前臂",
    "equipment": "啞鈴＋穩固支撐",
    "reps": "6–12",
    "unit": "次／側",
    "weight": "單手 公斤",
    "cue": "一手扶穩固的平台，另一手把啞鈴拉到腰旁，手肘往後帶。背自然放平，身體不要跟著轉。",
    "easier": "先用輕啞鈴。這裡畫的是雙腳踩地的站姿支撐版本。",
    "baseball": "練背部和握力，學會拉動手臂時讓身體保持穩定。",
    "url": "https://www.acefitness.org/resources/everyone/exercise-library/126/single-arm-row/",
    "source": "ACE 動作圖解"
  },
  "march": {
    "name": "躺著輪流抬腳",
    "muscle": "肚子周圍・身體穩定",
    "equipment": "地墊",
    "reps": "6–12",
    "unit": "次／側",
    "weight": "重量 公斤（徒手 0）",
    "cue": "躺著、膝蓋彎曲，肚子稍微收緊。抬一腳、放回地上，再換另一腳，屁股不要左右晃。",
    "easier": "腳離地一小段就好。做的時候照常呼吸，不要憋氣。",
    "baseball": "練習手腳活動時，肚子和腰仍能保持穩定。",
    "url": "https://veteranshealthlibrary.va.gov/Rehab/OccupationalTherapy/Back/3,89879",
    "source": "VA 動作圖解"
  },
  "curl": {
    "name": "啞鈴彎舉（練手臂前側）",
    "muscle": "二頭肌＝手臂前側・前臂",
    "equipment": "啞鈴",
    "reps": "10–12",
    "unit": "次",
    "weight": "每手 公斤",
    "cue": "手肘靠身旁，兩手一起彎起，再慢慢放下。手腕別折，身體別往後甩。",
    "easier": "可以坐著做，或換更輕的啞鈴。",
    "baseball": "補強手臂力量；打球還是需要腿、屁股和傳球技術一起配合。",
    "url": "https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/biceps-curl/vid-20084675",
    "source": "Mayo Clinic 影片教學頁"
  },
  "split": {
    "name": "扶牆前後腳蹲",
    "muscle": "大腿・屁股・站穩的能力",
    "equipment": "牆面或穩固扶手",
    "reps": "6–12",
    "unit": "次／側",
    "weight": "每手 公斤",
    "cue": "雙腳前後站，前腳踩平，後腳跟抬起。扶牆後兩膝一起彎，蹲下再站回，腳的位置不變。",
    "easier": "先蹲一點點，不穩就改做椅子坐站。圖示是加上扶牆的入門版本。",
    "baseball": "練前後腳站穩和出力，幫跑壘、揮棒和傳球打基礎。",
    "url": "https://www.myplannedcare.nhs.uk/wp-content/uploads/2024/01/ACLR-Targeted-Support-Offer-Template-v2.pdf",
    "source": "NHS 分腿蹲圖解（英文）"
  },
  "pulldown": {
    "name": "上方拉桿往下拉（練背）",
    "muscle": "背部・手臂前側",
    "equipment": "TORUS 408 上方長拉桿",
    "reps": "8–12",
    "unit": "次",
    "weight": "機台標示 公斤",
    "cue": "坐穩，手肘往下帶，把長桿拉向胸口前方，不用硬碰到胸。不要拉到脖子後面，也別前後甩。",
    "easier": "先調輕重量。座位和大腿固定墊不會調時，請現場人員幫忙確認。",
    "baseball": "練背部和手臂往下拉的力量。",
    "url": "https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/lat-pull-down/vid-20084683",
    "source": "Mayo Clinic 下拉教學（英文）"
  },
  "carry": {
    "name": "單手拿啞鈴站穩",
    "muscle": "肚子和腰周圍・握力",
    "equipment": "單顆啞鈴／壺鈴",
    "reps": "20–30",
    "unit": "秒／側",
    "weight": "單手 公斤",
    "cue": "像提一袋東西一樣站好，肩膀放鬆，身體別歪向一邊，正常呼吸。",
    "easier": "覺得撐不住就減輕重量，或先縮短時間。放下啞鈴再換手。",
    "baseball": "練一手拿重物時保持身體穩定，也練握力。"
  },
  "triceps": {
    "name": "滑輪往下壓（練手臂後側）",
    "muscle": "三頭肌＝手臂後側",
    "equipment": "TORUS 408 高位滑輪",
    "reps": "10–12",
    "unit": "次",
    "weight": "機台標示 公斤",
    "cue": "面向機台，手肘留在身旁，把握把往下壓到手臂快伸直，再慢慢彎回來。身體別往下壓。",
    "easier": "先調輕重量，使用適合雙手握的短握把。缺少配件時先請現場人員協助。",
    "baseball": "補強手臂伸直的力量；這個動作不用模仿投球。",
    "url": "https://www.acefitness.org/resources/everyone/exercise-library/3/triceps-pressdown/",
    "source": "ACE 三頭下壓圖解（英文）"
  },
  "lateral": {
    "name": "啞鈴往兩側抬（練肩膀）",
    "muscle": "肩膀兩側",
    "equipment": "啞鈴",
    "reps": "10–12",
    "unit": "次",
    "weight": "每手 公斤",
    "cue": "手肘微彎，慢慢往兩側抬到肩膀高度以下，再慢慢放下，不要聳肩或甩手。",
    "easier": "先用很輕的啞鈴，也可以先空手練動作。肩膀痛就停。",
    "baseball": "練一般肩膀力量；投手的肩膀訓練還需要另外評估。",
    "url": "https://www.acefitness.org/resources/everyone/exercise-library/26/lateral-raise/",
    "source": "ACE 動作圖解"
  }
};
export const TEMPLATES = {
  "A": {
    "name": "全身基礎 A",
    "type": "strength",
    "tag": "主要課程",
    "duration": "30–40",
    "intro": "練腿、屁股、胸、背、肚子和手臂。每一下都慢慢做穩。",
    "items": [
      "squat",
      "bridge",
      "press",
      "row",
      "march",
      "curl"
    ],
    "sets": 2,
    "effort": "做完還能再做 3～4 下",
    "accent": "green"
  },
  "B": {
    "name": "全身基礎 B",
    "type": "strength",
    "tag": "主要課程",
    "duration": "30–40",
    "intro": "練前後腳站穩，搭配胸、背、屁股和手臂後側。",
    "items": [
      "split",
      "bridge",
      "press",
      "pulldown",
      "carry",
      "triceps"
    ],
    "sets": 2,
    "effort": "做完還能再做 3～4 下",
    "accent": "green"
  },
  "C": {
    "name": "輕鬆全身 C",
    "type": "strength",
    "tag": "可選第 3 次",
    "duration": "20–25",
    "intro": "精神、體力都不錯再加這堂。每個動作 1 組，重量放輕。",
    "items": [
      "squat",
      "bridge",
      "press",
      "row",
      "curl",
      "triceps"
    ],
    "sets": 1,
    "effort": "做完還能再做至少 4 下",
    "accent": "green"
  },
  "easy": {
    "name": "輕鬆飛輪",
    "type": "bike",
    "tag": "可接在重訓後",
    "duration": "20",
    "intro": "輕鬆踩、能自在聊天，先養成規律運動的習慣。",
    "phases": [
      [
        "暖身",
        5,
        "阻力調輕，慢慢開始"
      ],
      [
        "輕鬆踩",
        10,
        "吃力程度 3～4／10，聊天很輕鬆"
      ],
      [
        "收操",
        5,
        "慢慢踩慢、調輕阻力"
      ]
    ],
    "effort": "輕鬆踩 · 吃力程度 3～4／10",
    "accent": "orange"
  },
  "steady": {
    "name": "穩定踩飛輪",
    "type": "bike",
    "tag": "主要有氧課",
    "duration": "30",
    "intro": "踩到呼吸變快，還能說完整句子。剛開始可把中間那段縮短。",
    "phases": [
      [
        "暖身",
        5,
        "阻力調輕，慢慢開始"
      ],
      [
        "穩定踩",
        20,
        "吃力程度 5～6／10，能說話，但唱歌會喘"
      ],
      [
        "收操",
        5,
        "慢慢踩慢、調輕阻力"
      ]
    ],
    "effort": "有點喘 · 吃力程度 5～6／10",
    "accent": "orange"
  },
  "recovery": {
    "name": "放鬆飛輪",
    "type": "bike",
    "tag": "可選第 3 次",
    "duration": "15",
    "intro": "阻力調輕，輕鬆踩一踩。覺得很累就直接休息。",
    "phases": [
      [
        "暖身",
        3,
        "輕輕踩，慢慢開始"
      ],
      [
        "放鬆踩",
        9,
        "吃力程度 2～3／10，幾乎不費力"
      ],
      [
        "收操",
        3,
        "慢慢踩慢"
      ]
    ],
    "effort": "很輕鬆 · 吃力程度 2～3／10",
    "accent": "orange"
  }
};
extendPrograms(EXERCISES,TEMPLATES);
extendGuyProgram(EXERCISES,TEMPLATES);
extendCycling(TEMPLATES);
import {rollTemplate} from './rolling.js';
TEMPLATES.full_roll = rollTemplate;
export const SOURCES = [
  [
    "ACSM 2026 肌力訓練指引",
    "https://acsm.org/resistance-training-guidelines-update-2026/",
    "主要肌群每週至少兩次；持續性與依能力調整。"
  ],
  [
    "CDC 有氧強度與談話測試",
    "https://www.cdc.gov/physical-activity-basics/measuring/index.html",
    "能說話但不易唱歌是中等強度的實用判斷。"
  ],
  [
    "CDC 成人活動建議",
    "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html/",
    "長期逐步朝每週 150 分鐘中等強度活動前進；恢復騎不全數算入。"
  ],
  [
    "棒球休季體能訓練綜述",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC7990992/",
    "腿、屁股和身體的穩定，加上不同方向的移動，都是棒球體能的基礎。"
  ],
  [
    "Horizon 器材教學（轉載）",
    "https://manualzz.com/doc/13350459/exercise-guide-torus-408",
    "以現場機身標示和完整配件為準；不照搬進階揮投動作。"
  ]
];
