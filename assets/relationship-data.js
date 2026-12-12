/* 第三の天使 / 章別人物相関図。公開各章の実際の出来事をもとに描画する。 */
window.THIRD_ANGEL_RELATIONS=[
  {
    "chapter": 1,
    "summary": "パン屋の暮らしと政権中枢が並行して動き始める。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "i",
        "label": "イワン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "d",
        "label": "アレクサンドル・|ディクゴフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "c",
        "label": "ヴィクトル・|チェルノフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "l",
        "label": "リュドミラ",
        "side": "right",
        "kind": "civil"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "雇用・師弟",
        "type": "work"
      },
      {
        "a": "a",
        "b": "i",
        "label": "常連客・交流",
        "type": "support"
      },
      {
        "a": "a",
        "b": "v",
        "label": "出会い",
        "type": "support"
      },
      {
        "a": "s",
        "b": "d",
        "label": "政権運営",
        "type": "work"
      },
      {
        "a": "s",
        "b": "c",
        "label": "国家保護法で対立",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "l",
        "label": "親密な間柄",
        "type": "family"
      }
    ]
  },
  {
    "chapter": 2,
    "summary": "帳簿を通じた交流が深まる一方、政権と野党の緊張は頂点に達する。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "d",
        "label": "ディクゴフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "c",
        "label": "ヴィクトル・|チェルノフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "r",
        "label": "ウラジーミル・|リヒテル",
        "side": "right",
        "kind": "opp"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "店主と従業員",
        "type": "work"
      },
      {
        "a": "a",
        "b": "v",
        "label": "帳簿修繕と親交",
        "type": "support"
      },
      {
        "a": "s",
        "b": "d",
        "label": "首相として協力",
        "type": "work"
      },
      {
        "a": "s",
        "b": "c",
        "label": "政治的対立",
        "type": "conflict"
      },
      {
        "a": "c",
        "b": "r",
        "label": "同じ党の同志",
        "type": "support"
      }
    ]
  },
  {
    "chapter": 3,
    "summary": "ブラックマンデーで市井の生活とロシアの政治・金融が同時に揺らぐ。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "i",
        "label": "イワン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "d",
        "label": "ディクゴフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "b",
        "label": "銀行・金融機関",
        "side": "right",
        "kind": "org"
      },
      {
        "id": "germany",
        "label": "ドイツの|金融危機",
        "side": "right",
        "kind": "org"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "パン屋を守る",
        "type": "work"
      },
      {
        "a": "a",
        "b": "i",
        "label": "失業を気遣う",
        "type": "support"
      },
      {
        "a": "a",
        "b": "v",
        "label": "対話・親交",
        "type": "support"
      },
      {
        "a": "s",
        "b": "d",
        "label": "経済対応を協議",
        "type": "work"
      },
      {
        "a": "germany",
        "b": "b",
        "label": "金融不安の波及",
        "type": "indirect"
      },
      {
        "a": "b",
        "b": "g",
        "label": "仕入れ条件への影響",
        "type": "indirect"
      }
    ]
  },
  {
    "chapter": 4,
    "summary": "コルニーロフの軍事的挑戦により、政権の対立が市民生活へ直接及ぶ。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "w",
        "label": "負傷した兵士",
        "side": "left",
        "kind": "mil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "k",
        "label": "ラーヴル・|コルニーロフ",
        "side": "right",
        "kind": "mil"
      },
      {
        "id": "d",
        "label": "ディクゴフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "kp",
        "label": "フレゴント・|クレピコフ",
        "side": "right",
        "kind": "gov"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "店を守る",
        "type": "work"
      },
      {
        "a": "a",
        "b": "w",
        "label": "負傷者を助ける",
        "type": "support"
      },
      {
        "a": "s",
        "b": "k",
        "label": "政権と軍の衝突",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "d",
        "label": "古参の協力",
        "type": "support"
      },
      {
        "a": "s",
        "b": "kp",
        "label": "治安側の連携",
        "type": "work"
      },
      {
        "a": "k",
        "b": "w",
        "label": "軍の動乱が波及",
        "type": "indirect"
      }
    ]
  },
  {
    "chapter": 5,
    "summary": "新体制の形成と軍・司法の再編。市井では日々の仕事が続く。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "d",
        "label": "ディクゴフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "wr",
        "label": "ピョートル・|ヴラーンゲリ",
        "side": "right",
        "kind": "mil"
      },
      {
        "id": "den",
        "label": "アントン・|デニーキン",
        "side": "right",
        "kind": "mil"
      },
      {
        "id": "vs",
        "label": "ヴィシェスラフツェフ",
        "side": "right",
        "kind": "gov"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "生活と仕事を守る",
        "type": "work"
      },
      {
        "a": "a",
        "b": "v",
        "label": "本を介した交流",
        "type": "support"
      },
      {
        "a": "s",
        "b": "d",
        "label": "古参派の信頼",
        "type": "support"
      },
      {
        "a": "s",
        "b": "wr",
        "label": "軍指導部を再編",
        "type": "work"
      },
      {
        "a": "s",
        "b": "den",
        "label": "軍の人事",
        "type": "work"
      },
      {
        "a": "s",
        "b": "vs",
        "label": "司法制度の再編",
        "type": "work"
      }
    ]
  },
  {
    "chapter": 6,
    "summary": "ドイツとの経済的な結びつきが切れ、仕入れ・雇用・国家復興に影響する。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "i",
        "label": "イワン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "mill",
        "label": "製粉所",
        "side": "right",
        "kind": "org"
      },
      {
        "id": "rail",
        "label": "鉄道修理工場",
        "side": "right",
        "kind": "org"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "仕入れを任される",
        "type": "work"
      },
      {
        "a": "a",
        "b": "i",
        "label": "労働者仲間の交流",
        "type": "support"
      },
      {
        "a": "a",
        "b": "v",
        "label": "親交が続く",
        "type": "support"
      },
      {
        "a": "a",
        "b": "mill",
        "label": "小麦粉の交渉",
        "type": "work"
      },
      {
        "a": "i",
        "b": "rail",
        "label": "再雇用",
        "type": "work"
      },
      {
        "a": "s",
        "b": "rail",
        "label": "復興事業の影響",
        "type": "indirect"
      }
    ]
  },
  {
    "chapter": 7,
    "summary": "外国資本の国有化が進み、政府・実業家・市井の人々の利害が交差する。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "gr",
        "label": "ロマン・|グレボフ",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "vo",
        "label": "アレクサンドル・|ヴォズネセンスキー",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "capital",
        "label": "国内の資本家",
        "side": "right",
        "kind": "org"
      },
      {
        "id": "foreign",
        "label": "接収対象の|外国企業",
        "side": "right",
        "kind": "org"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "店を支える",
        "type": "work"
      },
      {
        "a": "a",
        "b": "v",
        "label": "仕事をめぐる対話",
        "type": "support"
      },
      {
        "a": "a",
        "b": "gr",
        "label": "取引条件で警戒",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "vo",
        "label": "国有化を推進",
        "type": "work"
      },
      {
        "a": "vo",
        "b": "foreign",
        "label": "接収・管理",
        "type": "work"
      },
      {
        "a": "capital",
        "b": "foreign",
        "label": "所有関係が変化",
        "type": "indirect"
      }
    ]
  },
  {
    "chapter": 8,
    "summary": "ロシア国宣言と社会革命党の処遇。サヴィンコフを中心に政府、治安機関と旧野党が対立する。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "se",
        "label": "セミョーン・|カリーニン",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "d",
        "label": "アレクサンドル・|ディクゴフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "r",
        "label": "ウラジーミル・|リヒテル",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "sp",
        "label": "マリア・|スピリドーノワ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "cr",
        "label": "フレゴント・|クレピコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "l",
        "label": "リュドミラ・|フェドセーエヴァ",
        "side": "right",
        "kind": "civil"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "店の仕事を支える",
        "type": "work"
      },
      {
        "a": "a",
        "b": "se",
        "label": "先輩と後輩",
        "type": "support"
      },
      {
        "a": "s",
        "b": "d",
        "label": "宣言の準備",
        "type": "work"
      },
      {
        "a": "s",
        "b": "r",
        "label": "自由と国家をめぐる対立",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "sp",
        "label": "国外追放を決定",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "cr",
        "label": "反対派の監視を命令",
        "type": "work"
      },
      {
        "a": "s",
        "b": "l",
        "label": "親密さと疑念",
        "type": "family"
      }
    ]
  },
  {
    "chapter": 9,
    "summary": "リャザンの農地改革を巡り、家族・農民・政府の利害の違いが明らかになる。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "se",
        "label": "セミョーン・|カリーニン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "f",
        "label": "フョードル・|カリーニン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "el",
        "label": "エレーナ・|カリーニナ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "ma",
        "label": "マリヤ・|クズネツォワ",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ag",
        "label": "パーヴェル・|アゲーエフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "wr",
        "label": "ピョートル・|ヴラーンゲリ",
        "side": "right",
        "kind": "mil"
      },
      {
        "id": "council",
        "label": "土地分配評議会",
        "side": "right",
        "kind": "org"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "se",
        "label": "故郷への同行",
        "type": "support"
      },
      {
        "a": "se",
        "b": "f",
        "label": "父と息子",
        "type": "family"
      },
      {
        "a": "f",
        "b": "el",
        "label": "夫婦",
        "type": "family"
      },
      {
        "a": "f",
        "b": "ma",
        "label": "土地への異なる立場",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "ag",
        "label": "農地改革を進める",
        "type": "work"
      },
      {
        "a": "s",
        "b": "wr",
        "label": "軍人の土地で対立",
        "type": "conflict"
      },
      {
        "a": "ag",
        "b": "council",
        "label": "改革の実施",
        "type": "work"
      }
    ]
  },
  {
    "chapter": 10,
    "summary": "労働軍と復興計画の進展を、現場で働く人々の暮らしから描く。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "st",
        "label": "ステパン・|モロゾフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "po",
        "label": "ミハイル・|ポポフ",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "vo",
        "label": "ヴォズネセンスキー",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "wr",
        "label": "ピョートル・|ヴラーンゲリ",
        "side": "right",
        "kind": "mil"
      },
      {
        "id": "labor",
        "label": "労働軍",
        "side": "right",
        "kind": "org"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "建設現場への納品",
        "type": "work"
      },
      {
        "a": "a",
        "b": "st",
        "label": "再会・手紙",
        "type": "support"
      },
      {
        "a": "st",
        "b": "po",
        "label": "先輩と若手",
        "type": "work"
      },
      {
        "a": "st",
        "b": "labor",
        "label": "現場の労働者",
        "type": "work"
      },
      {
        "a": "s",
        "b": "vo",
        "label": "国家計画を指導",
        "type": "work"
      },
      {
        "a": "vo",
        "b": "wr",
        "label": "予算配分で対立",
        "type": "conflict"
      },
      {
        "a": "vo",
        "b": "labor",
        "label": "復興計画の実施",
        "type": "work"
      }
    ]
  },
  {
    "chapter": 11,
    "summary": "労働軍の待遇とアラシュ自治国の土地・移住問題が政権の課題となる。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "st",
        "label": "ステパン・|モロゾフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "ye",
        "label": "アリムハン・|イェルメコフ",
        "side": "left",
        "kind": "opp"
      },
      {
        "id": "ta",
        "label": "ヴァリドハン・|タナチェフ",
        "side": "left",
        "kind": "opp"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ag",
        "label": "パーヴェル・|アゲーエフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "labor",
        "label": "労働軍の運営",
        "side": "right",
        "kind": "org"
      },
      {
        "id": "settle",
        "label": "中央の移住政策",
        "side": "right",
        "kind": "org"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "st",
        "label": "待遇問題を知る",
        "type": "support"
      },
      {
        "a": "st",
        "b": "labor",
        "label": "賃金をめぐる摩擦",
        "type": "conflict"
      },
      {
        "a": "ye",
        "b": "ta",
        "label": "自治を守る協力",
        "type": "support"
      },
      {
        "a": "s",
        "b": "ag",
        "label": "農業・移住の協議",
        "type": "work"
      },
      {
        "a": "ag",
        "b": "settle",
        "label": "移住を計画",
        "type": "work"
      },
      {
        "a": "settle",
        "b": "ye",
        "label": "現地との軋轢",
        "type": "conflict"
      }
    ]
  },
  {
    "chapter": 12,
    "summary": "移住者・カザフ人牧民・自治政府・モスクワの判断が、一つの危機へ近づく。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "se",
        "label": "セミョーン・|カリーニン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "bo",
        "label": "ボロディン一家",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ag",
        "label": "パーヴェル・|アゲーエフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ye",
        "label": "アリムハン・|イェルメコフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "ta",
        "label": "ヴァリドハン・|タナチェフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "sa",
        "label": "サドィク・|アマンジョロフ",
        "side": "right",
        "kind": "mil"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "v",
        "label": "信頼と親交",
        "type": "support"
      },
      {
        "a": "a",
        "b": "se",
        "label": "仕事仲間・先輩",
        "type": "work"
      },
      {
        "a": "se",
        "b": "bo",
        "label": "故郷の縁・見送り",
        "type": "support"
      },
      {
        "a": "s",
        "b": "ag",
        "label": "移住を続け再調査",
        "type": "work"
      },
      {
        "a": "ye",
        "b": "ta",
        "label": "自治維持で協力",
        "type": "support"
      },
      {
        "a": "ye",
        "b": "sa",
        "label": "交渉と武装で方針に差",
        "type": "indirect"
      },
      {
        "a": "s",
        "b": "ye",
        "label": "中央と自治の緊張",
        "type": "conflict"
      }
    ]
  },
  {
    "chapter": 13,
    "summary": "中央アジアの銃撃と救済をめぐり、市民の協力と政権・自治側の交渉が交錯する。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "se",
        "label": "セミョーン・|カリーニン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "bo",
        "label": "ニコライ・|ボロディン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "nu",
        "label": "ヌルラン",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ag",
        "label": "パーヴェル・|アゲーエフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "d",
        "label": "ディクゴフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ye",
        "label": "アリムハン・|イェルメコフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "ta",
        "label": "ヴァリドハン・|タナチェフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "sa",
        "label": "サドィク・|アマンジョロフ",
        "side": "right",
        "kind": "mil"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "店主・救済調査の承認",
        "type": "work"
      },
      {
        "a": "a",
        "b": "v",
        "label": "救済調査で協力",
        "type": "support"
      },
      {
        "a": "a",
        "b": "se",
        "label": "手紙と支援を相談",
        "type": "support"
      },
      {
        "a": "se",
        "b": "bo",
        "label": "故郷の縁・手紙",
        "type": "support"
      },
      {
        "a": "bo",
        "b": "nu",
        "label": "通訳・知人／死別",
        "type": "support"
      },
      {
        "a": "s",
        "b": "ag",
        "label": "救済計画を承認",
        "type": "work"
      },
      {
        "a": "s",
        "b": "d",
        "label": "治安維持を指示",
        "type": "work"
      },
      {
        "a": "ye",
        "b": "ta",
        "label": "自治と交渉で協力",
        "type": "support"
      },
      {
        "a": "ta",
        "b": "sa",
        "label": "対話の打診",
        "type": "indirect"
      },
      {
        "a": "s",
        "b": "sa",
        "label": "武装をめぐる対立",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "ye",
        "label": "中央と自治の緊張",
        "type": "conflict"
      }
    ]
  },
  {
    "chapter": 14,
    "summary": "救済品六箱がモスクワの駅から送り出される一方、サヴィンコフの猜疑心は古参同志とリュドミラにまで及ぶ。中央アジアでは自治政府が交渉を継続する。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "se",
        "label": "セミョーン・|カリーニン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "bo",
        "label": "ニコライ・|ボロディン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "nu",
        "label": "ヌルラン（故人）",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ag",
        "label": "パーヴェル・|アゲーエフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "vo",
        "label": "ヴォズネセンスキー",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "l",
        "label": "リュドミラ",
        "side": "right",
        "kind": "civil"
      },
      {
        "id": "ye",
        "label": "アリムハン・|イェルメコフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "ta",
        "label": "ヴァリドハン・|タナチェフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "sa",
        "label": "サドィク・|アマンジョロフ",
        "side": "right",
        "kind": "mil"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "救済と商売の両立",
        "type": "work"
      },
      {
        "a": "a",
        "b": "se",
        "label": "乾パンを共同制作",
        "type": "support"
      },
      {
        "a": "a",
        "b": "v",
        "label": "救済品の寄託に協力",
        "type": "support"
      },
      {
        "a": "se",
        "b": "bo",
        "label": "故郷の縁・手紙",
        "type": "support"
      },
      {
        "a": "bo",
        "b": "nu",
        "label": "通訳と死別の記憶",
        "type": "support"
      },
      {
        "a": "s",
        "b": "ag",
        "label": "農業・救済政策で対話",
        "type": "work"
      },
      {
        "a": "s",
        "b": "vo",
        "label": "穀物政策で衝突",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "l",
        "label": "猜疑によるすれ違い",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "nu",
        "label": "身元照会・調査命令",
        "type": "indirect"
      },
      {
        "a": "ye",
        "b": "ta",
        "label": "自治交渉で協力",
        "type": "support"
      },
      {
        "a": "ta",
        "b": "sa",
        "label": "条件付きの交渉",
        "type": "indirect"
      },
      {
        "a": "s",
        "b": "sa",
        "label": "軍備と自治の緊張",
        "type": "conflict"
      }
    ]
  },
  {
    "chapter": 15,
    "summary": "救済品の一部が地区倉庫に到達する一方、冬の自治交渉は続く。サヴィンコフの監視が古参同志との信頼を損なう。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "se",
        "label": "セミョーン・|カリーニン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "bo",
        "label": "ニコライ・|ボロディン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "nu",
        "label": "ヌルラン（故人）",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ag",
        "label": "パーヴェル・|アゲーエフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "vo",
        "label": "ヴォズネセンスキー",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "l",
        "label": "北方の|古参同志",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ye",
        "label": "アリムハン・|イェルメコフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "ta",
        "label": "ヴァリドハン・|タナチェフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "sa",
        "label": "サドィク・|アマンジョロフ",
        "side": "right",
        "kind": "mil"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "納品と救済の両立",
        "type": "work"
      },
      {
        "a": "a",
        "b": "se",
        "label": "小型黒パンを共同製造",
        "type": "support"
      },
      {
        "a": "a",
        "b": "v",
        "label": "貨物照会に協力",
        "type": "support"
      },
      {
        "a": "se",
        "b": "bo",
        "label": "故郷を介した通信",
        "type": "support"
      },
      {
        "a": "bo",
        "b": "nu",
        "label": "死別した通訳",
        "type": "support"
      },
      {
        "a": "s",
        "b": "ag",
        "label": "食糧と種もみの政策",
        "type": "work"
      },
      {
        "a": "s",
        "b": "vo",
        "label": "財政・供給策の緊張",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "l",
        "label": "監視により信頼を損なう",
        "type": "conflict"
      },
      {
        "a": "ye",
        "b": "ta",
        "label": "越冬交渉で協力",
        "type": "support"
      },
      {
        "a": "ta",
        "b": "sa",
        "label": "市場の限定的な通行",
        "type": "indirect"
      },
      {
        "a": "s",
        "b": "sa",
        "label": "自治と警備で対立",
        "type": "conflict"
      }
    ]
  },
  {
    "chapter": 16,
    "summary": "雪解けのセミレチエで三十日の暫定通行が実現。救済品が診療班へ払い出され、サヴィンコフは国内の産業再建と協商外交を並行して検討する。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "se",
        "label": "セミョーン・|カリーニン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "i",
        "label": "イワン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "bo",
        "label": "ニコライ・|ボロディン",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ag",
        "label": "パーヴェル・|アゲーエフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "vo",
        "label": "ヴォズネセンスキー",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "cr",
        "label": "フレゴント・|クレピコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ye",
        "label": "アリムハン・|イェルメコフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "ta",
        "label": "ヴァリドハン・|タナチェフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "sa",
        "label": "サドィク・|アマンジョロフ",
        "side": "right",
        "kind": "mil"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "新しい窯の資金計画",
        "type": "work"
      },
      {
        "a": "a",
        "b": "se",
        "label": "救済品と納品の協力",
        "type": "support"
      },
      {
        "a": "a",
        "b": "v",
        "label": "救済品の受領照会",
        "type": "support"
      },
      {
        "a": "a",
        "b": "i",
        "label": "工場食堂への納品",
        "type": "work"
      },
      {
        "a": "a",
        "b": "bo",
        "label": "救済品の送り主と移住者",
        "type": "indirect"
      },
      {
        "a": "bo",
        "b": "ta",
        "label": "暫定通行の制度",
        "type": "indirect"
      },
      {
        "a": "s",
        "b": "ag",
        "label": "春季救済・通行の調整",
        "type": "work"
      },
      {
        "a": "s",
        "b": "vo",
        "label": "工業化と経済自立を協議",
        "type": "work"
      },
      {
        "a": "s",
        "b": "cr",
        "label": "旧同志への監視を縮小",
        "type": "work"
      },
      {
        "a": "s",
        "b": "sa",
        "label": "軍事的緊張と限定的通行",
        "type": "conflict"
      },
      {
        "a": "ye",
        "b": "ta",
        "label": "自治と通行交渉",
        "type": "support"
      },
      {
        "a": "ta",
        "b": "sa",
        "label": "条件付きの接触",
        "type": "indirect"
      }
    ]
  },
  {
    "chapter": 17,
    "summary": "工場の夜勤拡大と対独牽制の外交が交錯する。アレクセイは働く人々を支え、サヴィンコフは旧敵との接触を模索する。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "se",
        "label": "セミョーン・|カリーニン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "i",
        "label": "イワン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "bo",
        "label": "ニコライ・|ボロディン",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "vo",
        "label": "ヴォズネセンスキー",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ye",
        "label": "アリムハン・|イェルメコフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "ta",
        "label": "ヴァリドハン・|タナチェフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "sa",
        "label": "サドィク・|アマンジョロフ",
        "side": "right",
        "kind": "mil"
      },
      {
        "id": "en",
        "label": "協商の|外交官",
        "side": "right",
        "kind": "org"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "新しい窯の積立と夜勤用納品",
        "type": "work"
      },
      {
        "a": "a",
        "b": "i",
        "label": "工場の夜勤実態を知る",
        "type": "work"
      },
      {
        "a": "a",
        "b": "se",
        "label": "配達と製造を分担",
        "type": "support"
      },
      {
        "a": "a",
        "b": "v",
        "label": "工場の写真をめぐる対話",
        "type": "support"
      },
      {
        "a": "a",
        "b": "bo",
        "label": "遠くの移住者を案じる",
        "type": "indirect"
      },
      {
        "a": "s",
        "b": "vo",
        "label": "工業化・対外政策の検討",
        "type": "work"
      },
      {
        "a": "s",
        "b": "en",
        "label": "対独牽制のため外交的に接触",
        "type": "indirect"
      },
      {
        "a": "s",
        "b": "sa",
        "label": "国境警備をめぐる緊張",
        "type": "conflict"
      },
      {
        "a": "ye",
        "b": "ta",
        "label": "中央との交渉を調整",
        "type": "support"
      }
    ]
  },
  {
    "chapter": 18,
    "summary": "工場の増産がパン屋の帳簿と政府の工業政策に響く。納入条件をめぐる交渉と軍需工場の再建が同時に進む。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "se",
        "label": "セミョーン・|カリーニン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "i",
        "label": "イワン",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "vo",
        "label": "ヴォズネセンスキー",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ag",
        "label": "パーヴェル・|アゲーエフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "cr",
        "label": "フレゴント・|クレピコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "fm",
        "label": "軍需工場の|責任者",
        "side": "right",
        "kind": "org"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "工場との契約と経営判断",
        "type": "work"
      },
      {
        "a": "a",
        "b": "se",
        "label": "工場納入の条件を共に交渉",
        "type": "support"
      },
      {
        "a": "a",
        "b": "i",
        "label": "工場の労働と生産を知る",
        "type": "work"
      },
      {
        "a": "a",
        "b": "v",
        "label": "宣伝写真の実態を語る",
        "type": "support"
      },
      {
        "a": "s",
        "b": "vo",
        "label": "軍需工業の資金と設備を協議",
        "type": "work"
      },
      {
        "a": "s",
        "b": "fm",
        "label": "工場増設と納入を監督",
        "type": "work"
      },
      {
        "a": "vo",
        "b": "fm",
        "label": "新工程の生産と投資を調整",
        "type": "work"
      },
      {
        "a": "s",
        "b": "cr",
        "label": "古参同志への不信と監視",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "ag",
        "label": "国家事業と供給策を協議",
        "type": "work"
      }
    ]
  },
  {
    "chapter": 19,
    "summary": "中央アジアで武力衝突が拡大する。ブハラとトルキスタンをめぐる戦争の兆候を、モスクワの市民も新聞や輸送の変化から知る。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "se",
        "label": "セミョーン・|カリーニン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "bo",
        "label": "ニコライ・|ボロディン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "yu",
        "label": "ユスフ・|ハミドフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "fa",
        "label": "ファリダ",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ye",
        "label": "アリムハン・|イェルメコフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "ta",
        "label": "ヴァリドハン・|タナチェフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "sa",
        "label": "サドィク・|アマンジョロフ",
        "side": "right",
        "kind": "mil"
      },
      {
        "id": "al",
        "label": "アリム・ハーン",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "ib",
        "label": "イブラヒム・|ベク",
        "side": "right",
        "kind": "mil"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "戦時の仕入れと納品",
        "type": "work"
      },
      {
        "a": "a",
        "b": "se",
        "label": "南方への手紙と輸送を相談",
        "type": "support"
      },
      {
        "a": "a",
        "b": "v",
        "label": "新聞と戦況の情報を共有",
        "type": "support"
      },
      {
        "a": "a",
        "b": "bo",
        "label": "移住者一家の安否を案じる",
        "type": "indirect"
      },
      {
        "a": "yu",
        "b": "fa",
        "label": "危機に直面する夫婦",
        "type": "family"
      },
      {
        "a": "s",
        "b": "al",
        "label": "ブハラへの支援と戦争判断",
        "type": "work"
      },
      {
        "a": "al",
        "b": "ib",
        "label": "ブハラ防衛の指揮系統",
        "type": "work"
      },
      {
        "a": "s",
        "b": "sa",
        "label": "カザフ武装勢力への警戒",
        "type": "conflict"
      },
      {
        "a": "ye",
        "b": "ta",
        "label": "自治をめぐる協議",
        "type": "support"
      },
      {
        "a": "s",
        "b": "ye",
        "label": "自治と軍事行動をめぐる緊張",
        "type": "conflict"
      }
    ]
  },
  {
    "chapter": 20,
    "summary": "カザフ地域の政治対立が深まり、戦線は東のセミレチエと西のブハラ・ヒヴァ方面に広がる。政府は別個の補給計画を決める。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "se",
        "label": "セミョーン・|カリーニン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "bo",
        "label": "ニコライ・|ボロディン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "yu",
        "label": "ユスフ・|ハミドフ",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ye",
        "label": "アリムハン・|イェルメコフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "ta",
        "label": "ヴァリドハン・|タナチェフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "sa",
        "label": "サドィク・|アマンジョロフ",
        "side": "right",
        "kind": "mil"
      },
      {
        "id": "du",
        "label": "ミルジャキプ・|ドゥラトゥリ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "ib",
        "label": "イブラヒム・|ベク",
        "side": "right",
        "kind": "mil"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "戦時納品を維持",
        "type": "work"
      },
      {
        "a": "a",
        "b": "se",
        "label": "工場向けの注文を分担",
        "type": "support"
      },
      {
        "a": "a",
        "b": "v",
        "label": "新聞による戦況を共有",
        "type": "support"
      },
      {
        "a": "a",
        "b": "bo",
        "label": "避難した一家を案じる",
        "type": "indirect"
      },
      {
        "a": "ye",
        "b": "du",
        "label": "自治政府をめぐる対立",
        "type": "conflict"
      },
      {
        "a": "ye",
        "b": "ta",
        "label": "政治的打開を協議",
        "type": "support"
      },
      {
        "a": "sa",
        "b": "ye",
        "label": "武装闘争と政治判断の緊張",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "sa",
        "label": "カザフ戦線で交戦",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "ib",
        "label": "西方戦線の軍事協力",
        "type": "work"
      },
      {
        "a": "s",
        "b": "ta",
        "label": "交渉と戦線拡大で緊張",
        "type": "conflict"
      }
    ]
  },
  {
    "chapter": 21,
    "summary": "アムダリヤ川の工兵、サマルカンドのブハラ軍、セミレチエの避難民。戦場の負担は各地で異なり、モスクワにも戦傷と訃報が届く。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "se",
        "label": "セミョーン・|カリーニン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "bo",
        "label": "ニコライ・|ボロディン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "sg",
        "label": "セルゲイ・|シドロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "yu",
        "label": "ユスフ・|ハミドフ",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "sa",
        "label": "サドィク・|アマンジョロフ",
        "side": "right",
        "kind": "mil"
      },
      {
        "id": "ib",
        "label": "イブラヒム・|ベク",
        "side": "right",
        "kind": "mil"
      },
      {
        "id": "al",
        "label": "アリム・ハーン",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "vo",
        "label": "ヴォズネセンスキー",
        "side": "right",
        "kind": "gov"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "戦時のパン屋と新窯資金",
        "type": "work"
      },
      {
        "a": "a",
        "b": "se",
        "label": "食堂への納品を協力",
        "type": "support"
      },
      {
        "a": "a",
        "b": "v",
        "label": "新聞写真と戦争について語る",
        "type": "support"
      },
      {
        "a": "a",
        "b": "bo",
        "label": "移住者の避難と帰還への懸念",
        "type": "indirect"
      },
      {
        "a": "a",
        "b": "sg",
        "label": "工場出身の兵士の負担を知る",
        "type": "indirect"
      },
      {
        "a": "s",
        "b": "vo",
        "label": "軍需・補給の判断",
        "type": "work"
      },
      {
        "a": "s",
        "b": "sa",
        "label": "カザフ戦線をめぐる軍事対立",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "ib",
        "label": "ブハラ方面で軍事協力",
        "type": "work"
      },
      {
        "a": "al",
        "b": "ib",
        "label": "ブハラ軍への指揮・期待",
        "type": "work"
      },
      {
        "a": "sg",
        "b": "ib",
        "label": "別戦線の戦争を担う兵士と指揮官",
        "type": "indirect"
      }
    ]
  },
  {
    "chapter": 22,
    "summary": "南方戦争はロシアの勝利と領土併合で決着するが、ブハラの支援を約束した関係は崩れ、住民と帰還者には戦後の負担が残る。",
    "left": [
      {
        "id": "a",
        "label": "アレクセイ|ソコロフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "g",
        "label": "グリゴリー|ペトロヴィチ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "se",
        "label": "セミョーン・|カリーニン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "v",
        "label": "ヴェーラ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "bo",
        "label": "ニコライ・|ボロディン",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "yu",
        "label": "ユスフ・|ハミドフ",
        "side": "left",
        "kind": "civil"
      },
      {
        "id": "fa",
        "label": "ファリダ",
        "side": "left",
        "kind": "civil"
      }
    ],
    "right": [
      {
        "id": "s",
        "label": "ボリス・|サヴィンコフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "vo",
        "label": "ヴォズネセンスキー",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "ag",
        "label": "パーヴェル・|アゲーエフ",
        "side": "right",
        "kind": "gov"
      },
      {
        "id": "al",
        "label": "アリム・ハーン",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "ib",
        "label": "イブラヒム・|ベク",
        "side": "right",
        "kind": "mil"
      },
      {
        "id": "ye",
        "label": "アリムハン・|イェルメコフ",
        "side": "right",
        "kind": "opp"
      },
      {
        "id": "sa",
        "label": "サドィク・|アマンジョロフ",
        "side": "right",
        "kind": "mil"
      }
    ],
    "edges": [
      {
        "a": "a",
        "b": "g",
        "label": "終戦後もパン屋を続ける",
        "type": "work"
      },
      {
        "a": "a",
        "b": "se",
        "label": "日々の仕事を分担",
        "type": "support"
      },
      {
        "a": "a",
        "b": "v",
        "label": "戦後写真と消された人々を語る",
        "type": "support"
      },
      {
        "a": "a",
        "b": "bo",
        "label": "帰還者の生活の困難を知る",
        "type": "indirect"
      },
      {
        "a": "yu",
        "b": "fa",
        "label": "破壊された家業の再建",
        "type": "family"
      },
      {
        "a": "s",
        "b": "vo",
        "label": "勝利後の工業・財政を協議",
        "type": "work"
      },
      {
        "a": "s",
        "b": "ag",
        "label": "新領土の行政問題を検討",
        "type": "work"
      },
      {
        "a": "s",
        "b": "al",
        "label": "ブハラ併合をめぐる破約と抗議",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "ib",
        "label": "軍事協力から併合へ関係が変化",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "ye",
        "label": "カザフ地域の戦後処理",
        "type": "conflict"
      },
      {
        "a": "s",
        "b": "sa",
        "label": "軍事的勝利と抵抗の残存",
        "type": "conflict"
      }
    ]
  }
];
