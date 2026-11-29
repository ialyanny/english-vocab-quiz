"use strict";

// ===== 單字資料：依回分組（藍色字體 + 7月空英 + 9月空英）=====
// 已完成（05:32字/32句 06:46字/46句 07:64字/48句 08:45字/45句 09:46字/46句 10:45字/45句 11:46字/46句 JUL:103字/103句 SEP:100字/100句 NOV1:47字/47句 NOV2:47字/47句 12:38字/38句 13:32字/32句 14:30字/30句）
const WORDS_BY_UNIT = {
  "05": [
    ["occupy", "擁有（某職務）；占據；使忙碌"],
    ["occupation", "職業；占領"],
    ["explanation", "解釋，說明"],
    ["initial", "初期的；（姓名的）第一個字母；在……上簽署姓名的首字母"],
    ["initially", "開始時，最初"],
    ["estimate", "估計"],
    ["expand", "（使）（尺寸或數量）擴大，增加"],
    ["expansion", "擴大"],
    ["consequence", "結果；重要性"],
    ["consequent", "由……的原因而發生的；必然的"],
    ["consequently", "因此，所以"],
    ["convince", "使確信；說服"],
    ["convinced", "確信的"],
    ["illustrate", "為……畫插圖；說明"],
    ["illustration", "圖解；插圖"],
    ["surroundings", "（住處）環境"],
    ["eliminate", "殲滅；剔除，淘汰"],
    ["formula", "配方；公式"],
    ["instruct", "教授，指導；指示，告知"],
    ["instructor", "指導者，教練"],
    ["eventual", "終究的，最後的"],
    ["eventually", "終究，到頭來"],
    ["demonstrate", "示範；示威"],
    ["demonstration", "示範；示威活動"],
    ["leisurely", "休閒的；從容不迫地"],
    ["adequate", "充分的，適當的"],
    ["inadequate", "不適當的"],
    ["slight", "輕微的；輕視；冷落"],
    ["candidate", "候選人"],
    ["bond", "關係；債券；（使）黏合；建立關係"],
    ["appropriate", "適當的，合適的；撥（款）"],
    ["relevant", "有關的"]
  ],
  "05-ext": [
    ["occupied", "忙碌的"],
    ["busy", "使忙於；忙碌的"],
    ["occupational", "職業的"],
    ["career", "職業"],
    ["explain", "說明，解釋"],
    ["initiate", "發起；使入會；新加入者"],
    ["initiative", "率先，主動"],
    ["estimation", "評價；預算"],
    ["underestimate", "低估"],
    ["develop", "發展"],
    ["grow", "成長"],
    ["shrink", "縮小"],
    ["development", "發展"],
    ["tardiness", "遲到"],
    ["dock", "扣除（薪水）"],
    ["therefore", "因此"],
    ["persuade", "說服"],
    ["convincing", "令人信服的"],
    ["illustrator", "插畫家"],
    ["graph", "圖表"],
    ["surround", "環繞"],
    ["environment", "（生態）環境"],
    ["circumstances", "（抽象）環境"],
    ["elimination", "殲滅；淘汰"],
    ["eradicate", "連根拔出，剷除"],
    ["annihilate", "殲滅"],
    ["formulae", "公式、配方（複數形）"],
    ["formulate", "構想；規劃"],
    ["formulation", "構想；規畫"],
    ["instruction", "教導"],
    ["instructive", "有教育性的，有益的"],
    ["coach", "教練"],
    ["last", "最後的"],
    ["final", "最後的"],
    ["finally", "最後"],
    ["lastly", "最後"],
    ["display", "展示"],
    ["demo", "試聽帶；示範"],
    ["stroke", "（網球）揮球，一擊"],
    ["leisure", "閒暇"],
    ["adequately", "充分地，適當地"],
    ["sufficient", "足夠的，充分的"],
    ["insufficient", "不充分的；不勝任的"],
    ["slightly", "輕微地，稍微，好些"],
    ["little", "輕微的"],
    ["small", "微不足道的"],
    ["contempt", "輕視"],
    ["contestant", "參選競賽者"],
    ["contender", "競爭者"],
    ["connection", "關係"],
    ["relationship", "關係"],
    ["join", "連接"],
    ["connect", "連結；關聯"],
    ["desperate", "極度渴望的"],
    ["suitable", "適當的"],
    ["relevance", "相關性"],
    ["irrelevant", "無關的"]
  ],
  "06": [
    ["assistance", "幫助，援助"],
    ["gulf", "海灣；（意見等的）差異"],
    ["intense", "強烈的"],
    ["intensity", "強度；熱切"],
    ["intensive", "徹底的，密集的"],
    ["competition", "競爭；比賽；（生意上競爭的）同行"],
    ["competitive", "競爭的"],
    ["competitor", "競爭者，參賽者"],
    ["adjust", "調整，調節；適應"],
    ["adjustment", "調整，調節；適應"],
    ["distribute", "分發，分配"],
    ["distribution", "分配；分布"],
    ["criticize", "批評"],
    ["criticism", "批評，爭議；評論"],
    ["critical", "危急的；批評的"],
    ["critic", "評論家；愛挑剔的人"],
    ["largely", "大大地；大部分"],
    ["commit", "犯（罪）；奉獻"],
    ["committed", "盡力的"],
    ["characteristic", "特徵；典型的"],
    ["retire", "退休；睡覺，休息"],
    ["retired", "已退休的"],
    ["retirement", "退休"],
    ["furnish", "配備傢俱；提供"],
    ["approval", "贊成，同意"],
    ["appoint", "選定；指定；指派"],
    ["appointment", "約定，（公務上的）約會；職位，職務；任命"],
    ["panel", "嵌版；儀表板；專題討論小組"],
    ["expose", "暴露；接觸"],
    ["exposure", "暴露，曝晒；接觸"],
    ["possess", "擁有，持有；（鬼魂）附身於"],
    ["possession", "擁有；財產"],
    ["intellectual", "智力的；知識分子"],
    ["intelligence", "聰明才智；情報"],
    ["copper", "紅銅；紅銅色的"],
    ["shift", "轉移，改變；輪班"],
    ["resolve", "解決；下決心；決心"],
    ["resolution", "志願，期望；決心"],
    ["determination", "決心"],
    ["orchestra", "管弦樂團"],
    ["compose", "組成，構成；譜（曲）；寫（詩、信等）"],
    ["composer", "作曲家"],
    ["composition", "成分；（樂曲、畫、詩等）作品；作文"],
    ["colleague", "同事"],
    ["proposal", "提議，建議；求婚"],
    ["liar", "說謊者"]
  ],
  "06-ext": [
    ["assist", "幫助"],
    ["assistant", "助理"],
    ["help", "幫助"],
    ["needy", "貧困的"],
    ["bay", "海灣"],
    ["gap", "裂縫；差異"],
    ["difference", "差異"],
    ["tense", "緊張的；繃緊的"],
    ["strong", "強壯的"],
    ["powerful", "強有力的"],
    ["moderate", "適度的"],
    ["intensify", "加強；加劇"],
    ["intensively", "密集地"],
    ["concentrated", "集中的"],
    ["compete", "競爭"],
    ["competence", "能力"],
    ["competitiveness", "競爭力"],
    ["competent", "能幹的"],
    ["contestant", "參賽者"],
    ["adapt", "使適應；適應"],
    ["accustom", "使習慣"],
    ["regulation", "調整"],
    ["adaptation", "適應，適合"],
    ["hustle and bustle", "繁忙"],
    ["deliver", "傳送"],
    ["delivery", "傳送"],
    ["circulation", "發行"],
    ["comment", "評論；評語，批評"],
    ["praise", "稱讚"],
    ["dangerous", "危險的"],
    ["risky", "危險的"],
    ["stable", "穩定的"],
    ["commentator", "評論員"],
    ["faultfinder", "吹毛求疵者"],
    ["environmentalist", "環保人士"],
    ["mostly", "大多數地；主要地"],
    ["mainly", "主要地"],
    ["primarily", "主要地"],
    ["devote", "奉獻"],
    ["dedicate", "奉獻"],
    ["commitment", "委託，承諾"],
    ["devoted", "致力的"],
    ["dedicated", "奉獻的"],
    ["uncommitted", "未承諾的"],
    ["character", "個性；人物"],
    ["characterize", "使具有……的特徵"],
    ["furniture", "傢俱"],
    ["furnishings", "傢俱、窗簾等裝飾物件"],
    ["furnished", "含有傢俱的"],
    ["provide", "提供"],
    ["approve", "批准，核可；贊同"],
    ["agreement", "同意"],
    ["consent", "同意"],
    ["assign", "指派；分派"],
    ["employ", "僱用"],
    ["corruption", "貪汙"],
    ["debtor", "債務人"],
    ["intellectually", "智力上"],
    ["intelligent", "聰明的"],
    ["intellect", "智力"],
    ["brass", "黃銅；黃銅色的"],
    ["bronze", "青銅；青銅色的"],
    ["resolute", "堅決的；堅毅的"],
    ["determine", "決定；確定"],
    ["promise", "承諾"],
    ["willpower", "意志力"],
    ["applause", "鼓掌喝采"],
    ["component", "組件"],
    ["sonata", "奏鳴曲"],
    ["co-worker", "同事"],
    ["ill-tempered", "壞脾氣的"],
    ["propose", "計劃；建議；求婚"],
    ["proposition", "（尤指商業上的）提議／案"],
    ["lie", "謊言；說謊"]
  ],
  "07": [
    ["pace", "步調；踱步"],
    ["acceptance", "接受（名詞）"],
    ["accept", "接受（動詞）"],
    ["acceptable", "可接受的"],
    ["retain", "保留；保有"],
    ["maintain", "維持"],
    ["sustain", "維持（生命）"],
    ["detain", "扣留；拘留"],
    ["content", "滿足的；使滿足"],
    ["contented", "感到滿足的"],
    ["contentment", "知足；滿足"],
    ["discontent", "不滿意的"],
    ["abandon", "放棄；拋棄"],
    ["foundation", "地基；基金會"],
    ["founder", "創立者"],
    ["assembly", "集會；裝配"],
    ["assemble", "組裝；集合"],
    ["shelter", "庇護處；避難"],
    ["encounter", "不期而遇"],
    ["theme", "主題"],
    ["phenomenon", "現象"],
    ["phenomenal", "了不起的"],
    ["rural", "鄉村的"],
    ["liquor", "烈酒"],
    ["site", "地點；場所"],
    ["code", "密碼；規範"],
    ["lean", "斜靠；瘦的"],
    ["pursue", "追求（動詞）"],
    ["pursuit", "追求（名詞）"],
    ["academic", "學術的"],
    ["academy", "學院"],
    ["maximum", "最大量"],
    ["maximize", "使增至最大"],
    ["minimum", "最小量"],
    ["minimize", "使降至最低"],
    ["manufacture", "製造；生產"],
    ["manufacturer", "製造商"],
    ["produce", "生產（動詞）"],
    ["cooperate", "合作（動詞）"],
    ["cooperation", "合作（名詞）"],
    ["cooperative", "合作的"],
    ["overcome", "克服"],
    ["creation", "創造（名詞）"],
    ["creativity", "創造力"],
    ["tragedy", "悲劇"],
    ["tragic", "悲劇的"],
    ["comedy", "喜劇"],
    ["comedian", "喜劇演員"],
    ["commerce", "商業"],
    ["commercial", "商業的"],
    ["constitute", "構成"],
    ["constitution", "憲法"],
    ["constitutional", "憲法的"],
    ["numerous", "極多的"],
    ["plentiful", "許多的"],
    ["manual", "使用手冊；手工的"],
    ["quarrel", "爭吵"],
    ["squabble", "爭吵；口角"],
    ["argument", "爭執"],
    ["argue", "爭執；爭論"],
    ["renew", "更新（動詞）"],
    ["renewal", "更新（名詞）"],
    ["shade", "陰涼處；卷簾"],
    ["shady", "陰涼的"]
  ],
  "08": [
    ["prominent", "顯著的；突出的"],
    ["fundamental", "基本的；根本的"],
    ["concentrate", "專心；集中"],
    ["concentration", "專心；濃度"],
    ["incident", "事件"],
    ["precise", "精確的"],
    ["precisely", "精確地；恰好"],
    ["agreeable", "令人愉快的；適宜的"],
    ["convention", "大會；慣例"],
    ["conventional", "傳統的；慣例的"],
    ["elsewhere", "在別處"],
    ["percent", "百分之"],
    ["percentage", "百分比"],
    ["imply", "暗示；意味著"],
    ["chamber", "房間；議場"],
    ["sympathy", "同情"],
    ["sympathetic", "有同情心的"],
    ["absorb", "吸收；使全神貫注"],
    ["attach", "附上；貼上"],
    ["attachment", "附件；依戀"],
    ["deserve", "應得；值得"],
    ["spiritual", "精神的；心靈的"],
    ["definite", "明確的"],
    ["definitely", "肯定地；明確地"],
    ["resistance", "抵抗；阻力"],
    ["loan", "貸款；借出"],
    ["formation", "形成；編隊"],
    ["register", "登記；註冊"],
    ["registration", "登記；註冊"],
    ["accuse", "控告；指責"],
    ["consult", "商量；諮詢"],
    ["consultant", "顧問"],
    ["efficiency", "效率"],
    ["universal", "全球的；普遍的"],
    ["flee", "逃走；逃避"],
    ["install", "安裝"],
    ["isolate", "隔離；孤立"],
    ["isolated", "孤立的；隔離的"],
    ["isolation", "隔離；孤立"],
    ["route", "路線；途徑"],
    ["welfare", "福利；福祉"],
    ["appreciation", "感激；欣賞"],
    ["spark", "火花；引發"],
    ["fax", "傳真"],
    ["impression", "印象"]
  ],
  "09": [
    ["continuous", "連續的"],
    ["continuously", "連續地"],
    ["continual", "不斷的"],
    ["plot", "情節"],
    ["consume", "消耗"],
    ["consumer", "消費者"],
    ["crack", "裂縫"],
    ["invest", "投資"],
    ["investment", "投資"],
    ["investor", "投資者"],
    ["calculate", "計算"],
    ["calculation", "計算"],
    ["regulate", "調節"],
    ["regulation", "規章"],
    ["machinery", "機械"],
    ["mechanic", "機械師"],
    ["mechanical", "機械的"],
    ["witness", "證人"],
    ["prime", "主要的"],
    ["dominant", "主導的"],
    ["dominate", "支配"],
    ["satisfaction", "滿意"],
    ["dissatisfaction", "不滿"],
    ["interpret", "解釋"],
    ["translate", "翻譯"],
    ["translation", "翻譯"],
    ["translator", "翻譯者"],
    ["virtue", "美德"],
    ["permanent", "永久的"],
    ["transfer", "轉移"],
    ["regarding", "關於"],
    ["fort", "要塞"],
    ["reception", "接待"],
    ["genuine", "真實的"],
    ["authentic", "真實的"],
    ["indication", "指示"],
    ["laboratory", "實驗室"],
    ["horizon", "地平線"],
    ["primitive", "原始的"],
    ["severe", "嚴重的"],
    ["annoy", "惹惱"],
    ["annoyed", "惱怒的"],
    ["annoying", "惹人厭的"],
    ["millionaire", "億萬富翁"],
    ["category", "類別"],
    ["representation", "代表"]
  ],
  "10": [
    ["merit", "優點"],
    ["curve", "曲線"],
    ["license", "執照"],
    ["dignity", "尊嚴"],
    ["dignify", "使光榮"],
    ["differ", "不同"],
    ["limitation", "限制"],
    ["conscience", "良心"],
    ["lecture", "演講"],
    ["lecturer", "講師"],
    ["quilt", "被子"],
    ["disturb", "打擾"],
    ["disturbing", "令人不安的"],
    ["aspirin", "阿司匹林"],
    ["predict", "預測"],
    ["prediction", "預測"],
    ["forecast", "預報"],
    ["cease", "停止"],
    ["ceasefire", "停火"],
    ["opera", "歌劇"],
    ["ballet", "芭蕾舞"],
    ["gallery", "畫廊"],
    ["restriction", "限制"],
    ["enforce", "執行"],
    ["enforcement", "執行"],
    ["complicate", "複雜化"],
    ["complicated", "複雜的"],
    ["era", "時代"],
    ["dependent", "依賴的"],
    ["dependence", "依賴"],
    ["dependable", "可靠的"],
    ["frequency", "頻率"],
    ["logic", "邏輯"],
    ["logical", "合乎邏輯的"],
    ["illogical", "不合邏輯的"],
    ["presentation", "演示"],
    ["admission", "入場券"],
    ["guilt", "罪惡感"],
    ["guilty", "有罪的"],
    ["reform", "改革"],
    ["household", "家庭"],
    ["housework", "家務"],
    ["celebration", "慶祝"],
    ["issue", "事項"],
    ["lengthen", "延長"]
  ],
  "11": [
    ["favorable", "有利的"],
    ["multiple", "多重的，眾多的"],
    ["psychology", "心理學"],
    ["psychological", "心理的，心理學的"],
    ["psychologist", "心理學家"],
    ["bracelet", "手鐲"],
    ["strengthen", "鞏固，加強"],
    ["funeral", "葬禮"],
    ["enthusiasm", "熱愛，熱衷"],
    ["launch", "發動；發射；發表；發表會；首次下水；首次發射"],
    ["inspire", "鼓舞，激勵，啟發"],
    ["inspiration", "靈感，啟示"],
    ["allowance", "零用錢；顧慮"],
    ["harmony", "和諧"],
    ["harmonious", "和諧的"],
    ["fortunate", "幸運的"],
    ["fortunately", "幸運地"],
    ["unfortunate", "不幸的；倒楣的"],
    ["misfortune", "不幸，災禍"],
    ["cope", "對抗，應付"],
    ["realistic", "實際的；現實的"],
    ["thorough", "徹底的"],
    ["insurance", "保險"],
    ["insure", "保險，投保"],
    ["outstanding", "傑出的"],
    ["depart", "出發"],
    ["departure", "出發，離開"],
    ["visual", "視覺的"],
    ["audio", "聲音的"],
    ["audio-visual", "視聽的"],
    ["rhythm", "節奏"],
    ["rhyme", "押韻"],
    ["volunteer", "自願者，義工；自告奮勇"],
    ["voluntary", "自願的，自動的"],
    ["prompt", "促使；立刻的；（演員）提詞"],
    ["fiction", "（虛構）小說類"],
    ["forbid", "禁止"],
    ["entertain", "娛樂"],
    ["entertainment", "娛樂，樂趣；娛樂節目"],
    ["restore", "復原"],
    ["delicate", "脆弱的；精緻的"],
    ["delicacy", "美食；細緻；慎重"],
    ["fragile", "脆弱的"],
    ["priority", "優先考慮的事；優先權"],
    ["recognition", "認出；承認，認可"],
    ["pasta", "義大利麵食"]
  ],
  "11-ext": [
    ["favor", "恩惠；贊同；更喜愛；贊同"],
    ["favorite", "最受喜愛的"],
    ["multiply", "增加；（使相）乘"],
    ["psychiatry", "精神病學"],
    ["psychiatrist", "精神科醫師"],
    ["shrink", "精神科醫師；縮"],
    ["necklace", "項鍊"],
    ["earring", "耳環"],
    ["pendant", "（項鍊上的）墜飾"],
    ["strength", "力量"],
    ["weaken", "減弱，削弱"],
    ["enthusiastic", "熱心的，熱誠的"],
    ["enthusiastically", "熱衷地"],
    ["fire", "發射"],
    ["casualty", "死傷人員"],
    ["inspiring", "激勵人心的"],
    ["inspired", "受到啟發的；卓越的"],
    ["harmoniously", "和諧地"],
    ["melodious", "悅耳的"],
    ["fortune", "命運；財富"],
    ["lucky", "幸運的"],
    ["luckily", "幸運地"],
    ["unlucky", "不幸的"],
    ["real", "真實的；道地的"],
    ["reality", "事實"],
    ["proficiency", "精通，造詣"],
    ["through", "透過；遍及；接通；做完的"],
    ["ensure", "確保"],
    ["assure", "保證"],
    ["distinguished", "卓越的"],
    ["remarkable", "卓越的"],
    ["visible", "可見的"],
    ["delicious", "可口的"],
    ["appeal", "吸引力"],
    ["audible", "可聽見的"],
    ["cassette", "卡式錄音帶"],
    ["rhythmic", "有節奏的"],
    ["melody", "旋律"],
    ["voluntarily", "自願地，自動地"],
    ["fictional", "虛構的"],
    ["nonfiction", "非小說類"],
    ["novel", "小說"],
    ["entertaining", "有娛樂性，令人愉快的"],
    ["restoration", "恢復"],
    ["delicately", "精緻地"],
    ["weak", "柔弱的"],
    ["frail", "虛弱的"],
    ["assembly", "（機器的）裝配"],
    ["pedestrian", "行人"],
    ["credit", "讚揚"],
    ["acknowledgement", "承認"],
    ["spaghetti", "細條義大利麵"],
    ["macaroni", "（義大利）通心粉／麵"]
  ],
  "SEP": [
    ["chat", "聊天，閒聊"],
    ["colorful", "色彩鮮豔的"],
    ["privacy", "隱私（權）"],
    ["logic", "邏輯；推理能力"],
    ["endless", "無休止的；無盡的"],
    ["playful", "有趣的，鬧著玩的"],
    ["sentimental", "充滿感情的；多愁善感的"],
    ["artificial", "人工的，人造的"],
    ["decay", "腐爛；衰敗"],
    ["donate", "捐贈，捐獻"],
    ["adoption", "認養，收養"],
    ["website", "網站"],
    ["accessibility", "易觸及；易得到"],
    ["specialize", "專門研究；專門從事"],
    ["sensor", "感測器，感應器"],
    ["contagious", "具傳染性的；蔓延的"],
    ["consultation", "諮詢；商討"],
    ["fraction", "極小部分；分數"],
    ["deadly", "致命的"],
    ["affordable", "付得起的；買得起的"],
    ["landmark", "地標"],
    ["grab", "迅速取得；抓住"],
    ["tourist", "遊客，旅遊者"],
    ["tourism", "旅遊業"],
    ["involve", "涉及；包含"],
    ["clip", "片段，剪輯"],
    ["spectrum", "範圍，各層次"],
    ["comedian", "喜劇演員"],
    ["rhythm", "節奏，韻律"],
    ["ballet", "芭蕾舞"],
    ["courageous", "勇敢的，有膽量的"],
    ["popularity", "知名度；受歡迎"],
    ["signature", "簽名；招牌"],
    ["remarkable", "非凡的"],
    ["ethical", "合乎道德的"],
    ["scheme", "計畫；詭計"],
    ["consumer", "消費者"],
    ["incentive", "激勵，鼓勵"],
    ["illegally", "非法地；違法地"],
    ["expertise", "專業知識；專門技能"],
    ["betray", "背叛；辜負"],
    ["lawsuit", "訴訟"],
    ["unexpected", "意想不到的，出乎意料的"],
    ["ragged", "邊緣的；破舊的"],
    ["librarian", "圖書館員"],
    ["backyard", "後院"],
    ["labor", "工作；勞動"],
    ["encounter", "遇見；碰到"],
    ["assignment", "作業；任務"],
    ["concept", "概念；觀念"],
    ["organize", "籌劃；整理"],
    ["creative", "有創意的"],
    ["harmful", "有害的"],
    ["dread", "害怕；恐懼"],
    ["strengthen", "鞏固；加強"],
    ["motivate", "激勵；使產生動機"],
    ["neutral", "中立的"],
    ["motive", "動機；目的"],
    ["illusion", "幻覺；錯覺"],
    ["widespread", "廣泛的；普遍的"],
    ["prevail", "盛行；占上風"],
    ["legitimate", "可接受的，合理的"],
    ["deliberate", "小心謹慎的；刻意的"],
    ["recommendation", "推薦；建議"],
    ["recreation", "娛樂；消遣"],
    ["estimate", "估計；估算"],
    ["noncontact", "非接觸式的"],
    ["offensive", "進攻的；冒犯的"],
    ["oppose", "對抗；反對"],
    ["defensive", "防衛性的"],
    ["poetic", "充滿詩意的"],
    ["flatter", "使感到榮幸；奉承"],
    ["blush", "臉紅"],
    ["prompt", "指令；提示"],
    ["reference", "提到；引用…作參考"],
    ["genuine", "真誠的；真正的"],
    ["evident", "顯而易見的；明顯的"],
    ["risky", "有風險的；危險的"],
    ["noticeable", "顯著的，明顯的"],
    ["irony", "諷刺，反諷"],
    ["prospect", "前景；可能性"],
    ["comprise", "構成；包括"],
    ["missionary", "傳教士"],
    ["assert", "主張；堅持"],
    ["grant", "授予，准予"],
    ["strategic", "戰略性的"],
    ["honor", "尊敬；授予榮譽"],
    ["contribution", "貢獻"],
    ["costume", "服裝；戲服"],
    ["gratitude", "感謝，感激之情"],
    ["award", "獎項"],
    ["elect", "選擇"],
    ["overlook", "忽略；忽視"],
    ["gorgeous", "非常漂亮的"],
    ["beloved", "深受喜愛的；鍾愛的"],
    ["copper", "銅"],
    ["wildlife", "野生動植物，野生生物"],
    ["ferry", "渡輪，渡船"],
    ["resident", "居民；住戶"],
    ["facial", "臉上的，面部的"]
  ],
  "NOV1": [
    ["council", "委員會；議會"],
    ["campaign", "（有組織的）專門活動"],
    ["frown", "皺眉"],
    ["submit", "提交"],
    ["ballot", "選票；投票"],
    ["competitive", "競爭的；好勝的"],
    ["gear", "齒輪"],
    ["disclose", "揭露；公開"],
    ["paw", "爪子；腳掌"],
    ["passport", "護照"],
    ["information", "資料；消息"],
    ["expansion", "擴展；膨脹"],
    ["cherish", "珍愛；愛護"],
    ["reward", "回報；報償"],
    ["millionaire", "百萬富翁"],
    ["inherit", "繼承"],
    ["financial", "財務的；金融的"],
    ["moderate", "適度的；中等的"],
    ["acquire", "獲得；學到"],
    ["consistency", "連貫性；一致性"],
    ["invest", "投資，投入"],
    ["distinctive", "獨特的"],
    ["portable", "便於攜帶的"],
    ["mental", "智力的；心理的"],
    ["strategy", "策略"],
    ["recall", "記憶力"],
    ["leisure", "休閒，閒暇"],
    ["reunion", "聚會"],
    ["legally", "依法，按照法律"],
    ["biological", "親生的；生物的"],
    ["trauma", "心理創傷，精神創傷"],
    ["grieve", "悲傷"],
    ["alienate", "使格格不入；使疏遠"],
    ["resort", "訴諸；採用"],
    ["kidnap", "綁架"],
    ["vulnerable", "脆弱的；易受傷的"],
    ["fame", "名聲；聲譽"],
    ["compulsory", "強制性的；必須做的"],
    ["solo", "單人的，獨自的"],
    ["content", "內容"],
    ["entitle", "給…命名"],
    ["thrill", "使興奮；使激動"],
    ["gathering", "聚會；集會"],
    ["launch", "啟動；推出"],
    ["inspire", "賦予靈感；激發"],
    ["shiny", "閃閃發亮的"],
    ["social media", "社群媒體"]
  ],
  "NOV2": [
    ["modern", "新潮的；現代的"],
    ["authentic", "真正的"],
    ["era", "時代；年代"],
    ["distinction", "榮譽稱號；殊榮"],
    ["metropolitan", "大都市的"],
    ["aquarium", "水族館"],
    ["attraction", "有吸引的事物"],
    ["gulf", "海灣"],
    ["pier", "棧橋；碼頭"],
    ["grill", "燒烤"],
    ["stargaze", "觀星"],
    ["ample", "充裕的，充足的"],
    ["adolescent", "青少年"],
    ["harass", "騷擾；打擾"],
    ["manipulate", "操縱，控制"],
    ["vendor", "供應商；賣主"],
    ["predator", "傷害他人者；掠食者"],
    ["prey", "獵物；受害者"],
    ["cautious", "謹慎的；小心的"],
    ["awake", "醒著的"],
    ["concentrate", "集中注意力；專心"],
    ["contribute", "促成；貢獻"],
    ["decrease", "降低；減少"],
    ["semester", "學期"],
    ["stare", "盯著看；凝視"],
    ["barely", "幾乎不"],
    ["situation", "情況，處境"],
    ["overhead", "在頭頂上的；在空中的"],
    ["pigment", "色素；顏料"],
    ["overwhelm", "覆蓋；壓倒"],
    ["facilitate", "促進；使便利"],
    ["generate", "產生；造成"],
    ["inevitable", "不可避免的"],
    ["shed", "脫落；掉落"],
    ["merge", "融合；合併"],
    ["adverse", "不利的"],
    ["modest", "不多的；謙遜的"],
    ["circumstance", "情況；形勢"],
    ["resilient", "有韌性的；適應性強的"],
    ["counter", "反擊；對抗"],
    ["compliment", "稱讚；恭維"],
    ["fluffy", "毛茸茸的"],
    ["traveler", "旅客；旅行者"],
    ["mission", "任務"],
    ["passenger", "乘客"],
    ["presence", "出現；在場"],
    ["tense", "緊張的；繃緊的"]
  ],
  "12": [
    ["anxiety", "焦慮"],
    ["magnificent", "非凡的，華麗的"],
    ["discipline", "紀律；訓練，管教"],
    ["dismiss", "摒棄；開除"],
    ["resemble", "和……相似"],
    ["protest", "抗議；反駁"],
    ["drift", "漂流；遊蕩；（風吹積的）一堆"],
    ["transportation", "交通運輸（工具）"],
    ["recovery", "找回；痊癒，復元"],
    ["terror", "恐怖；可怕的人或物"],
    ["modest", "謙虛的"],
    ["peculiar", "奇怪的；獨特的"],
    ["reputation", "名譽，名聲"],
    ["absolute", "絕對的，完全的"],
    ["outcome", "結果"],
    ["withdraw", "提（款）；退出；撤退"],
    ["monument", "紀念碑"],
    ["artistic", "藝術的；美妙的"],
    ["await", "等候，等待"],
    ["convey", "運送，運輸；傳達"],
    ["grind", "研磨，磨碎；苦差事"],
    ["exhibit", "顯示；展示；展覽會"],
    ["grateful", "感激的"],
    ["grace", "優雅；大方；使增光"],
    ["alert", "警戒；警戒的；提醒"],
    ["dispute", "爭執；質疑"],
    ["transform", "變化，改變"],
    ["maturity", "成熟"],
    ["neglect", "忽視；疏忽"],
    ["split", "劈開；分裂；裂口"],
    ["accuracy", "準確性"],
    ["endure", "忍耐"],
    ["reunion", "重聚，團圓"],
    ["romance", "戀情；浪漫；愛情小說"],
    ["tremble", "顫抖"],
    ["yawn", "打呵欠"],
    ["workout", "鍛鍊，訓練"],
    ["noble", "高貴的；貴族的"]
  ],
  "12-ext": [
    ["splendid", "富麗堂皇的；絕佳的"],
    ["modesty", "謙虛"],
    ["absolutely", "絕對地，完全地"],
    ["gratitude", "感激"],
    ["ungrateful", "不知感激的"],
    ["graceful", "優雅的"],
    ["gracious", "親切的，仁慈的"],
    ["anxious", "焦慮的；渴望的"],
    ["apprehension", "憂慮"],
    ["calmness", "平靜"],
    ["magnify", "擴大，放大"],
    ["grand", "堂皇的，雄偉的"],
    ["splendor", "壯麗"],
    ["disciplined", "有紀律的"],
    ["disciplinary", "關於紀律的，懲戒的"],
    ["resemblance", "相似"],
    ["float", "漂浮"],
    ["wander", "遊蕩"],
    ["transport", "運輸"],
    ["recover", "恢復；找回"],
    ["retrieval", "找回"],
    ["terrible", "可怕的；糟糕的"],
    ["terrorist", "恐怖分子"],
    ["terrorism", "恐怖主義"],
    ["terrify", "驚嚇，使恐懼"],
    ["humble", "謙虛的"],
    ["proud", "驕傲的"],
    ["arrogant", "傲慢的"],
    ["odd", "奇特的"],
    ["unusual", "不尋常的"],
    ["weird", "怪異的"],
    ["repute", "名聲"],
    ["withdrawal", "提款；撤退；收回"],
    ["monumental", "巨大的"],
    ["memorial", "紀念物；紀念碑"],
    ["artist", "畫家；藝術家"],
    ["exhibition", "展覽會"],
    ["disgrace", "恥辱；使丟臉"],
    ["elegant", "優雅的"],
    ["amicable", "親切的"],
    ["transformation", "轉型；轉變"],
    ["mature", "成熟的"],
    ["premature", "早熟的"],
    ["immature", "不成熟的"],
    ["neglectful", "疏忽的"],
    ["negligent", "疏忽的"],
    ["overlook", "忽略；俯瞰"],
    ["ignore", "忽視"],
    ["accurate", "準確的"],
    ["precision", "準確"],
    ["exactness", "準確"],
    ["statistics", "統計數字"],
    ["endurance", "持久力；耐力"],
    ["enduring", "持久的，永久的"],
    ["endurable", "可忍受的"],
    ["stand", "忍受得住"],
    ["tolerate", "容忍；寬容"],
    ["bear", "承受；忍受"],
    ["quest", "追尋"],
    ["union", "工會；聯合"],
    ["shiver", "發抖"],
    ["quiver", "顫抖"],
    ["yarn", "紗，紗線"],
    ["upright", "正直的"],
    ["virtuous", "道德高尚的"],
    ["aristocratic", "貴族的"]
  ],
  "13": [
    ["privilege", "特權；榮幸"],
    ["legend", "傳說"],
    ["sketch", "素描；草圖"],
    ["namely", "換言之，就是"],
    ["humanity", "人類（總稱）；仁愛，慈悲"],
    ["sacrifice", "犧牲"],
    ["depression", "沮喪；憂鬱症；（經濟）蕭條"],
    ["loyal", "忠誠的，忠實的"],
    ["interfere", "干預；妨礙"],
    ["submarine", "潛水艇"],
    ["abstract", "抽象的"],
    ["landscape", "景色（可數）；美化景觀"],
    ["context", "上下文；背景"],
    ["pioneer", "開拓者，先驅；率先倡導"],
    ["access", "接近或使用的權利；使用；存取"],
    ["fulfill", "實現"],
    ["exhaust", "使筋疲力盡；耗盡；排出的氣體"],
    ["rebel", "叛徒；反抗，造反"],
    ["discourage", "使打消念頭，使氣餒"],
    ["vessel", "船艦；容器；血管"],
    ["mysterious", "神秘的"],
    ["divine", "神聖的，天堂般的"],
    ["luxury", "奢侈；奢侈品"],
    ["stem", "阻止；起因於；莖"],
    ["earphone", "（塞耳式）耳機之一"],
    ["choke", "（使）窒息；噎住"],
    ["chew", "咀嚼"],
    ["hesitation", "猶豫"],
    ["lifeguard", "救生員"],
    ["timetable", "時刻表；時間表"],
    ["summarize", "概述，摘錄大意"],
    ["robber", "強盜，搶匪"]
  ],
  "13-ext": [
    ["privileged", "有特權的；感到榮幸的"],
    ["draft", "草擬；草稿"],
    ["loyalty", "忠誠，忠實"],
    ["faithful", "忠實的；守信的"],
    ["concrete", "具體的；混凝土"],
    ["scenery", "風景（不可數）"],
    ["evaluate", "評估"],
    ["evaluation", "評估（名詞）"],
    ["fulfillment", "實現；成就感"],
    ["exhausted", "疲憊的"],
    ["exhausting", "使人耗費精力的"],
    ["exhaustion", "筋疲力竭；耗盡"],
    ["discouragement", "沮喪，失望；勸阻"],
    ["luxurious", "豪華的，奢侈的"],
    ["honor", "榮幸"],
    ["deputy", "副的；副手"],
    ["lucky", "幸運的"],
    ["honored", "榮幸的"],
    ["legendary", "傳奇的"],
    ["myth", "神話"],
    ["dwarf", "矮子；侏儒"],
    ["outline", "大綱"],
    ["human", "人類；人類的，人性的"],
    ["humane", "人道的"],
    ["humanist", "人道／人文主義者"],
    ["humanitarian", "人道的；人道主義者"],
    ["mankind", "人類（總稱）"],
    ["humans", "人類（複數）"],
    ["human being", "人類（單一個體）"],
    ["inhuman", "沒人性的"],
    ["martyr", "烈士，殉道者"],
    ["depress", "使沮喪，使消沉"],
    ["depressed", "感到沮喪的"],
    ["depressing", "令人沮喪的"],
    ["sadness", "悲傷"],
    ["despair", "絕望"],
    ["recession", "（經濟）蕭條"],
    ["devoted", "忠誠的"],
    ["devotion", "忠誠"],
    ["faithfulness", "忠誠（名詞）"],
    ["honest", "誠實的"],
    ["interference", "阻礙，干預"],
    ["marine", "海洋的"],
    ["abstraction", "抽象"],
    ["scene", "風景（可數）；場景"],
    ["scenic", "風景的"],
    ["forerunner", "先驅"],
    ["initiate", "開始實施"],
    ["accessible", "（地或物）可到達的，可進入的"],
    ["accessibility", "易接近"],
    ["assess", "評估（重要性、價值）"],
    ["appraise", "評估（價值）"],
    ["assessment", "評估；考核（名詞）"],
    ["appraisal", "評價；估價"],
    ["accomplish", "完成，達到"],
    ["accomplishment", "實現；成就"],
    ["achievement", "成就"],
    ["realization", "實現；體認"],
    ["rebellion", "反叛，造反"],
    ["rebellious", "造反的；有叛逆性格的"],
    ["encourage", "鼓勵"],
    ["encouragement", "鼓勵（名詞）"],
    ["dismay", "沮喪"],
    ["mystery", "神秘"],
    ["mystic", "神秘主義的；神秘的"],
    ["mystical", "神秘的；玄秘的"],
    ["mythical", "神話的；虛構的"],
    ["heavenly", "天堂的"],
    ["extravagance", "奢侈，浪費"],
    ["extravagant", "奢侈的，浪費的"],
    ["lavish", "浪費的"],
    ["hamper", "妨礙"],
    ["headphones", "耳機（恆用複數）"],
    ["chitchat", "閒聊"],
    ["lifesaver", "救生員；救命恩人"],
    ["schedule", "行程表；時間表"],
    ["rob", "搶劫（動詞）"],
    ["robbery", "搶劫（名詞）"],
    ["thief", "賊，小偷"],
    ["burglar", "夜賊"],
    ["rubber", "橡膠"]
  ],
  "14": [
    ["partial", "偏心的；部分的"],
    ["disaster", "災害，災難；大失敗"],
    ["defeat", "失敗；擊敗"],
    ["stroke", "中風；一筆；游泳方式；一擊；撫摸"],
    ["exaggerate", "誇張，誇大"],
    ["clarify", "澄清，說明"],
    ["diplomat", "外交官"],
    ["embassy", "大使館"],
    ["greeting", "招呼，問候；祝賀詞（恆用複數）"],
    ["desperate", "奮不顧身的；極度渴望的；絕望的"],
    ["conservative", "保守的；保守派人士"],
    ["mercy", "仁慈"],
    ["mineral", "礦物；礦物質；礦物的"],
    ["respectable", "值得尊敬的；體面的"],
    ["cherish", "珍惜，珍愛"],
    ["full-time", "全職的；全職地"],
    ["recreation", "消遣；休閒娛樂"],
    ["blade", "刀鋒"],
    ["moderate", "適度的"],
    ["delight", "使喜悅；欣喜"],
    ["contest", "比賽，競爭；爭奪，角逐"],
    ["polish", "擦亮；改進；磨光"],
    ["craft", "手藝，工藝；手工藝品（恆用複數）"],
    ["bounce", "彈跳；（支票）跳票；彈性"],
    ["foam", "泡沫；起泡"],
    ["negotiate", "談判，交涉，協商"],
    ["orbit", "軌道；繞軌道運行"],
    ["spare", "分出，騰出；節省；備用的；備用品"],
    ["barrier", "障礙（物）"],
    ["fantastic", "極好的；幻想的"]
  ],
  "14-ext": [
    ["partially", "部分地（副詞）"],
    ["impartial", "公平的，公正的"],
    ["respectful", "尊重的，表示尊敬的"],
    ["part-time", "兼職的；兼職地"],
    ["delighted", "感到高興的"],
    ["delightful", "愉快的；漂亮迷人的"],
    ["obstacle", "障礙；阻礙因素"],
    ["part", "部分"],
    ["incomplete", "不完整的"],
    ["limited", "有限的"],
    ["partly", "部分地（同義 partially）"],
    ["in part", "部分地（片語）"],
    ["fair", "公正的"],
    ["unbiased", "不偏袒的"],
    ["disastrous", "造成災害的；一團糟的"],
    ["catastrophe", "大災難"],
    ["beat", "擊敗；打敗"],
    ["sunstroke", "中暑"],
    ["backstroke", "仰式，仰泳"],
    ["exaggeration", "誇大（名詞）"],
    ["overstate", "過於誇大"],
    ["brag", "吹牛（動詞）"],
    ["boast", "吹牛；自誇"],
    ["clarification", "澄清，說明（名詞）"],
    ["explain", "說明，解釋"],
    ["diplomatic", "外交的"],
    ["diplomacy", "外交"],
    ["ambassador", "大使"],
    ["consulate", "領事館"],
    ["greet", "迎接，招呼"],
    ["eager", "渴望的"],
    ["conserve", "保存，保護"],
    ["conservation", "保存，保育"],
    ["reformer", "改革派人士"],
    ["merciful", "仁慈的"],
    ["kindness", "仁慈；親切"],
    ["sympathy", "同情"],
    ["compassion", "憐憫，同情心"],
    ["merciless", "無慈悲心的"],
    ["cold-blooded", "冷血的"],
    ["heartless", "無情的"],
    ["mine", "礦"],
    ["miner", "礦工"],
    ["respect", "尊敬"],
    ["respectably", "可敬地；體面地"],
    ["respectfully", "恭敬地，尊敬地"],
    ["decent", "像樣的，體面的"],
    ["treasure", "珍愛（動詞）"],
    ["value", "珍惜；重視"],
    ["recreational", "娛樂的，休閒的"],
    ["pastime", "娛樂，消遣"],
    ["excessive", "過度的，過量的"],
    ["pleasant", "令人愉快的"],
    ["contestant", "競爭者，與賽者"],
    ["shine", "擦亮；發光"],
    ["handicraft", "手工藝；手工藝品"],
    ["bubble", "泡泡"],
    ["negotiable", "可商量的"],
    ["negotiation", "協商（常用複數）"],
    ["compromise", "妥協"],
    ["hindrance", "阻礙"],
    ["fantasize", "幻想"]
  ],
  "JUL": [
    ["acceptance", "接納；認可"],
    ["accuse", "指控，控告"],
    ["adventure", "冒險"],
    ["advertisement", "廣告"],
    ["agent", "代理人"],
    ["agreeable", "欣然同意的；親切友善的"],
    ["amuse", "使開心"],
    ["appeal", "吸引力"],
    ["appreciation", "欣賞；理解"],
    ["aspect", "方面；層面"],
    ["attach", "把…作為電子郵件的附件；附上"],
    ["attract", "吸引"],
    ["automatic", "必然的；自動的"],
    ["batter", "猛擊；搗毀"],
    ["blink", "眨（眼睛）"],
    ["bond", "聯繫；關係"],
    ["capable", "有能力的"],
    ["cashier", "收銀員"],
    ["categorize", "將…分類"],
    ["cavern", "大洞穴"],
    ["Celsius", "攝氏的"],
    ["companion", "伙伴；同伴"],
    ["condense", "凝結；濃縮"],
    ["conservation", "保育；保護"],
    ["convenience", "便利，方便"],
    ["critic", "批評者"],
    ["critical", "批判的；挑剔的"],
    ["criticize", "批評；指責"],
    ["deceive", "欺騙"],
    ["descent", "下降，下落"],
    ["detain", "拘留，扣押"],
    ["devastation", "破壞；蹂躪"],
    ["device", "裝置"],
    ["digital", "數位的"],
    ["discouragement", "挫折；洩氣"],
    ["discriminate", "歧視；差別對待"],
    ["dismantle", "廢除，取消"],
    ["distinction", "區分；差別"],
    ["duration", "持續時間"],
    ["ecological", "生態的；環保的"],
    ["economics", "經濟學"],
    ["envision", "想像；設想"],
    ["exceed", "超過；超越"],
    ["exhibit", "展覽，展出"],
    ["exhibition", "展覽"],
    ["exotic", "異國情調的"],
    ["fold", "摺疊"],
    ["formidable", "令人畏懼的；難對付的"],
    ["frustration", "受挫；沮喪"],
    ["global", "全球的"],
    ["grapefruit", "葡萄柚"],
    ["greedy", "貪婪的"],
    ["historian", "歷史學家"],
    ["identify", "認出，識別"],
    ["illuminate", "照亮"],
    ["immense", "巨大的，無限的"],
    ["impact", "巨大影響；衝擊"],
    ["injustice", "不公正；非公義"],
    ["intensify", "增強；變激烈"],
    ["interactive", "互動的"],
    ["interpret", "理解，解釋"],
    ["journalism", "新聞工作；新聞業"],
    ["liberty", "自由"],
    ["memorial", "紀念物；紀念碑"],
    ["miserable", "痛苦的；悲慘的"],
    ["mislead", "誤導"],
    ["monster", "怪物"],
    ["mountainous", "多山的；有山的"],
    ["opposition", "反對，反抗"],
    ["panic", "恐慌，驚慌"],
    ["patience", "耐心"],
    ["perspective", "觀點，想法"],
    ["pollute", "污染"],
    ["predict", "預料；預測"],
    ["preservation", "保護，維護"],
    ["prioritize", "確定優先次序"],
    ["realistic", "實際的；現實的"],
    ["reed", "蘆葦"],
    ["reflect", "深思；映現"],
    ["release", "上映；發布"],
    ["reliability", "可靠性"],
    ["repetitive", "重複的；反覆的"],
    ["revolution", "革命"],
    ["software", "軟體"],
    ["strive", "努力，奮鬥"],
    ["stubbornly", "頑固地；固執地"],
    ["studio", "電影公司"],
    ["sue", "控告"],
    ["superb", "極好的；超級的"],
    ["suspend", "使停職；使停學"],
    ["tablet", "平板電腦"],
    ["timid", "膽小的"],
    ["tolerate", "容忍；忍受"],
    ["tragic", "悲劇的；悲慘的"],
    ["transportation", "運送；交通工具"],
    ["tremble", "顫抖，發抖"],
    ["trend", "趨勢；傾向"],
    ["unrealistic", "不切實際的"],
    ["viable", "可行的"],
    ["viewpoint", "觀察點；角度"],
    ["visual", "視覺的"],
    ["volcano", "火山"],
    ["witch", "魔女；女巫"]
  ],
  "B1": [
    [
        "a means of",
        "一種方法"
    ],
    [
        "accordingly",
        "因此"
    ],
    [
        "actually",
        "實際上"
    ],
    [
        "additionally",
        "此外"
    ],
    [
        "air-traffic control",
        "航空管制"
    ],
    [
        "aisle",
        "通道"
    ],
    [
        "Alert",
        "警報"
    ],
    [
        "also",
        "也"
    ],
    [
        "and",
        "和"
    ],
    [
        "App",
        "應用程式"
    ],
    [
        "Artificial Intelligence",
        "人工智慧"
    ],
    [
        "as a consequence",
        "結果"
    ],
    [
        "as a result",
        "結果"
    ],
    [
        "Automation",
        "自動化"
    ],
    [
        "awareness",
        "意識"
    ],
    [
        "bag",
        "袋子"
    ],
    [
        "bare hands",
        "空手"
    ],
    [
        "barely",
        "幾乎不"
    ],
    [
        "besides",
        "此外"
    ],
    [
        "beverage",
        "飲料"
    ],
    [
        "billion",
        "十億"
    ],
    [
        "billionaire",
        "億萬富翁"
    ],
    [
        "biodegradable",
        "可生物降解的"
    ],
    [
        "Bite",
        "咬"
    ],
    [
        "Bite mark",
        "咬痕"
    ],
    [
        "Burrow",
        "洞穴"
    ],
    [
        "candy",
        "糖果"
    ],
    [
        "Canine",
        "犬類的"
    ],
    [
        "carbon footprint",
        "碳足跡"
    ],
    [
        "cash",
        "現金"
    ],
    [
        "cash register",
        "收銀機"
    ],
    [
        "certain",
        "某一；確定的"
    ],
    [
        "certainly",
        "當然"
    ],
    [
        "checkout",
        "結帳"
    ],
    [
        "chef",
        "主廚"
    ],
    [
        "Circadian rhythm",
        "循環節律"
    ],
    [
        "circular economy",
        "循環經濟"
    ],
    [
        "Citizen",
        "公民"
    ],
    [
        "Climate",
        "氣候"
    ],
    [
        "Cloud",
        "雲端"
    ],
    [
        "communicate",
        "溝通"
    ],
    [
        "Communication",
        "溝通"
    ],
    [
        "compost",
        "堆肥"
    ],
    [
        "connect A with B",
        "將A與B連接"
    ],
    [
        "connection",
        "連接"
    ],
    [
        "consequently",
        "因此"
    ],
    [
        "conservation",
        "保育"
    ],
    [
        "consumption",
        "消費"
    ],
    [
        "contamination",
        "污染"
    ],
    [
        "coupon",
        "優惠券"
    ],
    [
        "credit card",
        "信用卡"
    ],
    [
        "Crime",
        "犯罪"
    ],
    [
        "Crime scene",
        "犯罪現場"
    ],
    [
        "Culture",
        "文化"
    ],
    [
        "customer",
        "顧客"
    ],
    [
        "Data",
        "數據"
    ],
    [
        "Deep sleep",
        "深度睡眠"
    ],
    [
        "degree",
        "程度；學位"
    ],
    [
        "Democracy",
        "民主"
    ],
    [
        "Den",
        "巢穴"
    ],
    [
        "Detection",
        "探測"
    ],
    [
        "Detection dog",
        "探測犬"
    ],
    [
        "Dialect",
        "方言"
    ],
    [
        "Digital",
        "數位"
    ],
    [
        "Diplomacy",
        "外交"
    ],
    [
        "disconnect",
        "斷開"
    ],
    [
        "discount",
        "折扣"
    ],
    [
        "disposable",
        "可丟棄的"
    ],
    [
        "disposal",
        "處理"
    ],
    [
        "distinguish",
        "區分"
    ],
    [
        "distinguished",
        "卓越的"
    ],
    [
        "Diurnal",
        "日行性"
    ],
    [
        "Diversity",
        "多樣性"
    ],
    [
        "Dog",
        "狗"
    ],
    [
        "Dream",
        "夢"
    ],
    [
        "eco-friendly",
        "環保的"
    ],
    [
        "ecological",
        "生態的"
    ],
    [
        "Economy",
        "經濟"
    ],
    [
        "ecosystem",
        "生態系統"
    ],
    [
        "educate",
        "教育"
    ],
    [
        "educated",
        "受過教育的"
    ],
    [
        "education",
        "教育"
    ],
    [
        "educational",
        "教育的"
    ],
    [
        "embrace",
        "擁抱"
    ],
    [
        "Environment",
        "環境"
    ],
    [
        "environmental impact",
        "環境影響"
    ],
    [
        "etc",
        "等等"
    ],
    [
        "Evidence",
        "證據"
    ],
    [
        "Exhibit",
        "展示"
    ],
    [
        "Export",
        "出口"
    ],
    [
        "extinguish",
        "熄滅"
    ],
    [
        "fiction",
        "小說；虛構作品"
    ],
    [
        "fire extinguisher",
        "滅火器"
    ],
    [
        "Footprint",
        "足跡"
    ],
    [
        "for instance",
        "例如"
    ],
    [
        "Forensic",
        "法醫的"
    ],
    [
        "Forensic science",
        "法醫科學"
    ],
    [
        "Foundation",
        "基礎"
    ],
    [
        "Freedom",
        "自由"
    ],
    [
        "Freedom of assembly",
        "集會自由"
    ],
    [
        "Freedom of choice",
        "選擇自由"
    ],
    [
        "Freedom of expression",
        "表達自由"
    ],
    [
        "Freedom of movement",
        "移動自由"
    ],
    [
        "Freedom of religion",
        "宗教自由"
    ],
    [
        "Freedom of speech",
        "言論自由"
    ],
    [
        "Freedom of the press",
        "報紙自由"
    ],
    [
        "Global Positioning System",
        "全球定位系統"
    ],
    [
        "global warming",
        "全球暖化"
    ],
    [
        "Globalization",
        "全球化"
    ],
    [
        "globe",
        "球體；地球儀"
    ],
    [
        "govern",
        "統治"
    ],
    [
        "government",
        "政府"
    ],
    [
        "green",
        "綠色的"
    ],
    [
        "greenhouse gas",
        "溫室氣體"
    ],
    [
        "habitat",
        "棲息地"
    ],
    [
        "Handler",
        "牽引者"
    ],
    [
        "Hardware",
        "硬體"
    ],
    [
        "hazardous",
        "有害的"
    ],
    [
        "hence",
        "因此"
    ],
    [
        "Heritage",
        "遺產"
    ],
    [
        "Hibernation",
        "冬眠"
    ],
    [
        "History",
        "歷史"
    ],
    [
        "hug",
        "擁抱"
    ],
    [
        "Iconic",
        "標誌性的"
    ],
    [
        "imagination",
        "想像力"
    ],
    [
        "imagine",
        "想像"
    ],
    [
        "Immigrant",
        "移民"
    ],
    [
        "Immigration",
        "移民"
    ],
    [
        "Immigration law",
        "移民法"
    ],
    [
        "Immigration policy",
        "移民政策"
    ],
    [
        "Import",
        "進口"
    ],
    [
        "in addition",
        "另外"
    ],
    [
        "in fact",
        "事實上"
    ],
    [
        "in practice",
        "實際上"
    ],
    [
        "in reality",
        "實際上"
    ],
    [
        "in truth",
        "事實上"
    ],
    [
        "Inauguration",
        "揭幕"
    ],
    [
        "incineration",
        "焚燒"
    ],
    [
        "inform sb of sth",
        "通知某人某事"
    ],
    [
        "information",
        "資訊"
    ],
    [
        "information desk",
        "服務台"
    ],
    [
        "Innovation",
        "創新"
    ],
    [
        "Insomnia",
        "失眠"
    ],
    [
        "instant",
        "即時的"
    ],
    [
        "instead",
        "反而；改為"
    ],
    [
        "instead of",
        "代替…；而不是"
    ],
    [
        "international",
        "國際的"
    ],
    [
        "Internet",
        "互聯網"
    ],
    [
        "invention",
        "發明"
    ],
    [
        "inventory",
        "庫存"
    ],
    [
        "Investigation",
        "調查"
    ],
    [
        "K-9",
        "警犬"
    ],
    [
        "K9 unit",
        "警犬隊"
    ],
    [
        "karaoke",
        "卡拉OK"
    ],
    [
        "ketchup",
        "番茄醬"
    ],
    [
        "landfill",
        "垃圾填埋場"
    ],
    [
        "Landmark",
        "地標"
    ],
    [
        "Language",
        "語言"
    ],
    [
        "Liberation",
        "解放"
    ],
    [
        "Liberty",
        "自由"
    ],
    [
        "Light exposure",
        "光照"
    ],
    [
        "litter",
        "垃圾"
    ],
    [
        "loyalty card",
        "會員卡"
    ],
    [
        "Machine Learning",
        "機器學習"
    ],
    [
        "main idea",
        "主旨"
    ],
    [
        "major",
        "主要的；主修"
    ],
    [
        "major in English",
        "主修英文"
    ],
    [
        "majority",
        "多數"
    ],
    [
        "marine pollution",
        "海洋污染"
    ],
    [
        "media",
        "媒體（複數）"
    ],
    [
        "medium",
        "媒介"
    ],
    [
        "Melatonin",
        "褪黑激素"
    ],
    [
        "Migration",
        "遷徙"
    ],
    [
        "Monument",
        "紀念碑"
    ],
    [
        "Nap",
        "小睡"
    ],
    [
        "Narcolepsy",
        "嗜睡症"
    ],
    [
        "National",
        "國家"
    ],
    [
        "Negotiation",
        "談判"
    ],
    [
        "Network",
        "網路"
    ],
    [
        "Nocturnal",
        "夜行性"
    ],
    [
        "Nose",
        "鼻子"
    ],
    [
        "Nose work",
        "嗅覺工作"
    ],
    [
        "novel",
        "小說"
    ],
    [
        "novelist",
        "小說家"
    ],
    [
        "Obedience",
        "順從"
    ],
    [
        "one-third of",
        "三分之一"
    ],
    [
        "outstanding",
        "傑出的"
    ],
    [
        "overuse",
        "過度使用"
    ],
    [
        "Partnership",
        "合作夥伴關係"
    ],
    [
        "Patriot",
        "愛國者"
    ],
    [
        "Paw",
        "爪子"
    ],
    [
        "Paw print",
        "爪印"
    ],
    [
        "Pedestal",
        "底座"
    ],
    [
        "percent",
        "百分之"
    ],
    [
        "percentage",
        "百分比"
    ],
    [
        "plastic",
        "塑膠"
    ],
    [
        "plastic waste",
        "塑膠廢棄物"
    ],
    [
        "plus",
        "加上"
    ],
    [
        "Police",
        "警察"
    ],
    [
        "Police dog",
        "警犬"
    ],
    [
        "pollution",
        "污染"
    ],
    [
        "pop a question",
        "求婚"
    ],
    [
        "pop music",
        "流行音樂"
    ],
    [
        "population",
        "人口"
    ],
    [
        "Predator",
        "捕食者"
    ],
    [
        "Preservation",
        "保存"
    ],
    [
        "Prey",
        "獵物"
    ],
    [
        "price tag",
        "價格標籤"
    ],
    [
        "product",
        "商品"
    ],
    [
        "propose",
        "提議"
    ],
    [
        "put out",
        "熄滅"
    ],
    [
        "rare",
        "稀有的"
    ],
    [
        "rarely",
        "很少"
    ],
    [
        "receipt",
        "收據"
    ],
    [
        "recycle",
        "回收"
    ],
    [
        "recycling",
        "回收"
    ],
    [
        "reduce",
        "減少"
    ],
    [
        "REM sleep",
        "快速眼動睡眠"
    ],
    [
        "renewable",
        "可再生的"
    ],
    [
        "Renewable Energy",
        "可再生能源"
    ],
    [
        "repurpose",
        "重新利用"
    ],
    [
        "Rescue",
        "救援"
    ],
    [
        "research",
        "研究"
    ],
    [
        "researcher",
        "研究者"
    ],
    [
        "resource",
        "資源"
    ],
    [
        "resourceful",
        "足智多謀的"
    ],
    [
        "Rest",
        "休息"
    ],
    [
        "Restlessness",
        "焦躁"
    ],
    [
        "Robotics",
        "機器人"
    ],
    [
        "Routine",
        "日常"
    ],
    [
        "Scent",
        "氣味"
    ],
    [
        "Scent detection",
        "嗅覺檢測"
    ],
    [
        "Scent trail",
        "嗅線"
    ],
    [
        "sci-fi movie",
        "科幻電影"
    ],
    [
        "science fiction",
        "科幻小說"
    ],
    [
        "Search",
        "搜索"
    ],
    [
        "Seasonal",
        "季節性的"
    ],
    [
        "shopping cart",
        "購物車"
    ],
    [
        "single-use",
        "一次性"
    ],
    [
        "Sleep",
        "睡眠"
    ],
    [
        "Sleep apnea",
        "睡眠呼吸暫停症"
    ],
    [
        "Sleep architecture",
        "睡眠結構"
    ],
    [
        "Sleep cycle",
        "睡眠週期"
    ],
    [
        "Sleep deprivation",
        "睡眠剝奪"
    ],
    [
        "Sleep disorders",
        "睡眠障礙"
    ],
    [
        "Sleep duration",
        "睡眠時長"
    ],
    [
        "Sleep fragmentation",
        "睡眠碎片化"
    ],
    [
        "Sleep hygiene",
        "睡眠衛生"
    ],
    [
        "Sleep latency",
        "入睡潛伏期"
    ],
    [
        "Sleep onset",
        "入睡"
    ],
    [
        "Sleep quality",
        "睡眠品質"
    ],
    [
        "Sleep schedule",
        "睡眠排程"
    ],
    [
        "Slumber",
        "沉睡"
    ],
    [
        "Smartphone",
        "智慧手機"
    ],
    [
        "snack",
        "小吃"
    ],
    [
        "Sniff",
        "嗅探"
    ],
    [
        "Software",
        "軟體"
    ],
    [
        "stand out",
        "突出"
    ],
    [
        "Statue",
        "雕像"
    ],
    [
        "store clerk",
        "店員"
    ],
    [
        "storefront",
        "店面"
    ],
    [
        "Suspect",
        "嫌疑人"
    ],
    [
        "Sustainability",
        "可持續發展"
    ],
    [
        "sustainable",
        "可持續的"
    ],
    [
        "Symbol",
        "象徵"
    ],
    [
        "Tariff",
        "關稅"
    ],
    [
        "Technology",
        "科技"
    ],
    [
        "therefore",
        "因此"
    ],
    [
        "thus",
        "因此"
    ],
    [
        "to some degree",
        "在某種程度上"
    ],
    [
        "Torpor",
        "低代謝"
    ],
    [
        "Tourist",
        "旅客"
    ],
    [
        "toxic",
        "毒性的"
    ],
    [
        "Track",
        "足跡"
    ],
    [
        "Tracking dog",
        "追蹤犬"
    ],
    [
        "Trade",
        "貿易"
    ],
    [
        "Trail",
        "追蹤線"
    ],
    [
        "Training",
        "訓練"
    ],
    [
        "transfer",
        "轉移；轉學"
    ],
    [
        "transformer",
        "變壓器"
    ],
    [
        "translate",
        "翻譯"
    ],
    [
        "Translation",
        "翻譯"
    ],
    [
        "Treaty",
        "條約"
    ],
    [
        "Tribute",
        "敬意"
    ],
    [
        "tsunami",
        "海嘯"
    ],
    [
        "upcycle",
        "升級再利用"
    ],
    [
        "Visitor",
        "參觀者"
    ],
    [
        "Wakeful",
        "醒著"
    ],
    [
        "warn",
        "警告"
    ],
    [
        "waste",
        "廢棄物"
    ],
    [
        "waste management",
        "廢棄物管理"
    ],
    [
        "what's more",
        "更何況"
    ],
    [
        "wildlife",
        "野生動物"
    ],
    [
        "zero waste",
        "零廢棄"
    ]
],
  "B2": [
    [
        "activism",
        "行動主義"
    ],
    [
        "advocacy",
        "倡導"
    ],
    [
        "air traffic control",
        "空中交通管制"
    ],
    [
        "airplane",
        "飛機"
    ],
    [
        "airplane mode",
        "飛行模式"
    ],
    [
        "aisle",
        "走道"
    ],
    [
        "Alchemy",
        "炼金術"
    ],
    [
        "Ambition",
        "雄心"
    ],
    [
        "animation",
        "動畫"
    ],
    [
        "appetizer",
        "前菜"
    ],
    [
        "aptitude",
        "才能"
    ],
    [
        "arrival",
        "抵達"
    ],
    [
        "artificial intelligence",
        "人工智慧"
    ],
    [
        "audience",
        "觀眾"
    ],
    [
        "autism",
        "自閉症"
    ],
    [
        "Ban-doh",
        "板凍"
    ],
    [
        "Birthmark",
        "斑點"
    ],
    [
        "blockchain",
        "區塊鏈"
    ],
    [
        "braised",
        "紅燒"
    ],
    [
        "brand",
        "品牌"
    ],
    [
        "breakthrough",
        "突破"
    ],
    [
        "caregiver",
        "照顧者"
    ],
    [
        "challenge",
        "挑戰"
    ],
    [
        "champion",
        "冠軍"
    ],
    [
        "character",
        "角色"
    ],
    [
        "co-pilot",
        "副飛行員"
    ],
    [
        "coach",
        "教練"
    ],
    [
        "cockpit",
        "機艙"
    ],
    [
        "collaboration",
        "合作"
    ],
    [
        "communication",
        "溝通"
    ],
    [
        "confidence",
        "信心"
    ],
    [
        "Consequence",
        "後果"
    ],
    [
        "courage",
        "勇氣"
    ],
    [
        "creativity",
        "創造力"
    ],
    [
        "crowdsource",
        "眾包"
    ],
    [
        "crunchy",
        "酥脆的"
    ],
    [
        "culinary",
        "烹飪的"
    ],
    [
        "dedication",
        "奉獻"
    ],
    [
        "defeat",
        "失敗"
    ],
    [
        "departure",
        "出發"
    ],
    [
        "determination",
        "決心"
    ],
    [
        "diagnosis",
        "診斷"
    ],
    [
        "digitalization",
        "數位化"
    ],
    [
        "Dilemma",
        "兩難"
    ],
    [
        "discipline",
        "紀律"
    ],
    [
        "discrimination",
        "歧視"
    ],
    [
        "disrupt",
        "顛覆"
    ],
    [
        "dream",
        "夢想"
    ],
    [
        "ecosystem",
        "生態系統"
    ],
    [
        "education",
        "教育"
    ],
    [
        "empathy",
        "同理心"
    ],
    [
        "empowerment",
        "賦權"
    ],
    [
        "entrepreneurship",
        "創業精神"
    ],
    [
        "environment",
        "環境"
    ],
    [
        "Epitome",
        "典型"
    ],
    [
        "equality",
        "平等"
    ],
    [
        "Experiment",
        "實驗"
    ],
    [
        "family",
        "家庭"
    ],
    [
        "flavor",
        "風味"
    ],
    [
        "Flaw",
        "缺陷"
    ],
    [
        "flight",
        "航班"
    ],
    [
        "flight deck",
        "飛行甲板"
    ],
    [
        "focus",
        "專注"
    ],
    [
        "franchise",
        "特許經營"
    ],
    [
        "freedom",
        "自由"
    ],
    [
        "frequency",
        "頻率"
    ],
    [
        "gate",
        "登機門"
    ],
    [
        "genetics",
        "遺傳學"
    ],
    [
        "goal",
        "目標"
    ],
    [
        "grit",
        "堅韌"
    ],
    [
        "Guilt",
        "罪疚"
    ],
    [
        "heritage",
        "文化遺產"
    ],
    [
        "iconic",
        "標誌性的"
    ],
    [
        "Ideal",
        "理想"
    ],
    [
        "imagination",
        "想像力"
    ],
    [
        "in-flight entertainment",
        "機上娛樂"
    ],
    [
        "inclusion",
        "包容"
    ],
    [
        "independence",
        "獨立"
    ],
    [
        "ingredients",
        "食材"
    ],
    [
        "injustice",
        "不公"
    ],
    [
        "innovation",
        "創新"
    ],
    [
        "inspiration",
        "靈感"
    ],
    [
        "intervention",
        "干預"
    ],
    [
        "legacy",
        "遺產"
    ],
    [
        "literacy",
        "識字能力"
    ],
    [
        "marinated",
        "醃製"
    ],
    [
        "mental toughness",
        "心理韌性"
    ],
    [
        "mentorship",
        "指導"
    ],
    [
        "merchandise",
        "商品"
    ],
    [
        "Morality",
        "道德"
    ],
    [
        "motivation",
        "動力"
    ],
    [
        "nanotechnology",
        "奈米技術"
    ],
    [
        "neurodiversity",
        "神經多樣性"
    ],
    [
        "night market",
        "夜市"
    ],
    [
        "Obsession",
        "痴迷"
    ],
    [
        "oppression",
        "壓迫"
    ],
    [
        "overcome",
        "克服"
    ],
    [
        "paradigm",
        "範式"
    ],
    [
        "Paradox",
        "悖論"
    ],
    [
        "parents",
        "父母"
    ],
    [
        "passion",
        "熱情"
    ],
    [
        "Perfection",
        "完美"
    ],
    [
        "perseverance",
        "毅力"
    ],
    [
        "pilot",
        "飛行員"
    ],
    [
        "pitch",
        "簡報"
    ],
    [
        "potential",
        "潛力"
    ],
    [
        "prototype",
        "原型"
    ],
    [
        "radio",
        "無線電"
    ],
    [
        "recipe",
        "食譜"
    ],
    [
        "Redemption",
        "救贖"
    ],
    [
        "reform",
        "改革"
    ],
    [
        "Regret",
        "後悔"
    ],
    [
        "renewable energy",
        "再生能源"
    ],
    [
        "resilience",
        "韌性"
    ],
    [
        "rights",
        "權利"
    ],
    [
        "risk‑taking",
        "冒險精神"
    ],
    [
        "routine",
        "日常"
    ],
    [
        "Sacrifice",
        "牺牲"
    ],
    [
        "sauce",
        "醬汁"
    ],
    [
        "savory",
        "鹹味的"
    ],
    [
        "scholarship",
        "獎學金"
    ],
    [
        "seat",
        "座位"
    ],
    [
        "seat belt",
        "安全帶"
    ],
    [
        "self-advocacy",
        "自我倡導"
    ],
    [
        "self-awareness",
        "自我覺察"
    ],
    [
        "self-esteem",
        "自尊"
    ],
    [
        "siblings",
        "兄弟姐妹"
    ],
    [
        "silent mode",
        "靜音模式"
    ],
    [
        "skill",
        "技能"
    ],
    [
        "snack",
        "小吃"
    ],
    [
        "social skills",
        "社交技巧"
    ],
    [
        "solidarity",
        "團結"
    ],
    [
        "special needs",
        "特殊需求"
    ],
    [
        "spectrum",
        "譜系"
    ],
    [
        "spicy",
        "辣的"
    ],
    [
        "sportsmanship",
        "運動精神"
    ],
    [
        "startup",
        "新創公司"
    ],
    [
        "stewed",
        "燉煮"
    ],
    [
        "storyboard",
        "分鏡腳本"
    ],
    [
        "storytelling",
        "敘事"
    ],
    [
        "street food",
        "街頭小吃"
    ],
    [
        "support",
        "支援"
    ],
    [
        "sustainability",
        "永續性"
    ],
    [
        "synergy",
        "協同效應"
    ],
    [
        "Synthesis",
        "合成"
    ],
    [
        "talent",
        "天賦"
    ],
    [
        "teamwork",
        "團隊合作"
    ],
    [
        "tender",
        "嫩的"
    ],
    [
        "texture",
        "口感"
    ],
    [
        "theme park",
        "主題公園"
    ],
    [
        "therapy",
        "治療"
    ],
    [
        "think outside the box",
        "跳脫框架思考"
    ],
    [
        "tradition",
        "傳統"
    ],
    [
        "training",
        "訓練"
    ],
    [
        "Transgression",
        "過犯"
    ],
    [
        "Vanity",
        "虛榮"
    ],
    [
        "victory",
        "勝利"
    ],
    [
        "visionary",
        "有遠見的"
    ],
    [
        "voice",
        "聲音"
    ],
    [
        "window seat",
        "窗邊座位"
    ]
  ],
  "高2": [
    ["employ", "雇用"],
    ["employer", "雇主"],
    ["employee", "員工；受雇者"],
    ["employment", "工作；受雇"],
    ["corporation", "（大）公司；集團公司"],
    ["corporate", "（大）公司的"],
    ["suffer", "受苦"],
    ["terminal", "末期的；航廈；總站；起訖站"],
    ["illness", "疾病；生病"],
    ["ill", "生病的"],
    ["tremendously", "相當大地"],
    ["tremendous", "相當大的"],
    ["laughter", "笑；笑聲"],
    ["frighten", "使驚嚇"],
    ["fright", "驚嚇"],
    ["contact", "接觸；聯絡"],
    ["germ", "細菌"],
    ["warmth", "熱情；溫暖"],
    ["frail", "虛弱的"],
    ["prompt", "促使；立即的"],
    ["confine", "使離不開(床、輪椅等)；侷限；限定"],
    ["sparkle", "神采；閃耀"],
    ["hug", "擁抱"],
    ["drowsy", "昏昏欲睡的"],
    ["stretch", "伸出(手臂或腿)；伸展；拉長"],
["refuse", "拒絕（動詞）"],
    ["refusal", "拒絕（名詞）"],
    ["hesitate", "猶豫（動詞）"],
    ["hesitation", "猶豫（名詞）"],
    ["pass on...to...", "將……傳給、轉交給……"],
    ["cheer up", "使……振奮、高興"],
    ["turn down", "拒絕（片語動詞）"],
    ["be about to", "即將；正要"],
    ["after all", "畢竟"],
    ["pass away", "過世"],
    ["make a difference", "有所影響"]
  ]
};

// ===== KK 音標（僅 JUL 目前有，其餘為空）=====
const KK_BY_UNIT = {
  "05": {},
  "05-ext": {},
  "06": {},
  "06-ext": {},
  "07": {},
  "08": {},
  "09": {},
  "10": {},
  "B1": {},
  "B2": {},
  "11": {},
  "11-ext": {},
  "SEP": {
    "chat": "[tʃæt]",
    "colorful": "[ˈkʌlərfəl]",
    "privacy": "[ˈpraɪvəsi]",
    "logic": "[ˈlɑdʒɪk]",
    "endless": "[ˈɛndlɪs]",
    "playful": "[ˈplefəl]",
    "sentimental": "[ˌsɛntəˈmɛntl]",
    "artificial": "[ˌɑrtəˈfɪʃəl]",
    "decay": "[dɪˈke]",
    "donate": "[ˈdoˌnet]",
    "adoption": "[əˈdɑpʃən]",
    "website": "[ˈwɛbˌsaɪt]",
    "accessibility": "[ækˌsɛsəˈbɪləti]",
    "specialize": "[ˈspɛʃəˌlaɪz]",
    "sensor": "[ˈsɛnsɚ]",
    "contagious": "[kənˈtedʒəs]",
    "consultation": "[ˌkɑnsəlˈteʃən]",
    "fraction": "[ˈfrækʃən]",
    "deadly": "[ˈdɛdli]",
    "affordable": "[əˈfɔrdəbəl]",
    "landmark": "[ˈlændˌmɑrk]",
    "grab": "[ɡræb]",
    "tourist": "[ˈtʊrɪst]",
    "tourism": "[ˈtʊrˌɪzəm]",
    "involve": "[ɪnˈvɑlv]",
    "clip": "[klɪp]",
    "spectrum": "[ˈspɛktrəm]",
    "comedian": "[kəˈmidɪən]",
    "rhythm": "[ˈrɪðəm]",
    "ballet": "[bæˈle]",
    "courageous": "[kəˈredʒəs]",
    "popularity": "[ˌpɑpjəˈlærəti]",
    "signature": "[ˈsɪɡnətʃɚ]",
    "remarkable": "[rɪˈmɑrkəbəl]",
    "ethical": "[ˈɛθɪkəl]",
    "scheme": "[skim]",
    "consumer": "[kənˈsumɚ]",
    "incentive": "[ɪnˈsɛntɪv]",
    "illegally": "[ɪˈliɡəli]",
    "expertise": "[ˌɛkspɚˈtiz]",
    "betray": "[bɪˈtre]",
    "lawsuit": "[ˈlɔˌsut]",
    "unexpected": "[ˌʌnɪkˈspɛktɪd]",
    "ragged": "[ˈræɡɪd]",
    "librarian": "[laɪˈbrɛriən]",
    "backyard": "[ˈbækˌjɑrd]",
    "labor": "[ˈlebɚ]",
    "encounter": "[ɛnˈkaʊntɚ]",
    "assignment": "[əˈsaɪnmənt]",
    "concept": "[ˈkɑnˌsɛpt]",
    "organize": "[ˈɔrɡəˌnaɪz]",
    "creative": "[kriˈetɪv]",
    "harmful": "[ˈhɑrmfəl]",
    "dread": "[drɛd]",
    "strengthen": "[ˈstrɛŋkθən]",
    "motivate": "[ˈmotəˌvet]",
    "neutral": "[ˈnutrəl]",
    "motive": "[ˈmotɪv]",
    "illusion": "[ɪˈluʒən]",
    "widespread": "[ˈwaɪdˈsprɛd]",
    "prevail": "[prɪˈvel]",
    "legitimate": "[ləˈdʒɪtəmɪt]",
    "deliberate": "[dɪˈlɪbərɪt]",
    "recommendation": "[ˌrɛkəmənˈdeʃən]",
    "recreation": "[ˌrɛkriˈeʃən]",
    "estimate": "[ˈɛstəˌmet]",
    "noncontact": "[ˌnɑnˈkɑntækt]",
    "offensive": "[əˈfɛnsɪv]",
    "oppose": "[əˈpoz]",
    "defensive": "[dɪˈfɛnsɪv]",
    "poetic": "[poˈɛtɪk]",
    "flatter": "[ˈflætɚ]",
    "blush": "[blʌʃ]",
    "prompt": "[prɑmpt]",
    "reference": "[ˈrɛfərəns]",
    "genuine": "[ˈdʒɛnjuɪn]",
    "evident": "[ˈɛvədənt]",
    "risky": "[ˈrɪski]",
    "noticeable": "[ˈnotɪsəbəl]",
    "irony": "[ˈaɪrəni]",
    "prospect": "[ˈprɑsˌpɛkt]",
    "comprise": "[kəmˈpraɪz]",
    "missionary": "[ˈmɪʃəˌnɛri]",
    "assert": "[əˈsɝt]",
    "grant": "[ɡrænt]",
    "strategic": "[strəˈtidʒɪk]",
    "honor": "[ˈɑnɚ]",
    "contribution": "[ˌkɑntrəˈbjuʃən]",
    "costume": "[ˈkɑsˌtum]",
    "gratitude": "[ˈɡrætəˌtud]",
    "award": "[əˈwɔrd]",
    "elect": "[ɪˈlɛkt]",
    "overlook": "[ˌovɚˈlʊk]",
    "gorgeous": "[ˈɡɔrdʒəs]",
    "beloved": "[bɪˈlʌvɪd]",
    "copper": "[ˈkɑpɚ]",
    "wildlife": "[ˈwaɪldˌlaɪf]",
    "ferry": "[ˈfɛri]",
    "resident": "[ˈrɛzədənt]",
    "facial": "[ˈfeʃəl]"
  },
  "NOV1": {
    "council": "[ˈkaʊnsəl]",
    "campaign": "[kæmˈpen]",
    "frown": "[fraʊn]",
    "submit": "[səbˈmɪt]",
    "ballot": "[ˈbælət]",
    "competitive": "[kəmˈpɛtətɪv]",
    "gear": "[ɡɪr]",
    "disclose": "[dɪsˈkloz]",
    "paw": "[pɔ]",
    "passport": "[ˈpæsˌpɔrt]",
    "information": "[ˌɪnfɚˈmeʃən]",
    "expansion": "[ɪkˈspænʃən]",
    "cherish": "[ˈtʃɛrɪʃ]",
    "reward": "[rɪˈwɔrd]",
    "millionaire": "[ˌmɪljəˈnɛr]",
    "inherit": "[ɪnˈhɛrɪt]",
    "financial": "[fəˈnænʃəl]",
    "moderate": "[ˈmɑdərɪt]",
    "acquire": "[əˈkwaɪr]",
    "consistency": "[kənˈsɪstənsi]",
    "invest": "[ɪnˈvɛst]",
    "distinctive": "[dɪˈstɪŋktɪv]",
    "portable": "[ˈpɔrtəbəl]",
    "mental": "[ˈmɛntl]",
    "strategy": "[ˈstrætədʒi]",
    "recall": "[rɪˈkɔl]",
    "leisure": "[ˈliʒɚ]",
    "reunion": "[ˌriˈjunjən]",
    "legally": "[ˈliɡəli]",
    "biological": "[ˌbaɪəˈlɑdʒɪkəl]",
    "trauma": "[ˈtrɔmə]",
    "grieve": "[ɡriv]",
    "alienate": "[ˈeljəˌnet]",
    "resort": "[rɪˈzɔrt]",
    "kidnap": "[ˈkɪdˌnæp]",
    "vulnerable": "[ˈvʌlnərəbəl]",
    "fame": "[fem]",
    "compulsory": "[kəmˈpʌlsəri]",
    "solo": "[ˈsolo]",
    "content": "[ˈkɑnˌtɛnt]",
    "entitle": "[ɛnˈtaɪtl]",
    "thrill": "[θrɪl]",
    "gathering": "[ˈɡæðərɪŋ]",
    "launch": "[lɔntʃ]",
    "inspire": "[ɪnˈspaɪr]",
    "shiny": "[ˈʃaɪni]",
    "social media": "[ˈsoʃəl ˈmidiə]"
  },
  "NOV2": {
    "modern": "[ˈmɑdɚn]",
    "authentic": "[ɔˈθɛntɪk]",
    "era": "[ˈɪrə]",
    "distinction": "[dɪˈstɪŋkʃən]",
    "metropolitan": "[ˌmɛtrəˈpɑlətən]",
    "aquarium": "[əˈkwɛriəm]",
    "attraction": "[əˈtrækʃən]",
    "gulf": "[ɡʌlf]",
    "pier": "[pɪr]",
    "grill": "[ɡrɪl]",
    "stargaze": "[ˈstɑrˌɡez]",
    "ample": "[ˈæmpəl]",
    "adolescent": "[ˌædlˈɛsənt]",
    "harass": "[həˈræs]",
    "manipulate": "[məˈnɪpjəˌlet]",
    "vendor": "[ˈvɛndɚ]",
    "predator": "[ˈprɛdətɚ]",
    "prey": "[pre]",
    "cautious": "[ˈkɔʃəs]",
    "awake": "[əˈwek]",
    "concentrate": "[ˈkɑnsənˌtret]",
    "contribute": "[kənˈtrɪbjut]",
    "decrease": "[dɪˈkris]",
    "semester": "[səˈmɛstɚ]",
    "stare": "[stɛr]",
    "barely": "[ˈbɛrli]",
    "situation": "[ˌsɪtʃuˈeʃən]",
    "overhead": "[ˈovɚˌhɛd]",
    "pigment": "[ˈpɪɡmənt]",
    "overwhelm": "[ˌovɚˈwɛlm]",
    "facilitate": "[fəˈsɪləˌtet]",
    "generate": "[ˈdʒɛnəˌret]",
    "inevitable": "[ɪnˈɛvɪtəbəl]",
    "shed": "[ʃɛd]",
    "merge": "[mɝdʒ]",
    "adverse": "[ædˈvɝs]",
    "modest": "[ˈmɑdɪst]",
    "circumstance": "[ˈsɝkəmˌstæns]",
    "resilient": "[rɪˈzɪljənt]",
    "counter": "[ˈkaʊntɚ]",
    "compliment": "[ˈkɑmpləmənt]",
    "fluffy": "[ˈflʌfi]",
    "traveler": "[ˈtrævələ]",
    "mission": "[ˈmɪʃən]",
    "passenger": "[ˈpæsəndʒɚ]",
    "presence": "[ˈprɛzəns]",
    "tense": "[tɛns]"
  },
  "12": {
    "anxiety": "[æŋˈzaɪətɪ]",
    "magnificent": "[mæɡˈnɪfəsənt]",
    "discipline": "[ˈdɪsəplɪn]",
    "dismiss": "[dɪsˈmɪs]",
    "resemble": "[rɪˈzɛmbḷ]",
    "protest": "[prəˈtɛst]",
    "drift": "[drɪft]",
    "transportation": "[ˌtrænspɚˈteʃən]",
    "recovery": "[rɪˈkʌvərɪ]",
    "terror": "[ˈtɛrɚ]",
    "modest": "[ˈmɑdɪst]",
    "peculiar": "[pɪˈkjuljɚ]",
    "reputation": "[ˌrɛpjəˈteʃən]",
    "absolute": "[ˈæbsəˌlut]",
    "outcome": "[ˈaʊtˌkʌm]",
    "withdraw": "[wɪðˈdrɔ]",
    "monument": "[ˈmɑnjəmənt]",
    "artistic": "[ɑrˈtɪstɪk]",
    "await": "[əˈwet]",
    "convey": "[kənˈve]",
    "grind": "[ɡraɪnd]",
    "exhibit": "[ɪɡˈzɪbɪt]",
    "grateful": "[ˈɡretfəl]",
    "grace": "[ɡres]",
    "alert": "[əˈlɝt]",
    "dispute": "[dɪˈspjut]",
    "transform": "[trænsˈfɔrm]",
    "maturity": "[məˈtʃʊrətɪ]",
    "neglect": "[nɪˈɡlɛkt]",
    "split": "[splɪt]",
    "accuracy": "[ˈækjərəsi]",
    "endure": "[ɪnˈd(j)ʊr]",
    "reunion": "[riˈjunjən]",
    "romance": "[roˈmæns]",
    "tremble": "[ˈtrɛmbḷ]",
    "yawn": "[jɔn]",
    "workout": "[ˈwɝkˌaʊt]",
    "noble": "[ˈnobḷ]"
  },
  "12-ext": {
    "splendid": "[ˈsplɛndɪd]",
    "modesty": "[ˈmɑdɪstɪ]",
    "absolutely": "[ˈæbsəˌlutlɪ]",
    "gratitude": "[ˈɡrætəˌt(j)ud]",
    "ungrateful": "[ʌnˈɡretfəl]",
    "graceful": "[ˈɡresfəl]",
    "gracious": "[ˈɡreʃəs]",
    "anxious": "[ˈæŋkʃəs]",
    "apprehension": "[ˌæprɪˈhɛnʃən]",
    "calmness": "[ˈkɑmnəs]",
    "magnify": "[ˈmæɡnəˌfaɪ]",
    "grand": "[ɡrænd]",
    "splendor": "[ˈsplɛndɚ]",
    "disciplined": "[ˈdɪsəplɪnd]",
    "disciplinary": "[ˈdɪsəplɪnˌɛrɪ]",
    "resemblance": "[rɪˈzɛmbləns]",
    "float": "[flot]",
    "wander": "[ˈwɑndɚ]",
    "transport": "[ˈtrænspɔrt]",
    "recover": "[rɪˈkʌvɚ]",
    "retrieval": "[rɪˈtrivḷ]",
    "terrible": "[ˈtɛrəbḷ]",
    "terrorist": "[ˈtɛrərɪst]",
    "terrorism": "[ˈtɛrəˌrɪzəm]",
    "terrify": "[ˈtɛrəˌfaɪ]",
    "humble": "[ˈhʌmbḷ]",
    "proud": "[praʊd]",
    "arrogant": "[ˈærəɡənt]",
    "odd": "[ɑd]",
    "unusual": "[ʌnˈjuʒʊəl]",
    "weird": "[wɪrd]",
    "repute": "[rɪˈpjut]",
    "withdrawal": "[wɪðˈdrɔəl]",
    "monumental": "[ˌmɑnjəˈmɛntl]",
    "memorial": "[məˈmɔrɪəl]",
    "artist": "[ˈɑrtɪst]",
    "exhibition": "[ˌɛksəˈbɪʃən]",
    "disgrace": "[dɪsˈɡres]",
    "elegant": "[ˈɛləɡənt]",
    "amicable": "[ˈæmɪkəbḷ]",
    "transformation": "[ˌtrænsfɚˈmeʃən]",
    "mature": "[məˈtʃʊr]",
    "premature": "[ˌpriməˈtʃʊr]",
    "immature": "[ˌɪməˈtʃʊr]",
    "neglectful": "[nɪˈɡlɛktfəl]",
    "negligent": "[ˈnɛɡlədʒənt]",
    "overlook": "[ˌovɚˈlʊk]",
    "ignore": "[ɪɡˈnɔr]",
    "accurate": "[ˈækjərət]",
    "precision": "[prɪˈsɪʒən]",
    "exactness": "[ɪɡˈzæktnɪs]",
    "statistics": "[stəˈtɪstɪks]",
    "endurance": "[ɪnˈd(j)ʊrəns]",
    "enduring": "[ɪnˈd(j)ʊrɪŋ]",
    "endurable": "[ɪnˈd(j)ʊrəbḷ]",
    "stand": "[stænd]",
    "tolerate": "[ˈtɑləˌret]",
    "bear": "[bɛr]",
    "quest": "[kwɛst]",
    "union": "[ˈjunjən]",
    "shiver": "[ˈʃɪvɚ]",
    "quiver": "[ˈkwɪvɚ]",
    "yarn": "[jɑrn]",
    "upright": "[ˈʌpˌraɪt]",
    "virtuous": "[ˈvɝtʃʊəs]",
    "aristocratic": "[əˌrɪstəˈkrætɪk]"
  },
  "13": {
    "privilege": "[ˈprɪvəlɪdʒ]",
    "legend": "[ˈlɛdʒənd]",
    "sketch": "[skɛtʃ]",
    "namely": "[ˈnemlɪ]",
    "humanity": "[hjuˈmænətɪ]",
    "sacrifice": "[ˈsækrəˌfaɪs]",
    "depression": "[dɪˈprɛʃən]",
    "loyal": "[ˈlɔɪəl]",
    "interfere": "[ˌɪntɚˈfɪr]",
    "submarine": "[ˈsʌbməˌrin]",
    "abstract": "[ˈæbstrækt]",
    "landscape": "[ˈlændˌskep]",
    "context": "[ˈkɑntɛkst]",
    "pioneer": "[ˌpaɪəˈnɪr]",
    "access": "[ˈæksɛs]",
    "fulfill": "[fʊlˈfɪl]",
    "exhaust": "[ɪɡˈzɔst]",
    "rebel": "[ˈrɛbḷ]",
    "discourage": "[dɪsˈkɝɪdʒ]",
    "vessel": "[ˈvɛsḷ]",
    "mysterious": "[mɪsˈtɪrɪəs]",
    "divine": "[dəˈvaɪn]",
    "luxury": "[ˈlʌkʃərɪ]",
    "stem": "[stɛm]",
    "earphone": "[ˈɪrˌfon]",
    "choke": "[tʃok]",
    "chew": "[tʃu]",
    "hesitation": "[ˌhɛzəˈteʃən]",
    "lifeguard": "[ˈlaɪfˌɡɑrd]",
    "timetable": "[ˈtaɪmˌtebḷ]",
    "summarize": "[ˈsʌməˌraɪz]",
    "robber": "[ˈrɑbɚ]"
  },
  "13-ext": {
    "privileged": "[ˈprɪvəlɪdʒd]",
    "draft": "[dræft]",
    "loyalty": "[ˈlɔɪəltɪ]",
    "faithful": "[ˈfeθfəl]",
    "concrete": "[ˈkɑnkrit]",
    "scenery": "[ˈsinərɪ]",
    "evaluate": "[ɪˈvæljuˌet]",
    "evaluation": "[ɪˌvæljuˈeʃən]",
    "fulfillment": "[fʊlˈfɪlmənt]",
    "exhausted": "[ɪɡˈzɔstɪd]",
    "exhausting": "[ɪɡˈzɔstɪŋ]",
    "exhaustion": "[ɪɡˈzɔstʃən]",
    "discouragement": "[dɪsˈkɝɪdʒmənt]",
    "luxurious": "[lʌɡˈʒʊrɪəs]",
    "honor": "[ˈɑnɚ]",
    "deputy": "[ˈdɛpjətɪ]",
    "lucky": "[ˈlʌkɪ]",
    "honored": "[ˈɑnɚd]",
    "legendary": "[ˈlɛdʒəndˌɛrɪ]",
    "myth": "[mɪθ]",
    "dwarf": "[dwɔrf]",
    "outline": "[ˈaʊtˌlaɪn]",
    "human": "[ˈhjumən]",
    "humane": "[hjuˈmen]",
    "humanist": "[ˈhjumənɪst]",
    "humanitarian": "[hjuˌmænəˈtɛrɪən]",
    "mankind": "[ˈmænˌkaɪnd]",
    "humans": "[ˈhjumənz]",
    "human being": "[ˈhjumən ˈbiɪŋ]",
    "inhuman": "[ɪnˈhjumən]",
    "martyr": "[ˈmɑrtɚ]",
    "depress": "[dɪˈprɛs]",
    "depressed": "[dɪˈprɛst]",
    "depressing": "[dɪˈprɛsɪŋ]",
    "sadness": "[ˈsædnəs]",
    "despair": "[dɪˈspɛr]",
    "recession": "[rɪˈsɛʃən]",
    "devoted": "[dɪˈvotɪd]",
    "devotion": "[dɪˈvoʃən]",
    "faithfulness": "[ˈfeθfəlnɪs]",
    "honest": "[ˈɑnɪst]",
    "interference": "[ˌɪntɚˈfɪrəns]",
    "marine": "[məˈrin]",
    "abstraction": "[æbˈstrækʃən]",
    "scene": "[sin]",
    "scenic": "[ˈsinɪk]",
    "forerunner": "[ˈfɔrˌrʌnɚ]",
    "initiate": "[ɪˈnɪʃɪˌet]",
    "accessible": "[ækˈsɛsəbḷ]",
    "accessibility": "[ækˌsɛsəˈbɪlətɪ]",
    "assess": "[əˈsɛs]",
    "appraise": "[əˈprez]",
    "assessment": "[əˈsɛsmənt]",
    "appraisal": "[əˈprezḷ]",
    "accomplish": "[əˈkɑmplɪʃ]",
    "accomplishment": "[əˈkɑmplɪʃmənt]",
    "achievement": "[əˈtʃivmənt]",
    "realization": "[ˌrɪələˈzeʃən]",
    "rebellion": "[rɪˈbɛljən]",
    "rebellious": "[rɪˈbɛljəs]",
    "encourage": "[ɪnˈkɝɪdʒ]",
    "encouragement": "[ɪnˈkɝɪdʒmənt]",
    "dismay": "[dɪsˈme]",
    "mystery": "[ˈmɪstərɪ]",
    "mystic": "[ˈmɪstɪk]",
    "mystical": "[ˈmɪstɪkḷ]",
    "mythical": "[ˈmɪθɪkḷ]",
    "heavenly": "[ˈhɛvənlɪ]",
    "extravagance": "[ɪkˈstrævəɡəns]",
    "extravagant": "[ɪkˈstrævəɡənt]",
    "lavish": "[ˈlævɪʃ]",
    "hamper": "[ˈhæmpɚ]",
    "headphones": "[ˈhɛdˌfonz]",
    "chitchat": "[ˈtʃɪtˌtʃæt]",
    "lifesaver": "[ˈlaɪfˌsevɚ]",
    "schedule": "[ˈskɛdʒul]",
    "rob": "[rɑb]",
    "robbery": "[ˈrɑbərɪ]",
    "thief": "[θif]",
    "burglar": "[ˈbɝɡlɚ]",
    "rubber": "[ˈrʌbɚ]"
  },
  "14": {
    "partial": "[ˈpɑrʃəl]",
    "disaster": "[dɪˈzæstɚ]",
    "defeat": "[dɪˈfit]",
    "stroke": "[strok]",
    "exaggerate": "[ɪɡˈzædʒəˌret]",
    "clarify": "[ˈklærəˌfaɪ]",
    "diplomat": "[ˈdɪpləˌmæt]",
    "embassy": "[ˈɛmbəsɪ]",
    "greeting": "[ˈɡritɪŋ]",
    "desperate": "[ˈdɛspərət]",
    "conservative": "[kənˈsɝvətɪv]",
    "mercy": "[ˈmɝsɪ]",
    "mineral": "[ˈmɪnərəl]",
    "respectable": "[rɪˈspɛktəbḷ]",
    "cherish": "[ˈtʃɛrɪʃ]",
    "full-time": "[ˌfʊlˈtaɪm]",
    "recreation": "[ˌrɛkriˈeʃən]",
    "blade": "[bled]",
    "moderate": "[ˈmɑdərɪt]",
    "delight": "[dɪˈlaɪt]",
    "contest": "[ˈkɑntɛst]",
    "polish": "[ˈpɑlɪʃ]",
    "craft": "[kræft]",
    "bounce": "[baʊns]",
    "foam": "[fom]",
    "negotiate": "[nɪˈɡoʃɪˌet]",
    "orbit": "[ˈɔrbɪt]",
    "spare": "[spɛr]",
    "barrier": "[ˈbærɪr]",
    "fantastic": "[fænˈtæstɪk]"
  },
  "14-ext": {
    "partially": "[ˈpɑrʃəlɪ]",
    "impartial": "[ɪmˈpɑrʃəl]",
    "respectful": "[rɪˈspɛktfəl]",
    "part-time": "[ˌpɑrtˈtaɪm]",
    "delighted": "[dɪˈlaɪtɪd]",
    "delightful": "[dɪˈlaɪtfəl]",
    "obstacle": "[ˈɑbstəkḷ]",
    "part": "[pɑrt]",
    "incomplete": "[ˌɪnkəmˈplit]",
    "limited": "[ˈlɪmətɪd]",
    "partly": "[ˈpɑrtlɪ]",
    "in part": "[ɪn ˈpɑrt]",
    "fair": "[fɛr]",
    "unbiased": "[ʌnˈbaɪəst]",
    "disastrous": "[dɪˈzæstrəs]",
    "catastrophe": "[kəˈtæstrəfɪ]",
    "beat": "[bit]",
    "sunstroke": "[ˈsʌnˌstrok]",
    "backstroke": "[ˈbækˌstrok]",
    "exaggeration": "[ɪɡˌzædʒəˈreʃən]",
    "overstate": "[ˌovɚˈstet]",
    "brag": "[bræɡ]",
    "boast": "[bost]",
    "clarification": "[ˌklærəfəˈkeʃən]",
    "explain": "[ɪkˈsplen]",
    "diplomatic": "[ˌdɪpləˈmætɪk]",
    "diplomacy": "[dɪˈploməsɪ]",
    "ambassador": "[æmˈbæsədɚ]",
    "consulate": "[ˈkɑnsḷɪt]",
    "greet": "[ɡrit]",
    "eager": "[ˈiɡɚ]",
    "conserve": "[kənˈsɝv]",
    "conservation": "[ˌkɑnsɚˈveʃən]",
    "reformer": "[rɪˈfɔrmɚ]",
    "merciful": "[ˈmɝsɪfəl]",
    "kindness": "[ˈkaɪndnɪs]",
    "sympathy": "[ˈsɪmpəθɪ]",
    "compassion": "[kəmˈpæʃən]",
    "merciless": "[ˈmɝsɪlɪs]",
    "cold-blooded": "[ˌkoldˈblʌdɪd]",
    "heartless": "[ˈhɑrtlɪs]",
    "mine": "[maɪn]",
    "miner": "[ˈmaɪnɚ]",
    "respect": "[rɪˈspɛkt]",
    "respectably": "[rɪˈspɛktəblɪ]",
    "respectfully": "[rɪˈspɛktfəlɪ]",
    "decent": "[ˈdisnt]",
    "treasure": "[ˈtrɛʒɚ]",
    "value": "[ˈvælju]",
    "recreational": "[ˌrɛkriˈeʃənl]",
    "pastime": "[ˈpæsˌtaɪm]",
    "excessive": "[ɪkˈsɛsɪv]",
    "pleasant": "[ˈplɛzənt]",
    "contestant": "[kənˈtɛstənt]",
    "shine": "[ʃaɪn]",
    "handicraft": "[ˈhændɪˌkræft]",
    "bubble": "[ˈbʌbḷ]",
    "negotiable": "[nɪˈɡoʃɪəbḷ]",
    "negotiation": "[nɪˌɡoʃɪˈeʃən]",
    "compromise": "[ˈkɑmprəˌmaɪz]",
    "hindrance": "[ˈhɪndrəns]",
    "fantasize": "[ˈfæntəˌsaɪz]"
  },
  "JUL": {
    "acceptance": "[ək.ˈsɛp.təns]",
    "accuse": "[əˈkjuːz]",
    "adventure": "[ædˈvɛnt͡ʃɚ]",
    "advertisement": "[ədˈvɜːtɪsmənt]",
    "agent": "[ˈeɪ.dʒənt]",
    "agreeable": "[əˈɡɹiːəbl]",
    "amuse": "[əˈmjuːz]",
    "appeal": "",
    "appreciation": "[əˌpɹiː.ʃiˈeɪ.ʃən]",
    "aspect": "[ˈæspɛkt]",
    "attach": "[əˈtætʃ]",
    "attract": "[əˈtɹækt]",
    "automatic": "",
    "batter": "[ˈbætə(ɹ)]",
    "blink": "[blɪŋk]",
    "bond": "[bɒnd]",
    "capable": "[ˈkeɪpəbl̩]",
    "cashier": "[kəˈʃɪə]",
    "categorize": "",
    "cavern": "[ˈkæv.ən]",
    "Celsius": "",
    "companion": "",
    "condense": "[kənˈdɛns]",
    "conservation": "[ˌkɑnsə(ɹ)ˈveɪʃən]",
    "convenience": "[kənˈviːnɪəns]",
    "critic": "[ˈkɹɪt.ɪk]",
    "critical": "",
    "criticize": "",
    "deceive": "[dɪˈsiːv]",
    "descent": "[dɪˈsɛnt]",
    "detain": "[dɪˈteɪn]",
    "devastation": "[ˌdɛ.vəˈsteɪ.ʃən]",
    "device": "[dəˈvaɪs]",
    "digital": "",
    "discouragement": "",
    "discriminate": "[dɪsˈkɹɪmɪneɪt]",
    "dismantle": "[dɪsˈmæntʰəɫ]",
    "distinction": "",
    "duration": "",
    "ecological": "[ˌiːkəˈlɒd͡ʒɪkl̩]",
    "economics": "[ˌikəˈnɑmɪks]",
    "envision": "",
    "exceed": "[ɪkˈsiːd]",
    "exhibit": "[ɛɡ-]",
    "exhibition": "[ɛksɪˈbɪʃən]",
    "exotic": "[ɪɡˈzɒtɪk]",
    "fold": "[fəʊld]",
    "formidable": "[fɔːˈmɪdəbəl]",
    "frustration": "[fɹʌsˈtɹeɪʃən]",
    "global": "[ˈɡləʊbəl]",
    "grapefruit": "[ˈɡɹeɪp.fɹuːt]",
    "greedy": "[ˈɡɹiːdi]",
    "historian": "[hɪˈstɔəɹɪən]",
    "identify": "[aɪˈdɛn.tɪ.faɪ]",
    "illuminate": "[ɪlˈl(j)uməneɪt]",
    "immense": "[ɪˈmɛns]",
    "impact": "",
    "injustice": "[ɪnˈdʒʌs.tɪs]",
    "intensify": "",
    "interactive": "",
    "interpret": "[ɪnˈtɜː.pɹɪt]",
    "journalism": "[ˈdʒɜːn(ə)lɪzəm]",
    "liberty": "",
    "memorial": "[məˈmoʊɹi.əl]",
    "miserable": "[ˈmɪz(ə)ɹəbəl]",
    "mislead": "[mɪsˈliːd]",
    "monster": "[ˈmɒnstə(ɹ)]",
    "mountainous": "",
    "opposition": "",
    "panic": "[ˈpænɪk]",
    "patience": "",
    "perspective": "[pɚˈspɛktɪv]",
    "pollute": "[pəˈljuːt]",
    "predict": "",
    "preservation": "[pɹɛ.zɝˈveɪ.ʃən]",
    "prioritize": "[pɹaɪˈɒɹətaɪz]",
    "realistic": "[ˌɹiːjəˈlɪstɪk]",
    "reed": "[ɹiːd]",
    "reflect": "",
    "release": "[ɹɪˈliːs]",
    "reliability": "",
    "repetitive": "",
    "revolution": "",
    "software": "[ˈsɑftˌwɛɹ]",
    "strive": "",
    "stubbornly": "",
    "studio": "",
    "sue": "",
    "superb": "[sjuːˈpɜːb]",
    "suspend": "[səˈspɛnd]",
    "tablet": "[ˈtæblət]",
    "timid": "[ˈtɪmɪd]",
    "tolerate": "[ˈtɒl.ə.ɹeɪt]",
    "tragic": "[ˈtɹædʒɪk]",
    "transportation": "[tɹænspɔːˈteɪʃən]",
    "tremble": "[ˈtɹɛmbl̩]",
    "trend": "[tɹɛnd]",
    "unrealistic": "",
    "viable": "[ˈvaɪəbəl]",
    "viewpoint": "[ˈvjuː.pɔɪnt]",
    "visual": "[ˈvɪʒuəl]",
    "volcano": "[vɒlˈkeɪnəʊ]",
    "witch": "[wɪtʃ]"
  },
  "高2": {},
};

const SENTENCES_BY_UNIT = {
  "05": [
    { s: "She decided to {blank} the position of CEO after a long career in finance.", blank: "occupy", base: "occupy", zh: "她在金融業工作多年後，決定出任執行長一職。" },
    { s: "Teaching is a noble {blank} that requires patience and dedication.", blank: "occupation", base: "occupation", zh: "教育是一項需要耐心與奉獻的高尚職業。" },
    { s: "He gave a clear {blank} for why the project was delayed.", blank: "explanation", base: "explanation", zh: "他對專案延誤的原因做了解釋。" },
    { s: "Please sign your {blank} in the top right corner of the form.", blank: "initial", base: "initial", zh: "請在表格右上角簽署您的姓名首字母。" },
    { s: "We {blank} thought the plan was risky, but it turned out to be successful.", blank: "initially", base: "initially", zh: "我們最初認為這個計畫風險很高，但結果證明它是成功的。" },
    { s: "Experts {blank} that the economy will recover by next year.", blank: "estimate", base: "estimate", zh: "專家估計經濟將在明年復甦。" },
    { s: "The company plans to {blank} its operations into the Asian market.", blank: "expand", base: "expand", zh: "公司計畫將業務擴展到亞洲市場。" },
    { s: "The {blank} of the highway reduced traffic congestion in the city.", blank: "expansion", base: "expansion", zh: "高速公路的擴建減少了城內的交通擁堵。" },
    { s: "Every action has a {blank}, so think before you act.", blank: "consequence", base: "consequence", zh: "每個行動都有後果，所以行動前要深思熟慮。" },
    { s: "The {blank} effect of the policy was a rise in unemployment.", blank: "consequent", base: "consequent", zh: "該政策帶來的必然結果是失業率上升。" },
    { s: "It rained heavily; {blank}, the outdoor event was canceled.", blank: "consequently", base: "consequently", zh: "雨下得很大，因此戶外活動被取消了。" },
    { s: "The evidence was strong enough to {blank} the jury of his guilt.", blank: "convince", base: "convince", zh: "證據充分到足以讓陪審團確信他有罪。" },
    { s: "I am {blank} that we will win the game if we keep playing hard.", blank: "convinced", base: "convinced", zh: "我確信只要我們繼續努力比賽，我們就會贏。" },
    { s: "The teacher used a diagram to {blank} the water cycle.", blank: "illustrate", base: "illustrate", zh: "老師用圖表來說明水循環。" },
    { s: "The book is full of colorful {blank}s that help children learn.", blank: "illustration", base: "illustration", zh: "這本書充滿了幫助兒童學習的彩色插圖。" },
    { s: "The {blank} of the house are quiet and peaceful.", blank: "surroundings", base: "surroundings", zh: "這所房子的周圍環境安靜而祥和。" },
    { s: "The new rules aim to {blank} all forms of discrimination.", blank: "eliminate", base: "eliminate", zh: "新規則旨在消除所有形式的歧視。" },
    { s: "Scientists are trying to find a {blank} for clean energy.", blank: "formula", base: "formula", zh: "科學家們正在尋找清潔能源的配方。" },
    { s: "The manual will {blank} you on how to operate the machine safely.", blank: "instruct", base: "instruct", zh: "手冊將指導你如何安全地操作機器。" },
    { s: "She hired a personal {blank} to help her improve her swimming technique.", blank: "instructor", base: "instructor", zh: "她請了一位私人教練來幫助她改進游泳技巧。" },
    { s: "The {blank} outcome of the negotiations was a mutual agreement.", blank: "eventual", base: "eventual", zh: "談判的最終結果是達成了一項共同協議。" },
    { s: "He {blank} got the job he had been applying for.", blank: "eventually", base: "eventually", zh: "他終於得到了他一直在申請的那份工作。" },
    { s: "The scientist will {blank} the experiment to the class.", blank: "demonstrate", base: "demonstrate", zh: "科學家將向全班示範這個實驗。" },
    { s: "There was a large {blank} in the square to protest the new law.", blank: "demonstration", base: "demonstration", zh: "廣場上有一場大型示威活動以抗議新法律。" },
    { s: "They took a {blank} walk through the park to relax.", blank: "leisurely", base: "leisurely", zh: "他們在公園裡從容不迫地散步以放鬆心情。" },
    { s: "Make sure you have {blank} time to finish the report.", blank: "adequate", base: "adequate", zh: "確保你有足夠的時間完成報告。" },
    { s: "The funding was {blank} for the scale of the project.", blank: "inadequate", base: "inadequate", zh: "資金對於該項目的規模來說是不夠的。" },
    { s: "There was a {blank} error in the calculation that led to the mistake.", blank: "slight", base: "slight", zh: "計算中有一個輕微的錯誤導致了這個失誤。" },
    { s: "He is the leading {blank} for the mayor election this year.", blank: "candidate", base: "candidate", zh: "他是今年市長選舉的主要候選人。" },
    { s: "They shared a strong {blank} formed during their years of friendship.", blank: "bond", base: "bond", zh: "他們在多年的友誼中建立了深厚的關係。" },
    { s: "It is {blank} to wear a helmet when riding a motorcycle.", blank: "appropriate", base: "appropriate", zh: "騎摩托車時戴頭盔是適當的。" },
    { s: "Please provide only {blank} information for this application.", blank: "relevant", base: "relevant", zh: "請為這份申請只提供相關資訊。" }
  ],
  "06": [
    { s: "The local government provided financial {blank} to the small businesses affected by the flood.", blank: "assistance", base: "assistance", zh: "當地政府為受洪水影響的小企業提供了財務援助。" },
    { s: "There is a wide {blank} between the opinions of the two political parties on this issue.", blank: "gulf", base: "gulf", zh: "在這項議題上，兩黨之間存在著巨大的意見分歧。" },
    { s: "The athlete felt an {blank} desire to win the championship after years of hard training.", blank: "intense", base: "intense", zh: "經過多年的刻苦訓練，這位運動員強烈渴望贏得冠軍。" },
    { s: "The {blank} of the earthquake was measured at 7.0 on the Richter scale.", blank: "intensity", base: "intensity", zh: "地震的強度在裡氏規模上測得為7.0級。" },
    { s: "The company conducted an {blank} investigation into the cause of the product failure.", blank: "intensive", base: "intensive", zh: "該公司對產品失敗的原因進行了徹底的調查。" },
    { s: "The {blank} for the scholarship is extremely fierce this year.", blank: "competition", base: "competition", zh: "今年的獎學金競爭異常激烈。" },
    { s: "We need to develop a {blank} strategy to stay ahead in the market.", blank: "competitive", base: "competitive", zh: "我們需要制定一個競爭性策略，以在市場中保持領先。" },
    { s: "Our main {blank} in the tech industry is a large multinational corporation.", blank: "competitor", base: "competitor", zh: "我們在科技行業的主要競爭對手是一家大型跨國公司。" },
    { s: "You may need to {blank} your sleep schedule before the long trip.", blank: "adjust", base: "adjust", zh: "在長途旅行前，你可能需要調整你的睡眠時間。" },
    { s: "It took him a while to make the necessary {blank} to his new job responsibilities.", blank: "adjustment", base: "adjustment", zh: "他花了一段時間來適應新工作的責任。" },
    { s: "The charity will {blank} the donated clothes to families in need.", blank: "distribute", base: "distribute", zh: "該慈善機構將把捐贈的衣物分發給有需要的家庭。" },
    { s: "The {blank} of wealth in this region is quite uneven.", blank: "distribution", base: "distribution", zh: "該地區的財富分配相當不均。" },
    { s: "The teacher did not {blank} the student's effort, but rather praised his improvement.", blank: "criticize", base: "criticize", zh: "老師沒有批評學生的努力，而是讚揚了他的進步。" },
    { s: "The movie received mixed {blank} from the audience, with some loving it and others disliking it.", blank: "criticism", base: "criticism", zh: "這部電影獲得了觀眾褒貶不一的評價，有人喜歡，有人不喜歡。" },
    { s: "The patient's condition is {blank}, and doctors are monitoring him closely.", blank: "critical", base: "critical", zh: "病人的情況危急，醫生正在密切監測他。" },
    { s: "The art {blank} wrote a detailed review of the new exhibition in the newspaper.", blank: "critic", base: "critic", zh: "這位藝術評論家在報紙上對新展覽撰寫了一篇詳細的評論。" },
    { s: "The success of the project was {blank} due to the team's hard work and dedication.", blank: "largely", base: "largely", zh: "項目的成功主要歸功於團隊的辛勤工作和奉獻。" },
    { s: "He {blank} a serious error in judgment that cost the company millions of dollars.", blank: "commit", base: "commit", zh: "他犯了一個嚴重的判斷錯誤，使公司損失了數百萬元。" },
    { s: "She is a {blank} employee who always goes above and beyond her duties.", blank: "committed", base: "committed", zh: "她是一名盡職盡責的員工，總是超越職責範圍努力工作。" },
    { s: "A key {blank} of the species is its ability to change color.", blank: "characteristic", base: "characteristic", zh: "該物種的一個關鍵特徵是其變色的能力。" },
    { s: "After working for thirty years, he decided to {blank} and travel the world.", blank: "retire", base: "retire", zh: "工作了三十年後，他決定退休並環遊世界。" },
    { s: "The {blank} professor shared his wisdom with the younger generation of scientists.", blank: "retired", base: "retired", zh: "這位退休教授與年輕一代科學家分享了他的智慧。" },
    { s: "He is looking forward to his {blank} and plans to spend more time with his family.", blank: "retirement", base: "retirement", zh: "他期待著退休，並計劃花更多時間陪伴家人。" },
    { s: "The hotel will {blank} the rooms with modern furniture before the guests arrive.", blank: "furnish", base: "furnish", zh: "在客人抵達之前，酒店將為房間配備現代傢俱。" },
    { s: "The board gave its final {blank} to the new marketing strategy.", blank: "approval", base: "approval", zh: "董事會對新的行銷策略給予了最終的贊成。" },
    { s: "The CEO decided to {blank} a new manager to oversee the project.", blank: "appoint", base: "appoint", zh: "執行長決定指派一位新經理來監督該專案。" },
    { s: "He has a busy {blank} at the office tomorrow morning.", blank: "appointment", base: "appointment", zh: "他明早在公司有一個繁忙的公務約會。" },
    { s: "The car's {blank} displays important information like speed and fuel level.", blank: "panel", base: "panel", zh: "汽車的儀表板顯示速度和油量等重要資訊。" },
    { s: "The documentary aims to {blank} the public to the harsh realities of climate change.", blank: "expose", base: "expose", zh: "這部紀錄片旨在讓公眾接觸到氣候變遷的嚴酷現實。" },
    { s: "Prolonged {blank} to sunlight can cause skin damage.", blank: "exposure", base: "exposure", zh: "長時間曝曬在陽光下可能會造成皮膚損傷。" },
    { s: "Only a few wealthy individuals {blank} such rare and valuable artifacts.", blank: "possess", base: "possess", zh: "只有少數富裕人士擁有如此罕見且珍貴的文物。" },
    { s: "The police are trying to trace the {blank} of the stolen painting.", blank: "possession", base: "possession", zh: "警方正在試圖追查那幅被盜畫作的下落。" },
    { s: "Solving this problem requires a high level of {blank} ability.", blank: "intellectual", base: "intellectual", zh: "解決這個問題需要高度的智力能力。" },
    { s: "Her quick {blank} allowed her to adapt to the new environment rapidly.", blank: "intelligence", base: "intelligence", zh: "她敏捷的聰明才智使她能迅速適應新環境。" },
    { s: "The statue was made of solid {blank} and had a shiny red surface.", blank: "copper", base: "copper", zh: "這座雕像由純紅銅製成，表面閃著紅色的光澤。" },
    { s: "The nurse's {blank} ends at midnight, and then the night team takes over.", blank: "shift", base: "shift", zh: "護士的輪班在午夜結束，然後夜班團隊接手。" },
    { s: "We need to {blank} this conflict between the two departments immediately.", blank: "resolve", base: "resolve", zh: "我們需要立即解決這兩個部門之間的衝突。" },
    { s: "His main {blank} for the New Year was to learn a new language.", blank: "resolution", base: "resolution", zh: "他新年最大的決心是學習一門新語言。" },
    { s: "Her {blank} to succeed despite the odds was inspiring to everyone.", blank: "determination", base: "determination", zh: "她Despite困難仍要成功的決心啟發了每個人。" },
    { s: "The {blank} played a beautiful symphony that moved the audience to tears.", blank: "orchestra", base: "orchestra", zh: "管弦樂團演奏了一首動人的交響曲，令觀眾淚流滿面。" },
    { s: "The committee is {blank} the majority of the city's population.", blank: "compose", base: "compose", zh: "委員會構成了該市人口的大部分。（註：此處用法較少見，通常用comprises，但compose可表組成）" },
    { s: "Beethoven was one of the greatest {blank} in history.", blank: "composer", base: "composer", zh: "貝多芬是歷史上最偉大的作曲家之一。" },
    { s: "The {blank} of the air in this area is heavily polluted.", blank: "composition", base: "composition", zh: "該地區空氣的成分嚴重受污染。" },
    { s: "I discussed the project details with my {blank} during the lunch break.", blank: "colleague", base: "colleague", zh: "我在午餐休息時與我的同事討論了專案細節。" },
    { s: "He made a formal {blank} to buy the company from its current owners.", blank: "proposal", base: "proposal", zh: "他正式提議從現有的所有者手中購買該公司。" },
    { s: "It is dangerous to trust a known {blank} with important secrets.", blank: "liar", base: "liar", zh: "信任一個已知的說謊者來保守重要秘密是危險的。" }
  ],
  "07": [
    { s: "Duncan likes the fast {blank} of life in the city.", blank: "pace", base: "pace", zh: "鄧肯喜歡城市快速的生活步調。" },
    { s: "Dad {blank} the floor as he waited for his daughter to give birth to his first grandchild.", blank: "paced", base: "pace", zh: "爸爸等候女兒生下他頭一個金孫時，一直來回踱步。" },
    { s: "The new student found it hard to gain the {blank} of others.", blank: "acceptance", base: "acceptance", zh: "新來的學生發現要被其他同學接納並不容易。" },
    { s: "You'd better {blank} copies of the documents for at least one year.", blank: "retain", base: "retain", zh: "這些文件你最好留著至少一年別丟。" },
    { s: "The boxer succeeded in {blank} his title as the heavyweight champion.", blank: "retaining", base: "retain", zh: "那位拳擊手成功地衛冕重量級冠軍。" },
    { s: "Alex was {blank} with his performance in the speech contest.", blank: "content", base: "content", zh: "亞歷克斯對他在演講比賽的表現很滿意。" },
    { s: "The manager {blank} the plan to set up a new factory in Mexico.", blank: "abandoned", base: "abandon", zh: "經理放棄在墨西哥建立新廠的計畫。" },
    { s: "The workers laid the {blank} before they built the walls.", blank: "foundation", base: "foundation", zh: "工人們打好地基，然後把牆砌起來。" },
    { s: "George has a solid {blank} in geography.", blank: "foundation", base: "foundation", zh: "喬治在地理學方面有很好的基礎。" },
    { s: "If you know how to {blank} the computer yourself, you can save lots of money.", blank: "assemble", base: "assemble", zh: "你若懂得組裝電腦，便可以省下很多錢。" },
    { s: "The boy can take the parts apart, but he can't {blank} them.", blank: "assemble", base: "assemble", zh: "這個小男孩懂得把零件分解，卻無法將它們組合起來。" },
    { s: "The elderly people {blank} in the hospital for free flu shots.", blank: "assembled", base: "assemble", zh: "老人們聚集在醫院裡打免費的流感疫苗。" },
    { s: "It's against the law to {blank} a criminal from the police.", blank: "shelter", base: "shelter", zh: "庇護罪犯躲避警方是違法的。" },
    { s: "The homeless man needed a {blank} from the cold rain.", blank: "shelter", base: "shelter", zh: "那個無家可歸的人需要一個躲避寒雨的庇護處。" },
    { s: "I had an unexpected {blank} with my old friend in the supermarket.", blank: "encounter", base: "encounter", zh: "我在超市和老友不期而遇。" },
    { s: "We went to a famous {blank} park during the summer vacation.", blank: "theme", base: "theme", zh: "暑假我們去了著名的主題公園。" },
    { s: "Violence is not a new {blank} in Taiwan.", blank: "phenomenon", base: "phenomenon", zh: "暴力在臺灣不是個新現象。" },
    { s: "Some people prefer {blank} areas for a quiet environment.", blank: "rural", base: "rural", zh: "有些人因為環境安靜而喜歡住鄉下。" },
    { s: "You have to be 18 to drink {blank} in Taiwan.", blank: "liquor", base: "liquor", zh: "在臺灣你必須年滿 18 歲才能喝酒。" },
    { s: "There were several people at the {blank} of the accident helping the survivors.", blank: "site", base: "site", zh: "意外現場有幾個人幫忙生還者。" },
    { s: "You have to obey the dress {blank} if you want to work here.", blank: "code", base: "code", zh: "如果你想在這裡工作，就必須遵守服裝規定。" },
    { s: "Each word on the list is {blank} to show the level of difficulty.", blank: "coded", base: "code", zh: "表上的所有字都加以編碼，以顯示其難度。" },
    { s: "The young man was {blank} against the wall, looking at the sky.", blank: "leaning", base: "lean", zh: "這年輕人斜靠著牆，仰望著天空。" },
    { s: "You should eat more vegetables and {blank} meat if you want to slim down.", blank: "lean", base: "lean", zh: "如果你想瘦下來就應該多吃青菜及瘦肉。" },
    { s: "With my father's support, I have been able to {blank} my dreams.", blank: "pursue", base: "pursue", zh: "有了我爸的支持，我才能夠去追尋我的夢想。" },
    { s: "Peter is planning to study abroad in {blank} of a bright future.", blank: "pursuit", base: "pursuit", zh: "彼得計畫要出國留學，以追求光明的前途。" },
    { s: "Laziness may be responsible for Timmy's bad {blank} performance.", blank: "academic", base: "academic", zh: "懶惰或許是提米學業成績不佳的原因。" },
    { s: "Give yourself a {blank} of 20 minutes to read the questions.", blank: "maximum", base: "maximum", zh: "給自己最多 20 分鐘的時間讀完題目。" },
    { s: "You must practice playing the piano for a {blank} of two hours every day.", blank: "minimum", base: "minimum", zh: "你每天必須練習彈鋼琴至少兩個小時。" },
    { s: "Our company {blank} electronic devices.", blank: "manufactures", base: "manufacture", zh: "我們公司生產電子儀器。" },
    { s: "The {blank} of newspapers requires a lot of wood pulp.", blank: "manufacture", base: "manufacture", zh: "製造報紙需要許多木漿。" },
    { s: "We {blank} with the police to locate the suspects.", blank: "cooperated", base: "cooperate", zh: "我們和警方合作找出嫌疑犯。" },
    { s: "I could not {blank} the difficulty of learning French, so I changed my major.", blank: "overcome", base: "overcome", zh: "我無法克服學法文的困難，因此我換了主修科系。" },
    { s: "This project will help foster the {blank} of new jobs.", blank: "creation", base: "creation", zh: "本計畫將有助於創造新的就業機會。" },
    { s: "Without {blank}, one can't be a successful artist.", blank: "creativity", base: "creativity", zh: "一個人若是缺乏創意，就沒辦法成為成功的藝術家。" },
    { s: "Jason's death was a {blank} to his family.", blank: "tragedy", base: "tragedy", zh: "傑森的死對他的家庭是一個慘劇。" },
    { s: "I prefer comedies to {blank}.", blank: "tragedies", base: "tragedy", zh: "我喜歡看喜劇勝於悲劇。" },
    { s: "The Taming of the Shrew is one of Shakespeare's most famous {blank}.", blank: "comedies", base: "comedy", zh: "《馴悍記》是莎士比亞最著名的喜劇之一。" },
    { s: "Taipei is Taiwan's center of {blank}.", blank: "commerce", base: "commerce", zh: "台北是臺灣的商業中心。" },
    { s: "According to the US {blank}, people have the right to speak freely.", blank: "Constitution", base: "constitution", zh: "根據美國憲法，人民享有言論自由權。" },
    { s: "Seven days {blank} a week.", blank: "constitute", base: "constitute", zh: "七天構成一個星期。" },
    { s: "She has made {blank} contributions to the project.", blank: "numerous", base: "numerous", zh: "她對這個專案做了許多貢獻。" },
    { s: "You should read the {blank} before you use the copier.", blank: "manual", base: "manual", zh: "在使用這部影印機之前，你應該先閱讀使用手冊。" },
    { s: "Mark doesn't like {blank} labor. He wants a desk job instead.", blank: "manual", base: "manual", zh: "馬克不喜歡勞力工作。他反而想要一份坐辦公室的工作。" },
    { s: "Terence is ill-tempered. He {blank} with his wife over almost everything.", blank: "quarrels", base: "quarrel", zh: "泰倫斯的脾氣不好。他幾乎每件事都會和太太爭吵。" },
    { s: "The boss decided to {blank} my contract for another year.", blank: "renew", base: "renew", zh: "老闆決定將與我續簽一年的合約。" },
    { s: "We took a rest in the {blank} of a large tree.", blank: "shade", base: "shade", zh: "我們在一棵大樹的樹蔭下休息。" },
    { s: "Monica's beauty and confidence put other contestants in the {blank}.", blank: "shade", base: "shade", zh: "莫妮卡的美貌和自信使其他參賽者相形失色。" }
  ],
  "08": [
    { s: "She is a {blank} scholar in the field of AI.", blank: "prominent", base: "prominent", zh: "她是AI領域中一位傑出的學者。" },
    { s: "Math is a {blank} subject for engineering students.", blank: "fundamental", base: "fundamental", zh: "數學是工程系學生的基本科目。" },
    { s: "Please {blank} on your work and avoid distractions.", blank: "concentrate", base: "concentrate", zh: "請專心工作，避免分心。" },
    { s: "The {blank} of caffeine in this coffee is very high.", blank: "concentration", base: "concentration", zh: "這杯咖啡的咖啡因濃度非常高。" },
    { s: "A strange {blank} happened on the way to school.", blank: "incident", base: "incident", zh: "上學途中發生了一件奇怪的事件。" },
    { s: "The watch is {blank} to the second.", blank: "precise", base: "precise", zh: "這隻手錶精確到秒。" },
    { s: "The meeting ends at {blank} three o'clock.", blank: "precisely", base: "precisely", zh: "會議恰好三點結束。" },
    { s: "The weather is very {blank} for a picnic.", blank: "agreeable", base: "agreeable", zh: "這個天氣非常適合野餐。" },
    { s: "The annual teachers' {blank} will be held next week.", blank: "convention", base: "convention", zh: "一年一度的教師大會將在下週舉行。" },
    { s: "Most people still prefer {blank} paper books.", blank: "conventional", base: "conventional", zh: "大多數人仍然偏好傳統的紙本書。" },
    { s: "If you don't like it here, you can go {blank}.", blank: "elsewhere", base: "elsewhere", zh: "如果你不喜歡這裡，可以去別的地方。" },
    { s: "About 60 {blank} of students passed the exam.", blank: "percent", base: "percent", zh: "大約百分之六十的學生通過了考試。" },
    { s: "What {blank} of the budget is spent on food?", blank: "percentage", base: "percentage", zh: "預算的多少百分比用在食物上？" },
    { s: "Are you {blank} that you locked the door?", blank: "imply", base: "imply", zh: "你是在暗示你鎖了門嗎？" },
    { s: "The meeting {blank} was packed with attendees.", blank: "chamber", base: "chamber", zh: "會議廳擠滿了與會者。" },
    { s: "I feel deep {blank} for the victims of the disaster.", blank: "sympathy", base: "sympathy", zh: "我對災難的受害者深感同情。" },
    { s: "She is very {blank} and always listens to others.", blank: "sympathetic", base: "sympathetic", zh: "她非常有同情心，總是傾聽別人。" },
    { s: "The sponge can {blank} a lot of water.", blank: "absorb", base: "absorb", zh: "海綿可以吸收大量水分。" },
    { s: "Please {blank} a photo to your email.", blank: "attach", base: "attach", zh: "請在電子郵件中附加一張照片。" },
    { s: "I found an {blank} in the envelope but no letter.", blank: "attachment", base: "attachment", zh: "我在信封裡找到附件，但沒有信。" },
    { s: "Hard work {blank} a good result.", blank: "deserve", base: "deserve", zh: "努力工作值得好的結果。" },
    { s: "Music can heal our {blank} wounds.", blank: "spiritual", base: "spiritual", zh: "音樂能治癒我們心靈的創傷。" },
    { s: "Is there a {blank} answer to this question?", blank: "definite", base: "definite", zh: "這個問題有明確的答案嗎？" },
    { s: "I will {blank} be there on time.", blank: "definitely", base: "definitely", zh: "我一定會準時到達。" },
    { s: "The army met strong {blank} from the enemy.", blank: "resistance", base: "resistance", zh: "軍隊遭到敵人的激烈抵抗。" },
    { s: "Can I get a {blank} to buy a new computer?", blank: "loan", base: "loan", zh: "我能貸款買新電腦嗎？" },
    { s: "The {blank} of clouds brought rain.", blank: "formation", base: "formation", zh: "雲的形成了帶來了雨水。" },
    { s: "You need to {blank} before you can vote.", blank: "register", base: "register", zh: "你需要登記才能投票。" },
    { s: "Online {blank} for the course is now open.", blank: "registration", base: "registration", zh: "這門課的線上報名已經開放。" },
    { s: "The police {blank} him of stealing the car.", blank: "accuse", base: "accuse", zh: "警方指控他偷車。" },
    { s: "You should {blank} a doctor about your symptoms.", blank: "consult", base: "consult", zh: "你應該就你的症狀諮詢醫生。" },
    { s: "Our company hired a financial {blank}.", blank: "consultant", base: "consultant", zh: "我們公司聘請了一位財務顧問。" },
    { s: "This machine improves work {blank}.", blank: "efficiency", base: "efficiency", zh: "這台機器提高了工作效率。" },
    { s: "English is a {blank} language spoken worldwide.", blank: "universal", base: "universal", zh: "英語是全球通用的語言。" },
    { s: "The thief tried to {blank} from the police.", blank: "flee", base: "flee", zh: "小偷試圖逃離警方。" },
    { s: "They plan to {blank} solar panels on the roof.", blank: "install", base: "install", zh: "他們計畫在屋頂安裝太陽能板。" },
    { s: "The village was {blank} by the heavy snow.", blank: "isolated", base: "isolate", zh: "這個村莊被大雪隔離了。" },
    { s: "He felt {blank} and alone in the new city.", blank: "isolated", base: "isolate", zh: "他在新城市感到孤立無援。" },
    { s: "The patient was kept in {blank} to prevent infection.", blank: "isolation", base: "isolation", zh: "病人被隔離以防止感染。" },
    { s: "Follow this {blank} to reach the hospital.", blank: "route", base: "route", zh: "跟著這條路線就能到達醫院。" },
    { s: "The government provides {blank} for elderly citizens.", blank: "welfare", base: "welfare", zh: "政府為老年公民提供福利。" },
    { s: "She showed great {blank} for your help.", blank: "appreciation", base: "appreciation", zh: "她對你的幫助表示極大的感激。" },
    { s: "A single {blank} can start a forest fire.", blank: "spark", base: "spark", zh: "一粒火花就能引起森林大火。" },
    { s: "Please send the documents by {blank}.", blank: "fax", base: "fax", zh: "請用傳真發送文件。" },
    { s: "My first {blank} of him was very positive.", blank: "impression", base: "impression", zh: "我對他的第一印象非常正面。" }
  ],
  "09": [
    { s: "The rain fell in a {blank} rhythm all night.", blank: "continuous", base: "continuous", zh: "雨整晚以連續的節奏下著。" },
    { s: "She practices the piano {blank} to improve her skill.", blank: "continuously", base: "continuously", zh: "她持續不斷地練習鋼琴，以提升技巧。" },
    { s: "The school has a {blank} need for new textbooks each year.", blank: "continual", base: "continual", zh: "學校每年都有持續的需求，需要新課本。" },
    { s: "The detective tried to solve the mysterious {blank} of the missing book.", blank: "plot", base: "plot", zh: "偵探試圖解開失蹤書本的神祕情節。" },
    { s: "Plants {blank} sunlight and water to grow.", blank: "consume", base: "consume", zh: "植物需要光和水才能生長。" },
    { s: "Every {blank} has the right to choose what to buy.", blank: "consumer", base: "consumer", zh: "每位消費者都有選擇購買的權利。" },
    { s: "He heard a loud {blank} when the vase fell on the floor.", blank: "crack", base: "crack", zh: "當花瓶掉在地板上時，他聽到一聲巨響。" },
    { s: "They decided to {blank} money in a savings account.", blank: "invest", base: "invest", zh: "他們決定把錢投資到儲蓄帳戶。" },
    { s: "Her first {blank} in stocks earned a small profit.", blank: "investment", base: "investment", zh: "她首次的股票投資獲得了一點利潤。" },
    { s: "The {blank} bought shares of the new tech company.", blank: "investor", base: "investor", zh: "投資者購買了新科技公司的股份。" },
    { s: "You can {blank} the total cost by adding the prices together.", blank: "calculate", base: "calculate", zh: "你可以把價格相加來計算總成本。" },
    { s: "The teacher checked his math {blank} for mistakes.", blank: "calculation", base: "calculation", zh: "老師檢查了他的數學計算是否有錯誤。" },
    { s: "The government will {blank} the water quality to keep it safe.", blank: "regulate", base: "regulate", zh: "政府將調節水質以確保安全。" },
    { s: "New traffic {blank} require drivers to wear seat belts.", blank: "regulation", base: "regulation", zh: "新的交通規則要求駕駛員必須繫安全帶。" },
    { s: "The factory uses heavy {blank} to make metal parts.", blank: "machinery", base: "machinery", zh: "工廠使用重型機械來製造金屬零件。" },
    { s: "A {blank} fixed the broken bike chain after school.", blank: "mechanic", base: "mechanic", zh: "一位機械師在放學後修好了破損的自行車鏈條。" },
    { s: "The robot works by {blank} parts that move together.", blank: "mechanical", base: "mechanical", zh: "這個機器人透過機械部件協同運作。" },
    { s: "She was a {blank} to the accident and gave a clear statement.", blank: "witness", base: "witness", zh: "她是事故的目擊者，並提供了清晰的陳述。" },
    { s: "He is the {blank} suspect in the case, according to the police.", blank: "prime", base: "prime", zh: "根據警方說法，他是此案的主要嫌疑人。" },
    { s: "The lion is the {blank} animal in the savanna.", blank: "dominant", base: "dominant", zh: "獅子是草原上占主導地位的動物。" },
    { s: "The team hopes to {blank} the competition with their new strategy.", blank: "dominate", base: "dominate", zh: "團隊希望以新策略在比賽中佔上風。" },
    { s: "She felt great {blank} after finishing her project.", blank: "satisfaction", base: "satisfaction", zh: "完成專案後，她感到非常滿足。" },
    { s: "His {blank} with the cafeteria food made him skip lunch.", blank: "dissatisfaction", base: "dissatisfaction", zh: "他對學校餐廳食物的不滿讓他不吃午餐。" },
    { s: "The teacher asked us to {blank} the poem's meaning.", blank: "interpret", base: "interpret", zh: "老師請我們解釋這首詩的意涵。" },
    { s: "He can {blank} English sentences into Chinese quickly.", blank: "translate", base: "translate", zh: "他能快速把英文句子翻譯成中文。" },
    { s: "The book includes a French {blank} of the original story.", blank: "translation", base: "translation", zh: "這本書包含原作的法文翻譯。" },
    { s: "A professional {blank} helped the tourists understand the signs.", blank: "translator", base: "translator", zh: "專業翻譯員幫助遊客了解標示。" },
    { s: "Honesty is a {blank} that many people admire.", blank: "virtue", base: "virtue", zh: "誠實是一種許多人欣賞的美德。" },
    { s: "The museum displays a {blank} exhibit of ancient tools.", blank: "permanent", base: "permanent", zh: "博物館展示了一個永久性的古代工具展覽。" },
    { s: "Please {blank} the files to the new folder.", blank: "transfer", base: "transfer", zh: "請把檔案轉移到新資料夾。" },
    { s: "The email contains information {blank} the upcoming trip.", blank: "regarding", base: "regarding", zh: "這封電子郵件包含關於即將出發的旅行的資訊。" },
    { s: "The old {blank} on the hill was built centuries ago.", blank: "fort", base: "fort", zh: "山丘上的古老堡壘是幾個世紀前建造的。" },
    { s: "The hotel {blank} was decorated with balloons for the party.", blank: "reception", base: "reception", zh: "飯店的接待大廳為派對裝飾了氣球。" },
    { s: "Her smile looked {blank} and warm.", blank: "genuine", base: "genuine", zh: "她的笑容看起來真誠而溫暖。" },
    { s: "The artifact is {blank} and dates back to the Ming dynasty.", blank: "authentic", base: "authentic", zh: "這件文物是真品，追溯到明朝。" },
    { s: "A sudden headache can be an {blank} of stress.", blank: "indication", base: "indication", zh: "突如其來的頭痛可能是壓力的徵兆。" },
    { s: "Scientists work in a {blank} to test new chemicals.", blank: "laboratory", base: "laboratory", zh: "科學家在實驗室裡測試新化學物質。" },
    { s: "The sun set beyond the distant {blank}.", blank: "horizon", base: "horizon", zh: "太陽在遙遠的地平線之外落下。" },
    { s: "Cave paintings show {blank} ways of life from thousands of years ago.", blank: "primitive", base: "primitive", zh: "洞穴壁畫展示了數千年前原始的生活方式。" },
    { s: "The storm caused {blank} damage to the coastal town.", blank: "severe", base: "severe", zh: "暴風雨對沿海小鎮造成了嚴重的破壞。" },
    { s: "Loud chewing can {blank} some people during class.", blank: "annoy", base: "annoy", zh: "大聲咀嚼會讓一些人在課堂上感到惱火。" },
    { s: "She felt {blank} when her brother borrowed her bike without asking.", blank: "annoyed", base: "annoyed", zh: "當她的哥哥未經允許借走她的自行車時，她感到惱怒。" },
    { s: "The buzzing fly was very {blank} in the quiet library.", blank: "annoying", base: "annoying", zh: "嗡嗡叫的蒼蠅在寧靜的圖書館裡非常惹人厭煩。" },
    { s: "The charity event was attended by a local {blank} who donated a large sum.", blank: "millionaire", base: "millionaire", zh: "慈善活動有一位當地百萬富翁出席，捐贈了大筆金額。" },
    { s: "Animals are grouped into different {blank} such as mammals and birds.", blank: "category", base: "category", zh: "動物被分成不同的類別，例如哺乳動物和鳥類。" },
    { s: "The flag is a {blank} of the country's history and values.", blank: "representation", base: "representation", zh: "旗幟是該國歷史與價值觀的象徵。" }
  ],
  "10": [
    { s: "She earned a {blank} for her hard work.", blank: "merit", base: "merit", zh: "她因努力而獲得了功勞。" },
    { s: "The road makes a sharp {blank} near the hill.", blank: "curve", base: "curve", zh: "道路在山坡附近有一個急彎。" },
    { s: "You need a {blank} to drive a car.", blank: "license", base: "license", zh: "開車需要執照。" },
    { s: "She kept her {blank} even when she lost the game.", blank: "dignity", base: "dignity", zh: "即使輸了比賽，她仍保持尊嚴。" },
    { s: "He tried to {blank} his older brother by speaking politely.", blank: "dignify", base: "dignify", zh: "他試著用禮貌的說話方式使哥哥受尊敬。" },
    { s: "My answer will {blank} from yours.", blank: "differ", base: "differ", zh: "我的答案會和你的不同。" },
    { s: "There is a {blank} on how many books you can borrow.", blank: "limitation", base: "limitation", zh: "借書的數量有限制。" },
    { s: "His {blank} told him not to cheat.", blank: "conscience", base: "conscience", zh: "他的良心告訴他不要作弊。" },
    { s: "The teacher gave a short {blank} about planets.", blank: "lecture", base: "lecture", zh: "老師做了一個關於行星的短講。" },
    { s: "Our {blank} is very friendly and explains everything clearly.", blank: "lecturer", base: "lecturer", zh: "我們的講師非常友善，說明也很清楚。" },
    { s: "She made a warm {blank} for winter.", blank: "quilt", base: "quilt", zh: "她為冬天縫了一條暖和的被子。" },
    { s: "Please do not {blank} the sleeping baby.", blank: "disturb", base: "disturb", zh: "請不要打擾正在睡覺的嬰兒。" },
    { s: "The news story was very {blank}.", blank: "disturbing", base: "disturbing", zh: "那則新聞非常令人不安。" },
    { s: "He took an {blank} for his headache.", blank: "aspirin", base: "aspirin", zh: "他服用了一顆阿司匹林止痛。" },
    { s: "Scientists try to {blank} the weather for next week.", blank: "predict", base: "predict", zh: "科學家試圖預測下週的天氣。" },
    { s: "Her {blank} about the rain came true.", blank: "prediction", base: "prediction", zh: "她對雨的預測成真了。" },
    { s: "The weather {blank} says it will be sunny tomorrow.", blank: "forecast", base: "forecast", zh: "天氣預報說明天會是晴天。" },
    { s: "The fighting will {blank} tomorrow morning.", blank: "cease", base: "cease", zh: "戰鬥將於明早停止。" },
    { s: "A {blank} was signed after the war ended.", blank: "ceasefire", base: "ceasefire", zh: "戰爭結束後簽署了停火協議。" },
    { s: "We watched an {blank} about a brave queen.", blank: "opera", base: "opera", zh: "我們觀看了一部關於勇敢女王的歌劇。" },
    { s: "She practices {blank} every Thursday after school.", blank: "ballet", base: "ballet", zh: "她每週四放學後練習芭蕾舞。" },
    { s: "The new art {blank} opened downtown last month.", blank: "gallery", base: "gallery", zh: "新的藝術畫廊上個月在市中心開幕。" },
    { s: "There is a {blank} on loud music after 10 p.m.", blank: "restriction", base: "restriction", zh: "晚上十點後對大聲音樂有限制。" },
    { s: "Police {blank} the new traffic rules strictly.", blank: "enforce", base: "enforce", zh: "警察嚴格執行新的交通規則。" },
    { s: "The {blank} of the law keeps everyone safe.", blank: "enforcement", base: "enforcement", zh: "法律的執行讓大家都安全。" },
    { s: "Adding more steps will only {blank} the game.", blank: "complicate", base: "complicate", zh: "增加更多步驟只會讓遊戲變得更複雜。" },
    { s: "The math problem is very {blank} for most students.", blank: "complicated", base: "complicated", zh: "這道數學題對大多數學生來說非常複雜。" },
    { s: "The dinosaur {blank} ended millions of years ago.", blank: "era", base: "era", zh: "恐龍時代在數百萬年前結束。" },
    { s: "He is {blank} on his parents for financial support.", blank: "dependent", base: "dependent", zh: "他在經濟上依賴父母。" },
    { s: "Her {blank} on coffee makes her feel jittery.", blank: "dependence", base: "dependence", zh: "她對咖啡的依賴讓她感到坐立不安。" },
    { s: "A {blank} friend always keeps his promises.", blank: "dependable", base: "dependable", zh: "一個可靠的朋友總是遵守承諾。" },
    { s: "The {blank} of buses is every ten minutes during rush hour.", blank: "frequency", base: "frequency", zh: "高峰時段公車的班次頻率是每十分鐘一班。" },
    { s: "Good {blank} helps you solve puzzles quickly.", blank: "logic", base: "logic", zh: "良好的邏輯能幫助你快速解謎。" },
    { s: "It is {blank} to wear a coat when it is cold outside.", blank: "logical", base: "logical", zh: "在外面很冷時穿外套是合乎邏輯的。" },
    { s: "It is {blank} to think the sun will rise at night.", blank: "illogical", base: "illogical", zh: "認為太陽會在夜裡升起是沒有邏輯的。" },
    { s: "She prepared a {blank} about the solar system for class.", blank: "presentation", base: "presentation", zh: "她為班上準備了一個關於太陽系的簡報。" },
    { s: "His {blank} to the school was celebrated by his family.", blank: "admission", base: "admission", zh: "他被錄取的消息讓家人很高興。" },
    { s: "She felt {blank} after breaking her friend's toy.", blank: "guilt", base: "guilt", zh: "她打破朋友的玩具後感到內疚。" },
    { s: "He was found {blank} of stealing the bike.", blank: "guilty", base: "guilty", zh: "他被判定偷自行車有罪。" },
    { s: "The school plans to {blank} its rules to be fairer.", blank: "reform", base: "reform", zh: "學校計畫改革規則，使之更公平。" },
    { s: "Cleaning the kitchen is a {blank} chore for the whole family.", blank: "household", base: "household", zh: "打掃廚房是全家共同的家務。" },
    { s: "She helps with {blank} after school every day.", blank: "housework", base: "housework", zh: "她每天放學後幫忙做家務。" },
    { s: "The birthday {blank} was full of balloons and cake.", blank: "celebration", base: "celebration", zh: "生日慶祝活動充滿了氣球和蛋糕。" },
    { s: "The main {blank} we need to solve is the water shortage.", blank: "issue", base: "issue", zh: "我們需要解決的主要問題是缺水。" },
    { s: "We can {blank} the break by ten minutes if everyone agrees.", blank: "lengthen", base: "lengthen", zh: "如果大家同意，我們可以把休息時間延長十分鐘。" }
  ],
  "11": [
    { s: "The weather conditions are {blank} for the outdoor concert.", blank: "favorable", base: "favorable", zh: "戶外音樂會的天氣狀況是有利的。" },
    { s: "She has {blank} hobbies, including painting and hiking.", blank: "multiple", base: "multiple", zh: "她有多重興趣，包括繪畫和遠足。" },
    { s: "He is studying {blank} at university to understand human behavior.", blank: "psychology", base: "psychology", zh: "他正在大學研究心理學以了解人類行為。" },
    { s: "The {blank} impact of the news on the team was significant.", blank: "psychological", base: "psychological", zh: "這則新聞對團隊的心理影響是顯著的。" },
    { s: "We consulted a {blank} to help us manage our stress levels.", blank: "psychologist", base: "psychologist", zh: "我們諮詢了一位心理學家來幫助我們管理壓力水平。" },
    { s: "She wore a silver {blank} with a delicate design.", blank: "bracelet", base: "bracelet", zh: "她戴著一條設計精緻的銀手鐲。" },
    { s: "Regular exercise can {blank} your immune system.", blank: "strengthen", base: "strengthen", zh: "定期運動可以鞏固你的免疫系統。" },
    { s: "The {blank} was held in a quiet church.", blank: "funeral", base: "funeral", zh: "葬禮是在一座安靜的教堂舉行的。" },
    { s: "His {blank} for learning new languages is inspiring.", blank: "enthusiasm", base: "enthusiasm", zh: "他對學習新語言的熱愛是鼓舞人心的。" },
    { s: "The company plans to {blank} a new smartphone next month.", blank: "launch", base: "launch", zh: "該公司計劃下個月發表一款新智慧型手機。" },
    { s: "Her speech {blank} the students to work harder.", blank: "inspire", base: "inspire", zh: "她的演說鼓舞學生更努力學習。" },
    { s: "The artist found {blank} in the beauty of nature.", blank: "inspiration", base: "inspiration", zh: "藝術家從自然之美中找到了靈感。" },
    { s: "My parents give me a weekly {blank} for snacks and books.", blank: "allowance", base: "allowance", zh: "我父母每週給我零用錢買零食和書。" },
    { s: "The music created a sense of {blank} in the room.", blank: "harmony", base: "harmony", zh: "音樂在房間裡創造了一種和諧感。" },
    { s: "They live in a {blank} relationship with their neighbors.", blank: "harmonious", base: "harmonious", zh: "他們與鄰居維持著和諧的關係。" },
    { s: "It was {blank} that we found the lost keys.", blank: "fortunate", base: "fortunate", zh: "我們找到丟失的鑰匙真是太幸運了。" },
    { s: "{blank}, the rain stopped just before we left.", blank: "fortunately", base: "fortunately", zh: "幸運地是，雨在我們離開前就停了。" },
    { s: "It is {blank} that the project failed due to a mistake.", blank: "unfortunate", base: "unfortunate", zh: "由於一個錯誤導致專案失敗，這是不幸的。" },
    { s: "He suffered a great {blank} when his car was stolen.", blank: "misfortune", base: "misfortune", zh: "當他的車被偷時，他遭受了巨大的不幸。" },
    { s: "It is difficult to {blank} with such a heavy workload.", blank: "cope", base: "cope", zh: "要應付如此繁重的工作量是很困難的。" },
    { s: "We need a {blank} plan to solve this problem.", blank: "realistic", base: "realistic", zh: "我們需要一個實際的計畫來解決這個問題。" },
    { s: "The teacher gave a {blank} explanation of the complex topic.", blank: "thorough", base: "thorough", zh: "老師對這個複雜的主題給出了徹底的解釋。" },
    { s: "You should buy {blank} to protect your new car.", blank: "insurance", base: "insurance", zh: "你應該購買保險來保護你的新車。" },
    { s: "You should {blank} your car before the long road trip.", blank: "insure", base: "insure", zh: "在長途旅行前，你應該為你的汽車投保。" },
    { s: "She is an {blank} student who always gets high grades.", blank: "outstanding", base: "outstanding", zh: "她是一名傑出的學生，總是取得高分。" },
    { s: "The train will {blank} from the station at 9 AM.", blank: "depart", base: "depart", zh: "火車將於上午9點從車站出發。" },
    { s: "Please check the {blank} board for any flight changes.", blank: "departure", base: "departure", zh: "請查看出發看板以確認航班是否有變動。" },
    { s: "The movie has impressive {blank} effects.", blank: "visual", base: "visual", zh: "這部電影有令人印象深刻的視覺效果。" },
    { s: "The {blank} quality of the recording is very clear.", blank: "audio", base: "audio", zh: "錄音的音質非常清晰。" },
    { s: "We used {blank} aids to teach the history lesson.", blank: "audio-visual", base: "audio-visual", zh: "我們使用視聽輔助工具來教授歷史課。" },
    { s: "The song has a fast {blank} that makes you want to dance.", blank: "rhythm", base: "rhythm", zh: "這首歌有快速的節奏，讓你想要跳舞。" },
    { s: "The poet used {blank} to make the poem more memorable.", blank: "rhyme", base: "rhyme", zh: "詩人使用押韻讓詩歌更令人難忘。" },
    { s: "Many {blank}s helped clean up the beach last weekend.", blank: "volunteer", base: "volunteer", zh: "上週末許多志工幫助清理了海灘。" },
    { s: "Donation to the charity is entirely {blank}.", blank: "voluntary", base: "voluntary", zh: "對慈善機構的捐款完全是自願的。" },
    { s: "The teacher {blank}ed the students to raise their hands.", blank: "prompt", base: "prompt", zh: "老師促使學生舉手。" },
    { s: "He enjoys reading {blank} novels in his free time.", blank: "fiction", base: "fiction", zh: "他喜歡在空閒時間閱讀虛構小說。" },
    { s: "The school {blank}s students from using mobile phones in class.", blank: "forbid", base: "forbid", zh: "學校禁止學生在課堂上使用手機。" },
    { s: "The magician will {blank} the audience with his tricks.", blank: "entertain", base: "entertain", zh: "魔術師將以他的把戲娛樂觀眾。" },
    { s: "Watching movies is a popular form of {blank}.", blank: "entertainment", base: "entertainment", zh: "看電影是一種流行的娛樂方式。" },
    { s: "It took weeks to {blank} the old painting to its original state.", blank: "restore", base: "restore", zh: "花了幾週時間將那幅舊畫復原到原狀。" },
    { s: "Handle the {blank} vase with extreme care.", blank: "delicate", base: "delicate", zh: "請極其小心地處理這個精緻的花瓶。" },
    { s: "The chef is known for his {blank} in cooking.", blank: "delicacy", base: "delicacy", zh: "這位廚師以烹飪的細緻著稱。" },
    { s: "Glass is {blank} and breaks easily.", blank: "fragile", base: "fragile", zh: "玻璃很脆弱，容易破碎。" },
    { s: "Safety should be our top {blank} when driving.", blank: "priority", base: "priority", zh: "駕駛時，安全應該是我們的首要考慮事項。" },
    { s: "He received wide {blank} for his contribution to science.", blank: "recognition", base: "recognition", zh: "他因對科學的貢獻而獲得廣泛認可。" },
    { s: "I ordered a plate of {blank} with meat sauce.", blank: "pasta", base: "pasta", zh: "我點了一盤肉醬義大利麵。" }
  ],
  "SEP": [
    { s: "We spent the whole afternoon {blank} about our childhood.", blank: "chatting", base: "chat", zh: "我們整個下午都在閒聊我們的童年。" },
    { s: "The festival was celebrated with {blank} lights and decorations.", blank: "colorful", base: "colorful", zh: "節日以色彩鮮豔的燈飾和裝飾品慶祝。" },
    { s: "It is important to respect the {blank} of others in the digital age.", blank: "privacy", base: "privacy", zh: "在數位時代，尊重他人的隱私非常重要。" },
    { s: "The detective used his sharp {blank} to solve the mystery.", blank: "logic", base: "logic", zh: "偵探用他敏銳的邏輯推理能力解開了謎團。" },
    { s: "The meeting seemed {blank} because they couldn't reach a decision.", blank: "endless", base: "endless", zh: "因為他們無法達成決定，這場會議似乎無休止。" },
    { s: "The puppy was so {blank} that it chased its own tail all day.", blank: "playful", base: "playful", zh: "那隻小狗非常調皮，整天追著自己的尾巴跑。" },
    { s: "She became {blank} when she listened to her favorite song.", blank: "sentimental", base: "sentimental", zh: "當她聽到自己最喜歡的歌曲時，她變得充滿感情。" },
    { s: "The statue is made of {blank} materials, not real stone.", blank: "artificial", base: "artificial", zh: "這座雕像是用人工材料製成的，不是真正的石頭。" },
    { s: "If you don't clean your teeth, they will start to {blank}.", blank: "decay", base: "decay", zh: "如果你不刷牙，牙齒就會開始腐爛。" },
    { s: "He decided to {blank} his old clothes to the charity.", blank: "donate", base: "donate", zh: "他決定把他的舊衣服捐贈給慈善機構。" },
    { s: "The {blank} of the stray cat brought joy to the family.", blank: "adoption", base: "adoption", zh: "收養那隻流浪貓給這個家庭帶來了快樂。" },
    { s: "You can find more information on our official {blank}.", blank: "website", base: "website", zh: "你可以在我們的官方網站上找到更多資訊。" },
    { s: "The new app improves {blank} for users with visual impairments.", blank: "accessibility", base: "accessibility", zh: "新的應用程式提高了視障使用者的易觸及性。" },
    { s: "She plans to {blank} in marine biology after university.", blank: "specialize", base: "specialize", zh: "她計劃大學畢業後專門研究海洋生物學。" },
    { s: "The car's {blank} detected an obstacle and stopped the engine.", blank: "sensor", base: "sensor", zh: "汽車的感測器偵測到障礙物並切斷了引擎。" },
    { s: "The enthusiasm for the new product was {blank} among the fans.", blank: "contagious", base: "contagious", zh: "粉絲們對新產品的熱情具有感染力。" },
    { s: "He sought professional {blank} before making the investment.", blank: "consultation", base: "consultation", zh: "他在進行投資前尋求了專業諮詢。" },
    { s: "Only a {blank} of the population has access to clean water.", blank: "fraction", base: "fraction", zh: "只有極小部分的居民能獲得乾淨的水。" },
    { s: "The virus is {blank} and can cause severe health issues.", blank: "deadly", base: "deadly", zh: "這種病毒是致命的，可能導致嚴重的健康問題。" },
    { s: "We need to find a {blank} hotel for the business trip.", blank: "affordable", base: "affordable", zh: "我們需要為商務旅行找一家買得起的酒店。" },
    { s: "The Eiffel Tower is a famous {blank} of Paris.", blank: "landmark", base: "landmark", zh: "艾菲爾鐵塔是巴黎著名的地標。" },
    { s: "Please {blank} the remote control before I need it.", blank: "grab", base: "grab", zh: "請在我需要之前迅速拿起遙控器。" },
    { s: "The city attracts millions of {blank} every year.", blank: "tourists", base: "tourist", zh: "這個城市每年吸引數百萬名遊客。" },
    { s: "{blank} is a major industry in this coastal region.", blank: "Tourism", base: "tourism", zh: "旅遊業是這個沿海地區的主要產業。" },
    { s: "The project will {blank} several departments in the company.", blank: "involve", base: "involve", zh: "該項目將涉及公司內的幾個部門。" },
    { s: "The director cut a short {blank} from the movie for the trailer.", blank: "clip", base: "clip", zh: "導演從電影中剪輯了一個片段用於預告片。" },
    { s: "The study covers the entire {blank} of human emotions.", blank: "spectrum", base: "spectrum", zh: "这项研究涵盖了人类情感的各个层面。" },
    { s: "The {blank} made the whole audience laugh with his funny jokes.", blank: "comedian", base: "comedian", zh: "那位喜劇演員用他有趣的笑話逗樂了全場觀眾。" },
    { s: "The {blank} of the song is very fast and energetic.", blank: "rhythm", base: "rhythm", zh: "這首歌的節奏非常快且充滿活力。" },
    { s: "She has been studying {blank} since she was five years old.", blank: "ballet", base: "ballet", zh: "她從五歲起就開始學習芭蕾舞。" },
    { s: "It was {blank} of him to jump into the cold river to save the dog.", blank: "courageous", base: "courageous", zh: "他跳進冰冷的河裡救狗，真是勇敢。" },
    { s: "The new restaurant gained a lot of {blank} quickly after it opened.", blank: "popularity", base: "popularity", zh: "這家新餐廳開業後很快獲得了很高的知名度。" },
    { s: "Please add your {blank} at the bottom of the contract.", blank: "signature", base: "signature", zh: "請在合約底部加上你的簽名。" },
    { s: "The scientist made a {blank} discovery that changed our understanding of the universe.", blank: "remarkable", base: "remarkable", zh: "這位科學家做出一項非凡的發現，改變了我們對宇宙的認知。" },
    { s: "The company must follow {blank} guidelines when handling customer data.", blank: "ethical", base: "ethical", zh: "公司在處理客戶數據時必須遵守合乎道德的準則。" },
    { s: "The villain had a sinister {blank} to take over the world.", blank: "scheme", base: "scheme", zh: "反派有一個陰謀要接管世界。" },
    { s: "As a {blank}, I want to get a better price for this product.", blank: "consumer", base: "consumer", zh: "作為消費者，我想為這個產品拿到更好的價格。" },
    { s: "Bonuses are a great {blank} for employees to work harder.", blank: "incentive", base: "incentive", zh: "獎金是激勵員工更努力工作的絕佳動力。" },
    { s: "He was caught {blank} crossing the border with stolen goods.", blank: "illegally", base: "illegally", zh: "他因非法攜帶贓物越境而被捕。" },
    { s: "Her {blank} in marketing helped the company launch a successful campaign.", blank: "expertise", base: "expertise", zh: "她在行銷方面的專業知識幫助公司推出了一個成功的活動。" },
    { s: "He felt guilty for {blank} his friend's trust by telling the secret.", blank: "betray", base: "betray", zh: "他因為說出秘密而辜負了朋友的信任，感到內疚。" },
    { s: "The {blank} over the property rights lasted for two years.", blank: "lawsuit", base: "lawsuit", zh: "關於產權的訴訟持續了兩年。" },
    { s: "We had an {blank} meeting with the CEO during the conference.", blank: "unexpected", base: "unexpected", zh: "我們在會議期間與執行長進行了一次意想不到的會面。" },
    { s: "The old man wore a {blank} coat that had seen better days.", blank: "ragged", base: "ragged", zh: "那位老人穿著一件破舊的外套，早已不是從前的樣子。" },
    { s: "The {blank} helped me find a rare book about history.", blank: "librarian", base: "librarian", zh: "圖書館員幫我找到了一本關於歷史的稀有書籍。" },
    { s: "We are having a barbecue party in the {blank} this weekend.", blank: "backyard", base: "backyard", zh: "我們這週末要在後院舉辦烤肉派對。" },
    { s: "Farmers put in a lot of hard {blank} to grow crops.", blank: "labor", base: "labor", zh: "農民們付出大量辛勤勞動來種植作物。" },
    { s: "I had a strange {blank} with a stranger on the subway.", blank: "encounter", base: "encounter", zh: "我在地鐵上與一位陌生人有一次奇怪的相遇。" },
    { s: "The teacher gave us a difficult {blank} on grammar.", blank: "assignment", base: "assignment", zh: "老師給了我們一份關於語法的困難作業。" },
    { s: "The {blank} of time travel is still purely theoretical.", blank: "concept", base: "concept", zh: "時間旅行的概念仍然純粹是理論性的。" },
    { s: "The student committee needs to {blank} the annual cultural festival by next week.", blank: "organize", base: "organize", zh: "學生委員會需要在下週前籌劃年度文化節。" },
    { s: "Her {blank} solution to the math problem impressed the teacher.", blank: "creative", base: "creative", zh: "她富有創意的數學解題方法讓老師印象深刻。" },
    { s: "Smoking is widely recognized as {blank} to human health.", blank: "harmful", base: "harmful", zh: "吸煙被廣泛認為對人體健康有害。" },
    { s: "He {blank} the thought of failing the final exam.", blank: "dreaded", base: "dread", zh: "他害怕期末考試不及格。" },
    { s: "Regular exercise helps to {blank} your immune system.", blank: "strengthen", base: "strengthen", zh: "定期運動有助於鞏固你的免疫系統。" },
    { s: "A good teacher should know how to {blank} students to learn actively.", blank: "motivate", base: "motivate", zh: "好老師應該知道如何激勵學生主動學習。" },
    { s: "The referee remained {blank} during the heated debate between the two teams.", blank: "neutral", base: "neutral", zh: "在兩隊激烈的爭論中，裁判保持中立。" },
    { s: "Detectives are trying to figure out the criminal's {blank} for the robbery.", blank: "motive", base: "motive", zh: "偵探正在試圖查明罪犯搶劫的動機。" },
    { s: "The magician created an {blank} that made the audience believe the bird was real.", blank: "illusion", base: "illusion", zh: "魔術師製造了一個錯覺，讓觀眾相信那隻鳥是真的。" },
    { s: "Smartphones have become {blank} among teenagers in recent years.", blank: "widespread", base: "widespread", zh: "近幾年來，智慧型手機在青少年中已非常普遍。" },
    { s: "Common sense should {blank} over superstition in decision-making.", blank: "prevail", base: "prevail", zh: "在決策中，常識應該壓過迷信。" },
    { s: "It is {blank} to ask for a refund if you have not opened the package.", blank: "legitimate", base: "legitimate", zh: "如果你沒有拆開包裝，要求退款是合理的。" },
    { s: "The {blank} mistake in the contract caused a huge loss for the company.", blank: "deliberate", base: "deliberate", zh: "合約中刻意的錯誤給公司造成了巨大損失。" },
    { s: "Based on my experience, I would give you a {blank} to try this new restaurant.", blank: "recommendation", base: "recommendation", zh: "根據我的經驗，我會建議你試試這家新餐廳。" },
    { s: "Reading is one of my favorite forms of {blank} after work.", blank: "recreation", base: "recreation", zh: "閱讀是我下班後最喜歡的消遣方式之一。" },
    { s: "The construction company {blank} the project cost at two million dollars.", blank: "estimated", base: "estimate", zh: "建築公司估計該項目的成本為兩百萬美元。" },
    { s: "This {blank} thermometer can measure body temperature without touching the skin.", blank: "noncontact", base: "noncontact", zh: "這款非接觸式體溫計可以在不接觸皮膚的情況下測量體溫。" },
    { s: "The team switched from a {blank} strategy to a defensive one in the second half.", blank: "offensive", base: "offensive", zh: "球隊在下半場從進攻策略轉變為防衛策略。" },
    { s: "Many citizens {blank} the new tax policy because it increases their burden.", blank: "oppose", base: "oppose", zh: "許多市民反對新的稅收政策，因為它增加了他們的負擔。" },
    { s: "The goalkeeper played a {blank} role in saving the penalty kick.", blank: "defensive", base: "defensive", zh: "守門員在撲救點球中發揮了防衛性的作用。" },
    { s: "The lake at sunset looks very {blank}, like a painting.", blank: "poetic", base: "poetic", zh: "日落時分的湖泊看起來充滿詩意，像一幅畫。" },
    { s: "Don't {blank} him about his new haircut; he is already sensitive about it.", blank: "flatter", base: "flatter", zh: "別奉承他的新髮型；他對這件事已經很敏感了。" },
    { s: "She began to {blank} when the teacher called her name in front of the class.", blank: "blush", base: "blush", zh: "當老師在全班面前叫她的名字時，她開始臉紅。" },
    { s: "Enter the following {blank} to start the AI assistant: 'Hello'.", blank: "prompt", base: "prompt", zh: "輸入以下指令以啟動AI助手：'Hello'。" },
    { s: "Please {blank} the original source in your academic paper.", blank: "reference", base: "reference", zh: "請在學術論文中提到原始來源作為參考。" },
    { s: "Her {blank} smile made everyone feel welcome at the party.", blank: "genuine", base: "genuine", zh: "她真誠的微笑讓派對上的每個人都感到受歡迎。" },
    { s: "It was {blank} that he had been lying to us about his past.", blank: "evident", base: "evident", zh: "顯而易見的是，他一直在對我們撒謊關於他的過去。" },
    { s: "Investing in the stock market can be a {blank} endeavor for beginners.", blank: "risky", base: "risky", zh: "對於初學者來說，在股票市場投資可能是一項有風險的舉措。" },
    { s: "There was a {blank} improvement in her grades after the tutoring.", blank: "noticeable", base: "noticeable", zh: "在輔導之後，她的成績有了顯著的改善。" },
    { s: "The {blank} of the situation was that the thief was actually the owner's brother.", blank: "irony", base: "irony", zh: "這個情況的諷刺之處在於，小偷竟然是主人的兄弟。" },
    { s: "The company offers a bright {blank} for young engineers.", blank: "prospect", base: "prospect", zh: "該公司為年輕工程師提供了光明的前景。" },
    { s: "The committee {blank} five members from different departments.", blank: "comprises", base: "comprise", zh: "委員會由來自不同部門的五名成員組成。" },
    { s: "The {blank} traveled to remote villages to spread his message.", blank: "missionary", base: "missionary", zh: "那位傳教士前往偏遠的村莊傳播他的教義。" },
    { s: "She {blank} that she was not responsible for the mistake.", blank: "asserted", base: "assert", zh: "她堅持認為她不對這個錯誤負責。" },
    { s: "The university {blank} him a full scholarship for his excellent performance.", blank: "granted", base: "grant", zh: "大學因他出色的表現授予他全額獎學金。" },
    { s: "The company developed a {blank} plan to expand into the Asian market.", blank: "strategic", base: "strategic", zh: "該公司制定了一項戰略性計劃，以擴展到亞洲市場。" },
    { s: "He felt a deep sense of {blank} after receiving the award.", blank: "honor", base: "honor", zh: "在獲得獎項後，他感到深深的榮譽感。" },
    { s: "Her {blank} to the community was recognized by the local government.", blank: "contribution", base: "contribution", zh: "她對社區的貢獻得到了地方政府的認可。" },
    { s: "The actor wore an elaborate {blank} for the historical drama.", blank: "costume", base: "costume", zh: "那位演員在歷史劇中穿著一套精緻的戲服。" },
    { s: "She expressed her {blank} for the kind help she received.", blank: "gratitude", base: "gratitude", zh: "她表達了對所收到的善意幫助的感激之情。" },
    { s: "The winner of the competition received a prestigious {blank}.", blank: "award", base: "award", zh: "比賽的獲勝者收到了一個聲望很高的獎項。" },
    { s: "The voters {blank} a new president for the next four years.", blank: "elected", base: "elect", zh: "選民選出了一位新總統，任期為四年。" },
    { s: "Do not {blank} the small details that might affect the outcome.", blank: "overlook", base: "overlook", zh: "不要忽略可能影響結果的小細節。" },
    { s: "The sunset over the ocean was absolutely {blank}.", blank: "gorgeous", base: "gorgeous", zh: "海面上的日落絕對非常漂亮。" },
    { s: "He is a {blank} teacher who is always ready to help students.", blank: "beloved", base: "beloved", zh: "他是一位深受喜愛的老師，總是樂於幫助學生。" },
    { s: "The statue was made of pure {blank} and gold.", blank: "copper", base: "copper", zh: "這座雕像是由純銅和金製成的。" },
    { s: "National parks are essential for protecting {blank} in its natural habitat.", blank: "wildlife", base: "wildlife", zh: "國家公園對於保護自然棲息地中的野生動植物至關重要。" },
    { s: "We took a {blank} across the river to reach the other side.", blank: "ferry", base: "ferry", zh: "我們乘坐渡輪過河到達對岸。" },
    { s: "The {blank} in this neighborhood are very friendly.", blank: "residents", base: "resident", zh: "這個社區的居民非常友好。" },
    { s: "The doctor examined the patient's {blank} features carefully.", blank: "facial", base: "facial", zh: "醫生仔細檢查了病人的面部特徵。" }
  ],
  "NOV1": [
    { s: "The city {blank} voted to approve the new budget for next year.", blank: "council", base: "council", zh: "市議會投票批准了明年的新預算。" },
    { s: "The company launched a global advertising {blank} to promote its new product.", blank: "campaign", base: "campaign", zh: "該公司啟動了一場全球廣告活動來推廣其新產品。" },
    { s: "She gave him a stern {blank} when he told the inappropriate joke.", blank: "frown", base: "frown", zh: "當他講了那個不恰當的笑話時，她嚴肅地對他皺了皺眉。" },
    { s: "Please {blank} your application form before the deadline.", blank: "submit", base: "submit", zh: "請在截止日期前提交您的申請表。" },
    { s: "Every citizen has the right to cast a {blank} in the election.", blank: "ballot", base: "ballot", zh: "每位公民都有權在選舉中投票。" },
    { s: "The sports team is very {blank} and always tries to win every game.", blank: "competitive", base: "competitive", zh: "這支運動隊非常具有競爭力，總是努力贏下每一場比賽。" },
    { s: "The mechanic checked the {blank} to ensure the car engine was running smoothly.", blank: "gear", base: "gear", zh: "機師檢查了齒輪，以確保汽車引擎運轉順暢。" },
    { s: "The corporation was forced to {blank} the details of the internal investigation.", blank: "disclose", base: "disclose", zh: "該公司被迫揭露內部調查的細節。" },
    { s: "Be careful not to step on the cat's {blank} while it is sleeping.", blank: "paw", base: "paw", zh: "當貓睡覺時，小心不要踩到它的爪子。" },
    { s: "You must have a valid {blank} to travel internationally.", blank: "passport", base: "passport", zh: "進行國際旅行必須持有有效的護照。" },
    { s: "The website provides up-to-date {blank} about the latest technology trends.", blank: "information", base: "information", zh: "該網站提供關於最新科技趨勢的最新資訊。" },
    { s: "The rapid {blank} of the city has led to increased traffic congestion.", blank: "expansion", base: "expansion", zh: "城市的快速擴張導致了交通擁堵的加劇。" },
    { s: "I will always {blank} the memories of my childhood in the countryside.", blank: "cherish", base: "cherish", zh: "我會永遠珍愛我在鄉下度過的童年回憶。" },
    { s: "Hard work is its own {blank}, but a salary is also important.", blank: "reward", base: "reward", zh: "努力工作本身就是回報，但薪水也很重要。" },
    { s: "The self-made {blank} donated a large sum of money to the local hospital.", blank: "millionaire", base: "millionaire", zh: "這位白手起家的百萬富翁向當地醫院捐了一大筆錢。" },
    { s: "She hopes to {blank} her grandfather's business after he retires.", blank: "inherit", base: "inherit", zh: "她希望祖父退休後能繼承他的事業。" },
    { s: "The company is facing a serious {blank} crisis due to high debt.", blank: "financial", base: "financial", zh: "由於債務高企，該公司正面臨嚴重的財務危機。" },
    { s: "It is recommended to consume {blank} amounts of salt for better health.", blank: "moderate", base: "moderate", zh: "為了健康，建議適量食用鹽。" },
    { s: "Students need to {blank} a certain level of proficiency in English.", blank: "acquire", base: "acquire", zh: "學生需要獲得一定的英語熟練程度。" },
    { s: "The {blank} of the data is crucial for the success of the experiment.", blank: "consistency", base: "consistency", zh: "數據的一致性對於實驗的成功至關重要。" },
    { s: "Many families choose to {blank} in the stock market to grow their wealth.", blank: "invest", base: "invest", zh: "許多家庭選擇在股市投資以增長財富。" },
    { s: "The company's logo has a {blank} design that makes it easily recognizable.", blank: "distinctive", base: "distinctive", zh: "該公司的標誌具有獨特的設計，使其很容易被識別。" },
    { s: "He bought a {blank} computer so he could work from anywhere.", blank: "portable", base: "portable", zh: "他買了一台便攜式電腦，以便可以在任何地方工作。" },
    { s: "Solving complex puzzles requires strong {blank} ability.", blank: "mental", base: "mental", zh: "解決複雜的謎題需要強健的智力。" },
    { s: "The coach developed a new {blank} to defeat the opposing team.", blank: "strategy", base: "strategy", zh: "教練制定了一項新策略以擊敗對手。" },
    { s: "My {blank} is failing; I can't remember where I put my keys.", blank: "recall", base: "recall", zh: "我的記憶力正在衰退；我想不起把鑰匙放在哪裡了。" },
    { s: "People need time for {blank} activities to reduce stress.", blank: "leisure", base: "leisure", zh: "人們需要時間進行休閒活動來減輕壓力。" },
    { s: "The high school class held a {blank} after twenty years.", blank: "reunion", base: "reunion", zh: "高中班級在二十年後舉行了一次聚會。" },
    { s: "The contract must be signed {blank} to be valid.", blank: "legally", base: "legally", zh: "合約必須依法簽署才有效。" },
    { s: "Scientists studied the {blank} changes in the plant's DNA.", blank: "biological", base: "biological", zh: "科學家研究了植物DNA中的生物學變化。" },
    { s: "The accident caused him severe {blank} that took years to heal.", blank: "trauma", base: "trauma", zh: "這場事故給他造成了嚴重的心理創傷，花了數年才癒合。" },
    { s: "She began to {blank} when she heard the news of her friend's passing.", blank: "grieve", base: "grieve", zh: "當她聽到朋友去世的消息時，開始悲痛起來。" },
    { s: "His rude behavior served to {blank} him from his colleagues.", blank: "alienate", base: "alienate", zh: "他的無禮行為使他與同事們疏遠。" },
    { s: "If negotiation fails, we may have to {blank} to litigation.", blank: "resort", base: "resort", zh: "如果談判失敗，我們可能不得不訴諸訴訟。" },
    { s: "The villain attempted to {blank} the CEO's daughter for ransom.", blank: "kidnap", base: "kidnap", zh: "反派企圖綁架CEO的女兒以索取贖金。" },
    { s: "Children are particularly {blank} to online predators.", blank: "vulnerable", base: "vulnerable", zh: "兒童特別容易受到網絡掠食者的侵害。" },
    { s: "He sought {blank} but found it difficult to handle the pressure.", blank: "fame", base: "fame", zh: "他追求名聲，但發現很難應對壓力。" },
    { s: "In many countries, secondary education is {blank} for all students.", blank: "compulsory", base: "compulsory", zh: "在許多國家，中學教育對所有學生都是強制性的。" },
    { s: "The singer performed a {blank} concert in the small theater.", blank: "solo", base: "solo", zh: "這位歌手在小劇院舉行了一場獨唱音樂會。" },
    { s: "Please check the {blank} of the email before replying.", blank: "content", base: "content", zh: "在回覆之前，請檢查郵件的內容。" },
    { s: "The author decided to {blank} the new chapter after the main character.", blank: "entitle", base: "entitle", zh: "作者決定以主角的名字為新章節命名。" },
    { s: "The roller coaster ride really {blank} the young children.", blank: "thrill", base: "thrill", zh: "坐雲霄飛車讓孩子們非常興奮。" },
    { s: "All the family members attended the holiday {blank} at the park.", blank: "gathering", base: "gathering", zh: "所有家庭成員都參加了在公園舉行的節日聚會。" },
    { s: "The company plans to {blank} its latest smartphone model next month.", blank: "launch", base: "launch", zh: "該公司計劃下個月推出其最新型號的智慧型手機。" },
    { s: "Her speech {blank} many students to pursue their dreams.", blank: "inspire", base: "inspire", zh: "她的演說激勵許多學生去追尋夢想。" },
    { s: "The {blank} gold ring caught the light beautifully.", blank: "shiny", base: "shiny", zh: "那枚閃亮的金戒指在光線下顯得格外美麗。" },
    { s: "Many teenagers spend hours scrolling through {blank} every day.", blank: "social media", base: "social media", zh: "許多青少年每天花幾個小時瀏覽社群媒體。" }
  ],
  "NOV2": [
    { s: "The {blank} design of the building attracts many tourists.", blank: "modern", base: "modern", zh: "這棟建築的新潮設計吸引了許多遊客。" },
    { s: "This restaurant serves {blank} Italian pasta made from scratch.", blank: "authentic", base: "authentic", zh: "這家餐廳提供從零開始製作的正宗義大利麵。" },
    { s: "The invention of the internet marked a new {blank} in human communication.", blank: "era", base: "era", zh: "網際網路的發明標誌著人類通訊的一個新時代。" },
    { s: "She received a {blank} for her outstanding performance in the competition.", blank: "distinction", base: "distinction", zh: "她因在比賽中的出色表現而獲得一項殊榮。" },
    { s: "Living in a {blank} area means having access to many job opportunities.", blank: "metropolitan", base: "metropolitan", zh: "居住在大都市地區意味著能接觸到許多工作機會。" },
    { s: "We spent the afternoon watching the fish swim in the {blank}.", blank: "aquarium", base: "aquarium", zh: "我們花了一整個下午在水族館看魚兒游動。" },
    { s: "The main {blank} of the city is the historic castle in the center.", blank: "attraction", base: "attraction", zh: "這座城市的主要景點是市中心的历史城堡。" },
    { s: "The ship sailed out of the {blank} and into the open ocean.", blank: "gulf", base: "gulf", zh: "船駛出海灣，進入公海。" },
    { s: "We walked along the {blank} to enjoy the view of the sunset.", blank: "pier", base: "pier", zh: "我們沿著棧橋散步，欣賞夕陽美景。" },
    { s: "Let's {blank} some vegetables for our dinner party tonight.", blank: "grill", base: "grill", zh: "我們來為今晚的派對燒烤一些蔬菜吧。" },
    { s: "They went to the mountains to {blank} under the clear night sky.", blank: "stargaze", base: "stargaze", zh: "他們去山上在清澈的夜空下觀星。" },
    { s: "The hotel room has {blank} space for two people to relax comfortably.", blank: "ample", base: "ample", zh: "這間酒店客房有充裕的空間，讓兩個人可以舒適地放鬆。" },
    { s: "The {blank} was confused about which path to take in the forest.", blank: "adolescent", base: "adolescent", zh: "那個青少年在森林中對該走哪條路感到困惑。" },
    { s: "It is illegal to {blank} employees in the workplace.", blank: "harass", base: "harass", zh: "在工作場所騷擾員工是非法的。" },
    { s: "The politician was accused of trying to {blank} public opinion.", blank: "manipulate", base: "manipulate", zh: "該政客被指控試圖操縱公眾輿論。" },
    { s: "The street {blank} sold fresh fruits and vegetables every morning.", blank: "vendor", base: "vendor", zh: "街邊小販每天早上都賣新鮮的水果和蔬菜。" },
    { s: "The lion is a dangerous {blank} that hunts for food at night.", blank: "predator", base: "predator", zh: "獅子是一種危險的掠食者，在夜間捕獵食物。" },
    { s: "The mouse was caught by the cat and became its {blank}.", blank: "prey", base: "prey", zh: "老鼠被貓抓住，成了它的獵物。" },
    { s: "Be {blank} when crossing the street to avoid accidents.", blank: "cautious", base: "cautious", zh: "過馬路時要謹慎，以避免事故。" },
    { s: "I was {blank} all night because I couldn't fall asleep.", blank: "awake", base: "awake", zh: "我一整晚都醒著，因為我無法入睡。" },
    { s: "Please {blank} on the lesson and avoid looking at your phone.", blank: "concentrate", base: "concentrate", zh: "請專心聽課，不要看手機。" },
    { s: "Volunteers play a vital role in {blank} to the community's welfare.", blank: "contributing", base: "contribute", zh: "志願者在促進社區福祉方面扮演著關鍵角色。" },
    { s: "The company announced a {blank} in sales due to economic downturns.", blank: "decrease", base: "decrease", zh: "由於經濟衰退，公司宣布銷售額下降。" },
    { s: "The final exams are scheduled for the end of this {blank}.", blank: "semester", base: "semester", zh: "期末考試安排在本學期結束時進行。" },
    { s: "He couldn't help but {blank} at the beautiful sunset.", blank: "stare", base: "stare", zh: "他不禁凝視著那美丽的日落。" },
    { s: "The signal was so weak that the phone could {blank} connect to the network.", blank: "barely", base: "barely", zh: "訊號太弱，手機幾乎無法連接到網絡。" },
    { s: "We need to assess the current {blank} before making any decisions.", blank: "situation", base: "situation", zh: "在做出任何決定之前，我們需要評估目前的處境。" },
    { s: "Look {blank} and you will see the birds flying in the sky.", blank: "overhead", base: "overhead", zh: "抬頭看，你會看到鳥在天空中飛翔。" },
    { s: "The {blank} in the leaves changes color during autumn.", blank: "pigment", base: "pigment", zh: "葉子中的色素在秋天會變色。" },
    { s: "The sudden news of the layoffs began to {blank} the employees.", blank: "overwhelm", base: "overwhelm", zh: "裁員的突然消息開始讓員工們感到壓倒性的壓力。" },
    { s: "New technology can {blank} communication between distant friends.", blank: "facilitate", base: "facilitate", zh: "新技術可以促進遠方朋友之間的溝通。" },
    { s: "Solar panels {blank} electricity from sunlight.", blank: "generate", base: "generate", zh: "太陽能板從陽光中產生電力。" },
    { s: "Mistakes are part of learning, so don't be afraid of the {blank} process.", blank: "inevitable", base: "inevitable", zh: "錯誤是學習的一部分，所以不要害怕這不可避免的過程。" },
    { s: "Old trees {blank} their leaves every autumn.", blank: "shed", base: "shed", zh: "老樹每年秋天都會脫落葉子。" },
    { s: "The two companies decided to {blank} to form a larger corporation.", blank: "merge", base: "merge", zh: "兩家公司決定合併以組成一個更大的企業。" },
    { s: "The {blank} weather conditions delayed the outdoor event.", blank: "adverse", base: "adverse", zh: "不利的天氣情況導致戶外活動延期。" },
    { s: "She has a {blank} personality and rarely seeks the spotlight.", blank: "modest", base: "modest", zh: "她性格謙遜，很少尋求關注。" },
    { s: "Despite the difficult {blank}, he remained optimistic.", blank: "circumstance", base: "circumstance", zh: "儘管形勢艱難，他依然保持樂觀。" },
    { s: "Plants are known for being {blank} to changing environmental conditions.", blank: "resilient", base: "resilient", zh: "植物以對變化環境條件具有強韌性而聞名。" },
    { s: "The team had to {blank} the opponent's strong attack to win the game.", blank: "counter", base: "counter", zh: "球隊必須反擊對方的強烈進攻才能贏得比賽。" },
    { s: "She gave me a sincere {blank} for my presentation.", blank: "compliment", base: "compliment", zh: "她真誠地稱讚了我的簡報。" },
    { s: "The cat has a soft, {blank} coat that is pleasant to touch.", blank: "fluffy", base: "fluffy", zh: "這隻貓有著柔軟、毛茸茸的皮毛，摸起來很舒服。" },
    { s: "The {blank} explored the ancient ruins with a map and compass.", blank: "traveler", base: "traveler", zh: "那名旅行者帶著地圖和指南針探索了古老的遺跡。" },
    { s: "The astronauts completed their {blank} to the moon successfully.", blank: "mission", base: "mission", zh: "宇航員們成功完成了登月任務。" },
    { s: "Every {blank} on the train checked their ticket before boarding.", blank: "passenger", base: "passenger", zh: "火車上的每位乘客在登車前都檢查了車票。" },
    { s: "His {blank} at the party made everyone feel welcome.", blank: "presence", base: "presence", zh: "他在派對上的出現讓每個人都感到受歡迎。" },
    { s: "The atmosphere in the room became {blank} when the boss entered.", blank: "tense", base: "tense", zh: "當老闆進門時，房間裡的氣氛變得緊張起來。" }
  ],
  "12": [
    { s: "She felt a sense of {blank} before the final exam.", blank: "anxiety", base: "anxiety", zh: "她在期末考試前感到一陣焦慮。" },
    { s: "The view from the top of the mountain was truly {blank}.", blank: "magnificent", base: "magnificent", zh: "從山頂看到的景色真是非凡壯麗。" },
    { s: "Self-{blank} is essential for success in sports.", blank: "discipline", base: "discipline", zh: "自我紀律對於運動上的成功至關重要。" },
    { s: "The manager decided to {blank} the employee for repeated tardiness.", blank: "dismiss", base: "dismiss", zh: "經理決定因屢次遲到而開除該員工。" },
    { s: "The young puppy starts to {blank} its mother in size.", blank: "resemble", base: "resemble", zh: "這隻小幼犬開始在體型上與其母親相似。" },
    { s: "Citizens gathered in the square to {blank} against the new policy.", blank: "protest", base: "protest", zh: "市民聚集在廣場抗議新政策。" },
    { s: "The boat began to {blank} down the river after the engine failed.", blank: "drift", base: "drift", zh: "引擎故障後，小船開始沿河漂流。" },
    { s: "Public {blank} has become more efficient in this city.", blank: "transportation", base: "transportation", zh: "這個城市的公共運輸變得更加有效率。" },
    { s: "His {blank} from the flu took longer than expected.", blank: "recovery", base: "recovery", zh: "他從流感中痊癒的時間比預期的長。" },
    { s: "The horror movie filled the audience with {blank}.", blank: "terror", base: "terror", zh: "那部恐怖片讓觀眾充滿了恐懼。" },
    { s: "Despite his fame, he remains a very {blank} person.", blank: "modest", base: "modest", zh: "儘管他很有名，但他仍然是一個非常謙虛的人。" },
    { s: "The building has a {blank} architectural style that attracts many tourists.", blank: "peculiar", base: "peculiar", zh: "這棟建築擁有獨特的建築風格，吸引了許多遊客。" },
    { s: "He built a strong {blank} as a reliable engineer over the years.", blank: "reputation", base: "reputation", zh: "多年來，他建立了作為一名可靠工程師的良好名聲。" },
    { s: "There is {blank} proof that the earth is round.", blank: "absolute", base: "absolute", zh: "有絕對的證據證明地球是圓的。" },
    { s: "The {blank} of the negotiation was a mutual agreement.", blank: "outcome", base: "outcome", zh: "談判的結果是達成了一項雙邊協議。" },
    { s: "Please {blank} your funds from the bank before the holiday.", blank: "withdraw", base: "withdraw", zh: "請在假期前從銀行提取你的資金。" },
    { s: "We visited the {blank} to honor the heroes of the war.", blank: "monument", base: "monument", zh: "我們參觀了紀念碑以紀念戰爭中的英雄。" },
    { s: "Her {blank} talent for painting was evident from a young age.", blank: "artistic", base: "artistic", zh: "她對繪畫的藝術天賦從年幼時就顯而易見。" },
    { s: "We are {blank} the arrival of the guests at the airport.", blank: "awaiting", base: "await", zh: "我們正在機場等待客人的到來。" },
    { s: "The package was {blank} to the customer's door within 24 hours.", blank: "conveyed", base: "convey", zh: "包裹在24小時內被運送到客戶的家門口。" },
    { s: "He had to {blank} the coffee beans by hand because the machine was broken.", blank: "grind", base: "grind", zh: "因為機器壞了，他不得不手動研磨咖啡豆。" },
    { s: "The museum will {blank} a collection of ancient artifacts next month.", blank: "exhibit", base: "exhibit", zh: "博物館下個月將展示一批古代文物。" },
    { s: "I am truly {blank} for your help during this difficult time.", blank: "grateful", base: "grateful", zh: "我非常感激你在這段困難時期的幫助。" },
    { s: "She walked into the ballroom with a {blank} that captivated everyone.", blank: "grace", base: "grace", zh: "她帶著一種令所有人著迷的優雅走入了舞廳。" },
    { s: "Drivers must remain {blank} to traffic signals and pedestrians.", blank: "alert", base: "alert", zh: "駕駛員必須對交通信號和行人保持警戒。" },
    { s: "There is still a legal {blank} regarding the ownership of the land.", blank: "dispute", base: "dispute", zh: "關於該土地的產權仍存在法律爭執。" },
    { s: "The new technology has {blank} the way we communicate with each other.", blank: "transformed", base: "transform", zh: "新技術已經改變了我們彼此交流的方式。" },
    { s: "He reached {blank} at age 40, finally understanding the value of family.", blank: "maturity", base: "maturity", zh: "他在40歲時達到了成熟，終於理解了家庭的價值。" },
    { s: "The plant died due to the {blank} of its owner who forgot to water it.", blank: "neglect", base: "neglect", zh: "由於主人忘記澆水而忽視它，這株植物枯萎了。" },
    { s: "The team decided to {blank} the project into two smaller phases.", blank: "split", base: "split", zh: "團隊決定將該項目拆分為兩個較小的階段。" },
    { s: "The {blank} of the GPS system is crucial for safe navigation.", blank: "accuracy", base: "accuracy", zh: "GPS系統的精確性對於安全導航至關重要。" },
    { s: "She managed to {blank} the pain and finish the marathon.", blank: "endure", base: "endure", zh: "她忍受著疼痛完成了馬拉松比賽。" },
    { s: "The family {blank} was a heartwarming event after ten years apart.", blank: "reunion", base: "reunion", zh: "分別十年後，家人的團聚是一個溫馨的時刻。" },
    { s: "The novel is a classic {blank} set in the 19th century.", blank: "romance", base: "romance", zh: "這是一部設定在19世紀的經典愛情小說。" },
    { s: "His hands began to {blank} as he approached the stage.", blank: "tremble", base: "tremble", zh: "當他走向舞台時，他的手開始顫抖。" },
    { s: "He couldn't help but {blank} during the boring lecture.", blank: "yawn", base: "yawn", zh: "在枯燥的講座期間，他忍不住打起了呵欠。" },
    { s: "A daily {blank} is essential for maintaining good health.", blank: "workout", base: "workout", zh: "每日鍛鍊對於保持健康至關重要。" },
    { s: "The king was known for his {blank} character and generous spirit.", blank: "noble", base: "noble", zh: "國王以他高貴的品格和慷慨的精神而聞名。" }
  ],
  "13": [
    { s: "It is a great {blank} to be invited to speak at such a prestigious university.", blank: "privilege", base: "privilege", zh: "能夠受邀在如此聲望卓著的大學演講，是一種莫大的榮幸。" },
    { s: "According to the {blank}, the dragon was a powerful guardian of the ancient kingdom.", blank: "legend", base: "legend", zh: "根據傳說，龍是古代王國強大的守護者。" },
    { s: "The artist quickly drew a {blank} to show the client the initial design idea.", blank: "sketch", base: "sketch", zh: "藝術家迅速畫了一張草圖，以向客戶展示初步的設計構想。" },
    { s: "We need to cut costs, {blank} reduce the budget for next year's marketing campaign.", blank: "namely", base: "namely", zh: "我們需要削減成本，換言之，就是減少明年的行銷活動預算。" },
    { s: "The doctor showed great {blank} when comforting the frightened patient.", blank: "humanity", base: "humanity", zh: "醫生在安慰受驚的患者時展現了極大的仁愛。" },
    { s: "He was willing to make a personal {blank} to ensure the project's success.", blank: "sacrifice", base: "sacrifice", zh: "他願意做出個人的犧牲，以確保項目的成功。" },
    { s: "The economic {blank} of the 1930s caused widespread unemployment and poverty.", blank: "depression", base: "depression", zh: "1930年代的經濟蕭條導致了廣泛的失業和貧困。" },
    { s: "A {blank} dog will often stay by its owner's side no matter where they go.", blank: "loyal", base: "loyal", zh: "一隻忠誠的狗無論主人去哪裡，通常都會守在他身邊。" },
    { s: "Please do not {blank} in the conversation between the two colleagues.", blank: "interfere", base: "interfere", zh: "請不要干預兩位同事之間的對話。" },
    { s: "The military {blank} was detected by the radar system while traveling underwater.", blank: "submarine", base: "submarine", zh: "軍用潛水艇在水下航行時被雷達系統探測到。" },
    { s: "Philosophy often deals with {blank} concepts that are difficult to visualize.", blank: "abstract", base: "abstract", zh: "哲學通常處理難以具體化的抽象概念。" },
    { s: "The hiker stopped to admire the beautiful mountain {blank} at sunrise.", blank: "landscape", base: "landscape", zh: "徒步旅行者停下腳步，欣賞日出時美麗的山間景色。" },
    { s: "To understand the joke, you need to know the historical {blank} of the story.", blank: "context", base: "context", zh: "要理解這個笑話，你需要知道這個故事的历史背景。" },
    { s: "Columbus is often remembered as a {blank} in the exploration of the New World.", blank: "pioneer", base: "pioneer", zh: "哥倫布常被記為探索新大陸的先驅。" },
    { s: "Students have free {blank} to the digital library resources from anywhere.", blank: "access", base: "access", zh: "學生可以從任何地方免費存取數位圖書館資源。" },
    { s: "She worked hard for years to {blank} her dream of becoming a doctor.", blank: "fulfill", base: "fulfill", zh: "她努力工作了多年，以實現成為醫生的夢想。" },
    { s: "The long hike completely {blank} the hikers, leaving them unable to move further.", blank: "exhausted", base: "exhaust", zh: "漫長的遠足讓徒步者們完全筋疲力盡，無法再繼續前行。" },
    { s: "The {blank} refused to surrender and continued to fight against the government.", blank: "rebel", base: "rebel", zh: "那名叛徒拒絕投降，並繼續與政府作對。" },
    { s: "Seeing the difficulty of the math problem, the teacher tried to {blank} the students from giving up.", blank: "discourage", base: "discourage", zh: "看到數學題的難度，老師試圖阻止學生們放棄。" },
    { s: "The oil tanker {blank} was anchored in the harbor waiting for the tide to change.", blank: "vessel", base: "vessel", zh: "那艘油輪停泊在港口，等待潮水變化。" },
    { s: "The old castle has a {blank} history that attracts many tourists every year.", blank: "mysterious", base: "mysterious", zh: "這座古老的城堡有著神秘的歷史，每年吸引許多遊客。" },
    { s: "The sunrise over the mountains was so {blank} that it felt like a vision from heaven.", blank: "divine", base: "divine", zh: "山頂的日出如此神聖，感覺像是來自天堂的幻象。" },
    { s: "Traveling first class is often considered a {blank} that not everyone can afford.", blank: "luxury", base: "luxury", zh: "搭乘頭等艙通常被視為一種並非人人都負擔得起的奢侈。" },
    { s: "The doctor managed to {blank} the bleeding by applying pressure to the wound.", blank: "stem", base: "stem", zh: "醫生通過對傷口施加壓力成功止住了出血。" },
    { s: "He put one {blank} in his right ear to listen to the podcast while walking.", blank: "earphone", base: "earphone", zh: "他右耳塞入一個耳機，在走路時聽播客。" },
    { s: "Be careful not to {blank} on the bone while eating the chicken.", blank: "choke", base: "choke", zh: "吃雞肉時小心別被骨頭噎住。" },
    { s: "The cow {blank} the grass slowly to digest it properly.", blank: "chewed", base: "chew", zh: "那頭牛慢慢地咀嚼草料以正確消化。" },
    { s: "After a moment of {blank}, she finally decided to accept the job offer.", blank: "hesitation", base: "hesitation", zh: "猶豫片刻後，她終於決定接受這份工作邀約。" },
    { s: "The {blank} on duty checked the water quality before allowing kids to swim.", blank: "lifeguard", base: "lifeguard", zh: "當值的救生員在允許孩子們游泳前檢查了水質。" },
    { s: "Please check the train {blank} to see what time the next departure is.", blank: "timetable", base: "timetable", zh: "請查看火車時刻表，看看下一班車是什麼時間發車。" },
    { s: "Can you {blank} the main points of the article in one paragraph?", blank: "summarize", base: "summarize", zh: "你能用一段話概述這篇文章的主要觀點嗎？" },
    { s: "The {blank} wore a mask to hide his identity when he entered the bank.", blank: "robber", base: "robber", zh: "那名強盜進入銀行時戴著面具以隱藏身份。" }
  ],
  "14": [
    { s: "The report gave a {blank} view of the events.", blank: "partial", base: "partial", zh: "該報告對事件給出了部分的看法。" },
    { s: "The flood caused a huge {blank} in the village.", blank: "disaster", base: "disaster", zh: "洪水在村裡造成了巨大的災難。" },
    { s: "We suffered a bitter {blank} in the final match.", blank: "defeat", base: "defeat", zh: "我們在決賽中遭受了慘痛的失敗。" },
    { s: "He suffered a {blank} and lost his ability to speak.", blank: "stroke", base: "stroke", zh: "他中風了，失去了說話的能力。" },
    { s: "Please do not {blank} the facts in your story.", blank: "exaggerate", base: "exaggerate", zh: "請不要在你的故事中誇張事實。" },
    { s: "The manager tried to {blank} the situation for the clients.", blank: "clarify", base: "clarify", zh: "經理試圖向客戶澄清情況。" },
    { s: "The {blank} negotiated a peace treaty between the two countries.", blank: "diplomat", base: "diplomat", zh: "這位外交官在兩國之間談判了一項和平條約。" },
    { s: "The US {blank} is located in the center of the city.", blank: "embassy", base: "embassy", zh: "美國大使館位於市中心。" },
    { s: "She sent a warm {blank} card to her friend's birthday.", blank: "greeting", base: "greeting", zh: "她給朋友的生日寄了一張溫暖的問候卡。" },
    { s: "The hiker was {blank} to find water in the desert.", blank: "desperate", base: "desperate", zh: "這位徒步旅行者在沙漠中極度渴望找到水。" },
    { s: "He is a {blank} politician who opposes change.", blank: "conservative", base: "conservative", zh: "他是一位反對變革的保守派政客。" },
    { s: "Show {blank} to the elderly people in your community.", blank: "mercy", base: "mercy", zh: "對你社區裡的老人展現仁慈。" },
    { s: "The water contains many essential {blank} for health.", blank: "mineral", base: "mineral", zh: "這水含有許多對健康必需的礦物質。" },
    { s: "He works at a {blank} law firm in the city.", blank: "respectable", base: "respectable", zh: "他在該市一家體面的律師事務所工作。" },
    { s: "We should {blank} the memories of our childhood.", blank: "cherish", base: "cherish", zh: "我們應該珍惜童年的回憶。" },
    { s: "She works {blank} at the hospital.", blank: "full-time", base: "full-time", zh: "她在醫院全職工作。" },
    { s: "The park is a great place for {blank}.", blank: "recreation", base: "recreation", zh: "公園是休閒娛樂的好地方。" },
    { s: "Be careful with the {blank} of the knife.", blank: "blade", base: "blade", zh: "小心刀鋒。" },
    { s: "He drank a {blank} amount of coffee.", blank: "moderate", base: "moderate", zh: "他喝了適量的咖啡。" },
    { s: "The news gave her great {blank}.", blank: "delight", base: "delight", zh: "這個消息讓她非常欣喜。" },
    { s: "They entered a chess {blank}.", blank: "contest", base: "contest", zh: "他們參加了一場象棋比賽。" },
    { s: "Please {blank} your shoes before entering.", blank: "polish", base: "polish", zh: "請在進入前擦亮你的鞋子。" },
    { s: "Woodworking is a traditional {blank}.", blank: "craft", base: "craft", zh: "木工是一種傳統手藝。" },
    { s: "The children like to {blank} the ball in the yard.", blank: "bounce", base: "bounce", zh: "孩子們喜歡在院子裡拍球。" },
    { s: "The soap created a lot of {blank}.", blank: "foam", base: "foam", zh: "肥皂產生了很多泡沫。" },
    { s: "We need to {blank} with the client.", blank: "negotiate", base: "negotiate", zh: "我們需要與客戶談判。" },
    { s: "The satellite is in {blank} around the Earth.", blank: "orbit", base: "orbit", zh: "衛星在地球軌道上運行。" },
    { s: "Please {blank} some time for me.", blank: "spare", base: "spare", zh: "請為我騰出一些時間。" },
    { s: "The fence acts as a {blank}.", blank: "barrier", base: "barrier", zh: "圍欄起著障礙物的作用。" },
    { s: "It was a {blank} experience.", blank: "fantastic", base: "fantastic", zh: "那是一次極好的經歷。" }
  ],
  "JUL": [
    { s: "The teacher praised her for her {blank} of the new rules.", blank: "acceptance", base: "acceptance", zh: "老師讚揚她對新規則的接受。" },
    { s: "He didn't want to {blank} his friend without proof.", blank: "accuse", base: "accuse", zh: "他不想在沒有證據的情況下指控他的朋友。" },
    { s: "They went on a {blank} in the forest after school.", blank: "adventure", base: "adventure", zh: "他們放學後去森林裡冒險。" },
    { s: "The {blank} on the bus showed a new video game.", blank: "advertisement", base: "advertisement", zh: "公車上的廣告展示了一款新電玩。" },
    { s: "A travel {blank} helped us plan the trip.", blank: "agent", base: "agent", zh: "旅行社的代理人幫我們安排了行程。" },
    { s: "She has an {blank} personality that makes everyone smile.", blank: "agreeable", base: "agreeable", zh: "她有一個讓人愉快的性格，讓大家都笑。" },
    { s: "The clown will {blank} the children at the party.", blank: "amuse", base: "amuse", zh: "小丑會逗樂派對上的孩子們。" },
    { s: "The new movie has a strong {blank} to teenagers.", blank: "appeal", base: "appeal", zh: "這部新電影對青少年有很大的吸引力。" },
    { s: "He showed his {blank} for the gift by writing a thank‑note.", blank: "appreciation", base: "appreciation", zh: "他寫感謝卡表達對禮物的感激。" },
    { s: "One important {blank} of learning a language is listening.", blank: "aspect", base: "aspect", zh: "學習語言的一個重要面向是聽力。" },
    { s: "Please {blank} the file to your email before sending.", blank: "attach", base: "attach", zh: "請在發送前把檔案附加到電子郵件。" },
    { s: "Bright colors can {blank} many insects to the garden.", blank: "attract", base: "attract", zh: "鮮豔的顏色會吸引許多昆蟲到花園。" },
    { s: "The doors open with an {blank} sensor when you approach.", blank: "automatic", base: "automatic", zh: "當你靠近時，門會用自動感應器打開。" },
    { s: "She mixed the {blank} for the pancakes in a bowl.", blank: "batter", base: "batter", zh: "她在碗裡混合麵糊來做煎餅。" },
    { s: "If the light {blank}s, it means the battery is low.", blank: "blink", base: "blink", zh: "如果指示燈閃爍，表示電池電量不足。" },
    { s: "The twins share a strong {blank} that lasts forever.", blank: "bond", base: "bond", zh: "這對雙胞胎有永遠不變的緊密聯繫。" },
    { s: "She is {blank} of solving the math problem on her own.", blank: "capable", base: "capable", zh: "她能夠自行解決這道數學題。" },
    { s: "The {blank} gave me change after I paid for the snack.", blank: "cashier", base: "cashier", zh: "收銀員在我付完零食後找給我零錢。" },
    { s: "We need to {blank} the books by genre in the library.", blank: "categorize", base: "categorize", zh: "我們需要把圖書館的書依類型分類。" },
    { s: "Explorers discovered a hidden {blank} deep in the mountain.", blank: "cavern", base: "cavern", zh: "探險者在山裡深處發現了一個隱蔽的洞穴。" },
    { s: "Water freezes at 0 degrees {blank}.", blank: "Celsius", base: "Celsius", zh: "水在攝氏零度時結冰。" },
    { s: "A dog can be a loyal {blank} during long walks.", blank: "companion", base: "companion", zh: "狗在長途散步時可以是忠實的伴侶。" },
    { s: "The writer will {blank} the story into a short summary.", blank: "condense", base: "condense", zh: "作者會把故事濃縮成簡短的摘要。" },
    { s: "Tree {blank} helps protect the environment.", blank: "conservation", base: "conservation", zh: "樹木保育有助於保護環境。" },
    { s: "Online shopping offers great {blank} for busy people.", blank: "convenience", base: "convenience", zh: "線上購物為忙碌的人提供極大的便利。" },
    { s: "The film {blank} wrote a positive review in the newspaper.", blank: "critic", base: "critic", zh: "影評人在報紙上寫了正面的評論。" },
    { s: "It is {blank} to wear a helmet when riding a bike.", blank: "critical", base: "critical", zh: "騎自行車時戴頭盔是非常關鍵的。" },
    { s: "We should not {blank} others for small mistakes.", blank: "criticize", base: "criticize", zh: "我們不應該批評別人的小錯誤。" },
    { s: "He tried to {blank} his classmates with a fake story.", blank: "deceive", base: "deceive", zh: "他試圖用假故事欺騙同學。" },
    { s: "The hikers began their {blank} down the steep hill at noon.", blank: "descent", base: "descent", zh: "登山者在中午開始下坡下降。" },
    { s: "The police can {blank} a suspect for a few hours.", blank: "detain", base: "detain", zh: "警察可以拘留嫌疑人幾個小時。" },
    { s: "The earthquake left a lot of {blank} in the city.", blank: "devastation", base: "devastation", zh: "地震在城市裡留下了大量的破壞。" },
    { s: "She bought a new electronic {blank} for her phone.", blank: "device", base: "device", zh: "她為手機買了一個新電子裝置。" },
    { s: "Our class uses a {blank} textbook on tablets.", blank: "digital", base: "digital", zh: "我們班在平板上使用數位教科書。" },
    { s: "He felt {blank} after failing the test.", blank: "discouragement", base: "discouragement", zh: "他在考試失敗後感到沮喪。" },
    { s: "It is wrong to {blank} against people because of their skin color.", blank: "discriminate", base: "discriminate", zh: "因膚色而歧視他人是錯誤的。" },
    { s: "The crew will {blank} the old bridge next week.", blank: "dismantle", base: "dismantle", zh: "工作人員下週將拆除舊橋。" },
    { s: "There is a clear {blank} between fact and opinion.", blank: "distinction", base: "distinction", zh: "事實與意見之間有明顯的區別。" },
    { s: "The {blank} of the movie is two hours.", blank: "duration", base: "duration", zh: "這部電影的時長是兩小時。" },
    { s: "We learned about {blank} problems in the rainforest.", blank: "ecological", base: "ecological", zh: "我們學習了雨林的生態問題。" },
    { s: "She wants to study {blank} in university.", blank: "economics", base: "economics", zh: "她想在大學學習經濟學。" },
    { s: "I can {blank} a world without pollution.", blank: "envision", base: "envision", zh: "我能想像一個沒有污染的世界。" },
    { s: "The runner will try to {blank} the record this year.", blank: "exceed", base: "exceed", zh: "跑者將嘗試打破今年的紀錄。" },
    { s: "The museum will {blank} ancient pottery tomorrow.", blank: "exhibit", base: "exhibit", zh: "博物館明天將展出古代陶器。" },
    { s: "Our school organized a science {blank} for the fair.", blank: "exhibition", base: "exhibition", zh: "我們學校為展覽會舉辦了科學展。" },
    { s: "She wore an {blank} flower in her hair.", blank: "exotic", base: "exotic", zh: "她在頭髮上戴了一朵異國的花。" },
    { s: "Please {blank} the paper in half.", blank: "fold", base: "fold", zh: "請把紙對折。" },
    { s: "The mountain was a {blank} challenge for the hikers.", blank: "formidable", base: "formidable", zh: "對登山者而言，這座山是一個艱巨的挑戰。" },
    { s: "He felt {blank} when the computer kept crashing.", blank: "frustration", base: "frustration", zh: "當電腦不斷當機時，他感到沮喪。" },
    { s: "Climate change is a {blank} issue that affects everyone.", blank: "global", base: "global", zh: "氣候變遷是一個影響所有人的全球議題。" },
    { s: "I ate a fresh {blank} for breakfast.", blank: "grapefruit", base: "grapefruit", zh: "我早餐吃了一顆新鮮的葡萄柚。" },
    { s: "The {blank} cat ate all the fish.", blank: "greedy", base: "greedy", zh: "那隻貪吃的貓把所有魚都吃光了。" },
    { s: "The {blank} wrote a book about ancient Egypt.", blank: "historian", base: "historian", zh: "那位歷史學家寫了一本關於古埃及的書。" },
    { s: "Can you {blank} the animal in the picture?", blank: "identify", base: "identify", zh: "你能辨認出圖片裡的動物嗎？" },
    { s: "The flashlight will {blank} the dark path.", blank: "illuminate", base: "illuminate", zh: "手電筒會照亮黑暗的道路。" },
    { s: "The ocean has an {blank} amount of water.", blank: "immense", base: "immense", zh: "海洋擁有巨量的水。" },
    { s: "The new law will have a big {blank} on traffic safety.", blank: "impact", base: "impact", zh: "新法規將對交通安全產生重大影響。" },
    { s: "She fought against {blank} in her community.", blank: "injustice", base: "injustice", zh: "她在社區裡抗爭不公。" },
    { s: "The storm will {blank} tonight.", blank: "intensify", base: "intensify", zh: "暴風雨今晚會加劇。" },
    { s: "The game is {blank} and lets you choose the ending.", blank: "interactive", base: "interactive", zh: "這個遊戲是互動式的，讓你選擇結局。" },
    { s: "The teacher asked us to {blank} the poem in our own words.", blank: "interpret", base: "interpret", zh: "老師請我們用自己的話去詮釋那首詩。" },
    { s: "My older brother wants to study {blank} in college.", blank: "journalism", base: "journalism", zh: "我哥哥想在大學學習新聞學。" },
    { s: "The statue represents {blank} for all people.", blank: "liberty", base: "liberty", zh: "那座雕像代表所有人的自由。" },
    { s: "We visited the {blank} for the soldiers who died.", blank: "memorial", base: "memorial", zh: "我們參觀了為陣亡士兵而建的紀念碑。" },
    { s: "He felt {blank} after losing his favorite toy.", blank: "miserable", base: "miserable", zh: "他失去最喜歡的玩具後感到非常悲慘。" },
    { s: "The rumor could {blank} many students.", blank: "mislead", base: "mislead", zh: "那個謠言可能會誤導許多學生。" },
    { s: "The children pretended the big dog was a {blank}.", blank: "monster", base: "monster", zh: "孩子們把那隻大狗當成怪物玩。" },
    { s: "Our hiking trail goes through {blank} regions.", blank: "mountainous", base: "mountainous", zh: "我們的登山步道穿過多山的地區。" },
    { s: "She faced strong {blank} to her plan.", blank: "opposition", base: "opposition", zh: "她的計畫遭到強烈的反對。" },
    { s: "When the fire alarm rang, a feeling of {blank} spread.", blank: "panic", base: "panic", zh: "當消防警報響起時，恐慌的感覺蔓延開來。" },
    { s: "Learning to play piano needs a lot of {blank}.", blank: "patience", base: "patience", zh: "學習彈鋼琴需要很多耐心。" },
    { s: "Reading books can change your {blank} on life.", blank: "perspective", base: "perspective", zh: "閱讀書籍可以改變你對生活的觀點。" },
    { s: "Factories should not {blank} the river.", blank: "pollute", base: "pollute", zh: "工廠不應該污染河流。" },
    { s: "Weather forecasters try to {blank} tomorrow's rain.", blank: "predict", base: "predict", zh: "氣象預報員試圖預測明天的雨。" },
    { s: "The park focuses on {blank} of wildlife.", blank: "preservation", base: "preservation", zh: "這座公園專注於野生動物的保育。" },
    { s: "You should {blank} your homework before video games.", blank: "prioritize", base: "prioritize", zh: "你應該把作業排在玩電動之前。" },
    { s: "It is important to set {blank} goals.", blank: "realistic", base: "realistic", zh: "設定實際的目標很重要。" },
    { s: "The wind made the {blank} sway by the lake.", blank: "reed", base: "reed", zh: "風使湖邊的蘆葦搖擺。" },
    { s: "The water will {blank} the mountains at sunrise.", blank: "reflect", base: "reflect", zh: "水面會在日出時映照山巒。" },
    { s: "The zoo will {blank} the rescued birds tomorrow.", blank: "release", base: "release", zh: "動物園明天會放飛被救的鳥兒。" },
    { s: "The teacher praised his {blank} in completing assignments.", blank: "reliability", base: "reliability", zh: "老師稱讚他在完成作業上的可靠性。" },
    { s: "The song felt {blank} after hearing it many times.", blank: "repetitive", base: "repetitive", zh: "聽了很多次之後，這首歌感覺很重複。" },
    { s: "The invention started a small {blank} in our school.", blank: "revolution", base: "revolution", zh: "這項發明在我們學校掀起了一場小革命。" },
    { s: "We learned how to install new {blank} on the computer.", blank: "software", base: "software", zh: "我們學會了在電腦上安裝新軟體。" },
    { s: "She will {blank} to become a better runner.", blank: "strive", base: "strive", zh: "她會努力成為更好的跑者。" },
    { s: "He {blank} refused to share his snack.", blank: "stubbornly", base: "stubbornly", zh: "他固執地拒絕分享零食。" },
    { s: "The art {blank} was filled with colorful paintings.", blank: "studio", base: "studio", zh: "藝術工作室裡充滿了彩色的畫作。" },
    { s: "If the store broke the rule, customers could {blank} them.", blank: "sue", base: "sue", zh: "如果商店違規，顧客可以起訴他們。" },
    { s: "Her performance in the play was {blank}.", blank: "superb", base: "superb", zh: "她在戲劇中的表演非常出色。" },
    { s: "The school decided to {blank} the basketball game due to rain.", blank: "suspend", base: "suspend", zh: "學校決定因雨而暫停籃球比賽。" },
    { s: "He reads his e-books on a {blank}.", blank: "tablet", base: "tablet", zh: "他在平板上閱讀電子書。" },
    { s: "The {blank} rabbit hid behind the bush.", blank: "timid", base: "timid", zh: "那隻膽小的兔子躲在灌木後面。" },
    { s: "We should {blank} each other's differences.", blank: "tolerate", base: "tolerate", zh: "我們應該容忍彼此的差異。" },
    { s: "The story had a {blank} ending.", blank: "tragic", base: "tragic", zh: "這個故事有一個悲慘的結局。" },
    { s: "Bicycles are a cheap form of {blank}.", blank: "transportation", base: "transportation", zh: "自行車是一種廉價的交通工具。" },
    { s: "She could feel her hands {blank} with cold.", blank: "tremble", base: "tremble", zh: "她能感覺到雙手因寒冷而顫抖。" },
    { s: "Wearing masks became a global {blank} last year.", blank: "trend", base: "trend", zh: "去年戴口罩成為全球的潮流。" },
    { s: "His plan to travel around the world in a week is {blank}.", blank: "unrealistic", base: "unrealistic", zh: "他一週環遊世界的計畫是不切實際的。" },
    { s: "Solar energy is a {blank} alternative to fossil fuels.", blank: "viable", base: "viable", zh: "太陽能是可行的替代化石燃料的方案。" },
    { s: "From her {blank}, the problem seemed easy to solve.", blank: "viewpoint", base: "viewpoint", zh: "從她的觀點看，這個問題似乎很容易解決。" },
    { s: "The teacher used a {blank} aid to explain the concept.", blank: "visual", base: "visual", zh: "老師使用視覺教具來說明概念。" },
    { s: "The {blank} erupted and covered the town with ash.", blank: "volcano", base: "volcano", zh: "火山爆發，將城鎮覆蓋在灰燼之中。" },
    { s: "In the story, the kind {blank} helped the lost child.", blank: "witch", base: "witch", zh: "在故事裡，那位善良的女巫幫助了迷路的孩子。" }
  ],
  "B1": [
    {
        "s": "This device is {blank} to improve communication.",
        "blank": "a means of",
        "base": "a means of",
        "zh": "此裝置是{blank}以改善通訊。"
    },
    {
        "s": "We will adjust the schedule {blank}.",
        "blank": "accordingly",
        "base": "accordingly",
        "zh": "我們將根據{blank}調整時間表。"
    },
    {
        "s": "I {blank} think the project is complete.",
        "blank": "actually",
        "base": "actually",
        "zh": "我{blank}認為專案已完成。"
    },
    {
        "s": "We will provide training {blank}.",
        "blank": "additionally",
        "base": "additionally",
        "zh": "我們將額外{blank}提供培訓。"
    },
    {
        "s": "The system monitors {blank} to ensure safety.",
        "blank": "air-traffic control",
        "base": "air-traffic control",
        "zh": "系統監控{blank}以確保安全。"
    },
    {
        "s": "Please keep the {blank} clear for passengers.",
        "blank": "aisle",
        "base": "aisle",
        "zh": "請保持{blank}暢通，方便乘客。"
    },
    {
        "s": "The system will {blank} you when a problem occurs.",
        "blank": "Alert",
        "base": "Alert",
        "zh": "系統在出現問題時會{blank}您。"
    },
    {
        "s": "She will join us {blank}.",
        "blank": "also",
        "base": "also",
        "zh": "她將{blank}加入我們。"
    },
    {
        "s": "We need to review the report {blank} the budget.",
        "blank": "and",
        "base": "and",
        "zh": "我們需要審查報告{blank}預算。"
    },
    {
        "s": "You can download the new {blank} from the store.",
        "blank": "App",
        "base": "App",
        "zh": "您可以從商店下載新的{blank}。"
    },
    {
        "s": "We {blank} is already reshaping the future of work.",
        "blank": "Artificial Intelligence",
        "base": "Artificial Intelligence",
        "zh": "我們的{blank}已經在重塑未來的工作方式。"
    },
    {
        "s": "The policy was tightened, {blank} the market saw a decline.",
        "blank": "as a consequence",
        "base": "as a consequence",
        "zh": "政策被收緊，{blank}市場出現下滑。"
    },
    {
        "s": "The experiment failed, {blank} the team had to restart.",
        "blank": "as a result",
        "base": "as a result",
        "zh": "實驗失敗，{blank}團隊不得不重新開始。"
    },
    {
        "s": "The factory adopted {blank} to increase efficiency.",
        "blank": "Automation",
        "base": "Automation",
        "zh": "工廠採用了{blank}以提高效率。"
    },
    {
        "s": "Public {blank} about climate change is growing.",
        "blank": "awareness",
        "base": "awareness",
        "zh": "公眾對氣候變化的{blank}正在增長。"
    },
    {
        "s": "She carried her books in a sturdy {blank}.",
        "blank": "bag",
        "base": "bag",
        "zh": "她把書放在一個堅固的{blank}裡。"
    },
    {
        "s": "He repaired the delicate device with {blank}.",
        "blank": "bare hands",
        "base": "bare hands",
        "zh": "他用{blank}修理了精細的裝置。"
    },
    {
        "s": "The car {blank} passed the inspection.",
        "blank": "barely",
        "base": "barely",
        "zh": "車輛{blank}通過了檢查。"
    },
    {
        "s": "I have no time, {blank} I can't help.",
        "blank": "besides",
        "base": "besides",
        "zh": "我沒有時間，{blank}我無法幫忙。"
    },
    {
        "s": "They offered a refreshing {blank} to guests.",
        "blank": "beverage",
        "base": "beverage",
        "zh": "他們為客人提供了一種清爽的{blank}。"
    },
    {
        "s": "The startup aims to raise a {blank} dollars in its next funding round.",
        "blank": "billion",
        "base": "billion",
        "zh": "該新創公司目標在下一輪融資中籌集{blank}美元。"
    },
    {
        "s": "He aspires to become a {blank} by the age of forty.",
        "blank": "billionaire",
        "base": "billionaire",
        "zh": "他立志在四十歲前成為一名{blank}。"
    },
    {
        "s": "The new packaging is fully {blank} and will decompose within months.",
        "blank": "biodegradable",
        "base": "biodegradable",
        "zh": "新包裝完全{blank}，將在數月內分解。"
    },
    {
        "s": "She took a quick {blank} of the apple before putting it in her bag.",
        "blank": "Bite",
        "base": "Bite",
        "zh": "她在把蘋果放進袋子前快速咬了一口{blank}。"
    },
    {
        "s": "The detective examined the {blank} on the victim's arm for clues.",
        "blank": "Bite mark",
        "base": "Bite mark",
        "zh": "偵探檢查受害者手臂上的{blank}以尋找線索。"
    },
    {
        "s": "The rabbit created a deep {blank} beneath the meadow to stay safe.",
        "blank": "Burrow",
        "base": "Burrow",
        "zh": "兔子在草地下挖了一個深{blank}以保持安全。"
    },
    {
        "s": "Children love to trade their {blank} during recess.",
        "blank": "candy",
        "base": "candy",
        "zh": "孩子們在課間喜歡交換他們的{blank}。"
    },
    {
        "s": "Veterinarians often study {blank} behavior to understand dog health.",
        "blank": "Canine",
        "base": "Canine",
        "zh": "獸醫經常研究{blank}行為以了解犬類健康。"
    },
    {
        "s": "Reducing your {blank} can help combat climate change.",
        "blank": "carbon footprint",
        "base": "carbon footprint",
        "zh": "減少你的{blank}有助於對抗氣候變遷。"
    },
    {
        "s": "He kept his {blank} hidden in a secret compartment.",
        "blank": "cash",
        "base": "cash",
        "zh": "他把{blank}藏在一個秘密隔層裡。"
    },
    {
        "s": "The {blank} rang as the customer paid.",
        "blank": "cash register",
        "base": "cash register",
        "zh": "當顧客付款時，{blank} 發出了響聲。"
    },
    {
        "s": "I am {blank} sure that the answer is correct.",
        "blank": "certain",
        "base": "certain",
        "zh": "我對答案正確性 {blank} 確信。"
    },
    {
        "s": "She will {blank} attend the meeting tomorrow.",
        "blank": "certainly",
        "base": "certainly",
        "zh": "她將 {blank} 參加明天的會議。"
    },
    {
        "s": "Please go to the {blank} to pay for your items.",
        "blank": "checkout",
        "base": "checkout",
        "zh": "請前往 {blank} 付款。"
    },
    {
        "s": "The {blank} prepared a delicious meal for the guests.",
        "blank": "chef",
        "base": "chef",
        "zh": "廚師為客人準備了一道美味佳肴。"
    },
    {
        "s": "Your {blank} affects your sleep quality.",
        "blank": "Circadian rhythm",
        "base": "Circadian rhythm",
        "zh": "你的 {blank} 影響睡眠質量。"
    },
    {
        "s": "Adopting a {blank} can reduce waste.",
        "blank": "circular economy",
        "base": "circular economy",
        "zh": "採用 {blank} 可以減少浪費。"
    },
    {
        "s": "Every {blank} has the right to vote.",
        "blank": "Citizen",
        "base": "Citizen",
        "zh": "每個 {blank} 都有投票權。"
    },
    {
        "s": "The {blank} is changing rapidly.",
        "blank": "Climate",
        "base": "Climate",
        "zh": "氣候正迅速變化。"
    },
    {
        "s": "Store your files in the {blank} for easy access.",
        "blank": "Cloud",
        "base": "Cloud",
        "zh": "將文件存儲在 {blank} 中以便輕鬆訪問。"
    },
    {
        "s": "We {blank} the message to everyone.",
        "blank": "communicate",
        "base": "communicate",
        "zh": "傳達"
    },
    {
        "s": "We {blank} the project details with the team.",
        "blank": "Communication",
        "base": "Communication",
        "zh": "溝通"
    },
    {
        "s": "We {blank} the kitchen waste into nutrient-rich soil.",
        "blank": "compost",
        "base": "compost",
        "zh": "堆肥"
    },
    {
        "s": "We {blank} A with B to streamline the process.",
        "blank": "connect A with B",
        "base": "connect A with B",
        "zh": "將A與B連接"
    },
    {
        "s": "We {blank} the two systems to improve efficiency.",
        "blank": "connection",
        "base": "connection",
        "zh": "連接"
    },
    {
        "s": "We {blank} the data, the results were surprising.",
        "blank": "consequently",
        "base": "consequently",
        "zh": "因此"
    },
    {
        "s": "We {blank} our resources to protect biodiversity.",
        "blank": "conservation",
        "base": "conservation",
        "zh": "保育"
    },
    {
        "s": "We {blank} the energy consumption to reduce costs.",
        "blank": "consumption",
        "base": "consumption",
        "zh": "消費"
    },
    {
        "s": "We {blank} the water supply to ensure safety.",
        "blank": "contamination",
        "base": "contamination",
        "zh": "污染"
    },
    {
        "s": "We {blank} the discount for loyal customers.",
        "blank": "coupon",
        "base": "coupon",
        "zh": "優惠券"
    },
    {
        "s": "The {blank} was used to purchase groceries.",
        "blank": "credit card",
        "base": "credit card",
        "zh": "那張{blank}被用來購買雜貨。"
    },
    {
        "s": "The {blank} was investigated by the police.",
        "blank": "Crime",
        "base": "Crime",
        "zh": "那起{blank}被警方調查。"
    },
    {
        "s": "The {blank} was cordoned off for evidence.",
        "blank": "Crime scene",
        "base": "Crime scene",
        "zh": "那個{blank}被封鎖以保存證據。"
    },
    {
        "s": "The {blank} of the region is rich in traditions.",
        "blank": "Culture",
        "base": "Culture",
        "zh": "該地區的{blank}充滿傳統。"
    },
    {
        "s": "The {blank} left a positive review.",
        "blank": "customer",
        "base": "customer",
        "zh": "那位{blank}留下了正面評論。"
    },
    {
        "s": "The {blank} was analyzed for patterns.",
        "blank": "Data",
        "base": "Data",
        "zh": "這些{blank}被分析以尋找模式。"
    },
    {
        "s": "During {blank}, the brain consolidates memories.",
        "blank": "Deep sleep",
        "base": "Deep sleep",
        "zh": "在{blank}期間，大腦會鞏固記憶。"
    },
    {
        "s": "She earned a {blank} in physics.",
        "blank": "degree",
        "base": "degree",
        "zh": "她獲得了物理學{blank}。"
    },
    {
        "s": "The {blank} allows citizens to vote.",
        "blank": "Democracy",
        "base": "Democracy",
        "zh": "{blank}允許公民投票。"
    },
    {
        "s": "The {blank} was a cozy corner of the house.",
        "blank": "Den",
        "base": "Den",
        "zh": "那個{blank}是房子裡一個舒適的角落。"
    },
    {
        "s": "We {blank} all incoming signals for anomalies.",
        "blank": "Detection",
        "base": "Detection",
        "zh": "我們 {blank} 所有進入訊號以尋找異常。"
    },
    {
        "s": "The {blank} was trained to locate hidden explosives.",
        "blank": "Detection dog",
        "base": "Detection dog",
        "zh": "那隻 {blank} 已經訓練好能尋找隱藏的爆炸物。"
    },
    {
        "s": "She can speak the local {blank} with ease.",
        "blank": "Dialect",
        "base": "Dialect",
        "zh": "她能輕鬆說當地的 {blank}。"
    },
    {
        "s": "The company launched a new {blank} marketing campaign.",
        "blank": "Digital",
        "base": "Digital",
        "zh": "公司推出了一個新的 {blank} 行銷活動。"
    },
    {
        "s": "Effective {blank} can resolve conflicts without war.",
        "blank": "Diplomacy",
        "base": "Diplomacy",
        "zh": "有效的 {blank} 能在不戰爭的情況下解決衝突。"
    },
    {
        "s": "Please {blank} your device before leaving the office.",
        "blank": "disconnect",
        "base": "disconnect",
        "zh": "請在離開辦公室前 {blank} 您的裝置。"
    },
    {
        "s": "Customers receive a {blank} when they buy two items.",
        "blank": "discount",
        "base": "discount",
        "zh": "顧客購買兩件商品時可享受 {blank}。"
    },
    {
        "s": "Use a {blank} coffee cup to reduce waste.",
        "blank": "disposable",
        "base": "disposable",
        "zh": "使用一個 {blank} 咖啡杯以減少浪費。"
    },
    {
        "s": "Proper {blank} of hazardous waste is mandatory.",
        "blank": "disposal",
        "base": "disposal",
        "zh": "正確的 {blank} 有害廢棄物是必須的。"
    },
    {
        "s": "It is hard to {blank} between the two similar species.",
        "blank": "distinguish",
        "base": "distinguish",
        "zh": "很難 {blank} 兩種相似物種之間的差異。"
    },
    {
        "s": "She is {blank} in her field.",
        "blank": "distinguished",
        "base": "distinguished",
        "zh": "她在她的領域中是{blank}的。"
    },
    {
        "s": "The {blank} habits of the animal affect its feeding patterns.",
        "blank": "Diurnal",
        "base": "Diurnal",
        "zh": "該動物的{blank}習性影響其進食模式。"
    },
    {
        "s": "Our city celebrates cultural {blank} every year.",
        "blank": "Diversity",
        "base": "Diversity",
        "zh": "我們的城市每年慶祝文化{blank}。"
    },
    {
        "s": "The {blank} barked loudly at the stranger.",
        "blank": "Dog",
        "base": "Dog",
        "zh": "那隻{blank}對陌生人大聲吠叫。"
    },
    {
        "s": "I often {blank} of traveling the world.",
        "blank": "Dream",
        "base": "Dream",
        "zh": "我常常{blank}環遊世界。"
    },
    {
        "s": "We aim to build a more {blank} office space.",
        "blank": "eco-friendly",
        "base": "eco-friendly",
        "zh": "我們的目標是打造更{blank}的辦公空間。"
    },
    {
        "s": "Scientists study the {blank} impact of climate change.",
        "blank": "ecological",
        "base": "ecological",
        "zh": "科學家研究氣候變遷的{blank}影響。"
    },
    {
        "s": "The government introduced policies to strengthen the {blank}.",
        "blank": "Economy",
        "base": "Economy",
        "zh": "政府推出政策以加強{blank}。"
    },
    {
        "s": "Protecting the {blank} is essential for biodiversity.",
        "blank": "ecosystem",
        "base": "ecosystem",
        "zh": "保護{blank}對生物多樣性至關重要。"
    },
    {
        "s": "Teachers strive to {blank} students about critical thinking.",
        "blank": "educate",
        "base": "educate",
        "zh": "教師努力{blank}學生關於批判性思考。"
    },
    {
        "s": "We {blank} to think critically about the world.",
        "blank": "educated",
        "base": "educated",
        "zh": "我們{blank}去批判性地思考世界。"
    },
    {
        "s": "We {blank} every child deserves equal opportunities.",
        "blank": "education",
        "base": "education",
        "zh": "我們{blank}每個孩子都應該擁有平等的機會。"
    },
    {
        "s": "We {blank} resources can enhance learning experiences.",
        "blank": "educational",
        "base": "educational",
        "zh": "我們{blank}資源可以提升學習體驗。"
    },
    {
        "s": "We {blank} change to foster innovation.",
        "blank": "embrace",
        "base": "embrace",
        "zh": "我們{blank}變化以促進創新。"
    },
    {
        "s": "We {blank} our actions affect the planet.",
        "blank": "Environment",
        "base": "Environment",
        "zh": "我們{blank}的行動會影響地球。"
    },
    {
        "s": "We {blank} of our choices on ecosystems.",
        "blank": "environmental impact",
        "base": "environmental impact",
        "zh": "我們{blank}對生態系統的影響。"
    },
    {
        "s": "We {blank} include other relevant factors.",
        "blank": "etc",
        "base": "etc",
        "zh": "我們{blank}包括其他相關因素。"
    },
    {
        "s": "We {blank} supports the hypothesis strongly.",
        "blank": "Evidence",
        "base": "Evidence",
        "zh": "我們{blank}強有力地支持假設。"
    },
    {
        "s": "We {blank} our findings at the conference.",
        "blank": "Exhibit",
        "base": "Exhibit",
        "zh": "我們{blank}在會議上展示我們的發現。"
    },
    {
        "s": "We {blank} goods to international markets.",
        "blank": "Export",
        "base": "Export",
        "zh": "我們{blank}商品到國際市場。"
    },
    {
        "s": "We must {blank} the flames before they spread.",
        "blank": "extinguish",
        "base": "extinguish",
        "zh": "我們必須{blank}火焰，以防它蔓延。"
    },
    {
        "s": "She enjoys reading {blank} before bedtime.",
        "blank": "fiction",
        "base": "fiction",
        "zh": "她喜歡在睡前閱讀{blank}。"
    },
    {
        "s": "Every office should keep a {blank} within easy reach.",
        "blank": "fire extinguisher",
        "base": "fire extinguisher",
        "zh": "每個辦公室都應該把{blank}放在易於取用的地方。"
    },
    {
        "s": "The hiker left a clear {blank} in the soft mud.",
        "blank": "Footprint",
        "base": "Footprint",
        "zh": "徒步者在柔軟的泥土中留下了明顯的{blank}。"
    },
    {
        "s": "Many examples exist, {blank}, of successful community gardens.",
        "blank": "for instance",
        "base": "for instance",
        "zh": "有許多例子，例如{blank}，顯示社區花園的成功。"
    },
    {
        "s": "The detective used {blank} techniques to solve the case.",
        "blank": "Forensic",
        "base": "Forensic",
        "zh": "偵探使用{blank}技術破解此案。"
    },
    {
        "s": "Students enrolled in {blank} learn to analyze evidence.",
        "blank": "Forensic science",
        "base": "Forensic science",
        "zh": "修讀{blank}的學生學會分析證據。"
    },
    {
        "s": "The charity's {blank} supports education worldwide.",
        "blank": "Foundation",
        "base": "Foundation",
        "zh": "該慈善機構的{blank}支援全球教育。"
    },
    {
        "s": "Citizens cherish {blank} as a fundamental right.",
        "blank": "Freedom",
        "base": "Freedom",
        "zh": "公民珍視{blank}作為基本權利。"
    },
    {
        "s": "Protests are protected under {blank}, allowing people to gather peacefully.",
        "blank": "Freedom of assembly",
        "base": "Freedom of assembly",
        "zh": "抗議活動受到{blank}的保護，允許人們和平集會。"
    },
    {
        "s": "We {blank} to choose our own path.",
        "blank": "Freedom of choice",
        "base": "Freedom of choice",
        "zh": "選擇自由"
    },
    {
        "s": "Everyone should have the right to {blank}.",
        "blank": "Freedom of expression",
        "base": "Freedom of expression",
        "zh": "表達自由"
    },
    {
        "s": "The law protects our {blank} across borders.",
        "blank": "Freedom of movement",
        "base": "Freedom of movement",
        "zh": "移動自由"
    },
    {
        "s": "Respecting the {blank} is essential for a tolerant society.",
        "blank": "Freedom of religion",
        "base": "Freedom of religion",
        "zh": "宗教自由"
    },
    {
        "s": "The {blank} is a cornerstone of democracy.",
        "blank": "Freedom of speech",
        "base": "Freedom of speech",
        "zh": "言論自由"
    },
    {
        "s": "The {blank} ensures unbiased reporting.",
        "blank": "Freedom of the press",
        "base": "Freedom of the press",
        "zh": "新聞自由"
    },
    {
        "s": "The {blank} helps drivers navigate accurately.",
        "blank": "Global Positioning System",
        "base": "Global Positioning System",
        "zh": "全球定位系統"
    },
    {
        "s": "Scientists warn that {blank} could alter ecosystems worldwide.",
        "blank": "global warming",
        "base": "global warming",
        "zh": "全球暖化"
    },
    {
        "s": "The rapid pace of {blank} connects markets and cultures.",
        "blank": "Globalization",
        "base": "Globalization",
        "zh": "全球化"
    },
    {
        "s": "The {blank} spins once every 24 hours.",
        "blank": "globe",
        "base": "globe",
        "zh": "地球"
    },
    {
        "s": "We {blank} the organization with integrity.",
        "blank": "govern",
        "base": "govern",
        "zh": "我們以誠信治理該組織。"
    },
    {
        "s": "The {blank} announced new environmental policies.",
        "blank": "government",
        "base": "government",
        "zh": "政府宣布了新的環境政策。"
    },
    {
        "s": "The park is {blank} and full of trees.",
        "blank": "green",
        "base": "green",
        "zh": "公園是綠色的，充滿了樹木。"
    },
    {
        "s": "Reducing {blank} is essential for climate action.",
        "blank": "greenhouse gas",
        "base": "greenhouse gas",
        "zh": "減少溫室氣體對氣候行動至關重要。"
    },
    {
        "s": "Protecting the {blank} ensures species survival.",
        "blank": "habitat",
        "base": "habitat",
        "zh": "保護棲息地確保物種存活。"
    },
    {
        "s": "The {blank} managed the data flow efficiently.",
        "blank": "Handler",
        "base": "Handler",
        "zh": "處理者有效地管理了資料流。"
    },
    {
        "s": "Upgrading the {blank} improved system performance.",
        "blank": "Hardware",
        "base": "Hardware",
        "zh": "升級硬體提升了系統效能。"
    },
    {
        "s": "The waste was labeled as {blank} and handled carefully.",
        "blank": "hazardous",
        "base": "hazardous",
        "zh": "該廢棄物被標示為危險，並被小心處理。"
    },
    {
        "s": "The experiment failed, {blank} we must revise our approach.",
        "blank": "hence",
        "base": "hence",
        "zh": "實驗失敗，因此我們必須修正方法。"
    },
    {
        "s": "Preserving cultural {blank} enriches future generations.",
        "blank": "Heritage",
        "base": "Heritage",
        "zh": "保存文化遺產豐富了未來世代。"
    },
    {
        "s": "The bear will enter {blank} during the winter months.",
        "blank": "Hibernation",
        "base": "Hibernation",
        "zh": "冬眠"
    },
    {
        "s": "The museum displays artifacts that tell the story of {blank}.",
        "blank": "History",
        "base": "History",
        "zh": "歷史"
    },
    {
        "s": "After the long journey, she gave him a warm {blank}.",
        "blank": "hug",
        "base": "hug",
        "zh": "擁抱"
    },
    {
        "s": "The Eiffel Tower is an {blank} symbol of Paris.",
        "blank": "Iconic",
        "base": "Iconic",
        "zh": "標誌性的"
    },
    {
        "s": "Children use their {blank} to create fantastical worlds.",
        "blank": "imagination",
        "base": "imagination",
        "zh": "想像力"
    },
    {
        "s": "Can you {blank} a world where everyone shares knowledge?",
        "blank": "imagine",
        "base": "imagine",
        "zh": "想像"
    },
    {
        "s": "Every year, thousands of {blank} arrive seeking better opportunities.",
        "blank": "Immigrant",
        "base": "Immigrant",
        "zh": "移民"
    },
    {
        "s": "The debate over {blank} has intensified in recent years.",
        "blank": "Immigration",
        "base": "Immigration",
        "zh": "移民"
    },
    {
        "s": "The new {blank} will affect how visas are processed.",
        "blank": "Immigration law",
        "base": "Immigration law",
        "zh": "移民法"
    },
    {
        "s": "The government announced a revised {blank} to address labor shortages.",
        "blank": "Immigration policy",
        "base": "Immigration policy",
        "zh": "移民政策"
    },
    {
        "s": "We {blank} the data from abroad.",
        "blank": "Import",
        "base": "Import",
        "zh": "我們{blank}從國外的資料。"
    },
    {
        "s": "The report mentions the cost, and {blank} the time required.",
        "blank": "in addition",
        "base": "in addition",
        "zh": "報告提到成本，{blank}所需的時間。"
    },
    {
        "s": "He said he was busy, but {blank} he was at home.",
        "blank": "in fact",
        "base": "in fact",
        "zh": "他說自己很忙，{blank}他其實在家。"
    },
    {
        "s": "The theory sounds simple, yet {blank} it is hard to implement.",
        "blank": "in practice",
        "base": "in practice",
        "zh": "理論聽起來簡單，{blank}實際上很難執行。"
    },
    {
        "s": "The project seems profitable, but {blank} expenses are higher.",
        "blank": "in reality",
        "base": "in reality",
        "zh": "該項目看似有利潤，{blank}實際支出更高。"
    },
    {
        "s": "She appears confident, {blank} she feels uncertain.",
        "blank": "in truth",
        "base": "in truth",
        "zh": "她看起來很自信，{blank}事實上她感到不確定。"
    },
    {
        "s": "The city celebrated the {blank} of the new museum.",
        "blank": "Inauguration",
        "base": "Inauguration",
        "zh": "城市慶祝新博物館的{blank}。"
    },
    {
        "s": "The waste is processed through {blank} to reduce volume.",
        "blank": "incineration",
        "base": "incineration",
        "zh": "廢棄物透過{blank}處理以減少體積。"
    },
    {
        "s": "Please {blank} the manager of the schedule change.",
        "blank": "inform sb of sth",
        "base": "inform sb of sth",
        "zh": "請{blank}經理有關時間表的變更。"
    },
    {
        "s": "The website provides accurate {blank} about the event.",
        "blank": "information",
        "base": "information",
        "zh": "網站提供關於活動的準確{blank}。"
    },
    {
        "s": "I went to the {blank} to ask for directions.",
        "blank": "information desk",
        "base": "information desk",
        "zh": "我走到資訊櫃檯詢問方向。"
    },
    {
        "s": "The company's success is largely due to {blank}.",
        "blank": "Innovation",
        "base": "Innovation",
        "zh": "公司的成功在很大程度上歸功於創新。"
    },
    {
        "s": "After a long day, I struggled with {blank}.",
        "blank": "Insomnia",
        "base": "Insomnia",
        "zh": "長時間工作後，我因失眠而苦惱。"
    },
    {
        "s": "She made an {blank} decision without thinking.",
        "blank": "instant",
        "base": "instant",
        "zh": "她毫不猶豫地做了一個即時決定。"
    },
    {
        "s": "I chose to stay home {blank} go out.",
        "blank": "instead",
        "base": "instead",
        "zh": "我選擇留在家裡，而不是外出。"
    },
    {
        "s": "She took a walk {blank} studying.",
        "blank": "instead of",
        "base": "instead of",
        "zh": "她選擇散步，而不是學習。"
    },
    {
        "s": "The conference attracted {blank} experts.",
        "blank": "international",
        "base": "international",
        "zh": "該會議吸引了國際專家。"
    },
    {
        "s": "He accessed the {blank} to find information.",
        "blank": "Internet",
        "base": "Internet",
        "zh": "他上網搜尋資訊。"
    },
    {
        "s": "The {blank} changed the way we communicate.",
        "blank": "invention",
        "base": "invention",
        "zh": "這項發明改變了我們的溝通方式。"
    },
    {
        "s": "She checked the {blank} before the audit.",
        "blank": "inventory",
        "base": "inventory",
        "zh": "她在審核前檢查了庫存。"
    },
    {
        "s": "The detective opened an {blank} to uncover the truth.",
        "blank": "Investigation",
        "base": "Investigation",
        "zh": "調查"
    },
    {
        "s": "The officer relied on his {blank} to track the suspect.",
        "blank": "K-9",
        "base": "K-9",
        "zh": "警犬"
    },
    {
        "s": "The city’s {blank} responded quickly to the emergency.",
        "blank": "K9 unit",
        "base": "K9 unit",
        "zh": "警犬部隊"
    },
    {
        "s": "After dinner, we enjoyed a lively session of {blank}.",
        "blank": "karaoke",
        "base": "karaoke",
        "zh": "卡拉OK"
    },
    {
        "s": "He added a splash of {blank} to his fries.",
        "blank": "ketchup",
        "base": "ketchup",
        "zh": "番茄醬"
    },
    {
        "s": "The new {blank} is located on the outskirts of town.",
        "blank": "landfill",
        "base": "landfill",
        "zh": "垃圾掩埋場"
    },
    {
        "s": "The ancient tower is a famous {blank} for tourists.",
        "blank": "Landmark",
        "base": "Landmark",
        "zh": "地標"
    },
    {
        "s": "Learning a new {blank} can open many doors.",
        "blank": "Language",
        "base": "Language",
        "zh": "語言"
    },
    {
        "s": "The country's {blank} was celebrated with fireworks.",
        "blank": "Liberation",
        "base": "Liberation",
        "zh": "解放"
    },
    {
        "s": "She fought tirelessly for {blank} and equality.",
        "blank": "Liberty",
        "base": "Liberty",
        "zh": "自由"
    },
    {
        "s": "We must limit {blank} to protect our circadian rhythms.",
        "blank": "Light exposure",
        "base": "Light exposure",
        "zh": "我們必須限制{blank}以保護我們的晝夜節律。"
    },
    {
        "s": "The park was covered in {blank} after the festival.",
        "blank": "litter",
        "base": "litter",
        "zh": "節慶結束後，公園被{blank}覆蓋。"
    },
    {
        "s": "Customers can earn points by using their {blank} at checkout.",
        "blank": "loyalty card",
        "base": "loyalty card",
        "zh": "顧客在結帳時使用{blank}即可累積點數。"
    },
    {
        "s": "Researchers applied {blank} to predict climate patterns.",
        "blank": "Machine Learning",
        "base": "Machine Learning",
        "zh": "研究人員運用{blank}來預測氣候模式。"
    },
    {
        "s": "To understand the article, identify the {blank} first.",
        "blank": "main idea",
        "base": "main idea",
        "zh": "要理解文章，首先要找出{blank}。"
    },
    {
        "s": "She chose {blank} as her field of study because of its versatility.",
        "blank": "major",
        "base": "major",
        "zh": "她選擇{blank}作為她的主修，因為它的多樣性。"
    },
    {
        "s": "He decided to {blank} to improve his career prospects.",
        "blank": "major in English",
        "base": "major in English",
        "zh": "他決定{blank}以提升職業前景。"
    },
    {
        "s": "The {blank} of voters supported the new policy.",
        "blank": "majority",
        "base": "majority",
        "zh": "大多數選民的{blank}支持了新政策。"
    },
    {
        "s": "Efforts are underway to reduce {blank} in coastal areas.",
        "blank": "marine pollution",
        "base": "marine pollution",
        "zh": "正在努力減少沿海地區的{blank}。"
    },
    {
        "s": "The {blank} influences public opinion on many issues.",
        "blank": "media",
        "base": "media",
        "zh": "{blank}影響了公眾對許多議題的看法。"
    },
    {
        "s": "The artist chose a {blank} to convey subtle tones.",
        "blank": "medium",
        "base": "medium",
        "zh": "中等"
    },
    {
        "s": "Your body releases more {blank} when it gets dark, helping you feel sleepy.",
        "blank": "Melatonin",
        "base": "Melatonin",
        "zh": "褪黑激素"
    },
    {
        "s": "Birds begin their long {blank} south as winter approaches.",
        "blank": "Migration",
        "base": "Migration",
        "zh": "遷徙"
    },
    {
        "s": "The city unveiled a new {blank} to honor its founding heroes.",
        "blank": "Monument",
        "base": "Monument",
        "zh": "紀念碑"
    },
    {
        "s": "A short {blank} after lunch can boost your afternoon productivity.",
        "blank": "Nap",
        "base": "Nap",
        "zh": "小睡"
    },
    {
        "s": "People with {blank} often struggle to stay awake during the day.",
        "blank": "Narcolepsy",
        "base": "Narcolepsy",
        "zh": "嗜睡症"
    },
    {
        "s": "The {blank} flag features a white star on a blue background.",
        "blank": "National",
        "base": "National",
        "zh": "國家"
    },
    {
        "s": "Successful {blank} requires both listening and clear articulation of goals.",
        "blank": "Negotiation",
        "base": "Negotiation",
        "zh": "談判"
    },
    {
        "s": "A reliable {blank} can keep your devices connected across the house.",
        "blank": "Network",
        "base": "Network",
        "zh": "網路"
    },
    {
        "s": "Owls are {blank} hunters, relying on darkness to stalk their prey.",
        "blank": "Nocturnal",
        "base": "Nocturnal",
        "zh": "夜行的"
    },
    {
        "s": "We use our {blank} to detect hidden aromas.",
        "blank": "Nose",
        "base": "Nose",
        "zh": "我們使用我們的{blank}來偵測隱藏的香氣。"
    },
    {
        "s": "We practice {blank} to sharpen our scent abilities.",
        "blank": "Nose work",
        "base": "Nose work",
        "zh": "我們練習{blank}以提升嗅覺能力。"
    },
    {
        "s": "She wrote a {blank} that surprised everyone.",
        "blank": "novel",
        "base": "novel",
        "zh": "她寫了一本{blank}讓所有人都感到驚訝。"
    },
    {
        "s": "He became a famous {blank} after his debut book.",
        "blank": "novelist",
        "base": "novelist",
        "zh": "他的處女作出版後，他成為了著名的{blank}。"
    },
    {
        "s": "The dog's {blank} impressed the judges.",
        "blank": "Obedience",
        "base": "Obedience",
        "zh": "那隻狗的{blank}讓評委印象深刻。"
    },
    {
        "s": "She ate {blank} the cake before anyone else noticed.",
        "blank": "one-third of",
        "base": "one-third of",
        "zh": "她在其他人注意之前吃掉了{blank}的蛋糕。"
    },
    {
        "s": "His performance was {blank} among the competitors.",
        "blank": "outstanding",
        "base": "outstanding",
        "zh": "他的表現在競爭者中是{blank}的。"
    },
    {
        "s": "The {blank} of antibiotics can lead to resistance.",
        "blank": "overuse",
        "base": "overuse",
        "zh": "抗生素的{blank}可能導致抗藥性。"
    },
    {
        "s": "Their {blank} lasted for decades.",
        "blank": "Partnership",
        "base": "Partnership",
        "zh": "他們的{blank}持續了數十年。"
    },
    {
        "s": "He was celebrated as a true {blank} of his country.",
        "blank": "Patriot",
        "base": "Patriot",
        "zh": "他被譽為國家的真正{blank}。"
    },
    {
        "s": "We {blank} the dog gently on the couch.",
        "blank": "Paw",
        "base": "Paw",
        "zh": "我們在沙發上輕輕{blank}狗。"
    },
    {
        "s": "The detective examined the {blank} left at the crime scene.",
        "blank": "Paw print",
        "base": "Paw print",
        "zh": "偵探檢查了犯罪現場留下的{blank}。"
    },
    {
        "s": "The statue stood on a marble {blank} in the garden.",
        "blank": "Pedestal",
        "base": "Pedestal",
        "zh": "雕像站在花園的大理石{blank}上。"
    },
    {
        "s": "The interest rate increased by {blank}.",
        "blank": "percent",
        "base": "percent",
        "zh": "利率上升了{blank}。"
    },
    {
        "s": "The survey showed a {blank} of respondents favoring the new policy.",
        "blank": "percentage",
        "base": "percentage",
        "zh": "調查顯示有{blank}的受訪者支持新政策。"
    },
    {
        "s": "They recycled the {blank} bottles to reduce waste.",
        "blank": "plastic",
        "base": "plastic",
        "zh": "他們回收了{blank}瓶子以減少垃圾。"
    },
    {
        "s": "The city launched a campaign to clean up {blank} from the river.",
        "blank": "plastic waste",
        "base": "plastic waste",
        "zh": "城市發起了清理河流中{blank}的活動。"
    },
    {
        "s": "Add two and three to get a {blank} of five.",
        "blank": "plus",
        "base": "plus",
        "zh": "二加三得到的{blank}是五。"
    },
    {
        "s": "The {blank} arrived at the scene within minutes.",
        "blank": "Police",
        "base": "Police",
        "zh": "{blank}在幾分鐘內到達現場。"
    },
    {
        "s": "The {blank} helped locate the missing hiker.",
        "blank": "Police dog",
        "base": "Police dog",
        "zh": "{blank}幫助找到了失蹤的徒步旅行者。"
    },
    {
        "s": "The river suffers from {blank} caused by industrial waste.",
        "blank": "pollution",
        "base": "pollution",
        "zh": "這條河因工業廢棄物而受到{blank}的侵害。"
    },
    {
        "s": "He decided to {blank} during the meeting to clarify the project scope.",
        "blank": "pop a question",
        "base": "pop a question",
        "zh": "他決定在會議中{blank}，以釐清專案範圍。"
    },
    {
        "s": "She enjoys listening to {blank} while studying.",
        "blank": "pop music",
        "base": "pop music",
        "zh": "她在學習時喜歡聽{blank}。"
    },
    {
        "s": "The country's {blank} has grown rapidly over the past decade.",
        "blank": "population",
        "base": "population",
        "zh": "該國的{blank}在過去十年迅速增長。"
    },
    {
        "s": "In the documentary, the {blank} stalks its prey with silent precision.",
        "blank": "Predator",
        "base": "Predator",
        "zh": "在紀錄片中，{blank}以無聲的精準追蹤獵物。"
    },
    {
        "s": "The museum focuses on the {blank} of ancient artifacts.",
        "blank": "Preservation",
        "base": "Preservation",
        "zh": "博物館專注於古代文物的{blank}。"
    },
    {
        "s": "The lion's {blank} tried to escape the savannah's harsh conditions.",
        "blank": "Prey",
        "base": "Prey",
        "zh": "獅子的{blank}試圖逃離草原的嚴酷環境。"
    },
    {
        "s": "Every product in the store has a clearly displayed {blank}.",
        "blank": "price tag",
        "base": "price tag",
        "zh": "店內每件商品都有清晰標示的{blank}。"
    },
    {
        "s": "The new {blank} promises to improve energy efficiency.",
        "blank": "product",
        "base": "product",
        "zh": "新{blank}承諾提升能源效率。"
    },
    {
        "s": "She will {blank} a new strategy at tomorrow's conference.",
        "blank": "propose",
        "base": "propose",
        "zh": "她將在明天的會議上{blank}一項新策略。"
    },
    {
        "s": "We {blank} the fire before it spreads.",
        "blank": "put out",
        "base": "put out",
        "zh": "我們在火勢蔓延前把它{blank}。"
    },
    {
        "s": "The comet is {blank} in our sky.",
        "blank": "rare",
        "base": "rare",
        "zh": "彗星在我們的天空中是{blank}的。"
    },
    {
        "s": "She {blank} visits the museum, preferring to stay at home.",
        "blank": "rarely",
        "base": "rarely",
        "zh": "她{blank}參觀博物館，寧願留在家。"
    },
    {
        "s": "Please keep the {blank} for future reference.",
        "blank": "receipt",
        "base": "receipt",
        "zh": "請保留{blank}以備將來參考。"
    },
    {
        "s": "We should {blank} plastic bottles to reduce waste.",
        "blank": "recycle",
        "base": "recycle",
        "zh": "我們應該{blank}塑膠瓶以減少垃圾。"
    },
    {
        "s": "Proper {blank} can save a lot of resources.",
        "blank": "recycling",
        "base": "recycling",
        "zh": "適當的{blank}可以節省大量資源。"
    },
    {
        "s": "Try to {blank} your energy consumption by turning off lights.",
        "blank": "reduce",
        "base": "reduce",
        "zh": "嘗試通過關燈來{blank}你的能源消耗。"
    },
    {
        "s": "During {blank}, the brain consolidates memories.",
        "blank": "REM sleep",
        "base": "REM sleep",
        "zh": "在{blank}期間，大腦會鞏固記憶。"
    },
    {
        "s": "Solar panels are a {blank} source of power.",
        "blank": "renewable",
        "base": "renewable",
        "zh": "太陽能板是{blank}的電力來源。"
    },
    {
        "s": "Investing in {blank} can reduce carbon emissions.",
        "blank": "Renewable Energy",
        "base": "Renewable Energy",
        "zh": "投資{blank}可以減少碳排放。"
    },
    {
        "s": "We {blank} the discarded wood into a stylish bookshelf.",
        "blank": "repurpose",
        "base": "repurpose",
        "zh": "我們將廢棄的木材{blank}成時尚的書架。"
    },
    {
        "s": "The team will {blank} the stranded hikers before nightfall.",
        "blank": "Rescue",
        "base": "Rescue",
        "zh": "團隊將在天黑前{blank}被困的登山者。"
    },
    {
        "s": "Scientists {blank} the effects of microplastics on marine life.",
        "blank": "research",
        "base": "research",
        "zh": "科學家{blank}微塑料對海洋生物的影響。"
    },
    {
        "s": "The {blank} presented her findings at the international conference.",
        "blank": "researcher",
        "base": "researcher",
        "zh": "那位{blank}在國際會議上發表了她的研究成果。"
    },
    {
        "s": "Clean water is a vital {blank} for sustainable development.",
        "blank": "resource",
        "base": "resource",
        "zh": "清潔水是永續發展的重要{blank}。"
    },
    {
        "s": "She is incredibly {blank} when solving unexpected problems.",
        "blank": "resourceful",
        "base": "resourceful",
        "zh": "她在解決突發問題時非常{blank}。"
    },
    {
        "s": "After a long journey, we need to {blank} and recover our strength.",
        "blank": "Rest",
        "base": "Rest",
        "zh": "長途旅行後，我們需要{blank}並恢復體力。"
    },
    {
        "s": "His {blank} made it hard for him to sit still during the lecture.",
        "blank": "Restlessness",
        "base": "Restlessness",
        "zh": "他的{blank}使他在講座中難以靜坐。"
    },
    {
        "s": "The university launched a new program in {blank} engineering.",
        "blank": "Robotics",
        "base": "Robotics",
        "zh": "大學開設了全新的{blank}工程課程。"
    },
    {
        "s": "Establishing a healthy {blank} can improve overall well-being.",
        "blank": "Routine",
        "base": "Routine",
        "zh": "建立健康的{blank}可以提升整體福祉。"
    },
    {
        "s": "We {blank} the garden to discover the lingering fragrance.",
        "blank": "Scent",
        "base": "Scent",
        "zh": "我們在花園裡{blank}，以發現殘留的香氣。"
    },
    {
        "s": "The dog excels at {blank} during the search operation.",
        "blank": "Scent detection",
        "base": "Scent detection",
        "zh": "這隻狗在搜索行動中擅長{blank}。"
    },
    {
        "s": "The hiker followed the {blank} through the forest.",
        "blank": "Scent trail",
        "base": "Scent trail",
        "zh": "徒步者沿著{blank}穿過森林。"
    },
    {
        "s": "Everyone gathered to watch the new {blank} tonight.",
        "blank": "sci-fi movie",
        "base": "sci-fi movie",
        "zh": "大家今晚聚在一起觀看全新的{blank}。"
    },
    {
        "s": "She writes compelling {blank} stories set in distant galaxies.",
        "blank": "science fiction",
        "base": "science fiction",
        "zh": "她寫出引人入勝的{blank}故事，背景設定在遙遠的星系。"
    },
    {
        "s": "We must {blank} the archives for any relevant records.",
        "blank": "Search",
        "base": "Search",
        "zh": "我們必須{blank}檔案，以尋找任何相關記錄。"
    },
    {
        "s": "The market offers {blank} produce during the harvest months.",
        "blank": "Seasonal",
        "base": "Seasonal",
        "zh": "市場在收穫季節提供{blank}農產品。"
    },
    {
        "s": "Please add the items to your {blank} before checkout.",
        "blank": "shopping cart",
        "base": "shopping cart",
        "zh": "請在結帳前將商品加入您的{blank}。"
    },
    {
        "s": "The policy bans {blank} plastics to protect the environment.",
        "blank": "single-use",
        "base": "single-use",
        "zh": "該政策禁止{blank}塑料，以保護環境。"
    },
    {
        "s": "A good night of {blank} improves focus and mood.",
        "blank": "Sleep",
        "base": "Sleep",
        "zh": "充足的{blank}能提升專注力與情緒。"
    },
    {
        "s": "We are concerned about {blank}.",
        "blank": "Sleep apnea",
        "base": "Sleep apnea",
        "zh": "睡眠呼吸暫停症"
    },
    {
        "s": "We study {blank} to understand sleep stages.",
        "blank": "Sleep architecture",
        "base": "Sleep architecture",
        "zh": "睡眠結構"
    },
    {
        "s": "We monitor {blank} throughout the night.",
        "blank": "Sleep cycle",
        "base": "Sleep cycle",
        "zh": "睡眠週期"
    },
    {
        "s": "We experience {blank} when we work late.",
        "blank": "Sleep deprivation",
        "base": "Sleep deprivation",
        "zh": "睡眠剝奪"
    },
    {
        "s": "We diagnose {blank} with polysomnography.",
        "blank": "Sleep disorders",
        "base": "Sleep disorders",
        "zh": "睡眠障礙"
    },
    {
        "s": "We track {blank} to assess health.",
        "blank": "Sleep duration",
        "base": "Sleep duration",
        "zh": "睡眠時長"
    },
    {
        "s": "We observe {blank} in restless patients.",
        "blank": "Sleep fragmentation",
        "base": "Sleep fragmentation",
        "zh": "睡眠碎片化"
    },
    {
        "s": "We recommend {blank} for better rest.",
        "blank": "Sleep hygiene",
        "base": "Sleep hygiene",
        "zh": "睡眠衛生"
    },
    {
        "s": "We measure {blank} to evaluate insomnia.",
        "blank": "Sleep latency",
        "base": "Sleep latency",
        "zh": "睡眠潛伏期"
    },
    {
        "s": "We record {blank} to study sleep patterns.",
        "blank": "Sleep onset",
        "base": "Sleep onset",
        "zh": "睡眠開始"
    },
    {
        "s": "We should monitor our {blank} to ensure better health.",
        "blank": "Sleep quality",
        "base": "Sleep quality",
        "zh": "睡眠品質"
    },
    {
        "s": "Keeping a consistent {blank} helps regulate our circadian rhythm.",
        "blank": "Sleep schedule",
        "base": "Sleep schedule",
        "zh": "睡眠時間表"
    },
    {
        "s": "A good {blank} is essential for recovery after a long day.",
        "blank": "Slumber",
        "base": "Slumber",
        "zh": "熟睡"
    },
    {
        "s": "I can't imagine traveling without my trusty {blank}.",
        "blank": "Smartphone",
        "base": "Smartphone",
        "zh": "智慧手機"
    },
    {
        "s": "A quick {blank} can boost energy during a break.",
        "blank": "snack",
        "base": "snack",
        "zh": "零食"
    },
    {
        "s": "She gave the perfume a gentle {blank} before deciding.",
        "blank": "Sniff",
        "base": "Sniff",
        "zh": "嗅聞"
    },
    {
        "s": "The new {blank} update fixed many bugs.",
        "blank": "Software",
        "base": "Software",
        "zh": "軟體"
    },
    {
        "s": "His bright tie helped him {blank} in the crowd.",
        "blank": "stand out",
        "base": "stand out",
        "zh": "脫穎而出"
    },
    {
        "s": "The ancient {blank} attracted many tourists.",
        "blank": "Statue",
        "base": "Statue",
        "zh": "雕像"
    },
    {
        "s": "The friendly {blank} assisted me with my purchase.",
        "blank": "store clerk",
        "base": "store clerk",
        "zh": "店員"
    },
    {
        "s": "The new {blank} attracted many customers.",
        "blank": "storefront",
        "base": "storefront",
        "zh": "新的門面吸引了許多顧客。"
    },
    {
        "s": "The detective considered the man a {blank}.",
        "blank": "Suspect",
        "base": "Suspect",
        "zh": "偵探認為那個男人是嫌疑犯。"
    },
    {
        "s": "The company pledged to improve its {blank} practices.",
        "blank": "Sustainability",
        "base": "Sustainability",
        "zh": "公司承諾改善其可持續性做法。"
    },
    {
        "s": "They built a {blank} energy system.",
        "blank": "sustainable",
        "base": "sustainable",
        "zh": "他們建造了一個可持續的能源系統。"
    },
    {
        "s": "The flag is a powerful {blank} of freedom.",
        "blank": "Symbol",
        "base": "Symbol",
        "zh": "旗幟是自由的強大象徵。"
    },
    {
        "s": "The government imposed a high {blank} on imports.",
        "blank": "Tariff",
        "base": "Tariff",
        "zh": "政府對進口商品徵收高關稅。"
    },
    {
        "s": "Advances in {blank} are reshaping the industry.",
        "blank": "Technology",
        "base": "Technology",
        "zh": "科技進步正在重塑這個行業。"
    },
    {
        "s": "It rained heavily, {blank} the event was canceled.",
        "blank": "therefore",
        "base": "therefore",
        "zh": "下了大雨，因此活動被取消。"
    },
    {
        "s": "She studied hard, {blank} she passed the exam.",
        "blank": "thus",
        "base": "thus",
        "zh": "她努力學習，因此通過了考試。"
    },
    {
        "s": "The policy affected the economy, {blank}.",
        "blank": "to some degree",
        "base": "to some degree",
        "zh": "該政策在某種程度上影響了經濟。"
    },
    {
        "s": "The hiker fell into {blank} during the scorching noon.",
        "blank": "Torpor",
        "base": "Torpor",
        "zh": "徒步者在炙熱的正午陷入{blank}。"
    },
    {
        "s": "The {blank} snapped photos of every street corner.",
        "blank": "Tourist",
        "base": "Tourist",
        "zh": "那位{blank}對每個街角都拍照。"
    },
    {
        "s": "The river water turned {blank} after the spill.",
        "blank": "toxic",
        "base": "toxic",
        "zh": "泄漏後，河水變得{blank}。"
    },
    {
        "s": "She tried to {blank} the missing car through the mud.",
        "blank": "Track",
        "base": "Track",
        "zh": "她試圖{blank}失蹤的車輛穿過泥濘。"
    },
    {
        "s": "The {blank} led the rescue team to the trapped hikers.",
        "blank": "Tracking dog",
        "base": "Tracking dog",
        "zh": "那隻{blank}把救援隊帶到被困的徒步者。"
    },
    {
        "s": "The merchants decided to {blank} goods at the market.",
        "blank": "Trade",
        "base": "Trade",
        "zh": "商人們決定在市場{blank}貨物。"
    },
    {
        "s": "We followed the {blank} that wound through the forest.",
        "blank": "Trail",
        "base": "Trail",
        "zh": "我們沿著蜿蜒穿過森林的{blank}前進。"
    },
    {
        "s": "The athletes began {blank} early in the morning.",
        "blank": "Training",
        "base": "Training",
        "zh": "運動員們在清晨開始{blank}。"
    },
    {
        "s": "He needed to {blank} the files to the new server.",
        "blank": "transfer",
        "base": "transfer",
        "zh": "他需要將檔案{blank}到新伺服器。"
    },
    {
        "s": "The {blank} powered the entire city during the blackout.",
        "blank": "transformer",
        "base": "transformer",
        "zh": "那個{blank}在停電時為整座城市供電。"
    },
    {
        "s": "We {blank} the documents.",
        "blank": "translate",
        "base": "translate",
        "zh": "翻譯"
    },
    {
        "s": "The {blank} was published in the journal.",
        "blank": "Translation",
        "base": "Translation",
        "zh": "翻譯"
    },
    {
        "s": "They signed the {blank} last night.",
        "blank": "Treaty",
        "base": "Treaty",
        "zh": "條約"
    },
    {
        "s": "The king received a {blank} from the neighboring kingdom.",
        "blank": "Tribute",
        "base": "Tribute",
        "zh": "供品"
    },
    {
        "s": "The {blank} devastated the coastal town.",
        "blank": "tsunami",
        "base": "tsunami",
        "zh": "海嘯"
    },
    {
        "s": "We plan to {blank} the old furniture.",
        "blank": "upcycle",
        "base": "upcycle",
        "zh": "循環再利用"
    },
    {
        "s": "The {blank} was greeted by the receptionist.",
        "blank": "Visitor",
        "base": "Visitor",
        "zh": "參觀者"
    },
    {
        "s": "She remained {blank} throughout the meeting.",
        "blank": "Wakeful",
        "base": "Wakeful",
        "zh": "警覺的"
    },
    {
        "s": "Please {blank} the guests about the hazard.",
        "blank": "warn",
        "base": "warn",
        "zh": "警告"
    },
    {
        "s": "We must reduce {blank} in our processes.",
        "blank": "waste",
        "base": "waste",
        "zh": "廢棄物"
    },
    {
        "s": "Effective {blank} reduces landfill use.",
        "blank": "waste management",
        "base": "waste management",
        "zh": "有效的{blank}可減少填埋場的使用。"
    },
    {
        "s": "The project succeeded, and {blank} the profits increased.",
        "blank": "what's more",
        "base": "what's more",
        "zh": "該項目成功，{blank}利潤增加了。"
    },
    {
        "s": "Protecting {blank} is essential for ecosystem health.",
        "blank": "wildlife",
        "base": "wildlife",
        "zh": "保護{blank}對生態系統健康至關重要。"
    },
    {
        "s": "Our goal is to achieve {blank} by 2030.",
        "blank": "zero waste",
        "base": "zero waste",
        "zh": "我們的目標是到2030年實現{blank}。"
    }
],
  "B2": [
    {
        "s": "We {blank} for climate justice.",
        "blank": "activism",
        "base": "activism",
        "zh": "我們參與{blank}以爭取氣候正義。"
    },
    {
        "s": "She pursued {blank} of human rights.",
        "blank": "advocacy",
        "base": "advocacy",
        "zh": "她致力於人權的{blank}。"
    },
    {
        "s": "The {blank} team coordinated the busy runway.",
        "blank": "air traffic control",
        "base": "air traffic control",
        "zh": "{blank}團隊協調了繁忙的跑道。"
    },
    {
        "s": "He boarded the {blank} at dawn.",
        "blank": "airplane",
        "base": "airplane",
        "zh": "他在黎明時登上了{blank}。"
    },
    {
        "s": "Remember to switch to {blank} before the flight.",
        "blank": "airplane mode",
        "base": "airplane mode",
        "zh": "請在飛行前切換到{blank}。"
    },
    {
        "s": "She walked down the {blank} of the theater.",
        "blank": "aisle",
        "base": "aisle",
        "zh": "她走過劇院的{blank}。"
    },
    {
        "s": "The novel explores the mystery of {blank}.",
        "blank": "Alchemy",
        "base": "Alchemy",
        "zh": "小說探討了{blank}的奧秘。"
    },
    {
        "s": "His {blank} drove him to start a company.",
        "blank": "Ambition",
        "base": "Ambition",
        "zh": "他的{blank}驅使他創辦公司。"
    },
    {
        "s": "The studio specializes in {blank} for video games.",
        "blank": "animation",
        "base": "animation",
        "zh": "該工作室專注於為電子遊戲製作{blank}。"
    },
    {
        "s": "We shared a delicious {blank} before dinner.",
        "blank": "appetizer",
        "base": "appetizer",
        "zh": "我們在晚餐前分享了一道美味的{blank}。"
    },
    {
        "s": "She has a remarkable {blank} for solving complex puzzles.",
        "blank": "aptitude",
        "base": "aptitude",
        "zh": "她對解決複雜謎題有著驚人的{blank}。"
    },
    {
        "s": "The {blank} of the train was delayed by two hours.",
        "blank": "arrival",
        "base": "arrival",
        "zh": "火車的{blank}被延遲了兩個小時。"
    },
    {
        "s": "The new {blank} system can predict market trends.",
        "blank": "artificial intelligence",
        "base": "artificial intelligence",
        "zh": "新的{blank}系統能夠預測市場趨勢。"
    },
    {
        "s": "The {blank} applauded loudly after the performance.",
        "blank": "audience",
        "base": "audience",
        "zh": "觀眾{blank}在表演後熱烈鼓掌。"
    },
    {
        "s": "He was diagnosed with {blank} at the age of five.",
        "blank": "autism",
        "base": "autism",
        "zh": "他在五歲時被診斷出{blank}。"
    },
    {
        "s": "{blank} is known for his adventurous spirit.",
        "blank": "Ban-doh",
        "base": "Ban-doh",
        "zh": "{blank}以其冒險精神聞名。"
    },
    {
        "s": "The {blank} on her cheek was a family heirloom.",
        "blank": "Birthmark",
        "base": "Birthmark",
        "zh": "她頰上的{blank}是一件家族傳承。"
    },
    {
        "s": "The {blank} technology ensures secure transactions.",
        "blank": "blockchain",
        "base": "blockchain",
        "zh": "{blank}技術確保安全交易。"
    },
    {
        "s": "The {blank} pork was tender and flavorful.",
        "blank": "braised",
        "base": "braised",
        "zh": "這道{blank}豬肉嫩滑多汁。"
    },
    {
        "s": "They launched a new {blank} last month.",
        "blank": "brand",
        "base": "brand",
        "zh": "他們在上個月推出了一個新的{blank}。"
    },
    {
        "s": "The scientists announced a {blank} that could change renewable energy.",
        "blank": "breakthrough",
        "base": "breakthrough",
        "zh": "突破"
    },
    {
        "s": "She works tirelessly as a {blank} for her elderly neighbor.",
        "blank": "caregiver",
        "base": "caregiver",
        "zh": "照顧者"
    },
    {
        "s": "The upcoming marathon presents a {blank} for even seasoned runners.",
        "blank": "challenge",
        "base": "challenge",
        "zh": "挑戰"
    },
    {
        "s": "He was hailed as a {blank} of environmental justice.",
        "blank": "champion",
        "base": "champion",
        "zh": "冠軍"
    },
    {
        "s": "The novel's protagonist is a complex {blank} who evolves over time.",
        "blank": "character",
        "base": "character",
        "zh": "角色"
    },
    {
        "s": "During the flight, the {blank} assisted with navigation and communication.",
        "blank": "co-pilot",
        "base": "co-pilot",
        "zh": "副駕駛"
    },
    {
        "s": "The veteran {blank} motivated the team to exceed their limits.",
        "blank": "coach",
        "base": "coach",
        "zh": "教練"
    },
    {
        "s": "All controls are located within the aircraft's {blank} for quick access.",
        "blank": "cockpit",
        "base": "cockpit",
        "zh": "駕駛艙"
    },
    {
        "s": "The project succeeded thanks to seamless {blank} between departments.",
        "blank": "collaboration",
        "base": "collaboration",
        "zh": "協作"
    },
    {
        "s": "Effective {blank} is essential for remote teams to stay aligned.",
        "blank": "communication",
        "base": "communication",
        "zh": "溝通"
    },
    {
        "s": "We {blank} the team to achieve our goals.",
        "blank": "confidence",
        "base": "confidence",
        "zh": "我們{blank}團隊以實現我們的目標。"
    },
    {
        "s": "Every action has a {blank} that we must consider.",
        "blank": "Consequence",
        "base": "Consequence",
        "zh": "每個行動都有一個{blank}我們必須考慮。"
    },
    {
        "s": "It takes {blank} to face the unknown.",
        "blank": "courage",
        "base": "courage",
        "zh": "面對未知需要{blank}。"
    },
    {
        "s": "Let {blank} guide your design process.",
        "blank": "creativity",
        "base": "creativity",
        "zh": "讓{blank}指引你的設計流程。"
    },
    {
        "s": "We can {blank} ideas from our community.",
        "blank": "crowdsource",
        "base": "crowdsource",
        "zh": "我們可以{blank}來自社群的想法。"
    },
    {
        "s": "The {blank} texture of the snack made it irresistible.",
        "blank": "crunchy",
        "base": "crunchy",
        "zh": "這種{blank}的口感讓人無法抗拒。"
    },
    {
        "s": "Her {blank} skills impressed everyone at the dinner.",
        "blank": "culinary",
        "base": "culinary",
        "zh": "她的{blank}技巧讓晚宴上的每個人都印象深刻。"
    },
    {
        "s": "His {blank} to the craft earned him respect.",
        "blank": "dedication",
        "base": "dedication",
        "zh": "他對工藝的{blank}贏得了尊重。"
    },
    {
        "s": "After the {blank}, the team regrouped and tried again.",
        "blank": "defeat",
        "base": "defeat",
        "zh": "在{blank}之後，團隊重新集結並再次嘗試。"
    },
    {
        "s": "Her {blank} from the company shocked many.",
        "blank": "departure",
        "base": "departure",
        "zh": "她離職的{blank}震驚了許多人。"
    },
    {
        "s": "We {blank} our goals with unwavering determination.",
        "blank": "determination",
        "base": "determination",
        "zh": "決心"
    },
    {
        "s": "The doctor made a quick {blank} to identify the illness.",
        "blank": "diagnosis",
        "base": "diagnosis",
        "zh": "診斷"
    },
    {
        "s": "Companies are accelerating {blank} to stay competitive.",
        "blank": "digitalization",
        "base": "digitalization",
        "zh": "數位化"
    },
    {
        "s": "She faced a {blank} when choosing between career and family.",
        "blank": "Dilemma",
        "base": "Dilemma",
        "zh": "兩難"
    },
    {
        "s": "The coach emphasized {blank} to improve the team's performance.",
        "blank": "discipline",
        "base": "discipline",
        "zh": "紀律"
    },
    {
        "s": "Society must confront {blank} to ensure equal opportunities.",
        "blank": "discrimination",
        "base": "discrimination",
        "zh": "歧視"
    },
    {
        "s": "Innovative ideas can {blank} traditional markets.",
        "blank": "disrupt",
        "base": "disrupt",
        "zh": "擾亂"
    },
    {
        "s": "He pursued his {blank} of becoming an astronaut.",
        "blank": "dream",
        "base": "dream",
        "zh": "夢想"
    },
    {
        "s": "Protecting the {blank} is essential for biodiversity.",
        "blank": "ecosystem",
        "base": "ecosystem",
        "zh": "生態系統"
    },
    {
        "s": "Lifelong {blank} empowers individuals to adapt to change.",
        "blank": "education",
        "base": "education",
        "zh": "教育"
    },
    {
        "s": "She listened with {blank} to understand everyone's feelings.",
        "blank": "empathy",
        "base": "empathy",
        "zh": "她以同理心傾聽，了解每個人的感受。"
    },
    {
        "s": "The workshop aimed to give participants {blank} to pursue their goals.",
        "blank": "empowerment",
        "base": "empowerment",
        "zh": "這個工作坊旨在賦予參與者實現目標的賦能。"
    },
    {
        "s": "His {blank} spirit led him to start a tech company.",
        "blank": "entrepreneurship",
        "base": "entrepreneurship",
        "zh": "他的創業精神促使他創辦了一家科技公司。"
    },
    {
        "s": "We must protect the {blank} for future generations.",
        "blank": "environment",
        "base": "environment",
        "zh": "我們必須保護環境，為未來世代。"
    },
    {
        "s": "She is the {blank} of grace and intelligence.",
        "blank": "Epitome",
        "base": "Epitome",
        "zh": "她是優雅與智慧的典範。"
    },
    {
        "s": "The law promotes {blank} among all citizens.",
        "blank": "equality",
        "base": "equality",
        "zh": "法律促進所有公民之間的平等。"
    },
    {
        "s": "The scientist conducted a {blank} to test the hypothesis.",
        "blank": "Experiment",
        "base": "Experiment",
        "zh": "科學家進行了一個實驗以測試假設。"
    },
    {
        "s": "A strong {blank} is the foundation of a happy life.",
        "blank": "family",
        "base": "family",
        "zh": "堅強的家庭是快樂生活的基礎。"
    },
    {
        "s": "The dish has a subtle {blank} of citrus.",
        "blank": "flavor",
        "base": "flavor",
        "zh": "這道菜帶有微妙的柑橘風味。"
    },
    {
        "s": "Despite its success, the project had a major {blank}.",
        "blank": "Flaw",
        "base": "Flaw",
        "zh": "儘管成功，該項目仍存在一個重大缺陷。"
    },
    {
        "s": "The airline announced a delay for our {blank} due to a storm.",
        "blank": "flight",
        "base": "flight",
        "zh": "航空公司因暴風雨宣布我們的{blank}延遲。"
    },
    {
        "s": "Engineers performed routine checks on the {blank} to ensure safety.",
        "blank": "flight deck",
        "base": "flight deck",
        "zh": "工程師對{blank}進行例行檢查以確保安全。"
    },
    {
        "s": "She needed to sharpen her {blank} to complete the project.",
        "blank": "focus",
        "base": "focus",
        "zh": "她需要加強{blank}以完成該項目。"
    },
    {
        "s": "The company expanded its {blank} into three new countries last year.",
        "blank": "franchise",
        "base": "franchise",
        "zh": "該公司去年將其{blank}擴展到三個新國家。"
    },
    {
        "s": "He cherished the {blank} of speaking his mind without fear.",
        "blank": "freedom",
        "base": "freedom",
        "zh": "他珍惜無所畏懼表達意見的{blank}。"
    },
    {
        "s": "The radio station increased the {blank} of its broadcasts during the holidays.",
        "blank": "frequency",
        "base": "frequency",
        "zh": "該電台在假期期間提高了廣播的{blank}。"
    },
    {
        "s": "Passengers waited anxiously at the {blank} for boarding.",
        "blank": "gate",
        "base": "gate",
        "zh": "乘客在{blank}焦急等待登機。"
    },
    {
        "s": "Researchers made a breakthrough in {blank} that could cure the disease.",
        "blank": "genetics",
        "base": "genetics",
        "zh": "研究人員在{blank}方面取得突破，可能治癒此疾病。"
    },
    {
        "s": "The team's {blank} for the season is to win the championship.",
        "blank": "goal",
        "base": "goal",
        "zh": "該隊本賽季的{blank}是贏得冠軍。"
    },
    {
        "s": "She faced the challenge with remarkable {blank} and never gave up.",
        "blank": "grit",
        "base": "grit",
        "zh": "她以非凡的{blank}面對挑戰，從未放棄。"
    },
    {
        "s": "We feel {blank} after realizing our mistake.",
        "blank": "Guilt",
        "base": "Guilt",
        "zh": "我們在意識到錯誤後會感到{blank}。"
    },
    {
        "s": "Our family {blank} is a treasure we must protect.",
        "blank": "heritage",
        "base": "heritage",
        "zh": "我們的家族{blank}是我們必須保護的寶藏。"
    },
    {
        "s": "The statue has become {blank} symbol of the city.",
        "blank": "iconic",
        "base": "iconic",
        "zh": "這座雕像已成為{blank}的城市象徵。"
    },
    {
        "s": "She strives to live by the {blank} of honesty.",
        "blank": "Ideal",
        "base": "Ideal",
        "zh": "她努力以{blank}的誠實為生活準則。"
    },
    {
        "s": "Children's {blank} can turn a simple box into a spaceship.",
        "blank": "imagination",
        "base": "imagination",
        "zh": "孩子們的{blank}能把一個簡單的盒子變成太空船。"
    },
    {
        "s": "Passengers enjoy {blank} during long flights.",
        "blank": "in-flight entertainment",
        "base": "in-flight entertainment",
        "zh": "乘客在長途飛行中享受{blank}。"
    },
    {
        "s": "The school promotes {blank} for all students.",
        "blank": "inclusion",
        "base": "inclusion",
        "zh": "學校為所有學生推廣{blank}。"
    },
    {
        "s": "He values {blank} and makes his own choices.",
        "blank": "independence",
        "base": "independence",
        "zh": "他重視{blank}並自行做出選擇。"
    },
    {
        "s": "The chef carefully selects the {blank} for the dish.",
        "blank": "ingredients",
        "base": "ingredients",
        "zh": "廚師仔細挑選菜餚的{blank}。"
    },
    {
        "s": "The protest was sparked by a sense of {blank}.",
        "blank": "injustice",
        "base": "injustice",
        "zh": "示威是因為一種{blank}的感覺而引發的。"
    },
    {
        "s": "We {blank} new ideas to stay ahead of the curve.",
        "blank": "innovation",
        "base": "innovation",
        "zh": "我們{blank}新想法以保持領先。"
    },
    {
        "s": "She {blank} her team with stories of perseverance.",
        "blank": "inspiration",
        "base": "inspiration",
        "zh": "她以{blank}的故事激勵團隊。"
    },
    {
        "s": "The committee decided on a timely {blank} to address the issue.",
        "blank": "intervention",
        "base": "intervention",
        "zh": "委員會決定進行及時的{blank}以解決問題。"
    },
    {
        "s": "He hopes his work will leave a lasting {blank}.",
        "blank": "legacy",
        "base": "legacy",
        "zh": "他希望自己的工作留下持久的{blank}。"
    },
    {
        "s": "The program aims to improve {blank} among adults.",
        "blank": "literacy",
        "base": "literacy",
        "zh": "該計畫旨在提升成人的{blank}。"
    },
    {
        "s": "The chef {blank} the chicken overnight for extra flavor.",
        "blank": "marinated",
        "base": "marinated",
        "zh": "廚師將雞肉{blank}過夜以增添風味。"
    },
    {
        "s": "Athletes train to develop {blank} for competition.",
        "blank": "mental toughness",
        "base": "mental toughness",
        "zh": "運動員訓練以培養{blank}以備比賽。"
    },
    {
        "s": "The company values {blank} as a path to growth.",
        "blank": "mentorship",
        "base": "mentorship",
        "zh": "公司重視{blank}作為成長之路。"
    },
    {
        "s": "Fans eagerly await the new {blank} release.",
        "blank": "merchandise",
        "base": "merchandise",
        "zh": "粉絲熱切期待新的{blank}發佈。"
    },
    {
        "s": "Philosophers debate the foundations of {blank} in society.",
        "blank": "Morality",
        "base": "Morality",
        "zh": "哲學家討論社會中{blank}的基礎。"
    },
    {
        "s": "We {blank} every day to fuel our progress.",
        "blank": "motivation",
        "base": "motivation",
        "zh": "動機"
    },
    {
        "s": "The future of medicine relies on {blank} breakthroughs.",
        "blank": "nanotechnology",
        "base": "nanotechnology",
        "zh": "納米技術"
    },
    {
        "s": "Celebrating {blank} fosters inclusive communities.",
        "blank": "neurodiversity",
        "base": "neurodiversity",
        "zh": "神經多樣性"
    },
    {
        "s": "The aroma of street food draws crowds to the {blank}.",
        "blank": "night market",
        "base": "night market",
        "zh": "夜市"
    },
    {
        "s": "Her {blank} for the novel consumed her every thought.",
        "blank": "Obsession",
        "base": "Obsession",
        "zh": "痴迷"
    },
    {
        "s": "They fought against {blank} to claim their rights.",
        "blank": "oppression",
        "base": "oppression",
        "zh": "壓迫"
    },
    {
        "s": "With determination, she {blank} the challenges ahead.",
        "blank": "overcome",
        "base": "overcome",
        "zh": "克服"
    },
    {
        "s": "This study challenges the existing {blank} in physics.",
        "blank": "paradigm",
        "base": "paradigm",
        "zh": "範式"
    },
    {
        "s": "The situation presents a clear {blank} between theory and practice.",
        "blank": "Paradox",
        "base": "Paradox",
        "zh": "悖論"
    },
    {
        "s": "Both {blank} support their children through thick and thin.",
        "blank": "parents",
        "base": "parents",
        "zh": "父母"
    },
    {
        "s": "We {blank} our dreams with relentless fire.",
        "blank": "passion",
        "base": "passion",
        "zh": "我們以不懈的熱情燃燒夢想。"
    },
    {
        "s": "She strives for {blank} in every brushstroke.",
        "blank": "Perfection",
        "base": "Perfection",
        "zh": "她在每一筆畫中追求完美。"
    },
    {
        "s": "His {blank} carried him across the toughest climbs.",
        "blank": "perseverance",
        "base": "perseverance",
        "zh": "他的毅力讓他跨過最艱難的高峰。"
    },
    {
        "s": "The {blank} guided the plane through stormy skies.",
        "blank": "pilot",
        "base": "pilot",
        "zh": "飛行員在暴風雨的天空中駕駛飛機。"
    },
    {
        "s": "They delivered a {blank} that won the investors' hearts.",
        "blank": "pitch",
        "base": "pitch",
        "zh": "他們的提案贏得了投資者的青睞。"
    },
    {
        "s": "Every child holds {blank} waiting to be nurtured.",
        "blank": "potential",
        "base": "potential",
        "zh": "每個孩子都擁有待培育的潛能。"
    },
    {
        "s": "The team unveiled a {blank} that could change the industry.",
        "blank": "prototype",
        "base": "prototype",
        "zh": "團隊展示了一個可能改變產業的原型。"
    },
    {
        "s": "She tuned the {blank} to catch the distant melody.",
        "blank": "radio",
        "base": "radio",
        "zh": "她調整收音機以捕捉遠方的旋律。"
    },
    {
        "s": "Grandma shared her secret {blank} for perfect dumplings.",
        "blank": "recipe",
        "base": "recipe",
        "zh": "奶奶分享了完美水餃的祕密食譜。"
    },
    {
        "s": "His final act was one of {blank} and forgiveness.",
        "blank": "Redemption",
        "base": "Redemption",
        "zh": "他最後的行為是救贖與寬恕。"
    },
    {
        "s": "We {blank} the outdated system to improve efficiency.",
        "blank": "reform",
        "base": "reform",
        "zh": "我們將 {blank} 這個過時的系統以提高效率。"
    },
    {
        "s": "I {blank} the missed opportunity.",
        "blank": "Regret",
        "base": "Regret",
        "zh": "我對錯過的機會感到 {blank}。"
    },
    {
        "s": "Investing in {blank} can reduce carbon emissions.",
        "blank": "renewable energy",
        "base": "renewable energy",
        "zh": "投資於 {blank} 可以減少碳排放。"
    },
    {
        "s": "Her {blank} helped her recover quickly.",
        "blank": "resilience",
        "base": "resilience",
        "zh": "她的 {blank} 幫助她迅速恢復。"
    },
    {
        "s": "Everyone deserves basic {blank}.",
        "blank": "rights",
        "base": "rights",
        "zh": "每個人都應享有基本的 {blank}。"
    },
    {
        "s": "Successful entrepreneurs embrace {blank}.",
        "blank": "risk‑taking",
        "base": "risk‑taking",
        "zh": "成功的企業家擁抱 {blank}。"
    },
    {
        "s": "A healthy {blank} can improve sleep.",
        "blank": "routine",
        "base": "routine",
        "zh": "健康的 {blank} 可以改善睡眠。"
    },
    {
        "s": "He made a {blank} for his family's future.",
        "blank": "Sacrifice",
        "base": "Sacrifice",
        "zh": "他為家人的未來做出了一個 {blank}。"
    },
    {
        "s": "The dish needs a {blank} to taste better.",
        "blank": "sauce",
        "base": "sauce",
        "zh": "這道菜需要一種 {blank} 來提升口味。"
    },
    {
        "s": "The {blank} aroma filled the kitchen.",
        "blank": "savory",
        "base": "savory",
        "zh": "那股 {blank} 的香氣充滿了廚房。"
    },
    {
        "s": "We {blank} a scholarship to support our education.",
        "blank": "scholarship",
        "base": "scholarship",
        "zh": "我們獲得獎學金以支持我們的教育。"
    },
    {
        "s": "Please take your {blank} before the performance begins.",
        "blank": "seat",
        "base": "seat",
        "zh": "請在演出開始前就座。"
    },
    {
        "s": "Remember to fasten your {blank} before the car moves.",
        "blank": "seat belt",
        "base": "seat belt",
        "zh": "請在車子移動前系好安全帶。"
    },
    {
        "s": "Developing {blank} helps you voice your needs effectively.",
        "blank": "self-advocacy",
        "base": "self-advocacy",
        "zh": "培養自我倡導能幫助你有效表達需求。"
    },
    {
        "s": "{blank} allows you to understand your emotions better.",
        "blank": "self-awareness",
        "base": "self-awareness",
        "zh": "自我覺察讓你更了解自己的情緒。"
    },
    {
        "s": "Building {blank} is essential for personal growth.",
        "blank": "self-esteem",
        "base": "self-esteem",
        "zh": "建立自尊對個人成長至關重要。"
    },
    {
        "s": "My {blank} and I share many childhood memories.",
        "blank": "siblings",
        "base": "siblings",
        "zh": "我的兄弟姐妹和我共享許多童年回憶。"
    },
    {
        "s": "Switch your phone to {blank} during the meeting.",
        "blank": "silent mode",
        "base": "silent mode",
        "zh": "會議期間請將手機切換至靜音模式。"
    },
    {
        "s": "Practice daily to improve this {blank}.",
        "blank": "skill",
        "base": "skill",
        "zh": "每天練習以提升此技能。"
    },
    {
        "s": "I grabbed a quick {blank} before the exam.",
        "blank": "snack",
        "base": "snack",
        "zh": "我在考試前快速吃了點零食。"
    },
    {
        "s": "We {blank} to connect with others.",
        "blank": "social skills",
        "base": "social skills",
        "zh": "我們{blank}以與他人建立聯繫。"
    },
    {
        "s": "We {blank} in times of need.",
        "blank": "solidarity",
        "base": "solidarity",
        "zh": "我們{blank}於需要時刻。"
    },
    {
        "s": "We {blank} with empathy and support.",
        "blank": "special needs",
        "base": "special needs",
        "zh": "我們{blank}以同理心與支持。"
    },
    {
        "s": "We {blank} across a wide range of possibilities.",
        "blank": "spectrum",
        "base": "spectrum",
        "zh": "我們{blank}於廣泛的可能性。"
    },
    {
        "s": "We {blank} the dish to add a kick.",
        "blank": "spicy",
        "base": "spicy",
        "zh": "我們{blank}這道菜以增添辣味。"
    },
    {
        "s": "We {blank} even when the competition is fierce.",
        "blank": "sportsmanship",
        "base": "sportsmanship",
        "zh": "我們{blank}即使競爭激烈。"
    },
    {
        "s": "We {blank} with fresh ideas.",
        "blank": "startup",
        "base": "startup",
        "zh": "我們{blank}以新穎的想法。"
    },
    {
        "s": "We {blank} the stew until it is tender.",
        "blank": "stewed",
        "base": "stewed",
        "zh": "我們{blank}炖菜直到柔軟。"
    },
    {
        "s": "We {blank} the scenes before filming.",
        "blank": "storyboard",
        "base": "storyboard",
        "zh": "我們{blank}場景後進行拍攝。"
    },
    {
        "s": "We {blank} to captivate our audience.",
        "blank": "storytelling",
        "base": "storytelling",
        "zh": "我們{blank}以吸引觀眾。"
    },
    {
        "s": "We enjoy {blank} from the bustling market.",
        "blank": "street food",
        "base": "street food",
        "zh": "我們喜歡來自熱鬧市場的{blank}。"
    },
    {
        "s": "Our community thrives with {blank} from local volunteers.",
        "blank": "support",
        "base": "support",
        "zh": "我們的社區在當地志願者的{blank}下蓬勃發展。"
    },
    {
        "s": "The company's future depends on {blank} practices.",
        "blank": "sustainability",
        "base": "sustainability",
        "zh": "公司的未來取決於{blank}的做法。"
    },
    {
        "s": "Great results come from the {blank} of our departments.",
        "blank": "synergy",
        "base": "synergy",
        "zh": "卓越的成果來自於我們各部門的{blank}。"
    },
    {
        "s": "The research breakthrough was achieved through careful {blank} of data.",
        "blank": "Synthesis",
        "base": "Synthesis",
        "zh": "研究突破是透過對資料的仔細{blank}而實現的。"
    },
    {
        "s": "Our growth is fueled by {blank} across the organization.",
        "blank": "talent",
        "base": "talent",
        "zh": "我們的成長由組織內的{blank}所驅動。"
    },
    {
        "s": "Success in the project relies on effective {blank}.",
        "blank": "teamwork",
        "base": "teamwork",
        "zh": "專案的成功依賴於有效的{blank}。"
    },
    {
        "s": "The chef prepared a {blank} piece of meat for the guests.",
        "blank": "tender",
        "base": "tender",
        "zh": "廚師為客人準備了一塊{blank}的肉。"
    },
    {
        "s": "The dessert's appeal lies in its unique {blank}.",
        "blank": "texture",
        "base": "texture",
        "zh": "甜點的吸引力在於其獨特的{blank}。"
    },
    {
        "s": "Families gather at the {blank} for a day of fun.",
        "blank": "theme park",
        "base": "theme park",
        "zh": "家庭們聚集在{blank}度過歡樂的一天。"
    },
    {
        "s": "I often seek {blank} after a stressful day.",
        "blank": "therapy",
        "base": "therapy",
        "zh": "我常在壓力大的一天後尋求{blank}。"
    },
    {
        "s": "Our team needs to {blank} to solve this problem.",
        "blank": "think outside the box",
        "base": "think outside the box",
        "zh": "我們的團隊需要{blank}才能解決這個問題。"
    },
    {
        "s": "Every holiday, we honor {blank} with a family dinner.",
        "blank": "tradition",
        "base": "tradition",
        "zh": "每逢節日，我們會以{blank}舉行家庭晚餐來表達敬意。"
    },
    {
        "s": "She completed her {blank} in martial arts last month.",
        "blank": "training",
        "base": "training",
        "zh": "她上個月完成了她的{blank}。"
    },
    {
        "s": "The novel explores the consequences of {blank} in a utopian society.",
        "blank": "Transgression",
        "base": "Transgression",
        "zh": "這部小說探討在烏托邦社會中{blank}的後果。"
    },
    {
        "s": "He realized that {blank} was empty without genuine connections.",
        "blank": "Vanity",
        "base": "Vanity",
        "zh": "他意識到沒有真誠的連結，{blank}是空洞的。"
    },
    {
        "s": "The crowd erupted in cheers after the team's {blank}.",
        "blank": "victory",
        "base": "victory",
        "zh": "在球隊的{blank}後，觀眾發出歡呼聲。"
    },
    {
        "s": "She is known as a {blank} who envisions a sustainable future.",
        "blank": "visionary",
        "base": "visionary",
        "zh": "她被稱為{blank}，能預見可持續的未來。"
    },
    {
        "s": "The protest gained momentum when the crowd raised their {blank} together.",
        "blank": "voice",
        "base": "voice",
        "zh": "當群眾一起舉起他們的{blank}時，抗議活動勢頭大增。"
    },
    {
        "s": "From the {blank}, I watched the sunrise over the city.",
        "blank": "window seat",
        "base": "window seat",
        "zh": "從{blank}上，我看見城市的日出。"
    }
  ],
  "高2": [
    { s: "The company plans to {blank} twenty new staff members next month.", blank: "employ", base: "employ", zh: "公司計劃下個月雇用二十名新員工。" },
    { s: "As the {blank}, she was responsible for hiring new employees.", blank: "employer", base: "employer", zh: "作為雇主，她負責雇用新員工。" },
    { s: "The new {blank} was nervous on his first day at work.", blank: "employee", base: "employee", zh: "新員工第一天上班很緊張。" },
    { s: "Full {blank} can give people a sense of purpose.", blank: "employment", base: "employment", zh: "全職工作能賦予人目標感。" },
    { s: "She works for a large {blank} that operates in many countries.", blank: "corporation", base: "corporation", zh: "她在一家跨國大型集團公司工作。" },
    { s: "He is experienced in the {blank} world.", blank: "corporate", base: "corporate", zh: "他在企業界經驗豐富。" },
    { s: "She began to {blank} from a serious illness last year.", blank: "suffer", base: "suffer", zh: "她去年開始因重病而受苦。" },
    { s: "The patient was taken to the airport {blank} to catch a flight.", blank: "terminal", base: "terminal", zh: "病人被帶到機場航廈搭機。" },
    { s: "His chronic {blank} kept him from going to school.", blank: "illness", base: "illness", zh: "他長期的疾病讓他無法上學。" },
    { s: "She was too {blank} to go outside in the cold weather.", blank: "ill", base: "ill", zh: "她生病了，太虛弱無法在寒冷天氣外出。" },
    { s: "The movie was {blank} long and boring.", blank: "tremendously", base: "tremendously", zh: "那部電影相當冗長且無聊。" },
    { s: "A {blank} amount of water fell during the typhoon.", blank: "tremendous", base: "tremendous", zh: "颱風期間降下了相當大量的雨水。" },
    { s: "The children's {blank} filled the room with joy.", blank: "laughter", base: "laughter", zh: "孩子們的笑聲讓房間充滿了歡樂。" },
    { s: "The loud noise began to {blank} the little baby.", blank: "frighten", base: "frighten", zh: "巨大的聲響開始使小寶寶受驚。" },
    { s: "The child was taken to the emergency room in a state of {blank}.", blank: "fright", base: "fright", zh: "那個孩子在驚嚇狀態下被送到急診室。" },
    { s: "If you have any questions, please don't hesitate to {blank} me.", blank: "contact", base: "contact", zh: "如果有任何問題，請不吝與我聯絡。" },
    { s: "Wash your hands often to avoid spreading {blank}.", blank: "germ", base: "germ", zh: "勤洗手以避免細菌散播。" },
    { s: "She greeted us with great {blank} and kindness.", blank: "warmth", base: "warmth", zh: "她以極大的熱情和善意迎接我們。" },
    { s: "The {blank} old woman needed help to cross the street.", blank: "frail", base: "frail", zh: "那位虛弱的老婦人需要協助才能過馬路。" },
    { s: "The speaker's words began to {blank} the audience to take action.", blank: "prompt", base: "prompt", zh: "演講者的話促使聽眾採取行動。" },
    { s: "She was {blank} to her room by illness for three months.", blank: "confine", base: "confine", zh: "她因病被侷限在房間裡三個月。" },
    { s: "Her eyes began to {blank} with tears of happiness.", blank: "sparkle", base: "sparkle", zh: "她的眼睛開始因喜悅的淚水而閃耀。" },
    { s: "He gave his mother a warm {blank} before leaving.", blank: "hug", base: "hug", zh: "他在離開前給了媽媽一個溫暖的擁抱。" },
    { s: "After the long meeting, she felt very {blank}.", blank: "drowsy", base: "drowsy", zh: "冗長的會議後，她感到昏昏欲睡。" },
    { s: "She began to {blank} her arms to greet her friend.", blank: "stretch", base: "stretch", zh: "她開始伸展雙臂來迎接朋友。" },
    { s: "He decided to {blank} the invitation because he was too busy.", blank: "refuse", base: "refuse", zh: "他決定拒絕邀請，因為他太忙了。" },
    { s: "Her {blank} to answer the question made everyone nervous.", blank: "refusal", base: "refusal", zh: "她拒絕回答問題，讓所有人都很緊張。" },
    { s: "Don't {blank} to ask for help if you need it.", blank: "hesitate", base: "hesitate", zh: "如果需要幫忙，不要猶豫。" },
    { s: "After a moment's {blank}, she finally made her decision.", blank: "hesitation", base: "hesitation", zh: "猶豫片刻後，她終於做出了決定。" },
    { s: "Please {blank} this letter to your teacher.", blank: "pass on", base: "pass on", zh: "請把這封信轉交給你的老師。" },
    { s: "Duncan tried to {blank} his friend Lily.", blank: "cheer up", base: "cheer up", zh: "Duncan 試著讓他的朋友 Lily 振作起來。" },
    { s: "She decided to {blank} the job offer.", blank: "turn down", base: "turn down", zh: "她決定拒絕那份工作邀約。" },
    { s: "The movie {blank} start; please take your seat.", blank: "be about to", base: "be about to", zh: "電影即將開始，請盡快入座。" },
    { s: "Don't give up; {blank}, you've already come this far.", blank: "after all", base: "after all", zh: "不要放棄，畢竟你已經走了這麼遠。" },
    { s: "My grandfather {blank} peacefully at the age of 90.", blank: "pass away", base: "pass away", zh: "我的祖父在90歲時平靜地過世了。" },
    { s: "A good teacher can {blank} in a student's life.", blank: "make a difference", base: "make a difference", zh: "一位好老師能對學生的人生有所影響。" }
  ]
};

// === AUTO-ADDED UNITS START (DEC1, DEC2, 15, 16, 17) ===
WORDS_BY_UNIT["15"] = [
  [
    "insert",
    "插入；插入物"
  ],
  [
    "battery",
    "電池"
  ],
  [
    "curiosity",
    "好奇"
  ],
  [
    "protein",
    "蛋白質"
  ],
  [
    "chorus",
    "合唱團；（歌曲的）副歌"
  ],
  [
    "endless",
    "無窮盡的，不斷的"
  ],
  [
    "countless",
    "數不盡的"
  ],
  [
    "restless",
    "坐不住的；坐立不安的；得不到休息的"
  ],
  [
    "hopeless",
    "不抱希望的，絕望的"
  ],
  [
    "confess",
    "坦承"
  ],
  [
    "innocence",
    "無罪，清白；純真"
  ],
  [
    "paragraph",
    "（文章）段落"
  ],
  [
    "species",
    "物種（單複數同形）"
  ],
  [
    "wit",
    "聰明機智"
  ],
  [
    "carve",
    "雕刻"
  ],
  [
    "costume",
    "服裝（尤指戲服或民族服裝）"
  ],
  [
    "revise",
    "修正"
  ],
  [
    "revision",
    "修訂，修正"
  ],
  [
    "handwriting",
    "書寫；字跡"
  ],
  [
    "grave",
    "墳墓；嚴肅的；嚴重的，重大的"
  ],
  [
    "tomb",
    "墳墓"
  ],
  [
    "ruin",
    "廢墟；毀壞；毀掉，毀壞"
  ],
  [
    "counter",
    "櫃檯；反對，反擊；相反的；相反地"
  ],
  [
    "repetition",
    "重複，反覆"
  ],
  [
    "repetitive",
    "（工作、動作等以乏味方式）重複的"
  ],
  [
    "repeated",
    "重複的，屢次的"
  ],
  [
    "triumph",
    "勝利，成功；獲得成功"
  ],
  [
    "mutual",
    "相互的"
  ],
  [
    "invention",
    "發明；發明物"
  ],
  [
    "adapt",
    "（使）適應；改編"
  ],
  [
    "adopt",
    "採用，採納；收養"
  ],
  [
    "correspond",
    "符合；通信"
  ],
  [
    "scarcely",
    "幾乎不"
  ],
  [
    "divorce",
    "離婚"
  ],
  [
    "divorced",
    "離婚的；脫離的"
  ],
  [
    "reward",
    "報答，報償；獎賞"
  ],
  [
    "empire",
    "帝國"
  ],
  [
    "dynasty",
    "朝代，王朝"
  ],
  [
    "gaze",
    "凝視，注視"
  ],
  [
    "aggressive",
    "有侵略性的；積極進取的"
  ],
  [
    "hydrogen",
    "氫"
  ],
  [
    "oxygen",
    "氧氣"
  ],
  [
    "hatred",
    "厭惡，憎恨"
  ],
  [
    "carrier",
    "運送者/工具；運輸公司；（疾病）帶原者"
  ],
  [
    "convenience",
    "方便；便利設施"
  ],
  [
    "concerning",
    "關於"
  ]
];
KK_BY_UNIT["15"] = {
  "insert": "[ɪnˈsɝt]",
  "battery": "[ˈbætərɪ]",
  "curiosity": "[ˌkjʊrɪˈɑsətɪ]",
  "protein": "[ˈprotɪn]",
  "chorus": "[ˈkorəs]",
  "endless": "[ˈɛndlɪs]",
  "countless": "[ˈkaʊntlɪs]",
  "restless": "[ˈrɛstlɪs]",
  "hopeless": "[ˈhoplɪs]",
  "confess": "[kənˈfɛs]",
  "innocence": "[ˈɪnəsns]",
  "paragraph": "[ˈpærəˌɡræf]",
  "species": "[ˈspiʃɪz]",
  "wit": "[wɪt]",
  "carve": "[kɑrv]",
  "costume": "[ˈkɑst(j)um]",
  "revise": "[rɪˈvaɪz]",
  "revision": "[rɪˈvɪʒən]",
  "handwriting": "[ˈhændˌraɪtɪŋ]",
  "grave": "[ɡrev]",
  "tomb": "[tum]",
  "ruin": "[ˈruɪn]",
  "counter": "[ˈkaʊntɚ]",
  "repetition": "[ˌrɛpəˈtɪʃən]",
  "repetitive": "[rɪˈpɛtətɪv]",
  "repeated": "[rɪˈpitɪd]",
  "triumph": "[ˈtraɪəmf]",
  "mutual": "[ˈmjutʃʊəl]",
  "invention": "[ɪnˈvɛnʃən]",
  "adapt": "[əˈdæpt]",
  "adopt": "[əˈdɑpt]",
  "correspond": "[ˌkɔrəˈspɑnd]",
  "scarcely": "[ˈskɛrslɪ]",
  "divorce": "[dɪˈvors]",
  "divorced": "[dɪˈvorst]",
  "reward": "[rɪˈwɔrd]",
  "empire": "[ˈɛmpaɪr]",
  "dynasty": "[ˈdaɪnəstɪ]",
  "gaze": "[ɡez]",
  "aggressive": "[əˈɡrɛsɪv]",
  "hydrogen": "[ˈhaɪdrədʒən]",
  "oxygen": "[ˈɑksədʒən]",
  "hatred": "[ˈhetrɪd]",
  "carrier": "[ˈkærɪɚ]",
  "convenience": "[kənˈvinjəns]",
  "concerning": "[kənˈsɝnɪŋ]"
};
SENTENCES_BY_UNIT["15"] = [
  {
    "s": "{blank} coins into the machine and press the button.",
    "blank": "Insert",
    "base": "insert",
    "zh": "將錢幣投入機器，再按下按鈕。"
  },
  {
    "s": "The {blank} is dead. It needs to be recharged.",
    "blank": "battery",
    "base": "battery",
    "zh": "這顆電池沒電了，它需要充電。"
  },
  {
    "s": "The new girl in class attracted Jack's {blank}.",
    "blank": "curiosity",
    "base": "curiosity",
    "zh": "班上新來的女孩引起傑克的好奇心。"
  },
  {
    "s": "Meat, milk and cheese are rich in {blank}.",
    "blank": "protein",
    "base": "protein",
    "zh": "肉類、牛奶及起司含有豐富的蛋白質。"
  },
  {
    "s": "The university {blank} is giving a performance in the city hall.",
    "blank": "chorus",
    "base": "chorus",
    "zh": "大學合唱團要在市政廳舉行表演。"
  },
  {
    "s": "The line at the taxi stand looked {blank}.",
    "blank": "endless",
    "base": "endless",
    "zh": "計程車招呼站的排隊隊伍看起來沒有盡頭。"
  },
  {
    "s": "That movie has been on TV {blank} times.",
    "blank": "countless",
    "base": "countless",
    "zh": "那部電影在電視上播映無數次了。"
  },
  {
    "s": "Jamie is very {blank}. He can't stay in one place for very long.",
    "blank": "restless",
    "base": "restless",
    "zh": "傑米靜不下來，他無法在一個地方待很久。"
  },
  {
    "s": "I felt {blank} after my girlfriend dumped me.",
    "blank": "hopeless",
    "base": "hopeless",
    "zh": "我被女友甩了後感到很絕望。"
  },
  {
    "s": "Julia {blank} that she broke the vase on purpose.",
    "blank": "confessed",
    "base": "confess",
    "zh": "茱莉亞坦承她故意把花瓶打破。"
  },
  {
    "s": "Catherine pleaded her {blank}; however, nobody believed her.",
    "blank": "innocence",
    "base": "innocence",
    "zh": "凱薩琳為自己的清白辯解，但是沒有人相信她。"
  },
  {
    "s": "The information you're looking for can be found in the third {blank} of the article.",
    "blank": "paragraph",
    "base": "paragraph",
    "zh": "你要的資訊可以在這篇文章的第 3 段找到。"
  },
  {
    "s": "We found a strange {blank} of bird on the island.",
    "blank": "species",
    "base": "species",
    "zh": "我們在這座島上發現了一種怪鳥。"
  },
  {
    "s": "George is known for his {blank} and humor.",
    "blank": "wit",
    "base": "wit",
    "zh": "喬治因他的機智與幽默聞名。"
  },
  {
    "s": "We {blank} the pumpkin for Halloween.",
    "blank": "carved",
    "base": "carve",
    "zh": "我們雕刻南瓜慶祝萬聖夜。"
  },
  {
    "s": "The kimono is the traditional {blank} of Japanese ladies.",
    "blank": "costume",
    "base": "costume",
    "zh": "和服是日本女性的傳統服裝。"
  },
  {
    "s": "This article has been {blank} several times, but there are still many errors.",
    "blank": "revised",
    "base": "revise",
    "zh": "這篇文章已修訂過好幾次，但仍有許多錯誤。"
  },
  {
    "s": "They're making some {blank} to the dictionary for the new edition.",
    "blank": "revisions",
    "base": "revision",
    "zh": "他們正在為新版字典進行修訂。"
  },
  {
    "s": "I can't read your {blank}. Can you write more clearly?",
    "blank": "handwriting",
    "base": "handwriting",
    "zh": "我看不懂你寫的字跡。你可以寫清楚一點嗎？"
  },
  {
    "s": "We went to our late teacher's {blank} to pay tribute to him.",
    "blank": "grave",
    "base": "grave",
    "zh": "我們到已逝的老師墓前向他致敬。"
  },
  {
    "s": "The man accidentally discovered an old {blank} in Egypt.",
    "blank": "tomb",
    "base": "tomb",
    "zh": "這名男子在埃及意外發現一座古老的墳墓。"
  },
  {
    "s": "The owner had no money and let the house fall into {blank}.",
    "blank": "ruin",
    "base": "ruin",
    "zh": "屋主沒有錢，讓房子陷入毀壞的狀態。"
  },
  {
    "s": "Please pay at the {blank}.",
    "blank": "counter",
    "base": "counter",
    "zh": "請到櫃檯結帳。"
  },
  {
    "s": "There is a lot of {blank} in this class, and it's a little boring.",
    "blank": "repetition",
    "base": "repetition",
    "zh": "這堂課有很多地方一再重複，因此有點無聊。"
  },
  {
    "s": "John's job consists of dull, {blank} work.",
    "blank": "repetitive",
    "base": "repetitive",
    "zh": "約翰的職務盡是些乏味又重複的工作。"
  },
  {
    "s": "After {blank} attempts, Dan finally won a gold medal.",
    "blank": "repeated",
    "base": "repeated",
    "zh": "經過好幾次的努力，丹終於贏得一面金牌。"
  },
  {
    "s": "The battle ended in {blank} for the Greeks.",
    "blank": "triumph",
    "base": "triumph",
    "zh": "這場戰役最後由希臘人贏得勝利。"
  },
  {
    "s": "Linda and Mark's friendship is based on {blank} trust.",
    "blank": "mutual",
    "base": "mutual",
    "zh": "琳達和馬克的友誼建立在互信上。"
  },
  {
    "s": "The airplane is an amazing {blank}. It allows people to travel the world in days.",
    "blank": "invention",
    "base": "invention",
    "zh": "飛機是一項驚人的發明。它讓人們可以在數天內環遊世界。"
  },
  {
    "s": "It took the new employee about a month to {blank} to the new environment.",
    "blank": "adapt",
    "base": "adapt",
    "zh": "這名新進員工花了一個月左右的時間去適應新環境。"
  },
  {
    "s": "The general manager {blank} my proposal without hesitation.",
    "blank": "adopted",
    "base": "adopt",
    "zh": "總經理毫不猶豫地採用了我的提案。"
  },
  {
    "s": "Todd's actions don't {blank} with his words.",
    "blank": "correspond",
    "base": "correspond",
    "zh": "陶德這個人言行不一致。"
  },
  {
    "s": "I can {blank} believe that the firm went bankrupt.",
    "blank": "scarcely",
    "base": "scarcely",
    "zh": "我幾乎不敢相信這家公司破產了。"
  },
  {
    "s": "Brad and Jennifer's marriage ended in {blank}.",
    "blank": "divorce",
    "base": "divorce",
    "zh": "布萊德和珍妮佛的婚姻最後以離婚收場。"
  },
  {
    "s": "Nancy is a {blank} mother with two kids.",
    "blank": "divorced",
    "base": "divorced",
    "zh": "南希是一名離了婚、帶著兩個孩子的母親。"
  },
  {
    "s": "I gave Vincent a watch as a {blank} for his help.",
    "blank": "reward",
    "base": "reward",
    "zh": "我送文森一只手錶以回報他的幫忙。"
  },
  {
    "s": "The British {blank} consisted of several separate territories.",
    "blank": "Empire",
    "base": "empire",
    "zh": "大英帝國由個別的幾塊領土組成。"
  },
  {
    "s": "Those revolutionaries overthrew the Ching {blank} and built a republic in 1911.",
    "blank": "dynasty",
    "base": "dynasty",
    "zh": "那些革命分子在 1911 年推翻清朝，建立共和國。"
  },
  {
    "s": "I met Judy's {blank} across the crowded dance floor.",
    "blank": "gaze",
    "base": "gaze",
    "zh": "我和茱蒂在擁擠的舞池中目光相會。"
  },
  {
    "s": "Kim started to get {blank} and shouted at the policeman.",
    "blank": "aggressive",
    "base": "aggressive",
    "zh": "金開始凶起來並對警察大吼。"
  },
  {
    "s": "Water consists of {blank} and oxygen.",
    "blank": "hydrogen",
    "base": "hydrogen",
    "zh": "水由氫和氧組成。"
  },
  {
    "s": "Without {blank}, we would die.",
    "blank": "oxygen",
    "base": "oxygen",
    "zh": "沒有氧氣我們就會死掉。"
  },
  {
    "s": "Philip made no secret of his {blank} of politicians.",
    "blank": "hatred",
    "base": "hatred",
    "zh": "菲利普毫不掩飾他對政客的厭惡。"
  },
  {
    "s": "Our company is an international {blank}.",
    "blank": "carrier",
    "base": "carrier",
    "zh": "我們公司是一家國際運輸公司。"
  },
  {
    "s": "Please call me back at your {blank}.",
    "blank": "convenience",
    "base": "convenience",
    "zh": "等你方便時請回我電話。"
  },
  {
    "s": "Mr. Hu mentioned things {blank} his boyhood.",
    "blank": "concerning",
    "base": "concerning",
    "zh": "胡先生提到有關他童年的往事。"
  }
];
WORDS_BY_UNIT["16"] = [
  [
    "cabinet",
    "櫥櫃；內閣"
  ],
  [
    "functional",
    "功用的；實用的"
  ],
  [
    "classify",
    "分類；歸類"
  ],
  [
    "classification",
    "分類；類別"
  ],
  [
    "crush",
    "迷戀；擠壓"
  ],
  [
    "clash",
    "衝突；（使）碰撞作響；碰撞聲"
  ],
  [
    "promising",
    "有為的，有前途的"
  ],
  [
    "collapse",
    "崩塌"
  ],
  [
    "strive",
    "力爭，奮鬥"
  ],
  [
    "artificial",
    "人造的；虛偽的，不真誠的"
  ],
  [
    "genius",
    "天賦，天分；天才"
  ],
  [
    "violate",
    "違反；侵犯"
  ],
  [
    "violation",
    "違反"
  ],
  [
    "conductor",
    "（樂團）指揮；（火車）列車長；導體"
  ],
  [
    "guarantee",
    "保證；擔保"
  ],
  [
    "peer",
    "同輩，同儕；凝視"
  ],
  [
    "fatal",
    "致命的；無可挽回的"
  ],
  [
    "acquaintance",
    "相識的人；認識，結識"
  ],
  [
    "penalty",
    "懲罰"
  ],
  [
    "invade",
    "侵入，侵略"
  ],
  [
    "invasion",
    "入侵"
  ],
  [
    "intimate",
    "親密的；私人的；知己，密友"
  ],
  [
    "flexible",
    "有彈性的，可變通的；可彎曲的"
  ],
  [
    "elastic",
    "有彈性的；橡皮筋；鬆緊帶"
  ],
  [
    "boast",
    "自誇；以擁有…而自豪；引以為榮的事物"
  ],
  [
    "brag",
    "自誇，吹噓"
  ],
  [
    "earnest",
    "認真的，誠摯的"
  ],
  [
    "magnetic",
    "磁的；磁性的；有吸引力的"
  ],
  [
    "halt",
    "暫停，停止"
  ],
  [
    "chemistry",
    "化學；（感情）來電"
  ],
  [
    "decoration",
    "裝飾；裝飾物"
  ],
  [
    "refusal",
    "拒絕"
  ],
  [
    "enlarge",
    "放大（照片）；擴大"
  ],
  [
    "enlargement",
    "放大（照片）；擴大"
  ],
  [
    "curse",
    "詛咒，咒罵；咒語"
  ],
  [
    "blessing",
    "祝福；福氣"
  ],
  [
    "imaginary",
    "想像的，虛構的"
  ],
  [
    "imaginative",
    "富有想像力的"
  ],
  [
    "imaginable",
    "可想像的，可想見的"
  ],
  [
    "coward",
    "膽小鬼，懦夫"
  ],
  [
    "riddle",
    "謎"
  ],
  [
    "suspicious",
    "可疑的；多疑的，猜疑的"
  ],
  [
    "quotation",
    "引文"
  ],
  [
    "feedback",
    "反饋，回應"
  ],
  [
    "disability",
    "障礙，缺陷"
  ],
  [
    "engineering",
    "工程（學）"
  ]
];
KK_BY_UNIT["16"] = {
  "cabinet": "[ˈkæbənɪt]",
  "functional": "[ˈfʌŋkʃənl]",
  "classify": "[ˈklæsəˌfaɪ]",
  "classification": "[ˌklæsəfəˈkeʃən]",
  "crush": "[krʌʃ]",
  "clash": "[klæʃ]",
  "promising": "[ˈprɑmɪsɪŋ]",
  "collapse": "[kəˈlæps]",
  "strive": "[straɪv]",
  "artificial": "[ˌɑrtəˈfɪʃəl]",
  "genius": "[ˈdʒinjəs]",
  "violate": "[ˈvaɪəˌlet]",
  "violation": "[ˌvaɪəˈleʃən]",
  "conductor": "[kənˈdʌktɚ]",
  "guarantee": "[ˌɡærənˈti]",
  "peer": "[pɪr]",
  "fatal": "[ˈfetl]",
  "acquaintance": "[əˈkwentəns]",
  "penalty": "[ˈpɛnltɪ]",
  "invade": "[ɪnˈved]",
  "invasion": "[ɪnˈveʒən]",
  "intimate": "[ˈɪntəmət]",
  "flexible": "[ˈflɛksəbl]",
  "elastic": "[ɪˈlæstɪk]",
  "boast": "[bost]",
  "brag": "[bræɡ]",
  "earnest": "[ˈɝnɪst]",
  "magnetic": "[mæɡˈnɛtɪk]",
  "halt": "[hɔlt]",
  "chemistry": "[ˈkɛmɪstrɪ]",
  "decoration": "[ˌdɛkəˈreʃən]",
  "refusal": "[rɪˈfjuzl]",
  "enlarge": "[ɪnˈlɑrdʒ]",
  "enlargement": "[ɪnˈlɑrdʒmənt]",
  "curse": "[kɝs]",
  "blessing": "[ˈblɛsɪŋ]",
  "imaginary": "[ɪˈmædʒəˌnɛrɪ]",
  "imaginative": "[ɪˈmædʒəˌnetɪv]",
  "imaginable": "[ɪˈmædʒɪnəbl]",
  "coward": "[ˈkaʊɚd]",
  "riddle": "[ˈrɪdl]",
  "suspicious": "[səˈspɪʃəs]",
  "quotation": "[kwoˈteʃən]",
  "feedback": "[ˈfidˌbæk]",
  "disability": "[ˌdɪsəˈbɪlətɪ]",
  "engineering": "[ˌɛndʒəˈnɪrɪŋ]"
};
SENTENCES_BY_UNIT["16"] = [
  {
    "s": "Is there enough room for the new filing {blank}?",
    "blank": "cabinet",
    "base": "cabinet",
    "zh": "還有空間放新檔案櫃嗎？"
  },
  {
    "s": "The design of the chair is beautiful, but it is not very {blank}.",
    "blank": "functional",
    "base": "functional",
    "zh": "這張椅子的設計很漂亮，但是卻不很實用。"
  },
  {
    "s": "Non-fiction books in the library are {blank} according to subject matter.",
    "blank": "classified",
    "base": "classify",
    "zh": "圖書館內非小說類的書籍是依主題內容來分類。"
  },
  {
    "s": "The {blank} of the wild flowers took several days.",
    "blank": "classification",
    "base": "classification",
    "zh": "這些野花的分類費時好幾天。"
  },
  {
    "s": "The car {blank} the bike in the accident.",
    "blank": "crushed",
    "base": "crush",
    "zh": "這起車禍中，車子把腳踏車壓扁了。"
  },
  {
    "s": "A {blank} between the union and the administration led to the fight.",
    "blank": "clash",
    "base": "clash",
    "zh": "工會與行政部門的衝突釀成打鬥場面。"
  },
  {
    "s": "Jennifer is a {blank} young girl. I'm sure she will be a success someday.",
    "blank": "promising",
    "base": "promising",
    "zh": "珍妮佛是個年輕有為的女孩。我確信她將來會成功。"
  },
  {
    "s": "Over 50 houses {blank} in the earthquake.",
    "blank": "collapsed",
    "base": "collapse",
    "zh": "超過 50 棟房子在地震中倒塌。"
  },
  {
    "s": "The coach encouraged his team to {blank} to win the championship.",
    "blank": "strive",
    "base": "strive",
    "zh": "教練鼓勵他的球隊要努力爭取冠軍。"
  },
  {
    "s": "Some {blank} flowers are made of paper.",
    "blank": "artificial",
    "base": "artificial",
    "zh": "有些人造花是用紙做的。"
  },
  {
    "s": "Picasso is admired for his artistic {blank}.",
    "blank": "genius",
    "base": "genius",
    "zh": "畢卡索因藝術天賦而受到敬佩。"
  },
  {
    "s": "Those who {blank} traffic laws will get a ticket.",
    "blank": "violate",
    "base": "violate",
    "zh": "違反交通規則的人將會接到罰單。"
  },
  {
    "s": "Tim was fined for a traffic {blank}.",
    "blank": "violation",
    "base": "violation",
    "zh": "提姆因為交通違規而被罰款。"
  },
  {
    "s": "George is the {blank} of that symphony orchestra.",
    "blank": "conductor",
    "base": "conductor",
    "zh": "喬治是那個交響樂團的指揮。"
  },
  {
    "s": "The {blank} from the manufacturer is valid for one year.",
    "blank": "guarantee",
    "base": "guarantee",
    "zh": "廠商的保證一年有效。"
  },
  {
    "s": "When it comes to singing, Jane is a lot better than her {blank}.",
    "blank": "peers",
    "base": "peer",
    "zh": "說到唱歌，珍比同年齡的人強多了。"
  },
  {
    "s": "The boss made a {blank} mistake when he kicked out that competent manager.",
    "blank": "fatal",
    "base": "fatal",
    "zh": "老闆開除那名能幹的經理時犯了一個不可挽回的錯誤。"
  },
  {
    "s": "Dr. Brown is an {blank} of mine.",
    "blank": "acquaintance",
    "base": "acquaintance",
    "zh": "布朗博士是我的一位認識的人。"
  },
  {
    "s": "What is the {blank} for paying your bills late?",
    "blank": "penalty",
    "base": "penalty",
    "zh": "帳單遲付會有什麼樣的處分？"
  },
  {
    "s": "The enemy {blank} the town while everyone was sound asleep.",
    "blank": "invaded",
    "base": "invade",
    "zh": "敵軍趁大家熟睡時入侵這個城鎮。"
  },
  {
    "s": "This film is about the {blank} of strange creatures.",
    "blank": "invasion",
    "base": "invasion",
    "zh": "這部電影演的是有怪物入侵。"
  },
  {
    "s": "{blank} communication is necessary for true friendship.",
    "blank": "Intimate",
    "base": "intimate",
    "zh": "真正的友誼需要親密的相互溝通。"
  },
  {
    "s": "My schedule is {blank}. In other words, we can meet any time you like.",
    "blank": "flexible",
    "base": "flexible",
    "zh": "我的時程很彈性。換句話說，我們可以在任何時間見面。"
  },
  {
    "s": "I wrapped an {blank} around the box to keep the contents safe.",
    "blank": "elastic",
    "base": "elastic",
    "zh": "我在這個盒子上裹橡皮筋以確保盒內東西的安全。"
  },
  {
    "s": "The small town {blank} the best hotel in the world.",
    "blank": "boasts",
    "base": "boast",
    "zh": "這小鎮以擁有世上最棒的飯店自豪。"
  },
  {
    "s": "Jennie {blank} that her husband was the richest man in town.",
    "blank": "bragged",
    "base": "brag",
    "zh": "珍妮吹噓她老公是鎮上最有錢的男子。"
  },
  {
    "s": "Because he is an {blank} student, David is well liked by his teachers.",
    "blank": "earnest",
    "base": "earnest",
    "zh": "大衛是認真的學生，所以很受老師的喜愛。"
  },
  {
    "s": "The actor has a truly {blank} personality.",
    "blank": "magnetic",
    "base": "magnetic",
    "zh": "這個男演員的個性實在很有吸引力。"
  },
  {
    "s": "The children {blank} when they saw a big dog.",
    "blank": "halted",
    "base": "halt",
    "zh": "孩子們看到一隻大狗時便停止行進。"
  },
  {
    "s": "{blank} is my favorite subject at school.",
    "blank": "Chemistry",
    "base": "chemistry",
    "zh": "化學是我在學校裡最喜歡的科目。"
  },
  {
    "s": "My friend David specializes in interior {blank}.",
    "blank": "decoration",
    "base": "decoration",
    "zh": "我的朋友大衛專門從事室內裝潢。"
  },
  {
    "s": "I asked Paul to go to the store, and I was surprised by his {blank}.",
    "blank": "refusal",
    "base": "refusal",
    "zh": "我請保羅跑一趟商店，很驚訝他竟然拒絕了。"
  },
  {
    "s": "I went to a photo shop to have my picture {blank}.",
    "blank": "enlarged",
    "base": "enlarge",
    "zh": "我到照相館把我的照片放大。"
  },
  {
    "s": "The mayor proposed an {blank} of the city's main park.",
    "blank": "enlargement",
    "base": "enlargement",
    "zh": "該市長提議擴大市內的主公園。"
  },
  {
    "s": "The witch put a {blank} on the beautiful princess.",
    "blank": "curse",
    "base": "curse",
    "zh": "巫婆對美麗的公主施咒。"
  },
  {
    "s": "It is a {blank} to be taught by Mr. Wang.",
    "blank": "blessing",
    "base": "blessing",
    "zh": "能被王老師教到是一種福氣。"
  },
  {
    "s": "All the events described in the story are {blank}.",
    "blank": "imaginary",
    "base": "imaginary",
    "zh": "這故事所描述的所有事件都是虛構的。"
  },
  {
    "s": "Jennifer is good at thinking up new ideas. In other words, she is quite {blank}.",
    "blank": "imaginative",
    "base": "imaginative",
    "zh": "珍妮佛善於想出新點子。換句話說，她很有想像力。"
  },
  {
    "s": "The brochure lists the most romantic resorts {blank} in Europe.",
    "blank": "imaginable",
    "base": "imaginable",
    "zh": "這本冊子列出全歐洲所想像得到最浪漫的渡假勝地。"
  },
  {
    "s": "Don't be such a {blank}. Just tell her how you feel.",
    "blank": "coward",
    "base": "coward",
    "zh": "不要當個膽小鬼。把你對她的感覺告訴她啊。"
  },
  {
    "s": "Blair solved the {blank} before Sam did.",
    "blank": "riddle",
    "base": "riddle",
    "zh": "布萊兒比山姆先猜出謎底。"
  },
  {
    "s": "We saw a {blank} man standing near the school.",
    "blank": "suspicious",
    "base": "suspicious",
    "zh": "我們在學校附近看到一名可疑男子。"
  },
  {
    "s": "Make sure this {blank} is accurate.",
    "blank": "quotation",
    "base": "quotation",
    "zh": "請確定這段引文正確無誤。"
  },
  {
    "s": "Our company welcomes any {blank} from our customers.",
    "blank": "feedback",
    "base": "feedback",
    "zh": "本公司歡迎顧客提供任何意見反映。"
  },
  {
    "s": "I was surprised to know that the accomplished scholar suffered from severe learning {blank} as a child.",
    "blank": "disability",
    "base": "disability",
    "zh": "得知那位傑出學者小時候曾有嚴重的學習障礙時，我很吃驚。"
  },
  {
    "s": "Ezra studied mechanical {blank} at that university.",
    "blank": "engineering",
    "base": "engineering",
    "zh": "埃斯拉在那所大學念機械工程。"
  }
];
WORDS_BY_UNIT["17"] = [
  [
    "elementary",
    "基本的；初級的，基礎的"
  ],
  [
    "intermediate",
    "中等程度的；中級程度的人；作中間人"
  ],
  [
    "circular",
    "圓形的；傳單，通知"
  ],
  [
    "circulate",
    "（使）循環；（使）散布，傳播"
  ],
  [
    "circulation",
    "循環；流通；發行量"
  ],
  [
    "reluctant",
    "勉強的；不情願的"
  ],
  [
    "reluctance",
    "勉強；不情願"
  ],
  [
    "fame",
    "名氣，名聲"
  ],
  [
    "frown",
    "皺眉頭"
  ],
  [
    "margin",
    "頁邊空白；邊緣；利潤；差數"
  ],
  [
    "mild",
    "溫暖的；溫柔的；味道淡淡的"
  ],
  [
    "dynamic",
    "充滿活力的"
  ],
  [
    "popularity",
    "聲望；普及，流行"
  ],
  [
    "accent",
    "口音，腔調"
  ],
  [
    "pronunciation",
    "發音"
  ],
  [
    "syllable",
    "音節"
  ],
  [
    "amateur",
    "業餘人士；業餘的"
  ],
  [
    "portray",
    "描述，描繪"
  ],
  [
    "catalog",
    "（商品）型錄；為…編目"
  ],
  [
    "bulletin",
    "告示，公告；新聞快報"
  ],
  [
    "instinct",
    "本性；本能；直覺"
  ],
  [
    "surrender",
    "投降；（使）投降"
  ],
  [
    "glimpse",
    "瞥見"
  ],
  [
    "memorize",
    "背熟，熟記"
  ],
  [
    "memorial",
    "紀念碑；紀念的"
  ],
  [
    "memorable",
    "值得紀念的；難忘的"
  ],
  [
    "oval",
    "卵形的，橢圓形的；橢圓"
  ],
  [
    "explosion",
    "爆炸；（感情、笑聲等的）爆發"
  ],
  [
    "explosive",
    "爆炸（性）的；爆炸物"
  ],
  [
    "damp",
    "潮濕的；溼氣；使潮溼"
  ],
  [
    "rage",
    "憤怒；狂熱；發怒；肆虐"
  ],
  [
    "furious",
    "憤怒的"
  ],
  [
    "frustrate",
    "使灰心，使氣餒"
  ],
  [
    "frustrated",
    "感到灰心的，感到沮喪的"
  ],
  [
    "frustrating",
    "令人灰心的，令人沮喪的"
  ],
  [
    "frustration",
    "挫折，挫敗"
  ],
  [
    "cruelty",
    "虐待；殘酷，殘暴"
  ],
  [
    "scratch",
    "抓；抓痕"
  ],
  [
    "retreat",
    "撤退"
  ],
  [
    "rescue",
    "拯救"
  ],
  [
    "globe",
    "地球儀；地球"
  ],
  [
    "profitable",
    "有利潤的；有益的"
  ],
  [
    "prosper",
    "繁榮，興隆"
  ],
  [
    "prosperous",
    "興隆的，繁榮的"
  ],
  [
    "prosperity",
    "繁榮"
  ],
  [
    "infant",
    "嬰兒"
  ]
];
KK_BY_UNIT["17"] = {
  "elementary": "[ˌɛləˈmɛntərɪ]",
  "intermediate": "[ˌɪntɚˈmidɪət]",
  "circular": "[ˈsɝkjəlɚ]",
  "circulate": "[ˈsɝkjəˌlet]",
  "circulation": "[ˌsɝkjəˈleʃən]",
  "reluctant": "[rɪˈlʌktənt]",
  "reluctance": "[rɪˈlʌktəns]",
  "fame": "[fem]",
  "frown": "[fraʊn]",
  "margin": "[ˈmɑrdʒɪn]",
  "mild": "[maɪld]",
  "dynamic": "[daɪˈnæmɪk]",
  "popularity": "[ˌpɑpjəˈlærətɪ]",
  "accent": "[ˈæksənt]",
  "pronunciation": "[prəˌnʌnsɪˈeʃən]",
  "syllable": "[ˈsɪləbl]",
  "amateur": "[ˈæməˌtʃɚ]",
  "portray": "[pɔrˈtre]",
  "catalog": "[ˈkætəlɔɡ]",
  "bulletin": "[ˈbʊlətən]",
  "instinct": "[ˈɪnstɪŋkt]",
  "surrender": "[səˈrɛndɚ]",
  "glimpse": "[ɡlɪmps]",
  "memorize": "[ˈmɛməˌraɪz]",
  "memorial": "[məˈmorɪəl]",
  "memorable": "[ˈmɛmərəbl]",
  "oval": "[ˈovl]",
  "explosion": "[ɪkˈsploʒən]",
  "explosive": "[ɪkˈsplosɪv]",
  "damp": "[dæmp]",
  "rage": "[redʒ]",
  "furious": "[ˈfjʊrɪəs]",
  "frustrate": "[ˈfrʌsˌtret]",
  "frustrated": "[ˈfrʌstretɪd]",
  "frustrating": "[ˈfrʌstretɪŋ]",
  "frustration": "[frʌˈstreʃən]",
  "cruelty": "[ˈkruəltɪ]",
  "scratch": "[skrætʃ]",
  "retreat": "[rɪˈtrit]",
  "rescue": "[ˈrɛskju]",
  "globe": "[ɡlob]",
  "profitable": "[ˈprɑfɪtəbl]",
  "prosper": "[ˈprɑspɚ]",
  "prosperous": "[ˈprɑspərəs]",
  "prosperity": "[prɑsˈpɛrətɪ]",
  "infant": "[ˈɪnfənt]"
};
SENTENCES_BY_UNIT["17"] = [
  {
    "s": "There was an {blank} error on the first page of the book.",
    "blank": "elementary",
    "base": "elementary",
    "zh": "這本書的第一頁出現很基本的錯誤。"
  },
  {
    "s": "The article is too difficult for {blank} students of English.",
    "blank": "intermediate",
    "base": "intermediate",
    "zh": "這篇文章對英文中等程度的學生來說太難了。"
  },
  {
    "s": "The full moon has a {blank} shape.",
    "blank": "circular",
    "base": "circular",
    "zh": "滿月的形狀是圓的。"
  },
  {
    "s": "Jessica turned on the fan to {blank} the air around the room.",
    "blank": "circulate",
    "base": "circulate",
    "zh": "潔西卡打開電扇來讓房間內的空氣流通。"
  },
  {
    "s": "Good blood {blank} is essential to good health.",
    "blank": "circulation",
    "base": "circulation",
    "zh": "良好的血液循環對健康很重要。"
  },
  {
    "s": "Feeling sad, Tanya gave me a {blank} smile.",
    "blank": "reluctant",
    "base": "reluctant",
    "zh": "譚雅很難過，對著我苦笑。"
  },
  {
    "s": "Jack has a {blank} to take part in any physical activity.",
    "blank": "reluctance",
    "base": "reluctance",
    "zh": "傑克不想參加任何體育活動。"
  },
  {
    "s": "Patrick achieved great {blank} as a photographer.",
    "blank": "fame",
    "base": "fame",
    "zh": "派翠克成了聲名大噪的攝影師。"
  },
  {
    "s": "Edward read his brother's letter with a {blank}.",
    "blank": "frown",
    "base": "frown",
    "zh": "愛德華看著他弟弟的信，面露不悅之色。"
  },
  {
    "s": "Please write your contact information in the {blank}.",
    "blank": "margin",
    "base": "margin",
    "zh": "請把你的聯絡資料寫在紙邊空白處。"
  },
  {
    "s": "The climate was rather {blank} when we visited Alaska.",
    "blank": "mild",
    "base": "mild",
    "zh": "我們在阿拉斯加時天氣特別溫暖。"
  },
  {
    "s": "Stacey is so {blank} that she is able to work during the day and moonlight at night.",
    "blank": "dynamic",
    "base": "dynamic",
    "zh": "史黛西精力充沛，因此能白天工作晚上兼差。"
  },
  {
    "s": "The actor enjoyed great {blank} for over twenty years.",
    "blank": "popularity",
    "base": "popularity",
    "zh": "這位演員享有很高的聲望達 20 多年之久。"
  },
  {
    "s": "Mr. Sato speaks English with a heavy Japanese {blank}.",
    "blank": "accent",
    "base": "accent",
    "zh": "佐藤先生講英語有濃厚的日本腔。"
  },
  {
    "s": "John doesn't like to speak English; he thinks his {blank} is poor.",
    "blank": "pronunciation",
    "base": "pronunciation",
    "zh": "約翰不喜歡說英語；他認為他的發音很差。"
  },
  {
    "s": "There are three {blank} in the word \"beautiful\".",
    "blank": "syllables",
    "base": "syllable",
    "zh": "『beautiful』一字有 3 個音節。"
  },
  {
    "s": "These photos were taken by {blank}.",
    "blank": "amateurs",
    "base": "amateur",
    "zh": "這些照片都是業餘愛好者拍的。"
  },
  {
    "s": "That movie {blank} the famous writer as a very romantic man.",
    "blank": "portrays",
    "base": "portray",
    "zh": "那部電影把該知名作家描述成一個浪漫的男子。"
  },
  {
    "s": "Please refer to our {blank} for a complete list of our products.",
    "blank": "catalog",
    "base": "catalog",
    "zh": "我們完整的商品明細請參照我們的型錄。"
  },
  {
    "s": "There's an hourly news {blank} on this radio station.",
    "blank": "bulletin",
    "base": "bulletin",
    "zh": "這家廣播電臺每小時都有新聞播報。"
  },
  {
    "s": "Fear of the unknown is a common {blank}.",
    "blank": "instinct",
    "base": "instinct",
    "zh": "對未知的恐懼是人類共有的本性。"
  },
  {
    "s": "After days of battle, the enemy troops finally {blank}.",
    "blank": "surrendered",
    "base": "surrender",
    "zh": "經過連日交戰，敵軍終於投降了。"
  },
  {
    "s": "Jack caught a {blank} of Ella out of the corner of his eye.",
    "blank": "glimpse",
    "base": "glimpse",
    "zh": "傑克用眼角餘光很快地看了艾拉一眼。"
  },
  {
    "s": "When learning English, do not {blank} words only. What's even more important is that you know how to use these words.",
    "blank": "memorize",
    "base": "memorize",
    "zh": "學英文時，不要只背單字。更重要的是，你應懂得如何使用這些單字。"
  },
  {
    "s": "In most English villages there is a war {blank}.",
    "blank": "memorial",
    "base": "memorial",
    "zh": "英國大部分的村莊都有一個戰爭紀念碑。"
  },
  {
    "s": "My parents and I spent a {blank} vacation in the Alps last summer.",
    "blank": "memorable",
    "base": "memorable",
    "zh": "我和爸媽去年夏天在阿爾卑斯山度過一個難忘的假期。"
  },
  {
    "s": "The designer shaped the seat like an {blank}.",
    "blank": "oval",
    "base": "oval",
    "zh": "設計師把椅子設計成橢圓形。"
  },
  {
    "s": "The men made preparations for the {blank} of the dynamite.",
    "blank": "explosion",
    "base": "explosion",
    "zh": "這些人正準備引爆炸藥。"
  },
  {
    "s": "Be careful when handling these {blank} substances.",
    "blank": "explosive",
    "base": "explosive",
    "zh": "處理這些會爆炸的東西時要小心。"
  },
  {
    "s": "The lawn was {blank} with dew.",
    "blank": "damp",
    "base": "damp",
    "zh": "草地被露水弄得溼溼的。"
  },
  {
    "s": "Never let your {blank} get the best of you.",
    "blank": "rage",
    "base": "rage",
    "zh": "千萬不要讓你的憤怒戰勝你。"
  },
  {
    "s": "Mr. Miller was {blank} about being fooled by his students.",
    "blank": "furious",
    "base": "furious",
    "zh": "米勒老師非常生氣被學生耍了。"
  },
  {
    "s": "The fact that Glen's company is going to shut down really {blank} him.",
    "blank": "frustrates",
    "base": "frustrate",
    "zh": "葛倫的公司即將關閉一事使他心煩意亂。"
  },
  {
    "s": "The fans felt really {blank} with the outfielder's repeated errors.",
    "blank": "frustrated",
    "base": "frustrated",
    "zh": "那位外野手不斷失誤，令球迷感到灰心。"
  },
  {
    "s": "Handling customers' complaints can be very {blank} at times.",
    "blank": "frustrating",
    "base": "frustrating",
    "zh": "處理客戶的申訴有時真令人沮喪。"
  },
  {
    "s": "If you can learn not to be knocked down by {blank}, you'll get somewhere.",
    "blank": "frustration",
    "base": "frustration",
    "zh": "你若能學會不被挫折擊倒，就能成大器。"
  },
  {
    "s": "I can't stand to see {blank} inflicted upon animals.",
    "blank": "cruelty",
    "base": "cruelty",
    "zh": "我不忍心看到動物所受的虐待。"
  },
  {
    "s": "It's only a {blank}. It'll heal very soon.",
    "blank": "scratch",
    "base": "scratch",
    "zh": "這只是抓傷而已。它很快就會好了。"
  },
  {
    "s": "The troops {blank} when they knew they couldn't win the battle.",
    "blank": "retreated",
    "base": "retreat",
    "zh": "當部隊發覺打不贏戰爭後，便下令撤退。"
  },
  {
    "s": "The fireman died trying to {blank} a child from the blaze.",
    "blank": "rescue",
    "base": "rescue",
    "zh": "那名消防員企圖拯救孩童時葬身火場。"
  },
  {
    "s": "We tried to find the tiny country on the {blank}.",
    "blank": "globe",
    "base": "globe",
    "zh": "我們試圖在地球儀上找到這個小國家。"
  },
  {
    "s": "That cram school is a highly {blank} business.",
    "blank": "profitable",
    "base": "profitable",
    "zh": "那間補習班是間高利潤的事業。"
  },
  {
    "s": "The store {blank} under new management.",
    "blank": "prospered",
    "base": "prosper",
    "zh": "這家店在新的經營策略下生意興隆。"
  },
  {
    "s": "My father was the owner of several {blank} hotels.",
    "blank": "prosperous",
    "base": "prosperous",
    "zh": "我父親擁有幾家生意興隆的旅館。"
  },
  {
    "s": "In times of {blank}, it is easy to find a job.",
    "blank": "prosperity",
    "base": "prosperity",
    "zh": "景氣好的時候找工作很容易。"
  },
  {
    "s": "{blank} should be lovingly cared for.",
    "blank": "Infants",
    "base": "infant",
    "zh": "嬰兒應該以愛心來照顧。"
  }
];
WORDS_BY_UNIT["DEC1"] = [
  [
    "dust",
    "灰塵"
  ],
  [
    "practical",
    "實際的；實用的"
  ],
  [
    "tag",
    "標籤"
  ],
  [
    "embarrassment",
    "尷尬"
  ],
  [
    "scarf",
    "圍巾"
  ],
  [
    "enclose",
    "附入；隨…附上"
  ],
  [
    "awkward",
    "難堪的；尷尬的"
  ],
  [
    "conscious",
    "自覺的；刻意的"
  ],
  [
    "transform",
    "改變；轉換"
  ],
  [
    "decoration",
    "裝飾；裝飾品"
  ],
  [
    "atmosphere",
    "氛圍；氣氛"
  ],
  [
    "plentiful",
    "豐富的，多的"
  ],
  [
    "venue",
    "舉行地點；會場"
  ],
  [
    "soar",
    "翺翔，飛翔"
  ],
  [
    "scent",
    "香味"
  ],
  [
    "boast",
    "擁有（值得自豪的東西）"
  ],
  [
    "mystery",
    "謎，難以理解的事物"
  ],
  [
    "breath",
    "呼吸；氣息"
  ],
  [
    "hopeful",
    "抱有希望的"
  ],
  [
    "emotional",
    "激動的；感人的"
  ],
  [
    "immediate",
    "立即的"
  ],
  [
    "satisfaction",
    "滿足"
  ],
  [
    "constantly",
    "不斷地"
  ],
  [
    "clutter",
    "雜亂"
  ],
  [
    "document",
    "文件，文檔"
  ],
  [
    "crucial",
    "至關重要的；關鍵的"
  ],
  [
    "notification",
    "通知"
  ],
  [
    "alert",
    "提醒；警報"
  ],
  [
    "intensive",
    "密集的"
  ],
  [
    "restore",
    "恢復；修復"
  ],
  [
    "hemisphere",
    "半球"
  ],
  [
    "digestion",
    "消化（能力）"
  ],
  [
    "interference",
    "干擾；干預"
  ],
  [
    "assess",
    "評定；估算"
  ],
  [
    "variation",
    "差異；變化"
  ],
  [
    "drought",
    "乾旱；旱災"
  ],
  [
    "crocodile",
    "鱷魚"
  ],
  [
    "massive",
    "巨大的；大量的"
  ],
  [
    "undergo",
    "經歷；承受"
  ],
  [
    "essential",
    "必要的"
  ],
  [
    "refer",
    "提及；涉及"
  ],
  [
    "evaluation",
    "評估"
  ],
  [
    "complicate",
    "使複雜化"
  ],
  [
    "defense",
    "防禦；保護"
  ],
  [
    "prescribe",
    "開（藥）"
  ],
  [
    "sensitivity",
    "敏感"
  ],
  [
    "conduct",
    "指揮；引導"
  ],
  [
    "choir",
    "合唱團"
  ],
  [
    "sibling",
    "兄弟姊妹"
  ],
  [
    "academy",
    "專科學院；學會"
  ],
  [
    "breakthrough",
    "突破；重大進展"
  ]
];
KK_BY_UNIT["DEC1"] = {
  "dust": "[dʌst]",
  "practical": "[ˈpræktɪkəl]",
  "tag": "[tæɡ]",
  "embarrassment": "[ɛmˈbærəsmənt]",
  "scarf": "[skɑrf]",
  "enclose": "[ɛnˈkloz]",
  "awkward": "[ˈɔkwɚd]",
  "conscious": "[ˈkɑnʃəs]",
  "transform": "[trænsˈfɔrm]",
  "decoration": "[ˌdɛkəˈreʃən]",
  "atmosphere": "[ˈætməˌsfɪr]",
  "plentiful": "[ˈplɛntɪfəl]",
  "venue": "[ˈvɛnju]",
  "soar": "[sɔr]",
  "scent": "[sɛnt]",
  "boast": "[bost]",
  "mystery": "[ˈmɪstəri]",
  "breath": "[brɛθ]",
  "hopeful": "[ˈhopfəl]",
  "emotional": "[ɪˈmoʃənəl]",
  "immediate": "[ɪˈmidiɪt]",
  "satisfaction": "[ˌsætɪsˈfækʃən]",
  "constantly": "[ˈkɑnstəntli]",
  "clutter": "[ˈklʌtɚ]",
  "document": "[ˈdɑkjəmənt]",
  "crucial": "[ˈkruʃəl]",
  "notification": "[ˌnotəfɪˈkeʃən]",
  "alert": "[əˈlɝt]",
  "intensive": "[ɪnˈtɛnsɪv]",
  "restore": "[rɪˈstɔr]",
  "hemisphere": "[ˈhɛmɪˌsfɪr]",
  "digestion": "[daɪˈdʒɛstʃən]",
  "interference": "[ˌɪntɚˈfɪrəns]",
  "assess": "[əˈsɛs]",
  "variation": "[ˌvɛriˈeʃən]",
  "drought": "[draʊt]",
  "crocodile": "[ˈkrɑkəˌdaɪl]",
  "massive": "[ˈmæsɪv]",
  "undergo": "[ˌʌndɚˈɡo]",
  "essential": "[ɪˈsɛnʃəl]",
  "refer": "[rɪˈfɝ]",
  "evaluation": "[ɪˌvæljuˈeʃən]",
  "complicate": "[ˈkɑmplɪˌket]",
  "defense": "[dɪˈfɛns]",
  "prescribe": "[prɪˈskraɪb]",
  "sensitivity": "[ˌsɛnsɪˈtɪvɪti]",
  "conduct": "[kənˈdʌkt]",
  "choir": "[kwaɪr]",
  "sibling": "[ˈsɪblɪŋ]",
  "academy": "[əˈkædəmi]",
  "breakthrough": "[ˈbrekˌθru]"
};
SENTENCES_BY_UNIT["DEC1"] = [
  {
    "s": "There is so much {blank} on everything that I didn't want to touch anything.",
    "blank": "dust",
    "base": "dust",
    "zh": "每樣東西上都有好多灰塵，讓我什麼都不想碰。"
  },
  {
    "s": "That is not a {blank} car if you have kids.",
    "blank": "practical",
    "base": "practical",
    "zh": "如果你有小孩，那不是一輛實用的車。"
  },
  {
    "s": "The {blank} says this gift is for Melanie.",
    "blank": "tag",
    "base": "tag",
    "zh": "標籤上寫著這份禮物是要送給梅蘭妮的。"
  },
  {
    "s": "Jeff tried to hide his {blank} when he gave the wrong answer.",
    "blank": "embarrassment",
    "base": "embarrassment",
    "zh": "傑夫答錯時試圖掩飾他的尷尬。"
  },
  {
    "s": "Josie's {blank} goes well with her coat.",
    "blank": "scarf",
    "base": "scarf",
    "zh": "喬西的圍巾很搭她的外套。"
  },
  {
    "s": "Jackie {blank} some money in her letter to her daughter.",
    "blank": "enclosed",
    "base": "enclose",
    "zh": "潔琪在給女兒的信中附上了一些錢。"
  },
  {
    "s": "Bill changed the topic of conversation when it got {blank}.",
    "blank": "awkward",
    "base": "awkward",
    "zh": "當談話變得尷尬時，比爾換了話題。"
  },
  {
    "s": "She made a {blank} decision to spend less money.",
    "blank": "conscious",
    "base": "conscious",
    "zh": "她做了一個刻意的決定要少花點錢。"
  },
  {
    "s": "During the popular musical, the stage {blank} into a secret lake.",
    "blank": "transforms",
    "base": "transform",
    "zh": "在這場受歡迎的音樂劇中，舞台變換成一座秘密湖泊。"
  },
  {
    "s": "This year I'm using blue and silver {blank} on my Christmas tree.",
    "blank": "decorations",
    "base": "decoration",
    "zh": "今年我在聖誕樹上用藍色和銀色的裝飾品。"
  },
  {
    "s": "The night market's {blank} is always exciting and energetic.",
    "blank": "atmosphere",
    "base": "atmosphere",
    "zh": "夜市的氣氛總是令人興奮又充滿活力。"
  },
  {
    "s": "In Kim's area, jobs are {blank} and salaries are good.",
    "blank": "plentiful",
    "base": "plentiful",
    "zh": "在金所住的地區，工作機會豐富而且薪水不錯。"
  },
  {
    "s": "During the World Cup, thousands of fans marched into the {blank}, cheering for their team.",
    "blank": "venue",
    "base": "venue",
    "zh": "在世界盃期間，數以千計的球迷湧入會場，為他們的球隊加油。"
  },
  {
    "s": "We watched the eagle {blank} above the mountains and the blue lake.",
    "blank": "soar",
    "base": "soar",
    "zh": "我們看著老鷹在群山和藍色的湖泊上空翺翔。"
  },
  {
    "s": "Throughout the year, certain {blank} remind me of the holidays.",
    "blank": "scents",
    "base": "scent",
    "zh": "一整年中，某些香味總會讓我想起節日。"
  },
  {
    "s": "{blank} an amazing pool and three restaurants, the new hotel was a pleasure to stay in.",
    "blank": "Boasting",
    "base": "boast",
    "zh": "這間新飯店擁有很棒的泳池和三家餐廳，住起來非常舒適。"
  },
  {
    "s": "The disappearance of the dog remains a {blank}.",
    "blank": "mystery",
    "base": "mystery",
    "zh": "這隻狗的失蹤仍然是個謎。"
  },
  {
    "s": "She took a deep {blank} before giving her speech.",
    "blank": "breath",
    "base": "breath",
    "zh": "她在演講前深吸了一口氣。"
  },
  {
    "s": "The team is {blank} about winning the championship.",
    "blank": "hopeful",
    "base": "hopeful",
    "zh": "這支隊伍對贏得冠軍抱有希望。"
  },
  {
    "s": "The movie was so {blank} that many people cried.",
    "blank": "emotional",
    "base": "emotional",
    "zh": "這部電影非常感人，讓許多人都哭了。"
  },
  {
    "s": "The police took {blank} action to stop the crime.",
    "blank": "immediate",
    "base": "immediate",
    "zh": "警方採取了立即的行動來阻止這起犯罪。"
  },
  {
    "s": "She felt a sense of {blank} after finishing the difficult task.",
    "blank": "satisfaction",
    "base": "satisfaction",
    "zh": "完成這項困難的任務後，她感到一陣滿足感。"
  },
  {
    "s": "The child {blank} asked questions during the long car ride.",
    "blank": "constantly",
    "base": "constantly",
    "zh": "這名孩子在漫長的車程中不斷地問問題。"
  },
  {
    "s": "The {blank} on his desk made working more difficult.",
    "blank": "clutter",
    "base": "clutter",
    "zh": "他書桌上的雜亂讓工作變得更困難。"
  },
  {
    "s": "Please read the {blank} before signing your name.",
    "blank": "document",
    "base": "document",
    "zh": "簽名前請先閱讀這份文件。"
  },
  {
    "s": "Clear communication is {blank} during an emergency.",
    "blank": "crucial",
    "base": "crucial",
    "zh": "在緊急情況下，清楚的溝通至關重要。"
  },
  {
    "s": "She ignored the {blank} and continued reading.",
    "blank": "notification",
    "base": "notification",
    "zh": "她忽略了通知並繼續閱讀。"
  },
  {
    "s": "The weather {blank} warned people about heavy rain.",
    "blank": "alert",
    "base": "alert",
    "zh": "氣象警報警告民眾注意豪雨。"
  },
  {
    "s": "The team completed an {blank} training program.",
    "blank": "intensive",
    "base": "intensive",
    "zh": "該團隊完成了一項密集的訓練計畫。"
  },
  {
    "s": "The workers {blank} the old building carefully.",
    "blank": "restored",
    "base": "restore",
    "zh": "工人們仔細地修復了這棟老建築。"
  },
  {
    "s": "December is winter in the Northern {blank} but summer in the Southern Hemisphere.",
    "blank": "Hemisphere",
    "base": "hemisphere",
    "zh": "十二月在北半球是冬天，但在南半球卻是夏天。"
  },
  {
    "s": "Drinking water is important to help with {blank}.",
    "blank": "digestion",
    "base": "digestion",
    "zh": "喝水對於幫助消化很重要。"
  },
  {
    "s": "His {blank} with the plan caused her secret identity to be revealed.",
    "blank": "interference",
    "base": "interference",
    "zh": "他對計畫的干預導致她的秘密身分曝光。"
  },
  {
    "s": "Before taking action, she wants to take some time to {blank} the situation.",
    "blank": "assess",
    "base": "assess",
    "zh": "在採取行動之前，她想花點時間評估一下情況。"
  },
  {
    "s": "Romance novels all have similar plots, but the {blank} between these books keep them interesting.",
    "blank": "variations",
    "base": "variation",
    "zh": "言情小說的情節都很相似，但這些書之間的變化讓它們保有吸引力。"
  },
  {
    "s": "Many people died because they could not grow food during the {blank}.",
    "blank": "drought",
    "base": "drought",
    "zh": "許多人在乾旱期間因為無法種植糧食而喪生。"
  },
  {
    "s": "We saw four {blank} at the zoo.",
    "blank": "crocodiles",
    "base": "crocodile",
    "zh": "我們在動物園看到了四隻鱷魚。"
  },
  {
    "s": "Many visitors to this city pay to go to the top of the {blank} skyscraper.",
    "blank": "massive",
    "base": "massive",
    "zh": "許多來到這座城市的遊客會付費登上這座巨大摩天大樓的頂端。"
  },
  {
    "s": "The book's main character {blank} many changes in the first two chapters.",
    "blank": "undergoes",
    "base": "undergo",
    "zh": "這本書的主角在前兩章經歷了許多變化。"
  },
  {
    "s": "Just include the {blank} information in your report; I don't need a lot of details.",
    "blank": "essential",
    "base": "essential",
    "zh": "在你的報告中只需包含必要的資訊，我不需要太多細節。"
  },
  {
    "s": "Actor Dwayne Johnson, popularly {blank} to as \"The Rock,\" is also a film producer.",
    "blank": "referred",
    "base": "refer",
    "zh": "常被稱為「巨石強森」的演員巨石·強森也是一位電影製片人。"
  },
  {
    "s": "Theresa's dad will receive a complete {blank} of his medical condition.",
    "blank": "evaluation",
    "base": "evaluation",
    "zh": "泰瑞莎的爸爸將接受他健康狀況的完整評估。"
  },
  {
    "s": "This year's new rules will {blank} the tax system much more.",
    "blank": "complicate",
    "base": "complicate",
    "zh": "今年的新規定會讓稅制變得更加複雜。"
  },
  {
    "s": "Vitamin C increases the body's {blank} against infection.",
    "blank": "defense",
    "base": "defense",
    "zh": "維生素 C 能增強身體抵抗感染的防禦力。"
  },
  {
    "s": "Your doctor will probably {blank} something for pain.",
    "blank": "prescribe",
    "base": "prescribe",
    "zh": "你的醫生可能會開一些止痛藥。"
  },
  {
    "s": "Following my eye exam, I briefly had an increased {blank} to bright lights.",
    "blank": "sensitivity",
    "base": "sensitivity",
    "zh": "做完視力檢查後，我短時間內對強光變得更加敏感。"
  },
  {
    "s": "He showed his passion for music by {blank} the orchestra with dramatic movements.",
    "blank": "conducting",
    "base": "conduct",
    "zh": "他以戲劇性的動作指揮交響樂團，展現了對音樂的熱情。"
  },
  {
    "s": "The Christmas Eve service ended with us lighting candles as the {blank} sang Silent Night.",
    "blank": "choir",
    "base": "choir",
    "zh": "平安夜禮拜在合唱團演唱《平安夜》時我們點亮蠟燭畫下句點。"
  },
  {
    "s": "Though they often fought as children, the {blank} grew closer as they got older.",
    "blank": "siblings",
    "base": "sibling",
    "zh": "雖然他們小時候常吵架，但隨著長大，這對兄弟姊妹變得更親近了。"
  },
  {
    "s": "Bella was excited when she learned of her acceptance to the dance {blank}.",
    "blank": "academy",
    "base": "academy",
    "zh": "貝拉得知自己被舞蹈學院錄取時非常興奮。"
  },
  {
    "s": "This is one of the greatest scientific {blank} of the century!",
    "blank": "breakthroughs",
    "base": "breakthrough",
    "zh": "這是本世紀最偉大的科學突破之一！"
  }
];
WORDS_BY_UNIT["DEC2"] = [
  [
    "genre",
    "類型，體裁"
  ],
  [
    "collaboration",
    "合作；協作"
  ],
  [
    "hormone",
    "荷爾蒙，激素"
  ],
  [
    "multiple",
    "多個的"
  ],
  [
    "audience",
    "觀眾"
  ],
  [
    "familiar",
    "熟悉的"
  ],
  [
    "similarity",
    "相似"
  ],
  [
    "plot",
    "情節"
  ],
  [
    "defeat",
    "打敗"
  ],
  [
    "scan",
    "快速瀏覽；掃描"
  ],
  [
    "rehearsal",
    "排練，排演"
  ],
  [
    "hostage",
    "人質"
  ],
  [
    "suspicious",
    "可疑的"
  ],
  [
    "proposal",
    "提案；計畫"
  ],
  [
    "crack",
    "破解；解決"
  ],
  [
    "ambitious",
    "野心勃勃的；有雄心的"
  ],
  [
    "participation",
    "參加，參與"
  ],
  [
    "commit",
    "投入；致力於"
  ],
  [
    "jewelry",
    "首飾；珠寶"
  ],
  [
    "technique",
    "技巧"
  ],
  [
    "instructor",
    "講師；教練"
  ],
  [
    "curiosity",
    "好奇心"
  ],
  [
    "invitation",
    "邀請"
  ],
  [
    "gaze",
    "盯著看，凝視"
  ],
  [
    "provoking",
    "令人惱怒的"
  ],
  [
    "worthwhile",
    "值得的"
  ],
  [
    "hasten",
    "趕快，趕緊"
  ],
  [
    "bound",
    "跳躍；彈起"
  ],
  [
    "urge",
    "敦促；力勸"
  ],
  [
    "splendid",
    "極佳的；華麗的"
  ],
  [
    "prosperous",
    "富裕的"
  ],
  [
    "simulate",
    "模擬；模仿"
  ],
  [
    "contradiction",
    "矛盾"
  ],
  [
    "recruit",
    "招聘；徵募"
  ],
  [
    "immune",
    "免疫的"
  ],
  [
    "consent",
    "同意；允許"
  ],
  [
    "spacecraft",
    "太空船"
  ],
  [
    "midst",
    "中間，當中"
  ],
  [
    "indispensable",
    "不可或缺的"
  ],
  [
    "tap",
    "輕觸"
  ],
  [
    "unlike",
    "與…不同"
  ],
  [
    "formula",
    "公式；慣例"
  ],
  [
    "portray",
    "描繪；扮演"
  ],
  [
    "adapt",
    "改編；適應"
  ],
  [
    "combination",
    "結合"
  ],
  [
    "farewell",
    "告別；辭行"
  ],
  [
    "unfold",
    "發展；展開"
  ],
  [
    "awe",
    "使驚嘆；使敬畏"
  ],
  [
    "hardship",
    "艱苦"
  ],
  [
    "scramble",
    "爭搶；倉促行動"
  ],
  [
    "triumph",
    "勝利；巨大成功"
  ]
];
KK_BY_UNIT["DEC2"] = {
  "genre": "[ˈʒɑnrə]",
  "collaboration": "[kəˌlæbəˈreʃən]",
  "hormone": "[ˈhɔrˌmon]",
  "multiple": "[ˈmʌltəpəl]",
  "audience": "[ˈɔdiəns]",
  "familiar": "[fəˈmɪljɚ]",
  "similarity": "[ˌsɪməˈlærɪti]",
  "plot": "[plɑt]",
  "defeat": "[dɪˈfit]",
  "scan": "[skæn]",
  "rehearsal": "[rɪˈhɝsəl]",
  "hostage": "[ˈhɑstɪdʒ]",
  "suspicious": "[səˈspɪʃəs]",
  "proposal": "[prəˈpozəl]",
  "crack": "[kræk]",
  "ambitious": "[æmˈbɪʃəs]",
  "participation": "[pɑrˌtɪsəˈpeʃən]",
  "commit": "[kəˈmɪt]",
  "jewelry": "[ˈdʒuəlri]",
  "technique": "[tɛkˈnik]",
  "instructor": "[ɪnˈstrʌktɚ]",
  "curiosity": "[ˌkjuriˈɑsɪti]",
  "invitation": "[ˌɪnvɪˈteʃən]",
  "gaze": "[ɡez]",
  "provoking": "[prəˈvokɪŋ]",
  "worthwhile": "[ˈwɝθˈwaɪl]",
  "hasten": "[ˈhesən]",
  "bound": "[baʊnd]",
  "urge": "[ɝdʒ]",
  "splendid": "[ˈsplɛndɪd]",
  "prosperous": "[ˈprɑspɚəs]",
  "simulate": "[ˈsɪmjəˌlet]",
  "contradiction": "[ˌkɑntrəˈdɪkʃən]",
  "recruit": "[rɪˈkrut]",
  "immune": "[ɪˈmjun]",
  "consent": "[kənˈsɛnt]",
  "spacecraft": "[ˈspesˌkræft]",
  "midst": "[mɪdst]",
  "indispensable": "[ˌɪndɪˈspɛnsəbəl]",
  "tap": "[tæp]",
  "unlike": "[ʌnˈlaɪk]",
  "formula": "[ˈfɔrmjələ]",
  "portray": "[pɔrˈtre]",
  "adapt": "[əˈdæpt]",
  "combination": "[ˌkɑmbəˈneʃən]",
  "farewell": "[fɛrˈwɛl]",
  "unfold": "[ʌnˈfold]",
  "awe": "[ɔ]",
  "hardship": "[ˈhɑrdˌʃɪp]",
  "scramble": "[ˈskræmbəl]",
  "triumph": "[ˈtraɪəmf]"
};
SENTENCES_BY_UNIT["DEC2"] = [
  {
    "s": "What book {blank} do you like to read?",
    "blank": "genres",
    "base": "genre",
    "zh": "你喜歡讀什麼類型的書？"
  },
  {
    "s": "The project's success is due to group {blank}.",
    "blank": "collaboration",
    "base": "collaboration",
    "zh": "這個計畫的成功歸功於團隊合作。"
  },
  {
    "s": "{blank} levels can have a powerful effect on a person's emotions.",
    "blank": "Hormone",
    "base": "hormone",
    "zh": "荷爾蒙的濃度會對一個人的情緒產生強大影響。"
  },
  {
    "s": "We will visit {blank} cities on our trip.",
    "blank": "multiple",
    "base": "multiple",
    "zh": "我們在這次旅行中會造訪多個城市。"
  },
  {
    "s": "The entire {blank} stood up and clapped at the end of the play.",
    "blank": "audience",
    "base": "audience",
    "zh": "在戲劇結束時，全體觀眾起立鼓掌。"
  },
  {
    "s": "Her face seemed {blank}, but I couldn't remember her name.",
    "blank": "familiar",
    "base": "familiar",
    "zh": "她的臉看起來很熟悉，但我記不起她的名字。"
  },
  {
    "s": "There is a {blank} in subject between the two paintings.",
    "blank": "similarity",
    "base": "similarity",
    "zh": "這兩幅畫的主題有相似之處。"
  },
  {
    "s": "Can you tell me about the {blank} of the book?",
    "blank": "plot",
    "base": "plot",
    "zh": "你能跟我說說這本書的情節嗎？"
  },
  {
    "s": "Our basketball team {blank} Sam's team.",
    "blank": "defeated",
    "base": "defeat",
    "zh": "我們的籃球隊打敗了山姆的球隊。"
  },
  {
    "s": "Eva's boss {blank} the report before making any comments.",
    "blank": "scanned",
    "base": "scan",
    "zh": "伊娃的老闆在發表任何意見前先快速瀏覽了報告。"
  },
  {
    "s": "The band {blank} lasted until 9 p.m.",
    "blank": "rehearsal",
    "base": "rehearsal",
    "zh": "樂團的排練持續到晚上九點。"
  },
  {
    "s": "The enemy took 15 {blank} when they attacked the village.",
    "blank": "hostages",
    "base": "hostage",
    "zh": "敵軍攻擊村莊時挾持了十五名人質。"
  },
  {
    "s": "Nate's behavior is {blank}; I wonder what he's up to.",
    "blank": "suspicious",
    "base": "suspicious",
    "zh": "奈特的行為很可疑，我真想知道他在打什麼主意。"
  },
  {
    "s": "Irene's project {blank} was accepted by the team.",
    "blank": "proposal",
    "base": "proposal",
    "zh": "艾琳的專案提案被團隊採納了。"
  },
  {
    "s": "The police finally {blank} the case and arrested the thief.",
    "blank": "cracked",
    "base": "crack",
    "zh": "警方終於破解了這個案子並逮捕了小偷。"
  },
  {
    "s": "Naomi is so {blank} that she takes credit for other's ideas to get ahead.",
    "blank": "ambitious",
    "base": "ambitious",
    "zh": "娜歐蜜太有野心了，為了出人頭地甚至把別人的點子據為己有。"
  },
  {
    "s": "The entire class's {blank} in the science fair is required.",
    "blank": "participation",
    "base": "participation",
    "zh": "全班同學都必須參加科學展覽會。"
  },
  {
    "s": "Jill decided to {blank} to learning to make necklaces after trying it for the first time.",
    "blank": "commit",
    "base": "commit",
    "zh": "吉兒在第一次嘗試後，決定投入學習製作項鍊。"
  },
  {
    "s": "Nina has a large collection of {blank} at home.",
    "blank": "jewelry",
    "base": "jewelry",
    "zh": "妮娜家裡有大量的珠寶收藏。"
  },
  {
    "s": "The artist showed us a new painting {blank}.",
    "blank": "technique",
    "base": "technique",
    "zh": "這位藝術家向我們展示了一種新的繪畫技巧。"
  },
  {
    "s": "The DIY cafe near my home offers 20 different craft classes, led by 10 {blank}.",
    "blank": "instructors",
    "base": "instructor",
    "zh": "我家附近的手作咖啡廳提供二十種不同的工藝課程，由十位講師授課。"
  },
  {
    "s": "His {blank} about elephants led him to buy books about them.",
    "blank": "curiosity",
    "base": "curiosity",
    "zh": "他對大象的好奇心促使他買了關於大象的書。"
  },
  {
    "s": "She accepted his {blank} to meet for coffee at a local cafe.",
    "blank": "invitation",
    "base": "invitation",
    "zh": "她接受了他的邀請，約在當地的咖啡館見面喝咖啡。"
  },
  {
    "s": "She {blank} at the delicious-looking cakes.",
    "blank": "gazed",
    "base": "gaze",
    "zh": "她凝視著那些看起來很美味的蛋糕。"
  },
  {
    "s": "His repeated phone calls were {blank}.",
    "blank": "provoking",
    "base": "provoking",
    "zh": "他一再打來的電話真令人惱怒。"
  },
  {
    "s": "Reading this book is a {blank} use of your time.",
    "blank": "worthwhile",
    "base": "worthwhile",
    "zh": "讀這本書非常值得你花時間。"
  },
  {
    "s": "He {blank} to the station so as not to miss the train.",
    "blank": "hastened",
    "base": "hasten",
    "zh": "他趕緊前往車站，以免錯過火車。"
  },
  {
    "s": "Julia {blank} up the stairs and into her bedroom.",
    "blank": "bounded",
    "base": "bound",
    "zh": "茱莉亞跳上樓梯跑進她的臥室。"
  },
  {
    "s": "He {blank} the driver to hurry.",
    "blank": "urged",
    "base": "urge",
    "zh": "他催促司機開快一點。"
  },
  {
    "s": "We had a {blank} meal at the dinner party last night!",
    "blank": "splendid",
    "base": "splendid",
    "zh": "我們昨晚在晚宴上吃了一頓極佳的餐點！"
  },
  {
    "s": "Several {blank} people gave money to support them.",
    "blank": "prosperous",
    "base": "prosperous",
    "zh": "幾位富裕的人士捐款支持他們。"
  },
  {
    "s": "These training materials for doctors are meant to {blank} what it's like to treat real patients.",
    "blank": "simulate",
    "base": "simulate",
    "zh": "這些給醫生的訓練教材旨在模擬治療真實病人的情況。"
  },
  {
    "s": "I found a {blank} between two official documents, so I need to figure out which one is correct.",
    "blank": "contradiction",
    "base": "contradiction",
    "zh": "我在兩份官方文件之間發現了一處矛盾，所以我需要弄清楚哪一份才是對的。"
  },
  {
    "s": "Many teams are trying to {blank} this star basketball player.",
    "blank": "recruit",
    "base": "recruit",
    "zh": "許多球隊都試圖網羅這位明星籃球員。"
  },
  {
    "s": "It's possible to become {blank} to some poisons by taking small amounts of them and gradually increasing the amount.",
    "blank": "immune",
    "base": "immune",
    "zh": "透過攝取少量毒物並逐漸增加劑量，是有可能對某些毒物產生免疫的。"
  },
  {
    "s": "He provided information to the media but did not {blank} to have his name used in their reports.",
    "blank": "consent",
    "base": "consent",
    "zh": "他向媒體提供了資訊，但不同意在報導中使用他的名字。"
  },
  {
    "s": "The {blank} was in space for 90 days.",
    "blank": "spacecraft",
    "base": "spacecraft",
    "zh": "這艘太空船在太空中待了九十天。"
  },
  {
    "s": "The bird's red feathers stood out in the {blank} of the falling snow.",
    "blank": "midst",
    "base": "midst",
    "zh": "在飄落的雪花當中，那隻鳥的紅色羽毛顯得格外醒目。"
  },
  {
    "s": "This part may be small, but it is {blank} for the machine's function.",
    "blank": "indispensable",
    "base": "indispensable",
    "zh": "這個零件雖然小，但對機器的運作卻是不可或缺的。"
  },
  {
    "s": "Enter your answer with a quick {blank} on the screen.",
    "blank": "tap",
    "base": "tap",
    "zh": "在螢幕上輕觸一下即可輸入你的答案。"
  },
  {
    "s": "{blank} his sister, Jacob enjoys math.",
    "blank": "Unlike",
    "base": "unlike",
    "zh": "與他姊姊不同，雅各喜歡數學。"
  },
  {
    "s": "Scientists use {blank} to figure out the results of the experiment.",
    "blank": "formulas",
    "base": "formula",
    "zh": "科學家使用公式來計算實驗的結果。"
  },
  {
    "s": "The actor {blank} a famous historical figure in the film.",
    "blank": "portrays",
    "base": "portray",
    "zh": "這位演員在電影中扮演一位著名的歷史人物。"
  },
  {
    "s": "It can be difficult to {blank} to a new environment.",
    "blank": "adapt",
    "base": "adapt",
    "zh": "要適應一個新環境可能會很困難。"
  },
  {
    "s": "The {blank} of hard work and patience led to her success.",
    "blank": "combination",
    "base": "combination",
    "zh": "努力與耐心的結合造就了她的成功。"
  },
  {
    "s": "The students held a party to say {blank} to their favorite teacher.",
    "blank": "farewell",
    "base": "farewell",
    "zh": "學生們舉辦了一場派對向他們最喜歡的老師告別。"
  },
  {
    "s": "As the day {blank}, the storm grew more powerful.",
    "blank": "unfolded",
    "base": "unfold",
    "zh": "隨著時間推移，這場暴風雨變得越來越強大。"
  },
  {
    "s": "The beauty of the area {blank} almost every visitor.",
    "blank": "awes",
    "base": "awe",
    "zh": "這個地區的美景幾乎讓每位遊客都驚嘆不已。"
  },
  {
    "s": "After the {blank} the war brought, everyone was relieved there was finally peace.",
    "blank": "hardships",
    "base": "hardship",
    "zh": "經歷戰爭帶來的艱苦之後，大家對於終於迎來和平都鬆了一口氣。"
  },
  {
    "s": "The team had to {blank} to fix the problem before the customer arrived.",
    "blank": "scramble",
    "base": "scramble",
    "zh": "團隊必須在客戶抵達前倉促搶修這個問題。"
  },
  {
    "s": "The politician experienced many {blank} when he was in office.",
    "blank": "triumphs",
    "base": "triumph",
    "zh": "這位政治人物在任內經歷了許多勝利。"
  }
];
WORDS_BY_UNIT["15-ext"] = [
  [
    "curious",
    "好奇的"
  ],
  [
    "choir",
    "合唱團"
  ],
  [
    "end",
    "末端"
  ],
  [
    "unlimited",
    "無限制的"
  ],
  [
    "boundless",
    "無邊際的"
  ],
  [
    "infinite",
    "無限的"
  ],
  [
    "limitless",
    "無限制的"
  ],
  [
    "count",
    "計算"
  ],
  [
    "countable",
    "可數的"
  ],
  [
    "innumerable",
    "數不清的"
  ],
  [
    "numerous",
    "眾多的"
  ],
  [
    "restlessly",
    "不安地；不停地"
  ],
  [
    "edgy",
    "坐立不安的，急躁的"
  ],
  [
    "hopelessly",
    "絕望地"
  ],
  [
    "desperate",
    "絕望的"
  ],
  [
    "unpromising",
    "沒希望的"
  ],
  [
    "confession",
    "坦白"
  ],
  [
    "innocent",
    "無罪的，清白的"
  ],
  [
    "guilt",
    "犯罪"
  ],
  [
    "passage",
    "一段（文字）"
  ],
  [
    "witty",
    "機智的"
  ],
  [
    "correct",
    "改正"
  ],
  [
    "modify",
    "修改"
  ],
  [
    "amend",
    "修正"
  ],
  [
    "correction",
    "改正"
  ],
  [
    "modification",
    "修改"
  ],
  [
    "amendment",
    "修正"
  ],
  [
    "gravestone",
    "墓碑"
  ],
  [
    "graveyard",
    "墓地"
  ],
  [
    "repeat",
    "重複"
  ],
  [
    "triumphant",
    "勝利的"
  ],
  [
    "triumphantly",
    "成功地"
  ],
  [
    "victory",
    "勝利，成功"
  ],
  [
    "mutually",
    "互相地"
  ],
  [
    "reciprocal",
    "互相的"
  ],
  [
    "invent",
    "發明；捏造"
  ],
  [
    "inventor",
    "發明者，發明家"
  ],
  [
    "adaptation",
    "適應"
  ],
  [
    "adoption",
    "採用，收養"
  ],
  [
    "adopted",
    "被領養的"
  ],
  [
    "adoptive",
    "領養的"
  ],
  [
    "accept",
    "接受"
  ],
  [
    "correspondent",
    "報社/通訊社特派員"
  ],
  [
    "correspondence",
    "相符；書信"
  ],
  [
    "scarce",
    "稀少的"
  ],
  [
    "hardly",
    "幾乎不"
  ],
  [
    "barely",
    "幾乎不"
  ],
  [
    "divorcee",
    "離婚者"
  ],
  [
    "rewarding",
    "有報酬的；值得的"
  ],
  [
    "emperor",
    "皇帝"
  ],
  [
    "stare",
    "凝視"
  ],
  [
    "aggression",
    "侵略"
  ],
  [
    "belligerent",
    "好鬥的"
  ],
  [
    "hate",
    "仇恨"
  ],
  [
    "hateful",
    "可恨的，充滿恨意的"
  ],
  [
    "carry",
    "攜帶"
  ],
  [
    "carriage",
    "四輪馬車"
  ],
  [
    "convenient",
    "方便的"
  ],
  [
    "inconvenience",
    "不便"
  ],
  [
    "about",
    "關於"
  ],
  [
    "regarding",
    "關於"
  ]
];
KK_BY_UNIT["15-ext"] = {
  "curious": "[ˈkjʊrɪəs]",
  "choir": "[kwaɪr]",
  "end": "[ɛnd]",
  "unlimited": "[ʌnˈlɪmɪtɪd]",
  "boundless": "[ˈbaʊndlɪs]",
  "infinite": "[ˈɪnfənɪt]",
  "limitless": "[ˈlɪmɪtlɪs]",
  "count": "[kaʊnt]",
  "countable": "[ˈkaʊntəbl]",
  "innumerable": "[ɪˈn(j)umərəbl]",
  "numerous": "[ˈn(j)umərəs]",
  "restlessly": "[ˈrɛstlɪslɪ]",
  "edgy": "[ˈɛdʒɪ]",
  "hopelessly": "[ˈhoplɪslɪ]",
  "desperate": "[ˈdɛspərət]",
  "unpromising": "[ʌnˈprɑmɪsɪŋ]",
  "confession": "[kənˈfɛʃən]",
  "innocent": "[ˈɪnəsnt]",
  "guilt": "[ɡɪlt]",
  "passage": "[ˈpæsɪdʒ]",
  "witty": "[ˈwɪtɪ]",
  "correct": "[kəˈrɛkt]",
  "modify": "[ˈmɑdəˌfaɪ]",
  "amend": "[əˈmɛnd]",
  "correction": "[kəˈrɛkʃən]",
  "modification": "[ˌmɑdəfəˈkeʃən]",
  "amendment": "[əˈmɛndmənt]",
  "gravestone": "[ˈɡrevˌston]",
  "graveyard": "[ˈɡrevˌjɑrd]",
  "repeat": "[rɪˈpit]",
  "triumphant": "[traɪˈʌmfənt]",
  "triumphantly": "[traɪˈʌmfəntlɪ]",
  "victory": "[ˈvɪktərɪ]",
  "mutually": "[ˈmjutʃʊəlɪ]",
  "reciprocal": "[rɪˈsɪprəkl]",
  "invent": "[ɪnˈvɛnt]",
  "inventor": "[ɪnˈvɛntɚ]",
  "adaptation": "[ˌædæpˈteʃən]",
  "adoption": "[əˈdɑpʃən]",
  "adopted": "[əˈdɑptɪd]",
  "adoptive": "[əˈdɑptɪv]",
  "accept": "[əkˈsɛpt]",
  "correspondent": "[ˌkɔrəˈspɑndənt]",
  "correspondence": "[ˌkɔrəˈspɑndəns]",
  "scarce": "[skɛrs]",
  "hardly": "[ˈhɑrdlɪ]",
  "barely": "[ˈbɛrlɪ]",
  "divorcee": "[dɪˌvorˈsi]",
  "rewarding": "[rɪˈwɔrdɪŋ]",
  "emperor": "[ˈɛmpərɚ]",
  "stare": "[stɛr]",
  "aggression": "[əˈɡrɛʃən]",
  "belligerent": "[bəˈlɪdʒərənt]",
  "hate": "[het]",
  "hateful": "[ˈhetfəl]",
  "carry": "[ˈkærɪ]",
  "carriage": "[ˈkærɪdʒ]",
  "convenient": "[kənˈvinjənt]",
  "inconvenience": "[ˌɪnkənˈvinjəns]",
  "about": "[əˈbaʊt]",
  "regarding": "[rɪˈɡɑrdɪŋ]"
};
WORDS_BY_UNIT["16-ext"] = [
  [
    "cupboard",
    "碗櫥"
  ],
  [
    "wardrobe",
    "衣櫃"
  ],
  [
    "function",
    "功能；產生功能"
  ],
  [
    "classified",
    "分類的"
  ],
  [
    "categorize",
    "分類"
  ],
  [
    "categorization",
    "分類"
  ],
  [
    "crash",
    "墜毀"
  ],
  [
    "conflict",
    "衝突"
  ],
  [
    "promise",
    "答應；承諾；前途"
  ],
  [
    "hopeful",
    "有希望的"
  ],
  [
    "thrive",
    "繁榮"
  ],
  [
    "artifact",
    "手工藝品"
  ],
  [
    "man-made",
    "人造的"
  ],
  [
    "natural",
    "天然的"
  ],
  [
    "talent",
    "天分"
  ],
  [
    "violence",
    "暴力"
  ],
  [
    "conduct",
    "進行；行為"
  ],
  [
    "semiconductor",
    "半導體"
  ],
  [
    "assurance",
    "保證"
  ],
  [
    "warranty",
    "保證書"
  ],
  [
    "fate",
    "命運"
  ],
  [
    "fatally",
    "致命地"
  ],
  [
    "fatality",
    "死亡者"
  ],
  [
    "deadly",
    "致命的"
  ],
  [
    "lethal",
    "致命的"
  ],
  [
    "acquaint",
    "使熟悉；使認識"
  ],
  [
    "penalize",
    "懲罰"
  ],
  [
    "punishment",
    "處罰"
  ],
  [
    "attack",
    "攻擊"
  ],
  [
    "assault",
    "攻擊"
  ],
  [
    "intimacy",
    "親密，親近"
  ],
  [
    "intimately",
    "親暱地；詳細地"
  ],
  [
    "imitate",
    "模仿"
  ],
  [
    "flexibility",
    "彈性"
  ],
  [
    "inflexible",
    "無彈性的；不可彎曲的"
  ],
  [
    "serious",
    "認真的"
  ],
  [
    "sincere",
    "真誠的"
  ],
  [
    "magnet",
    "磁鐵"
  ],
  [
    "magnify",
    "放大"
  ],
  [
    "attractive",
    "迷人的"
  ],
  [
    "charming",
    "迷人的"
  ],
  [
    "charismatic",
    "有魅力的"
  ],
  [
    "chemical",
    "化學的；化學藥品"
  ],
  [
    "chemist",
    "化學家"
  ],
  [
    "decorate",
    "裝飾"
  ],
  [
    "refuse",
    "拒絕"
  ],
  [
    "bless",
    "祝福；保佑"
  ],
  [
    "imagine",
    "想像"
  ],
  [
    "image",
    "形象；意象"
  ],
  [
    "imagination",
    "想像力"
  ],
  [
    "fictional",
    "虛構的"
  ],
  [
    "real",
    "真實的"
  ],
  [
    "creative",
    "有創造力的"
  ],
  [
    "innovative",
    "有創意的"
  ],
  [
    "unimaginable",
    "難以想像的"
  ],
  [
    "cowardly",
    "懦弱的"
  ],
  [
    "cowardice",
    "膽小，懦弱"
  ],
  [
    "puzzle",
    "謎，難題；使困惑"
  ],
  [
    "suspiciously",
    "可疑地，鬼鬼祟祟地"
  ],
  [
    "criticism",
    "批評"
  ],
  [
    "disable",
    "使失去能力"
  ],
  [
    "ability",
    "能力"
  ],
  [
    "engineer",
    "工程師"
  ]
];
KK_BY_UNIT["16-ext"] = {
  "cupboard": "[ˈkʌbɚd]",
  "wardrobe": "[ˈwɔrˌdrob]",
  "function": "[ˈfʌŋkʃən]",
  "classified": "[ˈklæsəˌfaɪd]",
  "categorize": "[ˈkætəɡəˌraɪz]",
  "categorization": "[ˌkætəɡəraɪˈzeʃən]",
  "crash": "[kræʃ]",
  "conflict": "[ˈkɑnflɪkt]",
  "promise": "[ˈprɑmɪs]",
  "hopeful": "[ˈhopfəl]",
  "thrive": "[θraɪv]",
  "artifact": "[ˈɑrtɪˌfækt]",
  "man-made": "[ˌmænˈmed]",
  "natural": "[ˈnætʃərəl]",
  "talent": "[ˈtælənt]",
  "violence": "[ˈvaɪələns]",
  "conduct": "[kənˈdʌkt]",
  "semiconductor": "[ˌsɛmɪkənˈdʌktɚ]",
  "assurance": "[əˈʃʊrəns]",
  "warranty": "[ˈwɔrəntɪ]",
  "fate": "[fet]",
  "fatally": "[ˈfetlɪ]",
  "fatality": "[fəˈtælətɪ]",
  "deadly": "[ˈdɛdlɪ]",
  "lethal": "[ˈliθəl]",
  "acquaint": "[əˈkwent]",
  "penalize": "[ˈpinlˌaɪz]",
  "punishment": "[ˈpʌnɪʃmənt]",
  "attack": "[əˈtæk]",
  "assault": "[əˈsɔlt]",
  "intimacy": "[ˈɪntəməsɪ]",
  "intimately": "[ˈɪntəmɪtlɪ]",
  "imitate": "[ˈɪməˌtet]",
  "flexibility": "[ˌflɛksəˈbɪlətɪ]",
  "inflexible": "[ɪnˈflɛksəbl]",
  "serious": "[ˈsɪrɪəs]",
  "sincere": "[sɪnˈsɪr]",
  "magnet": "[ˈmæɡnɪt]",
  "magnify": "[ˈmæɡnəˌfaɪ]",
  "attractive": "[əˈtræktɪv]",
  "charming": "[ˈtʃɑrmɪŋ]",
  "charismatic": "[ˌkærɪzˈmætɪk]",
  "chemical": "[ˈkɛmɪkl]",
  "chemist": "[ˈkɛmɪst]",
  "decorate": "[ˈdɛkəˌret]",
  "refuse": "[rɪˈfjuz]",
  "bless": "[blɛs]",
  "imagine": "[ɪˈmædʒɪn]",
  "image": "[ˈɪmɪdʒ]",
  "imagination": "[ɪˌmædʒəˈneʃən]",
  "fictional": "[ˈfɪkʃənl]",
  "real": "[ˈrɪəl]",
  "creative": "[krɪˈetɪv]",
  "innovative": "[ˈɪnəˌvetɪv]",
  "unimaginable": "[ˌʌnɪˈmædʒɪnəbl]",
  "cowardly": "[ˈkaʊɚdlɪ]",
  "cowardice": "[ˈkaʊɚdɪs]",
  "puzzle": "[ˈpʌzl]",
  "suspiciously": "[səˈspɪʃəslɪ]",
  "criticism": "[ˈkrɪtəˌsɪzəm]",
  "disable": "[dɪsˈebl]",
  "ability": "[əˈbɪlətɪ]",
  "engineer": "[ˌɛndʒəˈnɪr]"
};
WORDS_BY_UNIT["17-ext"] = [
  [
    "element",
    "元素；要素，成分"
  ],
  [
    "basic",
    "基本的"
  ],
  [
    "fundamental",
    "基礎的"
  ],
  [
    "circle",
    "圓，圓圈；環繞"
  ],
  [
    "flyer",
    "傳單"
  ],
  [
    "spread",
    "傳播"
  ],
  [
    "flow",
    "流動"
  ],
  [
    "reluctantly",
    "不情願地"
  ],
  [
    "unwilling",
    "不願意的"
  ],
  [
    "famous",
    "出名的"
  ],
  [
    "marginal",
    "頁邊的；邊緣的"
  ],
  [
    "edge",
    "邊緣"
  ],
  [
    "brim",
    "邊緣"
  ],
  [
    "gentle",
    "溫柔的"
  ],
  [
    "energetic",
    "充滿精力的"
  ],
  [
    "popular",
    "受歡迎的；大眾的"
  ],
  [
    "popularize",
    "使流行，使大眾化"
  ],
  [
    "reputation",
    "名聲"
  ],
  [
    "pronounce",
    "發出…的聲音；發音"
  ],
  [
    "professional",
    "專業人士；專業的"
  ],
  [
    "portrait",
    "肖像，畫像"
  ],
  [
    "depict",
    "描述"
  ],
  [
    "describe",
    "描述"
  ],
  [
    "notice",
    "公告"
  ],
  [
    "instinctive",
    "本能的；直覺的"
  ],
  [
    "memoir",
    "傳記；回憶錄，自傳"
  ],
  [
    "monument",
    "紀念碑；紀念館"
  ],
  [
    "memory",
    "記憶；回憶"
  ],
  [
    "unforgettable",
    "難忘的"
  ],
  [
    "explode",
    "炸掉；爆炸"
  ],
  [
    "dynamite",
    "炸藥"
  ],
  [
    "dampness",
    "潮溼，溼氣"
  ],
  [
    "dampen",
    "弄溼"
  ],
  [
    "moist",
    "潮溼的"
  ],
  [
    "humid",
    "潮溼的"
  ],
  [
    "dry",
    "乾的；使乾燥"
  ],
  [
    "outrage",
    "憤慨；令人憤慨的事"
  ],
  [
    "fury",
    "震怒"
  ],
  [
    "upset",
    "使難過"
  ],
  [
    "depressing",
    "令人沮喪的"
  ],
  [
    "discouraging",
    "令人灰心的"
  ],
  [
    "depressed",
    "沮喪的"
  ],
  [
    "discouraged",
    "灰心的"
  ],
  [
    "cruel",
    "殘酷的，無情的"
  ],
  [
    "unkindness",
    "不仁慈"
  ],
  [
    "withdraw",
    "撤退"
  ],
  [
    "save",
    "拯救"
  ],
  [
    "global",
    "全球的"
  ],
  [
    "profit",
    "利潤；獲利"
  ],
  [
    "profitably",
    "有利地；有益地"
  ],
  [
    "lucrative",
    "有利可圖的"
  ],
  [
    "flourish",
    "茂盛"
  ],
  [
    "thriving",
    "興盛的"
  ],
  [
    "flourishing",
    "茂盛的"
  ],
  [
    "affluence",
    "富裕"
  ],
  [
    "poverty",
    "貧窮"
  ],
  [
    "baby",
    "嬰兒，小寶寶"
  ]
];
KK_BY_UNIT["17-ext"] = {
  "element": "[ˈɛləmənt]",
  "basic": "[ˈbesɪk]",
  "fundamental": "[ˌfʌndəˈmɛntl]",
  "circle": "[ˈsɝkl]",
  "flyer": "[ˈflaɪɚ]",
  "spread": "[sprɛd]",
  "flow": "[flo]",
  "reluctantly": "[rɪˈlʌktəntlɪ]",
  "unwilling": "[ʌnˈwɪlɪŋ]",
  "famous": "[ˈfeməs]",
  "marginal": "[ˈmɑrdʒənl]",
  "edge": "[ɛdʒ]",
  "brim": "[brɪm]",
  "gentle": "[ˈdʒɛntl]",
  "energetic": "[ˌɛnɚˈdʒɛtɪk]",
  "popular": "[ˈpɑpjəlɚ]",
  "popularize": "[ˈpɑpjələˌraɪz]",
  "reputation": "[ˌrɛpjəˈteʃən]",
  "pronounce": "[prəˈnaʊns]",
  "professional": "[prəˈfɛʃənl]",
  "portrait": "[ˈportrɪt]",
  "depict": "[dɪˈpɪkt]",
  "describe": "[dɪˈskraɪb]",
  "notice": "[ˈnotɪs]",
  "instinctive": "[ɪnˈstɪŋktɪv]",
  "memoir": "[ˈmɛmwɑr]",
  "monument": "[ˈmɑnjəmənt]",
  "memory": "[ˈmɛmərɪ]",
  "unforgettable": "[ˌʌnfɚˈɡɛtəbl]",
  "explode": "[ɪkˈsplod]",
  "dynamite": "[ˈdaɪnəˌmaɪt]",
  "dampness": "[ˈdæmpnəs]",
  "dampen": "[ˈdæmpən]",
  "moist": "[mɔɪst]",
  "humid": "[ˈhjumɪd]",
  "dry": "[draɪ]",
  "outrage": "[ˈaʊtˌredʒ]",
  "fury": "[ˈfjʊrɪ]",
  "upset": "[ʌpˈsɛt]",
  "depressing": "[dɪˈprɛsɪŋ]",
  "discouraging": "[dɪsˈkɝɪdʒɪŋ]",
  "depressed": "[dɪˈprɛst]",
  "discouraged": "[dɪsˈkɝɪdʒd]",
  "cruel": "[ˈkruəl]",
  "unkindness": "[ʌnˈkaɪndnəs]",
  "withdraw": "[wɪθˈdrɔ]",
  "save": "[sev]",
  "global": "[ˈɡlobl]",
  "profit": "[ˈprɑfɪt]",
  "profitably": "[ˈprɑfɪtəblɪ]",
  "lucrative": "[ˈlukrətɪv]",
  "flourish": "[ˈflɝɪʃ]",
  "thriving": "[ˈθraɪvɪŋ]",
  "flourishing": "[ˈflɝɪʃɪŋ]",
  "affluence": "[ˈæflʊəns]",
  "poverty": "[ˈpɑvɚtɪ]",
  "baby": "[ˈbebɪ]"
};
// === AUTO-ADDED UNITS END ===

// 相容舊版：全部合併（供未選範圍時使用）
const WORDS = Object.values(WORDS_BY_UNIT).flat();
const SENTENCES = Object.values(SENTENCES_BY_UNIT).flat();
