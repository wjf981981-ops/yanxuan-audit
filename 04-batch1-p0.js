/* 颜选 GPT 审计可读源码 · 04-batch1-p0 part 1/1
 * 来源: gpt-batch1-2026-12-21/work/index.html 第5个<script>块（原 45754 字符/488 行）
 * 内容: YX_BATCH1 IIFE：成分风险分级/含排除搜索/肤质年龄性别排行/评价模板/邀请专业/埋点
 * 说明: 仅为审计阅读拆分，超长数据行已展开为一行一条；按文件名顺序拼接即原脚本顺序。
 *       分片文件不是独立模块，不能单独运行；同名函数后定义覆盖先定义，见 docs/code-map.md。
 */

/* YX_BATCH1 2026-12-20: P0四功能+邀请+专业入口+账号安全前端+埋点 */
(function(){
"use strict";
var DICT=[
{"i": "water", "n": ["水", "Water", "정제수", "水"], "l": 1, "c": 0, "a": 0},
{"i": "glycerin", "n": ["甘油", "Glycerin", "글리세린", "グリセリン"], "l": 1, "c": 0, "a": 0},
{"i": "butylene-glycol", "n": ["丁二醇", "Butylene Glycol", "부틸렌글라이콜", "BG"], "l": 1, "c": 0, "a": 0},
{"i": "propylene-glycol", "n": ["丙二醇", "Propylene Glycol", "프로필렌글라이콜", "プロピレングリコール"], "l": 2, "c": 0, "a": 0},
{"i": "dipropylene-glycol", "n": ["双丙甘醇", "Dipropylene Glycol", "다이프로필렌글라이콜", "DPG"], "l": 1, "c": 0, "a": 0},
{"i": "hexanediol-12", "n": ["1,2-己二醇", "1,2-Hexanediol", "1,2-헥산다이올", "1,2-ヘキサンジオール"], "l": 1, "c": 0, "a": 0},
{"i": "pentylene-glycol", "n": ["戊二醇", "Pentylene Glycol", "펜틸렌글라이콜", "ペンチレングリコール"], "l": 1, "c": 0, "a": 0},
{"i": "trehalose", "n": ["海藻糖", "Trehalose", "트레할로오스", "トレハロース"], "l": 1, "c": 0, "a": 0},
{"i": "beta-glucan", "n": ["β-葡聚糖", "Beta-Glucan", "베타글루칸", "β-グルカン"], "l": 1, "c": 0, "a": 0},
{"i": "ectoin", "n": ["依克多因", "Ectoin", "엑토인", "エクトイン"], "l": 1, "c": 0, "a": 0},
{"i": "sodium-pca", "n": ["PCA钠", "Sodium PCA", "소듐피씨에이", "PCA-Na"], "l": 1, "c": 0, "a": 0},
{"i": "urea", "n": ["尿素", "Urea", "유레아", "尿素"], "l": 2, "c": 0, "a": 0},
{"i": "hyaluronic-acid", "n": ["透明质酸", "Hyaluronic Acid", "하이알루로닉애씨드", "ヒアルロン酸"], "l": 1, "c": 0, "a": 0},
{"i": "sodium-hyaluronate", "n": ["透明质酸钠", "Sodium Hyaluronate", "소듐하이알루로네이트", "ヒアルロン酸Na"], "l": 1, "c": 0, "a": 0},
{"i": "hydrolyzed-hyaluronic-acid", "n": ["水解透明质酸", "Hydrolyzed Hyaluronic Acid", "하이드롤라이즈드하이알루로닉애씨드", "加水分解ヒアルロン酸"], "l": 1, "c": 0, "a": 0},
{"i": "niacinamide", "n": ["烟酰胺", "Niacinamide", "나이아신아마이드", "ナイアシンアミド"], "l": 1, "c": 0, "a": 0},
{"i": "panthenol", "n": ["泛醇", "Panthenol", "판테놀", "パンテノール"], "l": 1, "c": 0, "a": 0},
{"i": "allantoin", "n": ["尿囊素", "Allantoin", "알란토인", "アラントイン"], "l": 1, "c": 0, "a": 0},
{"i": "adenosine", "n": ["腺苷", "Adenosine", "아데노신", "アデノシン"], "l": 1, "c": 0, "a": 0},
{"i": "ceramide-np", "n": ["神经酰胺NP", "Ceramide NP", "세라마이드엔피", "セラミドNP"], "l": 1, "c": 0, "a": 0},
{"i": "ceramide-ap", "n": ["神经酰胺AP", "Ceramide AP", "세라마이드에이피", "セラミドAP"], "l": 1, "c": 0, "a": 0},
{"i": "ceramide-eop", "n": ["神经酰胺EOP", "Ceramide EOP", "세라마이드이오피", "セラミドEOP"], "l": 1, "c": 0, "a": 0},
{"i": "cholesterol", "n": ["胆固醇", "Cholesterol", "콜레스테롤", "コレステロール"], "l": 1, "c": 0, "a": 0},
{"i": "madecassoside", "n": ["羟基积雪草苷", "Madecassoside", "마데카소사이드", "マデカッソシド"], "l": 1, "c": 0, "a": 0},
{"i": "asiaticoside", "n": ["积雪草苷", "Asiaticoside", "아시아티코사이드", "アジアチコシド"], "l": 1, "c": 0, "a": 0},
{"i": "centella-asiatica-extract", "n": ["积雪草提取物", "Centella Asiatica Extract", "병풀추출물", "ツボクサエキス"], "l": 1, "c": 0, "a": 0},
{"i": "aloe-barbadensis-leaf-juice", "n": ["库拉索芦荟叶汁", "Aloe Barbadensis Leaf Juice", "알로에베라잎즙", "アロエベラ葉汁"], "l": 1, "c": 0, "a": 0},
{"i": "camellia-sinensis-leaf-extract", "n": ["茶提取物", "Camellia Sinensis Leaf Extract", "녹차추출물", "チャ葉エキス"], "l": 1, "c": 0, "a": 0},
{"i": "propolis-extract", "n": ["蜂胶提取物", "Propolis Extract", "프로폴리스추출물", "プロポリスエキス"], "l": 2, "c": 0, "a": 0},
{"i": "snail-secretion-filtrate", "n": ["蜗牛分泌物滤液", "Snail Secretion Filtrate", "달팽이점액여과물", "サカマキガイ分泌液"], "l": 1, "c": 0, "a": 0},
{"i": "houttuynia-cordata-extract", "n": ["鱼腥草提取物", "Houttuynia Cordata Extract", "약모밀추출물", "ドクダミエキス"], "l": 1, "c": 0, "a": 0},
{"i": "dipotassium-glycyrrhizate", "n": ["甘草酸二钾", "Dipotassium Glycyrrhizate", "다이포타슘글리시리제이트", "グリチルリチン酸2K"], "l": 1, "c": 0, "a": 0},
{"i": "bisabolol", "n": ["红没药醇", "Bisabolol", "비사보롤", "ビサボロール"], "l": 2, "c": 0, "a": 0},
{"i": "caffeine", "n": ["咖啡因", "Caffeine", "카페인", "カフェイン"], "l": 2, "c": 0, "a": 0},
{"i": "copper-tripeptide-1", "n": ["三肽-1铜", "Copper Tripeptide-1", "카퍼트라이펩타이드-1", "銅トリペプチド-1"], "l": 1, "c": 0, "a": 0},
{"i": "acetyl-hexapeptide-8", "n": ["乙酰基六肽-8", "Acetyl Hexapeptide-8", "아세틸헥사펩타이드-8", "アセチルヘキサペプチド-8"], "l": 1, "c": 0, "a": 0},
{"i": "palmitoyl-pentapeptide-4", "n": ["棕榈酰五肽-4", "Palmitoyl Pentapeptide-4", "팔미토일펜타펩타이드-4", "パルミトイルペンタペプチド-4"], "l": 1, "c": 0, "a": 0},
{"i": "hydrolyzed-collagen", "n": ["水解胶原", "Hydrolyzed Collagen", "하이드롤라이즈드콜라겐", "加水分解コラーゲン"], "l": 1, "c": 0, "a": 0},
{"i": "tocopherol", "n": ["生育酚（维生素E）", "Tocopherol", "토코페롤", "トコフェロール"], "l": 1, "c": 0, "a": 0},
{"i": "tocopheryl-acetate", "n": ["生育酚乙酸酯", "Tocopheryl Acetate", "토코페릴아세테이트", "酢酸トコフェロール"], "l": 2, "c": 0, "a": 0},
{"i": "ascorbic-acid", "n": ["抗坏血酸（维生素C）", "Ascorbic Acid", "아스코빅애씨드", "アスコルビン酸"], "l": 2, "c": 0, "a": 0},
{"i": "sodium-ascorbyl-phosphate", "n": ["抗坏血酸磷酸酯钠", "Sodium Ascorbyl Phosphate", "소듐아스코빌포스페이트", "リン酸アスコルビルNa"], "l": 1, "c": 0, "a": 0},
{"i": "ascorbyl-glucoside", "n": ["抗坏血酸葡糖苷", "Ascorbyl Glucoside", "아스코빌글루코사이드", "アスコルビルグルコシド"], "l": 1, "c": 0, "a": 0},
{"i": "ethyl-ascorbic-acid-3o", "n": ["3-O-乙基抗坏血酸", "3-O-Ethyl Ascorbic Acid", "3-O-에틸아스코빅애씨드", "3-O-エチルアスコルビン酸"], "l": 1, "c": 0, "a": 0},
{"i": "retinol", "n": ["视黄醇", "Retinol", "레티놀", "レチノール"], "l": 6, "c": 0, "a": 0},
{"i": "retinal", "n": ["视黄醛", "Retinal", "레티날", "レチナール"], "l": 6, "c": 0, "a": 0},
{"i": "bakuchiol", "n": ["补骨脂酚", "Bakuchiol", "바쿠치올", "バクチオール"], "l": 2, "c": 0, "a": 0},
{"i": "salicylic-acid", "n": ["水杨酸", "Salicylic Acid", "살리실릭애씨드", "サリチル酸"], "l": 4, "c": 0, "a": 0},
{"i": "glycolic-acid", "n": ["乙醇酸", "Glycolic Acid", "글라이콜릭애씨드", "グリコール酸"], "l": 4, "c": 0, "a": 0},
{"i": "lactic-acid", "n": ["乳酸", "Lactic Acid", "락틱애씨드", "乳酸"], "l": 3, "c": 0, "a": 0},
{"i": "mandelic-acid", "n": ["扁桃酸", "Mandelic Acid", "만델릭애씨드", "マンデル酸"], "l": 3, "c": 0, "a": 0},
{"i": "gluconolactone", "n": ["葡糖酸内酯", "Gluconolactone", "글루코노락톤", "グルコノラクトン"], "l": 2, "c": 0, "a": 0},
{"i": "azelaic-acid", "n": ["壬二酸", "Azelaic Acid", "아젤라익애씨드", "アゼライン酸"], "l": 3, "c": 0, "a": 0},
{"i": "tranexamic-acid", "n": ["凝血酸（传明酸）", "Tranexamic Acid", "트라넥사믹애씨드", "トラネキサム酸"], "l": 2, "c": 0, "a": 0},
{"i": "arbutin", "n": ["熊果苷", "Arbutin", "알부틴", "アルブチン"], "l": 3, "c": 0, "a": 0},
{"i": "alpha-arbutin", "n": ["α-熊果苷", "Alpha-Arbutin", "알파-알부틴", "α-アルブチン"], "l": 3, "c": 0, "a": 0},
{"i": "glutathione", "n": ["谷胱甘肽", "Glutathione", "글루타티온", "グルタチオン"], "l": 1, "c": 0, "a": 0},
{"i": "zinc-pca", "n": ["PCA锌", "Zinc PCA", "징크피씨에이", "PCA亜鉛"], "l": 2, "c": 0, "a": 0},
{"i": "squalane", "n": ["角鲨烷", "Squalane", "스쿠알란", "スクワラン"], "l": 1, "c": 0, "a": 0},
{"i": "butyrospermum-parkii-butter", "n": ["牛油果树果脂（乳木果油）", "Butyrospermum Parkii (Shea) Butter", "시어버터", "シア脂"], "l": 1, "c": 0, "a": 0},
{"i": "simmondsia-chinensis-seed-oil", "n": ["霍霍巴籽油", "Simmondsia Chinensis (Jojoba) Seed Oil", "호호바씨오일", "ホホバ種子油"], "l": 1, "c": 0, "a": 0},
{"i": "argania-spinosa-kernel-oil", "n": ["刺阿甘树仁油", "Argania Spinosa Kernel Oil", "아르간커넬오일", "アルガニアスピノサ核油"], "l": 1, "c": 0, "a": 0},
{"i": "caprylic-capric-triglyceride", "n": ["辛酸/癸酸甘油三酯", "Caprylic/Capric Triglyceride", "카프릴릭/카프릭트라이글리세라이드", "トリ（カプリル酸／カプリン酸）グリセリル"], "l": 1, "c": 0, "a": 0},
{"i": "cetearyl-alcohol", "n": ["鲸蜡硬脂醇", "Cetearyl Alcohol", "세테아릴알코올", "セテアリルアルコール"], "l": 2, "c": 0, "a": 0},
{"i": "cetyl-alcohol", "n": ["鲸蜡醇", "Cetyl Alcohol", "세틸알코올", "セタノール"], "l": 1, "c": 0, "a": 0},
{"i": "stearyl-alcohol", "n": ["硬脂醇", "Stearyl Alcohol", "스테아릴알코올", "ステアリルアルコール"], "l": 1, "c": 0, "a": 0},
{"i": "stearic-acid", "n": ["硬脂酸", "Stearic Acid", "스테아릭애씨드", "ステアリン酸"], "l": 1, "c": 0, "a": 0},
{"i": "palmitic-acid", "n": ["棕榈酸", "Palmitic Acid", "팔미틱애씨드", "パルミチン酸"], "l": 1, "c": 0, "a": 0},
{"i": "glyceryl-stearate", "n": ["甘油硬脂酸酯", "Glyceryl Stearate", "글리세릴스테아레이트", "ステアリン酸グリセリル"], "l": 1, "c": 0, "a": 0},
{"i": "polysorbate-20", "n": ["聚山梨醇酯-20", "Polysorbate 20", "폴리소르베이트20", "ポリソルベート20"], "l": 2, "c": 0, "a": 0},
{"i": "polysorbate-60", "n": ["聚山梨醇酯-60", "Polysorbate 60", "폴리소르베이트60", "ポリソルベート60"], "l": 2, "c": 0, "a": 0},
{"i": "sorbitan-olivate", "n": ["山梨坦橄榄油酸酯", "Sorbitan Olivate", "소르비탄올리베이트", "オレイン酸ソルビタン"], "l": 1, "c": 0, "a": 0},
{"i": "cetearyl-olivate", "n": ["鲸蜡硬脂醇橄榄油酸酯", "Cetearyl Olivate", "세테아릴올리베이트", "セテアリルオリベート"], "l": 1, "c": 0, "a": 0},
{"i": "dimethicone", "n": ["聚二甲基硅氧烷", "Dimethicone", "다이메티콘", "ジメチコン"], "l": 2, "c": 0, "a": 0},
{"i": "cyclopentasiloxane", "n": ["环五聚二甲基硅氧烷", "Cyclopentasiloxane", "사이클로펜타실록세인", "シクロペンタシロキサン"], "l": 3, "c": 0, "a": 0},
{"i": "cyclohexasiloxane", "n": ["环六聚二甲基硅氧烷", "Cyclohexasiloxane", "사이클로헥사실록세인", "シクロヘキサシロキサン"], "l": 2, "c": 0, "a": 0},
{"i": "carbomer", "n": ["卡波姆", "Carbomer", "카보머", "カルボマー"], "l": 1, "c": 0, "a": 0},
{"i": "xanthan-gum", "n": ["黄原胶", "Xanthan Gum", "잔탄검", "キサンタンガム"], "l": 1, "c": 0, "a": 0},
{"i": "cellulose-gum", "n": ["纤维素胶", "Cellulose Gum", "셀룰로오스검", "セルロースガム"], "l": 1, "c": 0, "a": 0},
{"i": "zinc-oxide", "n": ["氧化锌", "Zinc Oxide", "징크옥사이드", "酸化亜鉛"], "l": 2, "c": 0, "a": 0},
{"i": "titanium-dioxide", "n": ["二氧化钛", "Titanium Dioxide", "타이타늄디옥사이드", "酸化チタン"], "l": 2, "c": 0, "a": 0},
{"i": "iron-oxides", "n": ["氧化铁类", "Iron Oxides", "아이언옥사이드", "酸化鉄"], "l": 2, "c": 0, "a": 0},
{"i": "mica", "n": ["云母", "Mica", "마이카", "マイカ"], "l": 1, "c": 0, "a": 0},
{"i": "silica", "n": ["二氧化硅", "Silica", "실리카", "シリカ"], "l": 1, "c": 0, "a": 0},
{"i": "kaolin", "n": ["高岭土", "Kaolin", "카올린", "カオリン"], "l": 1, "c": 0, "a": 0},
{"i": "bentonite", "n": ["膨润土", "Bentonite", "벤토나이트", "ベントナイト"], "l": 1, "c": 0, "a": 0},
{"i": "charcoal-powder", "n": ["炭粉", "Charcoal Powder", "숯가루", "炭"], "l": 1, "c": 0, "a": 0},
{"i": "sodium-laureth-sulfate", "n": ["月桂醇聚醚硫酸酯钠", "Sodium Laureth Sulfate", "소듐라우레스설페이트", "ラウレス硫酸Na"], "l": 3, "c": 0, "a": 0},
{"i": "cocamidopropyl-betaine", "n": ["椰油酰胺丙基甜菜碱", "Cocamidopropyl Betaine", "코카미도프로필베타인", "コカミドプロピルベタイン"], "l": 3, "c": 0, "a": 0},
{"i": "decyl-glucoside", "n": ["癸基葡糖苷", "Decyl Glucoside", "데실글루코사이드", "デシルグルコシド"], "l": 2, "c": 0, "a": 0},
{"i": "coco-glucoside", "n": ["椰油基葡糖苷", "Coco-Glucoside", "코코-글루코사이드", "ココグルコシド"], "l": 2, "c": 0, "a": 0},
{"i": "sodium-cocoyl-isethionate", "n": ["椰油酰羟乙磺酸酯钠", "Sodium Cocoyl Isethionate", "소듐코코일이세티오네이트", "ココイルイセチオン酸Na"], "l": 2, "c": 0, "a": 0},
{"i": "disodium-edta", "n": ["EDTA二钠", "Disodium EDTA", "다이소듐이디티에이", "EDTA-2Na"], "l": 2, "c": 0, "a": 0},
{"i": "citric-acid", "n": ["柠檬酸", "Citric Acid", "시트릭애씨드", "クエン酸"], "l": 2, "c": 0, "a": 0},
{"i": "sodium-citrate", "n": ["柠檬酸钠", "Sodium Citrate", "소듐시트레이트", "クエン酸Na"], "l": 1, "c": 0, "a": 0},
{"i": "sodium-hydroxide", "n": ["氢氧化钠", "Sodium Hydroxide", "소듐하이드록사이드", "水酸化Na"], "l": 3, "c": 0, "a": 0},
{"i": "ethylhexylglycerin", "n": ["乙基己基甘油", "Ethylhexylglycerin", "에틸헥실글리세린", "エチルヘキシルグリセリン"], "l": 2, "c": 0, "a": 0},
{"i": "caprylyl-glycol", "n": ["辛甘醇", "Caprylyl Glycol", "카프릴릴글라이콜", "カプリリルグリコール"], "l": 1, "c": 0, "a": 0},
{"i": "chlorphenesin", "n": ["氯苯甘醚", "Chlorphenesin", "클로페네신", "クロルフェネシン"], "l": 3, "c": 0, "a": 0},
{"i": "sodium-benzoate", "n": ["苯甲酸钠", "Sodium Benzoate", "소듐벤조에이트", "安息香酸Na"], "l": 3, "c": 0, "a": 0},
{"i": "potassium-sorbate", "n": ["山梨酸钾", "Potassium Sorbate", "포타슘소르베이트", "ソルビン酸K"], "l": 2, "c": 0, "a": 0},
{"i": "octocrylene", "n": ["奥克立林", "Octocrylene", "옥토크릴렌", "オクトクリレン"], "l": 4, "c": 0, "a": 0},
{"i": "butyl-methoxydibenzoylmethane", "n": ["丁基甲氧基二苯甲酰基甲烷（阿伏苯宗）", "Butyl Methoxydibenzoylmethane", "부틸메톡시다이벤조일메테인", "t-ブチルメトキシジベンゾイルメタン"], "l": 3, "c": 0, "a": 0},
{"i": "bemotrizinol", "n": ["双-乙基己氧苯酚甲氧苯基三嗪", "Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine", "비스-에틸헥실옥시페놀메톡시페닐트라이아진", "ビスエチルヘキシロキシフェノールメトキシフェニルトリアジン"], "l": 2, "c": 0, "a": 0},
{"i": "ethylhexyl-triazone", "n": ["乙基己基三嗪酮", "Ethylhexyl Triazone", "에틸헥실트라이아존", "エチルヘキシルトリアゾン"], "l": 2, "c": 0, "a": 0},
{"i": "drometrizole-trisiloxane", "n": ["甲酚曲唑三硅氧烷", "Drometrizole Trisiloxane", "드로메트리졸트리실록세인", "ドロメトリゾールトリシロキサン"], "l": 2, "c": 0, "a": 0},
{"i": "menthol", "n": ["薄荷醇", "Menthol", "멘톨", "メントール"], "l": 3, "c": 0, "a": 0},
{"i": "camphor", "n": ["樟脑", "Camphor", "캄퍼", "カンフル"], "l": 4, "c": 0, "a": 0},
{"i": "melaleuca-alternifolia-leaf-oil", "n": ["互生叶白千层叶油（茶树油）", "Melaleuca Alternifolia (Tea Tree) Leaf Oil", "티트리잎오일", "ティーツリー葉油"], "l": 4, "c": 0, "a": 0},
{"i": "rosmarinus-officinalis-leaf-extract", "n": ["迷迭香叶提取物", "Rosmarinus Officinalis (Rosemary) Leaf Extract", "로즈마리잎추출물", "ローズマリー葉エキス"], "l": 1, "c": 0, "a": 0},
{"i": "methylparaben", "n": ["羟苯甲酯", "Methylparaben", "메틸파라벤", "メチルパラベン"], "l": 5, "c": 1, "a": 0},
{"i": "propylparaben", "n": ["羟苯丙酯", "Propylparaben", "프로필파라벤", "プロピルパラベン"], "l": 6, "c": 1, "a": 0},
{"i": "butylparaben", "n": ["羟苯丁酯", "Butylparaben", "부틸파라벤", "ブチルパラベン"], "l": 7, "c": 1, "a": 0},
{"i": "phenoxyethanol", "n": ["苯氧乙醇", "Phenoxyethanol", "페녹시에탄올", "フェノキシエタノール"], "l": 4, "c": 1, "a": 0},
{"i": "triethanolamine", "n": ["三乙醇胺", "Triethanolamine", "트라이에탄올아민", "トリエタノールアミン"], "l": 5, "c": 1, "a": 0},
{"i": "peg-40-hydrogenated-castor-oil", "n": ["PEG-40氢化蓖麻油", "PEG-40 Hydrogenated Castor Oil", "피이지-40하이드로제네이티드캐스터오일", "PEG-40水添ヒマシ油"], "l": 3, "c": 1, "a": 0},
{"i": "mineral-oil", "n": ["矿油", "Mineral Oil", "미네랄오일", "ミネラルオイル"], "l": 3, "c": 1, "a": 0},
{"i": "parfum", "n": ["香精", "Parfum (Fragrance)", "향료", "香料"], "l": 6, "c": 1, "a": 0},
{"i": "benzophenone-3", "n": ["二苯酮-3", "Benzophenone-3 (Oxybenzone)", "벤조페논-3", "ベンゾフェノン-3"], "l": 8, "c": 1, "a": 0},
{"i": "ethylhexyl-methoxycinnamate", "n": ["甲氧基肉桂酸乙基己酯", "Ethylhexyl Methoxycinnamate", "에틸헥실메톡시신나메이트", "メトキシケイヒ酸エチルヘキシル"], "l": 6, "c": 1, "a": 0},
{"i": "homosalate", "n": ["胡莫柳酯", "Homosalate", "호모살레이트", "ホモサレート"], "l": 7, "c": 1, "a": 0},
{"i": "triclosan", "n": ["三氯生", "Triclosan", "트라이클로산", "トリクロサン"], "l": 8, "c": 1, "a": 0},
{"i": "bha", "n": ["丁羟茴醚", "BHA (Butylated Hydroxyanisole)", "비에이치에이", "BHA"], "l": 7, "c": 1, "a": 0},
{"i": "dmdm-hydantoin", "n": ["DMDM乙内酰脲", "DMDM Hydantoin", "디엠디엠하이단토인", "DMDMヒダントイン"], "l": 8, "c": 1, "a": 0},
{"i": "imidazolidinyl-urea", "n": ["咪唑烷基脲", "Imidazolidinyl Urea", "이미다졸리디닐유레아", "イミダゾリジニル尿素"], "l": 7, "c": 1, "a": 0},
{"i": "sodium-lauryl-sulfate", "n": ["月桂醇硫酸酯钠", "Sodium Lauryl Sulfate", "소듐라우릴설페이트", "ラウリル硫酸Na"], "l": 5, "c": 1, "a": 0},
{"i": "alcohol-denat", "n": ["变性乙醇", "Alcohol Denat.", "변성알코올", "変性アルコール"], "l": 5, "c": 1, "a": 0},
{"i": "ci-19140", "n": ["CI 19140（柠檬黄）", "CI 19140 (Tartrazine)", "황색4호", "黄色4号"], "l": 5, "c": 1, "a": 0},
{"i": "talc", "n": ["滑石粉", "Talc", "탈크", "タルク"], "l": 5, "c": 1, "a": 0},
{"i": "retinyl-palmitate", "n": ["视黄醇棕榈酸酯", "Retinyl Palmitate", "레티닐팔미테이트", "パルミチン酸レチノール"], "l": 6, "c": 1, "a": 0},
{"i": "limonene", "n": ["柠檬烯", "Limonene", "리모넨", "リモネン"], "l": 5, "c": 0, "a": 1},
{"i": "linalool", "n": ["芳樟醇", "Linalool", "리날룰", "リナロール"], "l": 5, "c": 0, "a": 1},
{"i": "citral", "n": ["柠檬醛", "Citral", "시트랄", "シトラール"], "l": 6, "c": 0, "a": 1},
{"i": "geraniol", "n": ["香叶醇", "Geraniol", "제라니올", "ゲラニオール"], "l": 6, "c": 0, "a": 1},
{"i": "citronellol", "n": ["香茅醇", "Citronellol", "시트로넬롤", "シトロネロール"], "l": 5, "c": 0, "a": 1},
{"i": "eugenol", "n": ["丁香酚", "Eugenol", "유제놀", "オイゲノール"], "l": 6, "c": 0, "a": 1},
{"i": "coumarin", "n": ["香豆素", "Coumarin", "쿠마린", "クマリン"], "l": 6, "c": 0, "a": 1},
{"i": "benzyl-alcohol", "n": ["苯甲醇", "Benzyl Alcohol", "벤질알코올", "ベンジルアルコール"], "l": 5, "c": 0, "a": 1},
{"i": "benzyl-benzoate", "n": ["苯甲酸苄酯", "Benzyl Benzoate", "벤질벤조에이트", "安息香酸ベンジル"], "l": 5, "c": 0, "a": 1},
{"i": "benzyl-salicylate", "n": ["水杨酸苄酯", "Benzyl Salicylate", "벤질살리실레이트", "サリチル酸ベンジル"], "l": 6, "c": 0, "a": 1},
{"i": "cinnamal", "n": ["肉桂醛", "Cinnamal", "신나말", "シンナマル"], "l": 7, "c": 0, "a": 1},
{"i": "cinnamyl-alcohol", "n": ["肉桂醇", "Cinnamyl Alcohol", "신나밀알코올", "ケイ皮アルコール"], "l": 6, "c": 0, "a": 1},
{"i": "farnesol", "n": ["金合欢醇", "Farnesol", "파네솔", "ファルネソール"], "l": 5, "c": 0, "a": 1},
{"i": "hexyl-cinnamal", "n": ["己基肉桂醛", "Hexyl Cinnamal", "헥실신나말", "ヘキシルシンナマル"], "l": 5, "c": 0, "a": 1},
{"i": "hydroxycitronellal", "n": ["羟基香茅醛", "Hydroxycitronellal", "하이드록시시트로넬알", "ヒドロキシシトロネラール"], "l": 6, "c": 0, "a": 1},
{"i": "isoeugenol", "n": ["异丁香酚", "Isoeugenol", "아이소유제놀", "イソオイゲノール"], "l": 7, "c": 0, "a": 1},
{"i": "amyl-cinnamal", "n": ["戊基肉桂醛", "Amyl Cinnamal", "아밀신나말", "アミルシンナマル"], "l": 6, "c": 0, "a": 1},
{"i": "anise-alcohol", "n": ["茴香醇", "Anise Alcohol", "아니스알코올", "アニスアルコール"], "l": 5, "c": 0, "a": 1},
{"i": "benzyl-cinnamate", "n": ["肉桂酸苄酯", "Benzyl Cinnamate", "벤질신나메이트", "ケイ皮酸ベンジル"], "l": 5, "c": 0, "a": 1},
{"i": "butylphenyl-methylpropional", "n": ["丁苯基甲基丙醛（铃兰醛）", "Butylphenyl Methylpropional", "부틸페닐메틸프로피오날", "ブチルフェニルメチルプロピオナール"], "l": 9, "c": 0, "a": 1},
{"i": "alpha-isomethyl-ionone", "n": ["α-异甲基紫罗兰酮", "Alpha-Isomethyl Ionone", "알파-아이소메틸아이오논", "α-イソメチルイオノン"], "l": 5, "c": 0, "a": 1},
{"i": "evernia-prunastri-extract", "n": ["橡苔提取物", "Evernia Prunastri (Oakmoss) Extract", "참나무이끼추출물", "オークモスエキス"], "l": 7, "c": 0, "a": 1},
{"i": "evernia-furfuracea-extract", "n": ["树苔提取物", "Evernia Furfuracea (Treemoss) Extract", "나무이끼추출물", "ツリーモスエキス"], "l": 7, "c": 0, "a": 1},
{"i": "methyl-2-octynoate", "n": ["2-辛炔酸甲酯", "Methyl 2-Octynoate", "메틸2-옥티노에이트", "2-オクチン酸メチル"], "l": 7, "c": 0, "a": 1},
{"i": "amylcinnamyl-alcohol", "n": ["戊基肉桂醇", "Amylcinnamyl Alcohol", "아밀신나밀알코올", "アミルシンナミルアルコール"], "l": 5, "c": 0, "a": 1}
];
var BYID={};DICT.forEach(function(x){BYID[x.i]=x;});
var INGMAP={ha:"hyaluronic-acid",ceramide:"ceramide-np",niacinamide:"niacinamide",centella:"centella-asiatica-extract",panthenol:"panthenol",squalane:"squalane",propolis:"propolis-extract",vitc:"ascorbic-acid",retinol:"retinol",collagen:"hydrolyzed-collagen",snail:"snail-secretion-filtrate",heartleaf:"houttuynia-cordata-extract",teatree:"melaleuca-alternifolia-leaf-oil",aha:"glycolic-acid",bha:"salicylic-acid",arganoil:"argania-spinosa-kernel-oil",shea:"butyrospermum-parkii-butter",greentea:"camellia-sinensis-leaf-extract",licorice:"dipotassium-glycyrrhizate",arbutin:"arbutin",glutathione:"glutathione",ferulic:"ferulic-acid",caffeine:"caffeine",zinc:"zinc-pca",clay:"kaolin",cholesterol:"cholesterol",menthol:"menthol",glycerin:"glycerin",peptide:"copper-tripeptide-1",spf:"ethylhexyl-methoxycinnamate"};
var TX={
 ingTitle:["成分风险分级","Ingredient risk levels","성분 위험 등급","成分リスク等級"],
 caution:["注意","Caution","주의","注意"],allergen:["过敏原","Allergen","알레르기","アレルゲン"],
 undet:["未定","Undetermined","미정","未定"],low:["低","Low","낮음","低"],mid:["中","Moderate","보통","中"],high:["高","High","높음","高"],
 inc:["含成分","Contains","포함 성분","含む成分"],exc:["排除成分","Excludes","제외 성분","除く成分"],
 excCaution:["排除注意成分20","Exclude caution 20","주의 성분 20 제외","注意成分20を除く"],
 excAllergen:["排除过敏原25","Exclude allergens 25","알레르기 성분 25 제외","アレルゲン25を除く"],
 reset:["重置","Reset","초기화","リセット"],notListed:["成分未收录","No ingredient data","성분 미등록","成分未収録"],
 all:["全部","All","전체","すべて"],skin:["肤质","Skin type","피부 타입","肌タイプ"],age:["年龄段","Age","연령대","年代"],gender:["性别","Gender","성별","性別"],
 dry:["干性","Dry","건성","乾燥肌"],oily:["油性","Oily","지성","脂性肌"],combo:["混合性","Combination","복합성","混合肌"],sensitive:["敏感性","Sensitive","민감성","敏感肌"],
 female:["女","Women","여성","女性"],male:["男","Men","남성","男性"],
 sampleFew:["样本不足","Not enough reviews","표본 부족","サンプル不足"],noRevRank:["暂无评价排行","No review ranking yet","아직 리뷰 랭킹 없음","レビューランキングなし"],
 pros:["优点","Pros","장점","良い点"],cons:["缺点","Cons","단점","気になる点"],tips:["使用技巧","Tips","사용 팁","使い方のコツ"],
 source:["来源","Source","출처","入手先"],selfBuy:["自购","Self-purchased","내돈내산","自腹購入"],provided:["产品提供","Product provided","제품 제공","製品提供"],
 guardian:["监护人","Guardian","보호자","保護者"],
 invTitle:["邀请好友","Invite friends","친구 초대","友だち招待"],invMyCode:["我的邀请码","My invite code","내 초대 코드","私の招待コード"],
 invCopy:["复制链接","Copy link","링크 복사","リンクをコピー"],invCopied:["链接已复制","Link copied","링크가 복사됐어요","リンクをコピーしました"],
 invShare:["分享","Share","공유하기","シェア"],invPoints:["可用积分","Points balance","보유 포인트","保有ポイント"],
 invPending:["待确认积分","Pending points","확인 중 포인트","確認中ポイント"],invDone:["已邀请","Joined","초대 완료","招待完了"],
 invRank:["邀请排行榜","Invite leaderboard","초대 랭킹","招待ランキング"],inv30:["近30天","Last 30 days","최근 30일","直近30日"],invAll:["全部","All time","전체","全期間"],
 invCodePh:["邀请码（选填）","Invite code (optional)","초대 코드 (선택)","招待コード（任意）"],
 invLogin:["登录后可用","Log in to continue","로그인 후 이용할 수 있어요","ログイン後に利用できます"],
 invRetry:["重试","Retry","다시 시도","再試行"],invRule:["好友注册并完善资料，72小时确认后我得100积分、好友得50积分","Friend joins + completes profile: after 72h you get 100 points, they get 50","친구가 가입하고 프로필을 완성하면 72시간 확인 후 나는 100포인트, 친구는 50포인트","友だちが登録してプロフィールを完成すると、72時間確認後に私が100ポイント、友だちが50ポイント"],
 milestone:["邀请里程碑","Milestones","초대 마일스톤","招待マイルストーン"],people:["人","people","명","人"],days:["天会员","premium days","일 회원","日会員"],
 proTitle:["专业人士入驻","Professional onboarding","전문가 입점","専門家登録"],proApply:["提交入驻申请","Submit application","입점 신청","登録申請"],
 proCat:["类别","Category","분야","カテゴリ"],proName:["姓名","Name","이름","氏名"],proOrg:["机构","Organization","소속","所属"],
 proLicense:["资质证号","License no.","자격 번호","資格番号"],proContact:["联系方式","Contact","연락처","連絡先"],
 proStatus:["审核中","Under review","심사 중","審査中"],proSoon:["专业人士招募中","Recruiting professionals","전문가 모집 중","専門家募集中"],
 derm:["皮肤科医生","Dermatologist","피부과 의사","皮膚科医"],pharm:["药师","Pharmacist","약사","薬剤師"],
 formulator:["配方师","Formulator","처방 전문가","処方専門家"],mua:["化妆师","Makeup artist","메이크업 아티스트","メイクアップアーティスト"],
 esthe:["美容师","Esthetician","피부관리사","エステティシャン"],baby:["母婴护理师","Maternal & baby care","산모·신생아 관리사","母子ケア専門家"],
 medNote:["护肤咨询不替代医疗诊断","Skincare advice is not a medical diagnosis","피부 상담은 의료 진단을 대신하지 않아요","スキンケア相談は医療診断の代わりになりません"],
 community:["社区","Community","커뮤니티","コミュニティ"],swatch:["试色广场","Swatches","발색 광장","スウォッチ"],
 emptyBottle:["空瓶记","Empties","공병 기록","使い切り記録"],checkin:["护肤打卡","Skincare check-in","피부 체크인","スキンケア記録"],
 soon:["即将开放","Coming soon","곧 오픈","近日公開"],
 forgot:["找回密码","Forgot password","비밀번호 찾기","パスワード再設定"],delAcc:["注销账号","Delete account","회원 탈퇴","退会"],
 exportData:["导出我的数据","Export my data","내 데이터 내보내기","データエクスポート"],
 birthYear:["出生年份","Birth year","출생 연도","生年"],guardianOk:["监护人同意","Guardian consent","보호자 동의","保護者の同意"],
 age14:["14岁以下需监护人同意","Under 14 needs guardian consent","14세 미만은 보호자 동의 필요","14歳未満は保護者の同意が必要"],
 verifyMail:["验证邮箱","Verify email","이메일 인증","メール認証"],block:["拉黑","Block","차단","ブロック"],report:["举报","Report","신고","報告"],
 sent:["已提交","Submitted","제출됐어요","送信しました"],fail:["操作失败，请重试","Failed, please retry","실패했어요. 다시 시도해 주세요","失敗しました。再試行してください"]
};
function tx(k){var v=TX[k];return v?v[li()]||v[0]:k;}
function lvlColor(l){return l==null?"#9AA0A6":l<=2?"#2E9E5B":l<=6?"#E3B505":"#D64545";}
function lvlLabel(l){return l==null?tx("undet"):l<=2?tx("low"):l<=6?tx("mid"):tx("high");}
function prodIngIds(p){return (p.ing||[]).map(function(k){return INGMAP[k]||null;});}
function ingPanel(p){
 var rows=(p.ing||[]).map(function(k){
  var id=INGMAP[k],d=id?BYID[id]:null;
  var name=d?d.n[li()]:L(ING,k),lvl=d?d.l:null;
  return {name:name,lvl:lvl,c:d?d.c:0,a:d?d.a:0};
 }).sort(function(x,y){return (y.lvl||0)-(x.lvl||0);});
 if(!rows.length)return "";
 return '<div class="panel"><h3>'+esc(tx("ingTitle"))+'</h3><div class="yx-ing-list">'
  +rows.map(function(r){
   return '<div class="yx-ing-row"><span class="yx-dot" style="background:'+lvlColor(r.lvl)+'"></span>'
    +'<span class="yx-ing-name">'+esc(r.name)+'</span>'
    +'<span class="yx-ing-lvl">'+(r.lvl==null?esc(tx("undet")):r.lvl+" · "+esc(lvlLabel(r.lvl)))+'</span>'
    +(r.c?'<span class="tag">'+esc(tx("caution"))+'</span>':"")
    +(r.a?'<span class="tag">'+esc(tx("allergen"))+'</span>':"")+'</div>';}).join("")
  +'</div></div>';
}
var _vp1=viewProduct;
viewProduct=function(){
 var html=_vp1(),p=PRODUCTS[state.productId];if(!p)return html;
 var panel=ingPanel(p);if(!panel)return html;
 var ix=html.indexOf('<div class="panel rev-panel"');
 if(ix>0)return html.slice(0,ix)+panel+html.slice(ix);
 var ix2=html.lastIndexOf("<section>");
 return ix2>0?html.slice(0,ix2)+panel+html.slice(ix2):html+panel;
};
/* ---- 成分含/排除搜索（产品页+搜索页） ---- */
var INGSEL={inc:[],exc:[],excC:false,excA:false};
var POPULAR=["niacinamide","hyaluronic-acid","ceramide-np","retinol","salicylic-acid","ascorbic-acid","centella-asiatica-extract","panthenol","parfum","alcohol-denat"];
function ingFilterActive(){return INGSEL.inc.length||INGSEL.exc.length||INGSEL.excC||INGSEL.excA;}
function ingMatch(p){
 var ids=prodIngIds(p).filter(Boolean);
 if(!ids.length)return false;
 for(var i=0;i<INGSEL.inc.length;i++)if(ids.indexOf(INGSEL.inc[i])<0)return false;
 for(var j=0;j<INGSEL.exc.length;j++)if(ids.indexOf(INGSEL.exc[j])>=0)return false;
 if(INGSEL.excC&&ids.some(function(id){return BYID[id]&&BYID[id].c;}))return false;
 if(INGSEL.excA&&ids.some(function(id){return BYID[id]&&BYID[id].a;}))return false;
 return true;
}
function ingBar(){
 function chips(kind){
  return POPULAR.map(function(id){
   var on=INGSEL[kind].indexOf(id)>=0,d=BYID[id];
   return '<button class="chip'+(on?" on":"")+'" data-action="yx-ing" data-kind="'+kind+'" data-id="'+id+'">'
    +'<span class="yx-dot sm" style="background:'+lvlColor(d?d.l:null)+'"></span>'+esc(d?d.n[li()]:id)+'</button>';}).join("");
 }
 return '<div class="panel yx-ingbar"><div class="yx-ingbar-row"><b>'+esc(tx("inc"))+'</b><div class="chips">'+chips("inc")+'</div></div>'
  +'<div class="yx-ingbar-row"><b>'+esc(tx("exc"))+'</b><div class="chips">'+chips("exc")
  +'<button class="chip'+(INGSEL.excC?" on":"")+'" data-action="yx-ing-flag" data-id="excC">'+esc(tx("excCaution"))+'</button>'
  +'<button class="chip'+(INGSEL.excA?" on":"")+'" data-action="yx-ing-flag" data-id="excA">'+esc(tx("excAllergen"))+'</button>'
  +(ingFilterActive()?'<button class="chip" data-action="yx-ing-reset">'+esc(tx("reset"))+'</button>':"")
  +'</div></div></div>';
}
function ingFilteredHtml(baseList){
 var matched=baseList.filter(ingMatch);
 var noData=baseList.filter(function(p){return !prodIngIds(p).filter(Boolean).length;}).length;
 return '<p class="note">'+matched.length+" · "+esc(tx("notListed"))+" "+noData+'</p>'
  +(matched.length?'<div class="grid">'+matched.slice(0,60).map(function(p){return productCard(p);}).join("")+'</div>':emptyState());
}
var _vprods=viewProducts;
viewProducts=function(){
 if(!ingFilterActive())return _vprods().replace("</h1>","</h1>"+ingBar());
 var list=PRODUCTS.filter(function(p){
  return (state.fCountry==="ALL"||p.brand.country===state.fCountry)
   &&(state.fCat==="ALL"||p.cat===state.fCat);});
 return '<h1 class="page-title">'+esc(t("productsTitle"))+'</h1>'+ingBar()+ingFilteredHtml(sortedProducts(list));
};
var _vsearch=viewSearch;
viewSearch=function(){
 var html=_vsearch();
 if(!ingFilterActive())return html.replace("</h1>","</h1>"+ingBar());
 var q=(state.query||"").toLowerCase();
 var base=PRODUCTS.filter(function(p){
  if(!q)return true;
  var hay=(p.brand.zh+" "+p.brand.en+" "+p.nameZh+" "+p.nameOrig).toLowerCase();
  return hay.indexOf(q)>=0;});
 return '<h1 class="page-title">'+esc(t("searchResults"))+'</h1>'+ingBar()+ingFilteredHtml(sortedProducts(base));
};
/* ---- 排行肤质/年龄/性别筛选（真实评价聚合，无评价不编） ---- */
var RANKF={skin:"",age:"",gender:""};
function rankFilterBar(){
 function group(label,key,opts){
  return '<div class="yx-ingbar-row"><b>'+esc(label)+'</b><div class="chips">'
   +'<button class="chip'+(!RANKF[key]?" on":"")+'" data-action="yx-rankf" data-kind="'+key+'" data-id="">'+esc(tx("all"))+'</button>'
   +opts.map(function(o){return '<button class="chip'+(RANKF[key]===o[0]?" on":"")+'" data-action="yx-rankf" data-kind="'+key+'" data-id="'+o[0]+'">'+esc(tx(o[1]))+'</button>';}).join("")
   +'</div></div>';
 }
 return '<div class="panel yx-ingbar">'
  +group(tx("skin"),"skin",[["dry","dry"],["oily","oily"],["combo","combo"],["sensitive","sensitive"]])
  +group(tx("age"),"age",[["10","10"],["20","20"],["30","30"],["40","40"]]).replace(/>(10|20|30|40)</g,function(m,n){return ">"+n+(state.lang==="en"?"s":state.lang==="ko"?"대":state.lang==="ja"?"代":"代")+"<";})
  +group(tx("gender"),"gender",[["female","female"],["male","male"]])
  +'</div>';
}
function rankFilteredHtml(){
 var agg={};
 Object.keys(REVIEWS||{}).forEach(function(key){
  if(key[0]!=="p")return;
  var pid=+key.slice(1);
  (REVIEWS[key]||[]).forEach(function(r){
   if(RANKF.skin&&r.skin!==RANKF.skin)return;
   if(RANKF.age&&String(r.ageBand||"").indexOf(RANKF.age)!==0)return;
   if(RANKF.gender&&r.gender!==RANKF.gender)return;
   if(!agg[pid])agg[pid]={n:0,sum:0};
   agg[pid].n++;agg[pid].sum+=r.stars;});
 });
 var rows=Object.keys(agg).map(function(pid){
  var a=agg[pid],p=PRODUCTS[+pid];if(!p)return null;
  var score=(a.sum+5*3.8)/(a.n+5);
  return {p:p,n:a.n,avg:a.sum/a.n,score:score};
 }).filter(Boolean).sort(function(x,y){return y.score-x.score;}).slice(0,20);
 if(!rows.length)return '<div class="empty"><div class="big">'+esc(tx("noRevRank"))+'</div></div>';
 return '<div class="rank-list">'+rows.map(function(r,i){
  return '<div class="yx-rank-row">'+rankRow(r.p,i)
   +'<span class="note">'+r.avg.toFixed(1)+" · "+r.n+(r.n<3?" · "+esc(tx("sampleFew")):"")+'</span></div>';}).join("")+'</div>';
}
var _vrank=viewRank;
viewRank=function(){
 var html=_vrank();
 html=html.replace("</h1>","</h1>"+rankFilterBar());
 if(RANKF.skin||RANKF.age||RANKF.gender){
  var ix=html.indexOf('<div class="rank-list"');
  var ix2=html.indexOf('<div class="panel"><h3>'+esc(t("rankMethod")));
  if(ix>0&&ix2>ix)html=html.slice(0,ix)+rankFilteredHtml()+html.slice(ix2);
 }
 return html;
};
/* ---- 评价优缺点模板 ---- */
var _revPanel=reviewPanel;
reviewPanel=function(key,editorScore){
 var html=_revPanel(key,editorScore);
 var isKids=state.view==="kids"||state.view==="youth";
 var extra='<div class="rev-form-grid">'
  +'<input id="yx-rev-pros-'+key+'" maxlength="200" placeholder="'+esc(tx("pros"))+'">'
  +'<input id="yx-rev-cons-'+key+'" maxlength="200" placeholder="'+esc(tx("cons"))+'">'
  +'<input id="yx-rev-tips-'+key+'" maxlength="200" placeholder="'+esc(tx("tips"))+'">'
  +(isKids?'<span class="tag gold">'+esc(tx("guardian"))+'</span>'
   :'<select id="yx-rev-age-'+key+'"><option value="">'+esc(tx("age"))+'</option>'
    +["10","20","30","40"].map(function(a){return '<option value="'+a+'">'+a+(state.lang==="en"?"s":state.lang==="ko"?"대":state.lang==="ja"?"代":"代")+'</option>';}).join("")+'</select>'
    +'<select id="yx-rev-gender-'+key+'"><option value="">'+esc(tx("gender"))+'</option>'
    +'<option value="female">'+esc(tx("female"))+'</option><option value="male">'+esc(tx("male"))+'</option></select>')
  +'<select id="yx-rev-source-'+key+'"><option value="">'+esc(tx("source"))+'</option>'
  +'<option value="self">'+esc(tx("selfBuy"))+'</option><option value="provided">'+esc(tx("provided"))+'</option></select>'
  +'</div>';
 html=html.replace('<button class="buy-btn rev-submit"',extra+'<button class="buy-btn rev-submit"');
 /* 列表渲染优缺点 */
 (REVIEWS[key]||[]).forEach(function(r){
  if(r.pros||r.cons||r.tips||r.source){
   var add='<div class="yx-rev-extra">'
    +(r.pros?'<p><b>'+esc(tx("pros"))+'</b> '+esc(r.pros)+'</p>':"")
    +(r.cons?'<p><b>'+esc(tx("cons"))+'</b> '+esc(r.cons)+'</p>':"")
    +(r.tips?'<p><b>'+esc(tx("tips"))+'</b> '+esc(r.tips)+'</p>':"")
    +(r.source?'<span class="tag">'+esc(tx(r.source==="provided"?"provided":"selfBuy"))+'</span>':"")
    +(r.ageBand?'<span class="tag">'+esc(String(r.ageBand))+'</span>':"")
    +(r.gender?'<span class="tag">'+esc(tx(r.gender))+'</span>':"")
    +'</div>';
   var anchor='<div class="rev-acts">';
   var pos=html.indexOf(anchor);
   if(pos>0)html=html.slice(0,pos)+add+html.slice(pos);
  }
 });
 return html;
};
document.addEventListener("click",function(ev){
 var el=ev.target.closest&&ev.target.closest('[data-action="x-rev-submit"]');
 if(!el)return;
 var key=el.getAttribute("data-key");
 function val(id){var e=document.getElementById(id);return e?e.value.trim():"";}
 var extra={pros:val("yx-rev-pros-"+key),cons:val("yx-rev-cons-"+key),tips:val("yx-rev-tips-"+key),
  ageBand:val("yx-rev-age-"+key),gender:val("yx-rev-gender-"+key),source:val("yx-rev-source-"+key),
  guardian:(state.view==="kids"||state.view==="youth")?1:0};
 setTimeout(function(){
  var list=REVIEWS[key]||[];
  if(list.length&&list[0].mine){Object.assign(list[0],extra);saveReviews();render(true);}
 },80);
},true);
/* ---- 账号安全前端 + 邀请码/年龄门槛 ---- */
function isChildAccount(){try{return localStorage.getItem("yanxuan-child")==="1";}catch(e){return false;}}
var _accPanel=accountPanelHtml;
accountPanelHtml=function(){
 var html=_accPanel(),u=accountUser();
 if(!u){
  var extra='<div class="rev-form-grid" style="margin-top:10px">'
   +'<input id="acc-invite" maxlength="12" placeholder="'+esc(tx("invCodePh"))+'" value="'+esc((function(){try{return (JSON.parse(localStorage.getItem("yanxuan-invite-code")||"{}").code)||"";}catch(e){return "";}})())+'">'
   +'<input id="acc-birth" type="number" min="1930" max="2026" placeholder="'+esc(tx("birthYear"))+'">'
   +'<label class="yx-check"><input type="checkbox" id="acc-guardian"> '+esc(tx("guardianOk"))+'</label>'
   +'<span class="note">'+esc(tx("age14"))+'</span></div>'
   +'<div class="btn-row" style="margin-top:10px"><button class="chip" data-action="yx-forgot">'+esc(tx("forgot"))+'</button>'
   +'<button class="chip" data-action="yx-verify-mail">'+esc(tx("verifyMail"))+'</button></div>';
  html=html.replace("</div>';",extra+"</div>';");
  var ix=html.lastIndexOf("</div>");
  html=html.slice(0,ix)+extra+html.slice(ix);
 }else{
  var extra2='<div class="btn-row" style="margin-top:14px">'
   +'<button class="chip" data-action="yx-export">'+esc(tx("exportData"))+'</button>'
   +'<button class="chip" data-action="yx-del-acc">'+esc(tx("delAcc"))+'</button></div>';
  var ix2=html.lastIndexOf("</div>");
  html=html.slice(0,ix2)+extra2+html.slice(ix2);
 }
 return html;
};
var _accSubmit=accSubmit;
accSubmit=function(kind){
 if(kind==="register"){
  var birth=+((document.getElementById("acc-birth")||{}).value||0);
  var age=birth?new Date().getFullYear()-birth:null;
  var guardian=(document.getElementById("acc-guardian")||{}).checked;
  if(age!==null&&age<14&&!guardian){toast(tx("age14"));return;}
  try{localStorage.setItem("yanxuan-child",age!==null&&age<16?"1":"0");}catch(e){}
 }
 var email=(document.getElementById("acc-email")||{}).value||"";
 var pw=(document.getElementById("acc-pw")||{}).value||"";
 var nick=(document.getElementById("acc-nick")||{}).value||"";
 if(email.indexOf("@")<1||pw.length<8){toast(t11("accFill"));return;}
 var inviteCode=((document.getElementById("acc-invite")||{}).value||"").trim().toUpperCase();
 var birth2=+((document.getElementById("acc-birth")||{}).value||0)||null;
 fetch(ACCOUNT_API+"/api/"+kind,{method:"POST",headers:{"Content-Type":"application/json"},
  body:JSON.stringify({email:email,password:pw,nick:nick,inviteCode:inviteCode||undefined,
   birthYear:birth2||undefined,guardianConsent:!!(document.getElementById("acc-guardian")||{}).checked})})
 .then(function(r){return r.json();}).then(function(d){
   if(!d||!d.token){toast((d&&d.error)||t11("accFail"));return;}
   localStorage.setItem("yanxuan-account",JSON.stringify({token:d.token,email:email,
    id:(d.user&&d.user.id)||"",nick:(d.user&&d.user.nick)||nick}));
   try{localStorage.removeItem("yanxuan-invite-code");}catch(e){}
   CLOUD={friends:[],withId:"",withNick:"",messages:[]};
   if(typeof render==="function")render(true);})
 .catch(function(){toast(t11("accFail"));});
};
/* 儿童账号关私信好友 */
var _vSocial=viewSocial;
viewSocial=function(){
 if(isChildAccount()){
  return '<h1 class="page-title">'+esc(t9("socialTitle"))+'</h1>'+accountPanelHtml();
 }
 return _vSocial()+entryPanel();
};
function entryPanel(){
 return '<div class="panel"><div class="btn-row">'
  +'<button class="buy-btn" data-action="yx-nav" data-id="invite">'+esc(tx("invTitle"))+'</button>'
  +'<button class="big-fav" data-action="yx-nav" data-id="pro">'+esc(tx("proTitle"))+'</button>'
  +'<button class="big-fav" data-action="yx-nav" data-id="community">'+esc(tx("community"))+'</button>'
  +'</div></div>';
}
var _vMember=viewMember;
viewMember=function(){return _vMember()+entryPanel();};
/* ---- 邀请页 ---- */
var INV={data:null,board:null,period:"30d",err:false};
function loadInvite(){
 INV.err=false;
 accFetch("/api/invite/me").then(function(d){INV.data=d;render(true);}).catch(function(){INV.err=true;render(true);});
 accFetch("/api/invite/leaderboard?period="+INV.period).then(function(d){INV.board=d;render(true);}).catch(function(){});
}
function viewInvite(){
 var u=accountUser();
 if(!u)return '<h1 class="page-title">'+esc(tx("invTitle"))+'</h1><div class="panel"><p class="note">'+esc(tx("invLogin"))+'</p>'
  +'<div class="btn-row"><button class="buy-btn" data-action="yx-nav" data-id="social">'+esc(tx("invJoinBtn")||tx("invTitle"))+'</button></div></div>'+accountPanelHtml();
 if(!INV.data&&!INV.err)setTimeout(loadInvite,0);
 var d=INV.data;
 var head='<h1 class="page-title">'+esc(tx("invTitle"))+'</h1>';
 if(INV.err)return head+'<div class="panel"><p class="note">'+esc(tx("fail"))+'</p><button class="buy-btn" data-action="yx-inv-retry">'+esc(tx("invRetry"))+'</button></div>';
 if(!d)return head+'<div class="panel"><p class="note">…</p></div>';
 var link=d.link||("https://meizhuang-luoxia.pages.dev/?lang="+state.lang+"&invite="+d.code);
 var miles=((d.rules&&d.rules.milestones)||[]).map(function(m){
  var need=m.need||m[0],days=m.premiumDays||m[1];
  var done=(d.counts&&d.counts.confirmed||0)>=need;
  return '<div class="yx-mile'+(done?" done":"")+'"><b>'+need+" "+esc(tx("people"))+'</b><span>'+days+" "+esc(tx("days"))+'</span></div>';}).join("");
 var board=INV.board&&INV.board.top?INV.board.top.map(function(r){
  return '<div class="yx-board-row"><span>'+r.rank+'</span><b>'+esc(r.nickMasked)+'</b><span>'+r.confirmed+" "+esc(tx("people"))+'</span></div>';}).join(""):"";
 return head
  +'<div class="panel"><h3>'+esc(tx("invMyCode"))+'</h3><div class="yx-inv-code">'+esc(d.code||"")+'</div>'
  +'<p class="note" style="word-break:break-all">'+esc(link)+'</p>'
  +'<div class="btn-row"><button class="buy-btn" data-action="yx-inv-copy" data-id="'+esc(link)+'">'+esc(tx("invCopy"))+'</button>'
  +(navigator.share?'<button class="big-fav" data-action="yx-inv-share" data-id="'+esc(link)+'">'+esc(tx("invShare"))+'</button>':"")
  +'</div></div>'
  +'<div class="panel"><div class="yx-stats">'
  +'<div><b>'+(d.pointsBalance||0)+'</b><span>'+esc(tx("invPoints"))+'</span></div>'
  +'<div><b>'+(d.pointsPending||0)+'</b><span>'+esc(tx("invPending"))+'</span></div>'
  +'<div><b>'+((d.counts&&d.counts.confirmed)||0)+'</b><span>'+esc(tx("invDone"))+'</span></div></div>'
  +'<p class="note">'+esc(tx("invRule"))+'</p></div>'
  +'<div class="panel"><h3>'+esc(tx("milestone"))+'</h3><div class="yx-miles">'+miles+'</div></div>'
  +'<div class="panel"><h3>'+esc(tx("invRank"))+'</h3><div class="chips">'
  +'<button class="chip'+(INV.period==="30d"?" on":"")+'" data-action="yx-inv-period" data-id="30d">'+esc(tx("inv30"))+'</button>'
  +'<button class="chip'+(INV.period==="all"?" on":"")+'" data-action="yx-inv-period" data-id="all">'+esc(tx("invAll"))+'</button></div>'
  +board+'</div>';
}
/* ---- 专业人士入驻页（结构+申请提交，审核状态如实） ---- */
function viewPro(){
 var cats=[["derm","derm"],["pharm","pharm"],["formulator","formulator"],["mua","mua"],["esthe","esthe"],["baby","baby"]];
 return '<h1 class="page-title">'+esc(tx("proTitle"))+'</h1>'
  +'<div class="panel"><p class="note">'+esc(tx("proSoon"))+" · "+esc(tx("medNote"))+'</p>'
  +'<div class="rev-form-grid">'
  +'<select id="pro-cat">'+cats.map(function(c){return '<option value="'+c[0]+'">'+esc(tx(c[1]))+'</option>';}).join("")+'</select>'
  +'<input id="pro-name" maxlength="30" placeholder="'+esc(tx("proName"))+'">'
  +'<input id="pro-org" maxlength="60" placeholder="'+esc(tx("proOrg"))+'">'
  +'<input id="pro-license" maxlength="60" placeholder="'+esc(tx("proLicense"))+'">'
  +'<input id="pro-contact" maxlength="60" placeholder="'+esc(tx("proContact"))+'">'
  +'</div><div class="btn-row" style="margin-top:12px">'
  +'<button class="buy-btn" data-action="yx-pro-apply">'+esc(tx("proApply"))+'</button>'
  +'<span class="tag" id="pro-status" hidden>'+esc(tx("proStatus"))+'</span></div></div>';
}
function viewCommunity(){
 var arts=ARTICLES.map(function(a,i){return{a:a,i:i};})
  .filter(function(x){return x.a.cat==="people"||x.a.cat==="basics";}).slice(0,6);
 return '<h1 class="page-title">'+esc(tx("community"))+'</h1>'
  +'<div class="panel"><div class="chips">'
  +'<button class="chip" data-action="yx-nav" data-id="social">'+esc(t9("navSocial"))+'</button>'
  +'<button class="chip" data-action="toolJump" data-id="reviews">'+esc(toolTitle("reviews"))+'</button>'
  +'<button class="chip" data-action="toolJump" data-id="shade">'+esc(toolTitle("shade"))+'</button>'
  +'<button class="chip" data-action="nav" data-id="women">'+esc(t12("womenZone"))+'</button>'
  +'<button class="chip" data-action="nav" data-id="men">'+esc(t12("menZone"))+'</button>'
  +'<button class="chip" data-action="nav" data-id="youth">'+esc(t12("youthZone"))+'</button>'
  +'</div></div>'
  +'<section>'+secHead(t12("knowledge"))+'<div class="ngrid">'
  +arts.map(function(x){return articleCard(x.a,x.i);}).join("")+'</div></section>'
  +entryPanel();
}
/* ---- 路由扩展 ---- */
var _render=render;
render=function(keepScroll){
 if(state.view==="invite"||state.view==="pro"||state.view==="community"){
  var y=window.scrollY;renderChrome();
  document.getElementById("app").innerHTML=
   state.view==="invite"?viewInvite():state.view==="pro"?viewPro():viewCommunity();
  renderModal();
  if(keepScroll)window.scrollTo(0,y);else window.scrollTo(0,0);
  track("pageview",state.view);
  return;
 }
 _render(keepScroll);
 track("pageview",state.view);
};
/* ---- 埋点（隐私合规：只记页面/动作名，不记个人内容；本地队列+接口可选） ---- */
function track(ev,detail){
 try{
  var q=JSON.parse(localStorage.getItem("yanxuan-events")||"[]");
  q.push({ev:ev,d:String(detail||"").slice(0,40),lang:state.lang,ts:Date.now()});
  if(q.length>200)q=q.slice(-200);
  localStorage.setItem("yanxuan-events",JSON.stringify(q));
  if(navigator.sendBeacon&&ACCOUNT_API){
   navigator.sendBeacon(ACCOUNT_API+"/api/events",JSON.stringify({ev:ev,d:String(detail||"").slice(0,40),lang:state.lang}));
  }
 }catch(e){}
}
/* ---- 点击处理 ---- */
document.addEventListener("click",function(ev){
 var el=ev.target.closest&&ev.target.closest("[data-action]");if(!el)return;
 var a=el.getAttribute("data-action"),id=el.getAttribute("data-id");
 if(a==="yx-ing"){
  var kind=el.getAttribute("data-kind"),other=kind==="inc"?"exc":"inc";
  var arr=INGSEL[kind],ix=arr.indexOf(id);
  if(ix>=0)arr.splice(ix,1);else{arr.push(id);var ox=INGSEL[other].indexOf(id);if(ox>=0)INGSEL[other].splice(ox,1);}
  track("ing_filter",kind);render(true);
 }else if(a==="yx-ing-flag"){INGSEL[id]=!INGSEL[id];render(true);}
 else if(a==="yx-ing-reset"){INGSEL={inc:[],exc:[],excC:false,excA:false};render(true);}
 else if(a==="yx-rankf"){RANKF[el.getAttribute("data-kind")]=id||"";track("rank_filter",id);render(true);}
 else if(a==="yx-nav"){state.view=id;if(id==="invite")INV.data=null;render();}
 else if(a==="yx-inv-retry"){INV.data=null;INV.err=false;loadInvite();render(true);}
 else if(a==="yx-inv-period"){INV.period=id;INV.board=null;loadInvite();render(true);}
 else if(a==="yx-inv-copy"){
  if(navigator.clipboard)navigator.clipboard.writeText(id).then(function(){toast(tx("invCopied"));});
  track("invite_copy","");
 }else if(a==="yx-inv-share"){
  if(navigator.share)navigator.share({title:document.title,url:id}).catch(function(){});
  track("invite_share","");
 }else if(a==="yx-pro-apply"){
  function v(x){var e=document.getElementById(x);return e?e.value.trim():"";}
  var payload={category:v("pro-cat"),name:v("pro-name"),org:v("pro-org"),license:v("pro-license"),contact:v("pro-contact")};
  if(!payload.name||!payload.contact){toast(tx("fail"));return;}
  try{localStorage.setItem("yanxuan-pro-apply",JSON.stringify(payload));}catch(e){}
  accFetch("/api/pro/apply",{method:"POST",body:payload}).then(function(d){
   var st=document.getElementById("pro-status");if(st)st.hidden=false;
   toast(d&&d.ok?tx("sent"):tx("proStatus"));
  }).catch(function(){
   var st=document.getElementById("pro-status");if(st)st.hidden=false;toast(tx("proStatus"));});
  track("pro_apply",payload.category);
 }else if(a==="yx-forgot"){
  var email=((document.getElementById("acc-email")||{}).value||"").trim();
  if(email.indexOf("@")<1){toast(t11("accFill"));return;}
  fetch(ACCOUNT_API+"/api/password/forgot",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:email})})
   .then(function(r){return r.json();}).then(function(d){toast(d&&d.ok?tx("sent"):((d&&d.error)||tx("fail")));})
   .catch(function(){toast(tx("fail"));});
 }else if(a==="yx-verify-mail"){
  var email2=((document.getElementById("acc-email")||{}).value||"").trim();
  if(email2.indexOf("@")<1){toast(t11("accFill"));return;}
  fetch(ACCOUNT_API+"/api/email/verify-request",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:email2})})
   .then(function(r){return r.json();}).then(function(d){toast(d&&d.ok?tx("sent"):((d&&d.error)||tx("fail")));})
   .catch(function(){toast(tx("fail"));});
 }else if(a==="yx-export"){
  accFetch("/api/me/export").then(function(d){
   var blob=new Blob([JSON.stringify(d,null,2)],{type:"application/json"});
   var a2=document.createElement("a");a2.href=URL.createObjectURL(blob);
   a2.download="yanxuan-my-data.json";a2.click();toast(tx("sent"));
  }).catch(function(){toast(tx("fail"));});
 }else if(a==="yx-del-acc"){
  if(el.dataset.arm!=="1"){el.dataset.arm="1";el.textContent=tx("delAcc")+"?";return;}
  var pw=prompt(t11("accPw"));if(!pw)return;
  accFetch("/api/me/delete",{method:"POST",body:{password:pw}}).then(function(d){
   if(d&&d.ok){localStorage.removeItem("yanxuan-account");toast(tx("sent"));render(true);}
   else toast((d&&d.error)||tx("fail"));
  }).catch(function(){toast(tx("fail"));});
 }
});
/* 邀请落地参数 */
try{
 var invCode=(location.search.match(/[?&]invite=([A-Za-z0-9]+)/)||[])[1];
 if(invCode)localStorage.setItem("yanxuan-invite-code",JSON.stringify({code:invCode.toUpperCase(),ts:Date.now()}));
 var qView=(location.search.match(/[?&]view=([a-z]+)/)||[])[1];
 var qProd=(location.search.match(/[?&]product=(\d+)/)||[])[1];
 if(qProd&&PRODUCTS[+qProd]){state.productId=+qProd;state.view="product";}
 else if(qView&&["home","rank","women","men","youth","kids","student","products","brands","knowledge","news","stores","member","social","invite","pro","community"].indexOf(qView)>=0)state.view=qView;
}catch(e){}
/* 样式 */
var st=document.createElement("style");
st.textContent=".yx-dot{display:inline-block;width:10px;height:10px;border-radius:50%;flex:none}"
 +".yx-dot.sm{width:8px;height:8px;margin-right:5px;vertical-align:middle}"
 +".yx-ing-list{display:flex;flex-direction:column;gap:8px}"
 +".yx-ing-row{display:flex;align-items:center;gap:10px;padding:8px 10px;background:var(--surface2);border-radius:14px}"
 +".yx-ing-name{flex:1;font-weight:600}.yx-ing-lvl{color:var(--muted);font-size:13px}"
 +".yx-ingbar-row{display:flex;gap:10px;align-items:flex-start;margin:8px 0;flex-wrap:wrap}"
 +".yx-ingbar-row>b{min-width:64px;padding-top:6px}"
 +".yx-rev-extra{background:var(--accent-soft);border-radius:14px;padding:10px 12px;margin:8px 0}"
 +".yx-rev-extra p{margin:4px 0}"
 +".yx-inv-code{font-size:30px;font-weight:800;letter-spacing:.14em;color:var(--accent)}"
 +".yx-stats{display:flex;gap:18px;flex-wrap:wrap}.yx-stats div{display:flex;flex-direction:column}"
 +".yx-stats b{font-size:24px}.yx-stats span{color:var(--muted);font-size:13px}"
 +".yx-miles{display:flex;gap:10px;flex-wrap:wrap}.yx-mile{background:var(--surface2);border-radius:16px;padding:12px 16px;display:flex;flex-direction:column}"
 +".yx-mile.done{background:var(--accent-soft);outline:2px solid var(--accent)}"
 +".yx-board-row{display:flex;gap:14px;padding:8px 4px;border-bottom:1px solid var(--line)}"
 +".yx-board-row b{flex:1}.yx-check{display:flex;align-items:center;gap:6px}"
 +".yx-rank-row{display:flex;flex-direction:column}"
 +".yx-ingbar .chip{padding:7px 12px!important;font-size:13.5px!important;min-height:0!important;border-radius:999px}"
 +".yx-ingbar .chips{gap:6px}";
document.head.appendChild(st);
if(state.view!=="home")render();
})();

