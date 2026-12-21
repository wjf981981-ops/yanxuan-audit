/* 颜选 GPT 审计可读源码 · 01-main part 5/6
 * 来源: gpt-batch1-2026-12-21/work/index.html 第2个<script>块（原 1820961 字符/5972 行）
 * 内容: 主块：数据/四语/全部view/render/点击分发/专区/工具（全局作用域）
 * 说明: 仅为审计阅读拆分，超长数据行已展开为一行一条；按文件名顺序拼接即原脚本顺序。
 *       分片文件不是独立模块，不能单独运行；同名函数后定义覆盖先定义，见 docs/code-map.md。
 */
 linesIntro:"총 {n}개 수록, 카테고리별로는 다음과 같습니다(참고가):",
 lineRow:"{cat}({n}개, {band}): {names}",
 starIntro:"종합 평점과 평판 순으로 {name}의 대표 제품은 다음과 같습니다:",
 starRow:"{pname} — 참고가 {price}, 종합 {rating}/5, 가성비 {value}/5({vlabel}), {effs} 지향, 핵심 성분 {ings}, 용량 {size}.",
 buyGuideTpl:"추천 대상은 주로 {skins}입니다. {tierAdvice} 예산 면에서 {band} 가격대는 {budgetAdvice}에게 적합합니다. 민감성 피부나 기능 제품이 처음이라면 순한 보습·회복 제품부터 시작해 귀 뒤 테스트를 2–3일 하고, 산·레티놀·강한 미백 성분을 겹쳐 쓰지 마세요. 어린이와 임신 중에는 본 페이지 어린이 추천과 제품 페이지 주의사항을 먼저 확인하세요.",
 tierAdviceLuxury:"럭셔리 프리미엄은 주로 원료·향·패키지 경험의 값이며, 효능 차이는 가격 차이만큼 크지 않아 의식과 선물 목적에 더 합리적입니다.",
 tierAdvicePremium:"프리미엄 포지션은 기능 농도와 사용감의 균형이 좋고, 프로모션과 평소 가격 차이가 커서 공식 세일가에 사는 것이 좋습니다.",
 tierAdviceMass:"대중 포지션은 가격과 채널 편의성이 강점이며 기본 보습·클렌징은 충분히 믿을 만합니다. 강한 목표(안티에이징·잡티)는 만능 제품 하나보다 기능 세럼을 따로 맞추세요.",
 tierAdviceDerma:"더마 포지션은 성분 방향이 뚜렷해 문제성 피부의 집중 관리에 적합합니다. 대신 자극은 개인차가 있어 천천히 적응해야 합니다.",
 tierAdviceMakeup:"메이크업 전문 포지션은 색상과 제형 선택이 풍부하고 마무리가 핵심 셀링포인트입니다. 민감성·트러블 피부는 꼼꼼한 클렌징과 도구 청결이 필요합니다.",
 budgetHigh:"취향이 분명하고 경험에 지불할 의향이 있는 사람. 전 라인 쟁여둘 필요는 없음",
 budgetMid:"효능과 가격의 균형을 원하는 사람. 대표작 우선",
 budgetLow:"매일 자주 써서 단가가 중요한 사람. 상비템 쟁여두기 가능",
 worthIntro:"가성비 점수(카테고리 중간가·평점·단가 종합) 순으로 우선 고려하세요:",
 notWorthIntro:"아래는 가성비가 상대적으로 낮은 제품입니다. 제형·향·색상을 특별히 좋아하지 않는다면 세일을 기다리거나 같은 카테고리 대안을 고르세요:",
 valueRow:"{pname}({price}, 가성비 {value}/5, 평점 {rating}/5)",
 serviceTpl:"구매는 브랜드 공식 플래그십·공식 홈페이지·정규 리테일 직영을 권하며, 오프라인 매장은 아래 「오프라인 매장」을 참고하세요(수록 매장 {stores}곳에서 취급). 공식 채널은 유통기한과 지역 버전을 통제할 수 있고 반품과 멤버십 포인트가 보장됩니다. 해외 구매 시 버전과 만료일을 확인하세요. 멤버십·증정 정책은 채널마다 다르니 주문 전 공식 페이지의 당기 행사를 확인하세요. 검증되지 않은 멤버십 등급과 광고 모델 정보는 수록하지 않습니다.",
 claimsTpl:"브랜드 공식으로는 {effs}를 지향하고 핵심 주장 성분은 {ings}입니다. {skins}를 위한 {cat}로 용량 {size}, 참고가 {price}입니다. {claimExtra}",
 claimExtraDerma:"효능 주장은 대개 성분 기전과 브랜드 자체 테스트에 근거합니다. 초반의 가벼운 따가움이나 건조함은 적응 과정일 수 있으나, 지속적인 붉은기와 가려움은 중단하고 진료를 받으세요.",
 claimExtraMakeup:"마무리 주장(커버·지속·발색)은 피부 타입·프라이머·세팅 기법에 크게 좌우됩니다. 지성과 건성의 실제 결과가 정반대일 수 있어 정품 전에 테스트하세요.",
 claimExtraKids:"어린이 제품 주장은 순함과 저자극이 핵심이지만 보호자 감독이 필요하고, 눈 주위와 상처 부위를 피하며 먼저 귀 뒤 테스트를 하세요.",
 claimExtraBase:"보습·회복 주장은 대개 2–4주 꾸준한 사용 후 나타나며, 한 번 사용으로는 즉각적인 수분감과 사용감 개선이 중심입니다.",
 textureTpl:"제형: {texture}. 향: {scent}. {shade}",
 scentFragrance:"브랜드 조향이 들어 있어 향에 민감하면 먼저 테스트",
 scentMild:"향이 옅고 원료 본연의 냄새 위주",
 shadeMakeup:"색상: 공식 색상표와 실물 테스트를 기준으로 하세요. 화면 발색은 오차가 있습니다. 파운데이션은 턱선, 립은 본래 입술색, 블러셔·아이섀도는 피부 톤의 웜/쿨에 맞추세요.",
 shadeNone:"색상: 스킨케어는 색상 구분이 없으니 피부 타입과 계절에 맞는 제형 버전을 고르세요.",
 sceneTpl:"사용 상황: {scene}. 계절: {season}. 추천 피부: {skins}. 주의사항은 아래 성분·효능란을 참고하세요.",
 finishTpl:"사용감/마무리: {finish}. 전후: 꾸준한 사용 시 공식 주장과 성분 기전상 {effs} 개선이 기대 방향이며 보장은 아닙니다. 사용량과 조합이 결과에 영향을 줍니다. 같은 조명에서 사진으로 기록하는 것이 느낌보다 믿을 만합니다.",
 packTpl:"패키지: {pack}. 용량 {size}, 참고가 {price}{unitTxt}. 개봉 후 표기 기간 안에 사용하고 서늘한 그늘에 보관하세요. 펌프·스포이트를 피부에 닿게 한 뒤 병에 다시 넣지 마세요.",
 unitTxt:", 단가 약 {unit}",
 howTpl:"{usage} 사용량과 순서: {order} 요령: 소량을 여러 번, 한 방향으로 바르고 문지르지 마세요. 기능 제품과 보습·회복 제품은 1–2분 흡수 후 겹치세요.",
 seriesIntro:"같은 브랜드에서 조합할 수 있는 제품(루틴 순서 참고):",
 faqQ1:"민감성 피부도 쓸 수 있나요?",faqA1:"{a1}",faqQ2:"어린이·임신 중에도 되나요?",faqA2:"{a2}",
 faqQ3:"산·레티놀·비타민C와 함께 써도 되나요?",faqA3:"{a3}",faqQ4:"효과는 언제, 한 병은 얼마나 쓰나요?",faqA4:"{a4}",
 faqSensitiveYes:"{skins}를 위한 비교적 순한 포뮬러입니다. 그래도 민감성 피부는 개인차가 커서 귀 뒤 테스트를 2–3일 먼저 하세요.",
 faqSensitiveNo:"기능 성분이나 향료·색소가 들어 있어 민감성 피부는 주의가 필요합니다. 귀 뒤 테스트 후 낮은 빈도·소량으로 시작하고 지속적인 따가움·붉은기가 있으면 중단하세요.",
 faqKidsYes:"{age}를 위한 어린이 전용 제품으로 보호자 감독 아래 눈 주위와 상처를 피해 사용하세요.",
 faqKidsNo:"성인 제품으로 어린이에게는 권하지 않습니다. 임신 중에는 순한 보습과 물리적 자외선 차단 위주로 하고, 레티놀·산·미백 기능 제품은 산부인과 의사와 상담하세요.",
 faqPair:"{pair}",
 faqTime:"보습·진정은 즉각 느껴지고, 기능 목표(미백·안티에이징·트러블)는 4–8주 꾸준한 사용 후 평가하세요. {size} 용량과 일반 사용량 기준 한 병은 약 {weeks} 쓰며, 개봉 후 표기 기간 안에 사용하세요.",
 weeksShort:"2–4주",weeksMid:"1–2개월",weeksLong:"2–3개월",
 altCompareT:"같은 카테고리 대안과 비교",
 altRow:"{pname}({brand}): {price}, 평점 {rating}/5, 가성비 {value}/5, 본 제품보다 {diff} 저렴합니다.",
 proExtra1:"대표작 {pname} 평점 {rating}/5로 브랜드 평판과 재구매의 핵심",
 proExtra2:"{band} 가격 포지션이 분명해 {pos} 구매자가 예산을 잡기 쉬움",
 proExtra3:"{cats}를 아울러 한 브랜드로 루틴을 완성할 수 있고 조합 충돌이 적음",
 conExtra1:"인기 라인과 일반 라인 차이가 커서 전 라인을 맹목적으로 사면 실패할 수 있음. 대표작 위주로",
 conExtra2:"세일과 평소 가격 차이가 커서 정가 구매는 아까움. 공식 행사를 기다리세요",
 conExtra3:"오프라인 테스트 기회가 제한적이라 제형·색상은 샘플이나 매장 테스트 후 정품 구매 권장",
 prodProExtra1:"{effs} 지향이 분명하고 {ings} 성분 방향이 뚜렷함",
 prodProExtra2:"용량 {size}, 단가 {unit}로 카테고리 안에서 사용 비용을 통제 가능",
 prodConExtra1:"효과는 피부 타입과 사용량에 따라 크게 달라 주장이 개인 실측 결과는 아님",
 prodConExtra2:"개봉 후 표기 기간 안에 써야 해서 과하게 쟁여두면 만료 낭비가 생김"},
ja:{storyT:"ブランドストーリーと理念",linesT:"製品ライン全体",starT:"スター製品と代表作",buyGuideT:"向いている人と選び方",
 worthT:"買う価値あり",notWorthT:"相対的に買う価値が低い",serviceT:"カウンター・旗艦店・サービス",
 claimsT:"公式セールスポイントと訴求",claimsNote:"ブランド公式の訴求です。効果には個人差があります。",
 textureT:"質感・香り・色番",sceneT:"使用シーンと季節",finishT:"使用感/仕上がりと使用前後",
 packT:"パッケージと容量",howT:"公式の使い方",seriesT:"同ブランドとの組み合わせ",faqT:"よくある質問",
 storyTpl:"{name}は{country}の{tier}ブランド{yearTxt}{groupTxt}で、{specialty}を核カテゴリとします。処方は{ings}の成分の方向性を中心に{effs}を指向し、価格帯は{band}です。掲載代表製品{n}点を見ると、強みは万能さではなく{specialty}を組み合わせ可能なルーティンにしている点です。洗浄・整肌・機能・保湿/仕上げに対応製品があり、肌タイプと予算で1〜2点だけ買うことも、セットで揃えることもできます。評価とコスパの両方が上位の代表作から始め、季節と肌状態で機能アイテムを増減するのがおすすめです。",
 yearTxt:"、{year}年創立",groupTxt:"、{group}傘下",indTxt:"、独立系ブランド",
 linesIntro:"掲載{n}点、カテゴリ別は以下（参考価格）：",
 lineRow:"{cat}（{n}点、{band}）：{names}",
 starIntro:"総合評価と評判順で、{name}の代表製品は：",
 starRow:"{pname}——参考価格{price}、総合{rating}/5、コスパ{value}/5（{vlabel}）、{effs}指向、核成分{ings}、容量{size}。",
 buyGuideTpl:"向いているのは主に{skins}です。{tierAdvice}予算面では{band}の価格帯は{budgetAdvice}に適します。敏感肌や機能製品が初めての場合は、やさしい保湿・修復から始め、耳の後ろで2〜3日テストし、酸・レチノール・強い美白成分を重ねないでください。子供と妊娠中は本ページの子供推奨と製品ページの注意を先に確認してください。",
 tierAdviceLuxury:"ラグジュアリーのプレミアムは主に原料・香り・パッケージ体験の対価で、効能差は価格差ほど大きくないため、儀式感とギフト目的が合理的です。",
 tierAdvicePremium:"プレミアムは機能濃度と使用感のバランスが良く、セールと通常価格の差が大きいため公式セール価格での購入がおすすめです。",
 tierAdviceMass:"マスは価格とチャネルの便利さが強みで、基本の保湿・洗浄は十分信頼できます。強い目標（エイジングケア・シミ）には万能製品より機能美容液を別に合わせてください。",
 tierAdviceDerma:"ドクターズコスメは成分の方向性が明確で問題肌の集中ケアに適します。代わりに刺激には個人差があるため、少しずつ慣らしてください。",
 tierAdviceMakeup:"メイク専門は色番と質感の選択が豊富で仕上がりが核の訴求です。敏感肌・ニキビ肌は丁寧なクレンジングと道具の清潔が必要です。",
 budgetHigh:"好みが明確で体験に対価を払う人。全ラインを買い込む必要なし",
 budgetMid:"効能と価格のバランスを取りたい人。代表作を優先",
 budgetLow:"日常的に高頻度で使い単価を重視する人。常備品のストック可",
 worthIntro:"コスパスコア（カテゴリ中央値・評価・単価の総合）順に優先検討：",
 notWorthIntro:"以下はコスパが相対的に低めです。質感・香り・色番が特別好きでなければ、セールを待つか同カテゴリ代替を選んでください：",
 valueRow:"{pname}（{price}、コスパ{value}/5、評価{rating}/5）",
 serviceTpl:"購入はブランド公式旗艦店・公式サイト・正規小売の直営がおすすめで、実店舗は下記「実店舗」を参照してください（掲載{stores}店で取扱い）。公式チャネルは使用期限と地域版を管理でき、返品と会員ポイントも保障されます。越境購入では版と期限を確認してください。会員・特典政策はチャネルごとに異なるため、注文前に公式ページの当期キャンペーンを確認してください。未検証の会員ランクと起用情報は掲載しません。",
 claimsTpl:"公式には{effs}を指向し、核となる訴求成分は{ings}です。{skins}向けの{cat}で容量{size}、参考価格{price}。{claimExtra}",
 claimExtraDerma:"効能訴求は通常、成分機序とブランド自社テストに基づきます。初期の軽い刺激や乾燥は慣らし過程のことがありますが、持続する赤み・かゆみは中止して受診してください。",
 claimExtraMakeup:"仕上がり訴求（カバー・持続・発色）は肌タイプ・下地・仕上げ技法に大きく左右されます。脂性肌と乾燥肌で結果が逆になることもあるため、正装前に試してください。",
 claimExtraKids:"子供向け訴求はやさしさと低刺激が核ですが、保護者の監督が必要で、目周りと傷口を避け、まず耳の後ろでテストしてください。",
 claimExtraBase:"保湿・修復訴求は通常2〜4週間の継続使用で現れ、1回の使用では即時のうるおいと使用感改善が中心です。",
 textureTpl:"質感：{texture}。香り：{scent}。{shade}",
 scentFragrance:"ブランド調香入り。香りに敏感な人はまず試用",
 scentMild:"香りは淡く、原料本来の匂いが中心",
 shadeMakeup:"色番：公式色見本と実物試色を基準に。画面の発色には誤差があります。ファンデーションは顎のライン、リップは素の唇色、チーク・アイシャドウは肌のイエベ/ブルベに合わせてください。",
 shadeNone:"色番：スキンケアに色番はなく、肌タイプと季節で質感版を選んでください。",
 sceneTpl:"使用シーン：{scene}。季節：{season}。向いている肌：{skins}。注意は下記「成分と効能」を参照。",
 finishTpl:"使用感/仕上がり：{finish}。使用前後：継続使用で公式訴求と成分機序上{effs}の改善が期待方向であり、保証ではありません。用量と組み合わせが結果に影響します。同じ光で写真記録する方が感覚より信頼できます。",
 packTpl:"パッケージ：{pack}。容量{size}、参考価格{price}{unitTxt}。開封後は表示期間内に使い、涼しい日陰で保管。ポンプ/スポイトを肌に触れさせて瓶に戻さないでください。",
 unitTxt:"、単価約{unit}",
 howTpl:"{usage} 用量と順序：{order} 手法：少量を重ね、一方向に塗り、往復に擦らない。機能製品と保湿・修復製品は1〜2分吸収させてから重ねてください。",
 seriesIntro:"同ブランドで組み合わせられる製品（ルーティン順の参考）：",
 faqQ1:"敏感肌でも使えますか？",faqA1:"{a1}",faqQ2:"子供・妊娠中は？",faqA2:"{a2}",
 faqQ3:"酸・レチノール・ビタミンCと併用できますか？",faqA3:"{a3}",faqQ4:"効果はいつ？1本でどれくらい？",faqA4:"{a4}",
 faqSensitiveYes:"{skins}向けで比較的やさしい処方です。それでも敏感肌は個人差が大きいため、まず耳の後ろで2〜3日テストしてください。",
 faqSensitiveNo:"機能成分や香料・色素を含むため敏感肌は注意。耳の後ろテスト後、低頻度・少量から始め、持続する刺激・赤みがあれば中止してください。",
 faqKidsYes:"{age}向けの子供専用製品です。保護者の監督下で目周りと傷口を避けて使用してください。",
 faqKidsNo:"大人用製品で子供には推奨しません。妊娠中はやさしい保湿と物理的日焼け止めを中心に、レチノール・酸・美白機能製品は産科医に相談してください。",
 faqPair:"{pair}",
 faqTime:"保湿・鎮静は即時に感じ、機能目標（美白・エイジングケア・ニキビ）は4〜8週間の継続使用で評価してください。{size}と通常用量で1本約{weeks}、開封後は表示期間内に使い切ってください。",
 weeksShort:"2〜4週間",weeksMid:"1〜2か月",weeksLong:"2〜3か月",
 altCompareT:"同カテゴリ代替との比較",
 altRow:"{pname}（{brand}）：{price}、評価{rating}/5、コスパ{value}/5、本品より{diff}安い。",
 proExtra1:"代表作{pname}は評価{rating}/5で、ブランド評判とリピートの核",
 proExtra2:"{band}の価格ポジションが明確で、{pos}の買い手が予算を立てやすい",
 proExtra3:"{cats}をカバーし一ブランドでルーティンを揃えられ、組み合わせ衝突が少ない",
 conExtra1:"人気ラインと通常ラインの差が大きく、全ライン盲買いは失敗しやすい。代表作中心に",
 conExtra2:"セールと通常価格の差が大きく定価購入は割高。公式キャンペーンを待って",
 conExtra3:"実店舗での試用機会が限られ、質感・色番はサンプルやカウンター試用後の正装購入がおすすめ",
 prodProExtra1:"{effs}指向が明確で{ings}の成分の方向性がはっきりしている",
 prodProExtra2:"容量{size}、単価{unit}でカテゴリ内の使用コストを抑えられる",
 prodConExtra1:"効果は肌タイプと用量で大きく異なり、訴求が個人の実測結果ではない",
 prodConExtra2:"開封後は表示期間内に使う必要があり、買い込みすぎると期限切れの無駄になる"}};
function t4(k){var d=XT4[state.lang]||XT4.zh;return d[k]||XT4.zh[k]||k;}
var CAT_TEX={
 cleanser:["泡沫/啫喱质地，冲洗后清爽不紧绷为佳","Foam/gel texture; best rinses clean without tightness","거품/젤 제형, 헹군 뒤 당김 없이 산뜻한 것이 좋음","泡/ジェル質感、洗い流し後に突っ張らないのが理想"],
 remover:["油/膏/水质地，溶解彩妆后乳化冲净","Oil/balm/water texture that dissolves makeup then emulsifies","오일/밤/워터 제형, 메이크업을 녹인 뒤 유화해 헹굼","オイル/バーム/ウォーター質感、メイクを溶かして乳化"],
 toner:["水状至精华水质地，清爽易吸收","Watery to essence-water texture, absorbs easily","워터에서 에센스 워터 제형, 흡수가 쉬움","水状〜美容液水の質感、なじみやすい"],
 serum:["精华液质地，延展性好、吸收后微黏或清爽","Serum texture, spreads well, slightly tacky or fresh after absorption","세럼 제형, 발림성이 좋고 흡수 후 약간 끈적이거나 산뜻함","美容液質感、伸びが良く吸収後はややしっとりか爽やか"],
 cream:["乳液至面霜质地，滋润锁水","Lotion-to-cream texture for moisture sealing","로션에서 크림 제형, 보습을 잠금","乳液〜クリーム質感、うるおいを閉じ込める"],
 eyecream:["细腻乳霜质地，不易熏眼","Fine cream texture, low eye-sting risk","고운 크림 제형, 눈 시림이 적음","きめ細かいクリーム質感、目にしみにくい"],
 sunscreen:["乳液质地，成膜后微光泽或哑光","Lotion texture, slight glow or matte after setting","로션 제형, 막 형성 후 약한 광택 또는 매트","乳液質感、膜形成後はほのかなツヤかマット"],
 mask:["膜布/涂抹质地，精华液充足","Sheet or wash-off texture with ample essence","시트/워시오프 제형, 에센스가 충분함","シート/塗布質感、美容液がたっぷり"],
 foundation:["粉底液质地，遮瑕与延展平衡","Liquid foundation balancing coverage and spread","파운데이션 제형, 커버와 발림성의 균형","リキッド質感、カバーと伸びのバランス"],
 cushion:["气垫粉芯取粉，拍打上妆服帖","Cushion sponge pickup, patted-on adherence","쿠션 스펀지로 찍어 바르는 밀착감","クッションスポンジで叩き込む密着感"],
 lip:["唇膏/唇釉质地，显色与滋润并重","Lipstick/tint texture balancing colour and moisture","립스틱/틴트 제형, 발색과 보습의 균형","口紅/ティント質感、発色と保湿のバランス"],
 eye:["粉质/膏状眼妆质地，晕染顺滑","Powder/cream eye texture that blends smoothly","파우더/크림 아이 제형, 블렌딩이 부드러움","パウダー/クリーム質感、ぼかしやすい"],
 blush:["粉质/膏状腮红高光，贴肤显气色","Powder/cream blush-highlighter for a healthy flush","파우더/크림 블러셔·하이라이터, 생기 있는 발색","パウダー/クリームチーク・ハイライト、血色感"],
 setting:["细腻散粉/喷雾质地，控油定妆","Fine loose powder/spray for oil control and setting","고운 루스 파우더/스프레이, 유분 조절과 고정","きめ細かいルースパウダー/スプレー、皮脂調整と固定"],
 body:["身体乳/油/膏质地，大面积易推开","Body lotion/oil/cream that spreads over large areas","바디 로션/오일/크림 제형, 넓은 부위에 잘 펴짐","ボディローション/オイル/クリーム、広範囲に伸ばしやすい"],
 hair:["洗发/护发质地，泡沫或顺滑涂抹","Shampoo/conditioner texture, foaming or smoothing","샴푸/컨디셔너 제형, 거품 또는 부드러운 도포","シャンプー/コンディショナー質感、泡立ちか滑らかな塗布"],
 kids:["儿童专用温和质地，无泪/低刺激设计","Kids' gentle texture, tear-free/low-irritation design","어린이 전용 순한 제형, 눈물·저자극 설계","子供専用のやさしい質感、低刺激設計"]};
var CAT_SCENE={
 cleanser:["晨间唤醒与晚间卸妆后二次清洁","换季干燥时减少用量与水温，夏季油皮可晚间重点清洁","Morning refresh and second cleanse after makeup removal","Use less and cooler water in dry seasons; oily skin focuses on evening cleansing","아침 세안과 저녁 메이크업 제거 후 2차 세정","건조한 계절에는 양과 물 온도를 줄이고, 지성은 저녁 세정에 집중","朝の洗顔と夜のクレンジング後の二次洗顔","乾燥季は量と湯温を控え、脂性肌は夜の洗浄を重点に"],
 remover:["晚间卸妆与防晒卸除","四季可用，冬季膏体需掌心温热后上脸","Evening makeup and sunscreen removal","Year-round; warm balms in palms in winter","저녁 메이크업과 자외선 차단제 제거","사계절 사용 가능, 겨울에는 밤을 손바닥에서 녹여 사용","夜のメイクと日焼け止め落とし","通年可、冬はバームを手のひらで温めて"],
 toner:["洁面后第一步打底与湿敷急救","夏季清爽拍涂，冬季可叠加两层或湿敷","First step after cleansing and SOS wet-compress","Pat on in summer; layer twice or wet-compress in winter","세안 후 첫 단계와 응급 토너 팩","여름에는 가볍게 두드리고 겨울에는 두 겹 또는 토너 팩","洗顔後の第一歩と緊急コットンパック","夏は軽くパッティング、冬は重ね付けかコットンパック"],
 serum:["功效护理核心步骤，早晚按功效分配","换季与熬夜后加强修护，夏季选清爽型","Core treatment step, split AM/PM by function","Boost repair after season change/late nights; lighter in summer","기능 관리의 핵심 단계, 아침·저녁 기능별 배분","환절기와 밤샘 후 회복 강화, 여름에는 가벼운 타입","機能ケアの核、朝夜で機能を分担","季節の変わり目と夜更かし後に修復強化、夏は軽いタイプ"],
 cream:["锁水封层与夜间修护","冬季厚涂或叠加，夏季薄涂或只涂干燥区","Moisture sealing and night repair","Thicker/layered in winter; thin or dry-zones-only in summer","보습 잠금과 야간 회복","겨울에는 두껍게·겹쳐 바르고 여름에는 얇게 또는 건조 부위만","保湿の封じ込めと夜の修復","冬は厚め・重ね塗り、夏は薄くか乾燥部のみ"],
 eyecream:["早晚眼周护理，妆前少量防卡纹","四季可用，干燥季可叠加眼膜","AM/PM eye care; a little before makeup prevents creasing","Year-round; add eye masks in dry seasons","아침·저녁 눈가 관리, 메이크업 전 소량으로 끼임 방지","사계절 사용, 건조한 계절에는 아이 마스크 추가","朝夜の目元ケア、メイク前に少量でヨレ防止","通年可、乾燥季はアイパック追加"],
 sunscreen:["日间通勤、户外与妆前防晒","夏季与高原海边加强补涂，冬季也不能省","Daytime commute, outdoors and pre-makeup SPF","Reapply more in summer/altitude/beach; never skip in winter","주간 출퇴근·야외·메이크업 전 자외선 차단","여름·고산·해변에서는 덧바르고 겨울에도 생략 금지","日中の通勤・屋外・メイク前のUVケア","夏・高地・海辺は塗り直し強化、冬も省略不可"],
 mask:["熬夜、晒后与妆前急救补水","换季每周2–3次，夏季可冷藏后使用","Late-night, post-sun and pre-makeup hydration SOS","2–3 times weekly at season change; chill in summer","밤샘·햇볕 후·메이크업 전 응급 수분","환절기 주 2–3회, 여름에는 냉장 후 사용","夜更かし・日焼け後・メイク前の緊急保湿","季節の変わり目に週2〜3回、夏は冷やして"],
 foundation:["日常通勤妆与重要场合底妆","夏季选持妆型并定妆，冬季妆前加强保湿","Daily commute and occasion base makeup","Long-wear plus setting in summer; richer prep in winter","일상 출퇴근 메이크업과 중요한 자리 베이스","여름에는 지속형+세팅, 겨울에는 메이크업 전 보습 강화","日常通勤と大切な場のベースメイク","夏は持続型+固定、冬は下地保湿を強化"],
 cushion:["快速上妆与外出补妆","夏季补妆先吸油，冬季注意保湿防卡粉","Quick application and on-the-go touch-ups","Blot oil first in summer; moisturise against caking in winter","빠른 메이크업과 외출 중 수정","여름 수정 전 유분 제거, 겨울에는 보습으로 들뜸 방지","素早いメイクと外出先の直し","夏は皮脂を抑えてから、冬は保湿でヨレ防止"],
 lip:["日常提气色与妆容点睛","冬季先润唇防干裂，夏季选持色型","Daily colour and makeup focal point","Lip balm first in winter; long-wear shades in summer","일상 생기와 메이크업 포인트","겨울에는 립밤 먼저, 여름에는 지속형 색상","日常の血色とメイクのポイント","冬はリップクリーム先行、夏は持続色"],
 eye:["日常眼妆与场合妆容","四季可用，夏季注意眼部打底防晕染","Daily and occasion eye makeup","Year-round; use eye primer against smudging in summer","일상 아이 메이크업과 행사 메이크업","사계절 사용, 여름에는 아이 프라이머로 번짐 방지","日常と場面のアイメイク","通年可、夏はアイプライマーでヨレ防止"],
 blush:["提升气色与面部立体感","四季可用，夏季选膏状更贴肤","Healthy flush and facial dimension","Year-round; cream formulas hug skin better in summer","생기와 얼굴 입체감","사계절 사용, 여름에는 크림 타입이 더 밀착","血色と顔の立体感","通年可、夏はクリームタイプが密着"],
 setting:["底妆定妆与外出控油补妆","夏季重点定妆，冬季少量避免拔干","Setting base makeup and oil-control touch-ups","Focus setting in summer; use sparingly in winter","베이스 고정과 외출 중 유분 수정","여름에는 세팅 집중, 겨울에는 소량으로 건조 방지","ベース固定と外出先の皮脂直し","夏は固定を重点、冬は少量で乾燥防止"],
 body:["沐浴后保湿与干燥部位护理","冬季厚涂，夏季选清爽型","Post-shower moisture and dry-area care","Thicker in winter, lighter formulas in summer","샤워 후 보습과 건조 부위 관리","겨울에는 두껍게, 여름에는 가벼운 타입","入浴後の保湿と乾燥部ケア","冬は厚め、夏は軽いタイプ"],
 hair:["日常洗护与造型前打底","夏季控油清洁，冬季加强滋润修护","Daily wash care and pre-styling base","Oil-control cleansing in summer; richer repair in winter","일상 세정·케어와 스타일링 전 베이스","여름에는 유분 조절 세정, 겨울에는 영양 회복 강화","日常洗髪ケアとスタイリング前の下地","夏は皮脂調整洗浄、冬は滋養修復を強化"],
 kids:["儿童日常清洁保湿与户外防护","夏季防晒驱蚊，冬季加强保湿防皴","Kids' daily cleansing, moisture and outdoor protection","Sun/insect protection in summer; richer moisture in winter","어린이 일상 세정·보습과 야외 보호","여름에는 자외선·모기, 겨울에는 보습 강화","子供の日常洗浄・保湿と屋外保護","夏はUV・虫対策、冬は保湿強化"]};
var CAT_FINISH={
 cleanser:["洗后清爽、毛孔通透感","Clean, refreshed, pores feel clear","세정 후 산뜻하고 모공이 개운한 느낌","洗い上がり爽やか、毛穴すっきり感"],
 remover:["彩妆溶解干净，洗后不油膜","Makeup dissolved cleanly without oily film","메이크업이 깨끗이 녹고 유막이 남지 않음","メイクがきれいに溶け、油膜が残らない"],
 toner:["水润打底，后续吸收更顺","Hydrated base for smoother layering","수분 베이스로 다음 단계 흡수가 수월함","うるおい下地で次のなじみが良い"],
 serum:["吸收后肤感细腻，功效指向明确","Refined feel after absorption with clear treatment focus","흡수 후 결이 정돈되고 기능 지향이 분명함","吸収後はキメが整い、機能指向が明確"],
 cream:["滋润包裹感，干燥紧绷缓解","Cushioned moisture, dryness and tightness eased","촉촉한 감싸는 느낌, 건조함과 당김 완화","しっとり包まれる感覚、乾燥と突っ張り緩和"],
 eyecream:["眼周滋润不厚重","Moisturised eye area without heaviness","눈가가 촉촉하고 무겁지 않음","目元がうるおい、重くない"],
 sunscreen:["成膜后不假白或轻微提亮","No white cast or slight brightening after setting","막 형성 후 백탁이 없거나 약한 톤업","膜形成後に白浮きなし、またはほのかなトーンアップ"],
 mask:["敷后水润透亮感","Hydrated, translucent glow after use","사용 후 수분감과 투명한 광채","使用後はうるおいと透明感"],
 foundation:["匀净肤色，妆面服帖","Even tone with adherent finish","피부 톤이 균일하고 밀착되는 마무리","色ムラを整え、密着する仕上がり"],
 cushion:["水光或柔雾妆效，补妆方便","Dewy or soft-matte finish, easy touch-ups","물광 또는 소프트 매트 마무리, 수정이 편리함","水光かソフトマット仕上がり、直しやすい"],
 lip:["显色提气色，唇纹弱化","Colour payoff with softer lip lines","발색으로 생기가 돌고 입술 주름이 완화됨","発色で血色感、唇の縦ジワが目立ちにくい"],
 eye:["眼部立体有神","Defined, dimensional eyes","눈매가 또렷하고 입체적임","目元が立体的で印象的"],
 blush:["自然气色与光泽","Natural flush and glow","자연스러운 생기와 광채","自然な血色とツヤ"],
 setting:["妆面哑光持久，油光减少","Matte, longer-lasting makeup with less shine","매트하고 오래가는 메이크업, 유분 감소","マットで持続するメイク、テカリ減少"],
 body:["皮肤柔软滋润不黏腻","Soft, moisturised skin without stickiness","피부가 부드럽고 촉촉하며 끈적이지 않음","肌が柔らかくうるおい、べたつかない"],
 hair:["发丝顺滑有光泽，头皮清爽","Smooth, shiny hair with a fresh scalp","모발이 부드럽고 윤기 나며 두피가 산뜻함","髪が滑らかでツヤがあり、頭皮爽やか"],
 kids:["温和清洁保湿，儿童肌肤舒适","Gentle cleansing and moisture, comfortable kids' skin","순한 세정·보습, 어린이 피부가 편안함","やさしい洗浄・保湿、子供の肌が快適"]};
var CAT_PACK={
 cleanser:["软管/泵瓶包装，取量可控","Tube/pump packaging with controlled dosing","튜브/펌프 패키지, 양 조절 가능","チューブ/ポンプ包装、量を調整しやすい"],
 remover:["泵瓶/罐装包装，注意密封防漏","Pump/jar packaging; keep sealed against leaks","펌프/단지 패키지, 밀봉해 누수 방지","ポンプ/ジャー包装、密封して漏れ防止"],
 toner:["瓶装大容量设计，湿敷不心疼","Large bottle design, generous for wet-compress","대용량 병 디자인, 토너 팩에도 부담 없음","大容量ボトル、コットンパックにも惜しくない"],
 serum:["滴管/泵瓶精华包装，避光保存","Dropper/pump serum bottle, store away from light","스포이트/펌프 세럼 병, 차광 보관","スポイト/ポンプ美容液瓶、遮光保管"],
 cream:["罐装/软管面霜包装，取用注意卫生","Jar/tube cream packaging; keep application hygienic","단지/튜브 크림 패키지, 위생적으로 사용","ジャー/チューブクリーム、衛生的に使用"],
 eyecream:["小容量管装/罐装，精准取量","Small tube/jar for precise dosing","소용량 튜브/단지, 정밀한 양 조절","小容量チューブ/ジャー、正確な量調整"],
 sunscreen:["软管防晒包装，便携补涂","Tube sunscreen packaging, portable for reapplication","튜브 선케어 패키지, 휴대와 덧바르기 편리","チューブ日焼け止め、携帯と塗り直しに便利"],
 mask:["独立片装/罐装面膜，卫生方便","Individually packed/jar mask, hygienic and handy","개별 포장/단지 마스크, 위생적이고 편리함","個包装/ジャーマスク、衛生的で便利"],
 foundation:["泵瓶粉底包装，取量均匀","Pump foundation bottle for even dosing","펌프 파운데이션 병, 균일한 양 조절","ポンプファンデーション瓶、均一な量調整"],
 cushion:["气垫盒包装，附粉扑与镜面","Cushion compact with puff and mirror","쿠션 케이스, 퍼프와 거울 포함","クッションケース、パフと鏡付き"],
 lip:["唇膏管/唇釉管包装，色号标识清晰","Lipstick/tint tube with clear shade labelling","립스틱/틴트 튜브, 색상 표시가 분명함","口紅/ティントチューブ、色番表示が明確"],
 eye:["眼影盘/眼线笔包装，取粉方便","Palette/eyeliner packaging, easy pickup","팔레트/아이라이너 패키지, 사용이 편리함","パレット/アイライナー包装、取りやすい"],
 blush:["腮红盒/膏体包装，附刷或指腹上妆","Blush compact/cream, brush or fingertip application","블러셔 케이스/크림, 브러시나 손가락으로 도포","チークケース/クリーム、ブラシか指で塗布"],
 setting:["散粉盒/定妆喷雾包装，控量防飞粉","Loose powder jar/setting spray, controlled dispensing","루스 파우더 케이스/세팅 스프레이, 양 조절","ルースパウダーケース/固定スプレー、量調整"],
 body:["大容量泵瓶/罐装身体护理包装","Large pump/jar body-care packaging","대용량 펌프/단지 바디케어 패키지","大容量ポンプ/ジャーボディケア包装"],
 hair:["大容量洗护瓶装，浴室取用方便","Large wash-care bottle, handy in the shower","대용량 워시 케어 병, 욕실에서 편리함","大容量洗髪ケアボトル、浴室で便利"],
 kids:["儿童友好包装，防误开设计","Kid-friendly packaging with child-resistant design","어린이 친화 패키지, 오개봉 방지 설계","子供向け包装、誤開封防止設計"]};
var CAT_ORDER_TXT={
 cleanser:["洁面是护肤第一步，晚间卸妆后使用，晨间油皮可用、干敏皮可只用清水。","Cleansing is step one, after makeup removal at night; oily skin may use it in the morning, dry/sensitive skin can rinse with water only.","세정은 첫 단계로 저녁 메이크업 제거 후 사용하고, 지성은 아침에도, 건성·민감성은 물로만 헹궈도 됩니다.","洗顔は第一歩で夜のクレンジング後に。脂性肌は朝も可、乾燥・敏感肌は水のみでも可。"],
 remover:["卸妆在洁面前，干手干脸按摩后乳化冲净。","Removal comes before cleansing: massage on dry hands/face, emulsify, rinse.","메이크업 제거는 세정 전, 마른 손과 얼굴에 마사지 후 유화해 헹굽니다.","クレンジングは洗顔前、乾いた手と顔でマッサージ後乳化して流す。"],
 toner:["化妆水在洁面后、精华前，起到打底与二次调理作用。","Toner goes after cleansing and before serum as a base and second conditioning step.","토너는 세안 후 세럼 전에 베이스와 2차 정돈 역할을 합니다.","化粧水は洗顔後・美容液前で、下地と二次整肌の役割。"],
 serum:["精华在化妆水后、面霜前；功效精华晚间为主，白天注意防晒。","Serum after toner, before cream; treatment serums mainly at night with daytime SPF.","세럼은 토너 후 크림 전, 기능 세럼은 주로 저녁에 쓰고 낮에는 자외선 차단을 하세요.","美容液は化粧水後・クリーム前。機能美容液は主に夜、昼はUVケアを。"],
 cream:["面霜在精华后封层，防晒与底妆在其之后。","Cream seals after serum; sunscreen and base makeup come after.","크림은 세럼 후 잠그고, 자외선 차단과 베이스 메이크업은 그 뒤입니다.","クリームは美容液後に封じ込め、日焼け止めとベースはその後。"],
 eyecream:["眼霜在精华后、面霜前点涂眼周。","Eye cream after serum, before face cream, dotted around eyes.","아이크림은 세럼 후 얼굴 크림 전에 눈가에 찍어 바릅니다.","アイクリームは美容液後・顔クリーム前に目元へ点置き。"],
 sunscreen:["防晒是晨间护肤最后一步、底妆前一步，用量不足等于没涂。","Sunscreen is the last morning skincare step before base makeup; too little means unprotected.","자외선 차단은 아침 스킨케어 마지막이자 베이스 메이크업 전 단계로, 양이 부족하면 바르지 않은 것과 같습니다.","日焼け止めは朝ケアの最後でベース前。量不足は塗っていないのと同じ。"],
 mask:["面膜在洁面后、后续保湿前，每周2–3次即可。","Mask after cleansing, before moisturising, 2–3 times weekly.","마스크는 세안 후 보습 전, 주 2–3회면 충분합니다.","マスクは洗顔後・保湿前、週2〜3回で十分。"],
 foundation:["粉底在防晒/妆前后，少量多次拍开再定妆。","Foundation after SPF/primer, patted in thin layers then set.","파운데이션은 자외선 차단/프라이머 후 소량을 여러 번 두드리고 세팅합니다.","ファンデーションはUV/下地後、少量を重ねて叩き込み固定。"],
 cushion:["气垫在妆前/防晒后拍打上妆，可随身补妆。","Cushion patted on after primer/SPF, portable for touch-ups.","쿠션은 프라이머/자외선 차단 후 두드려 바르고 휴대해 수정합니다.","クッションは下地/UV後に叩き込み、携帯して直しに。"],
 lip:["唇妆在底妆后，先润唇打底再上色。","Lip colour after base makeup, balm first then colour.","립 메이크업은 베이스 후 립밤을 먼저 바르고 색을 올립니다.","リップはベース後、リップクリームを先に塗ってから色を。"],
 eye:["眼妆在底妆后，先浅后深晕染。","Eye makeup after base, blend light to dark.","아이 메이크업은 베이스 후 연한 색부터 진한 색으로 블렌딩합니다.","アイメイクはベース後、淡い色から濃い色へぼかす。"],
 blush:["腮红在底妆后、定妆前轻扫。","Blush after base, before setting, swept on lightly.","블러셔는 베이스 후 세팅 전에 가볍게 쓸어 바릅니다.","チークはベース後・固定前に軽く掃く。"],
 setting:["定妆在全部底妆完成后轻压，补妆先吸油。","Setting after all base makeup, pressed lightly; blot oil before touch-ups.","세팅은 베이스 메이크업 완료 후 가볍게 누르고, 수정 전 유분을 제거합니다.","固定はベース完成後に軽く押さえ、直し前に皮脂を抑える。"],
 body:["身体护理在沐浴后3分钟内涂抹锁水最佳。","Body care within 3 minutes after showering seals moisture best.","바디케어는 샤워 후 3분 안에 바르면 보습 잠금이 가장 좋습니다.","ボディケアは入浴後3分以内が保湿封じ込めに最適。"],
 hair:["洗护顺序：洗发—护发/发膜—半干护发油。","Order: shampoo, conditioner/mask, oil on half-dry hair.","순서: 샴푸—컨디셔너/헤어 마스크—반쯤 마른 머리에 오일.","順序：シャンプー→コンディショナー/マスク→半乾きにオイル。"],
 kids:["儿童护理由监护人操作，先清洁后保湿，户外再防晒。","Adults apply for kids: cleanse, moisturise, then SPF outdoors.","어린이 케어는 보호자가 세정 후 보습, 야외에서는 자외선 차단을 합니다.","子供ケアは保護者が洗浄→保湿、屋外ではUVケア。"]};
function catTxt(map,cat){var v=map[cat]||map.cream;var i=li();return v[i]||v[0];}
function catScene(cat){var v=CAT_SCENE[cat]||CAT_SCENE.cream;var i=li();return[ v[i*2]||v[0], v[i*2+1]||v[1] ];}
function fill4(s,map){Object.keys(map).forEach(function(k){s=s.split("{"+k+"}").join(map[k]);});return s;}
function brandRichHtml(b,st,prods){
 var tierKey=b.tier==="luxury"?"tierAdviceLuxury":b.tier==="premium"?"tierAdvicePremium":b.tier==="mass"?"tierAdviceMass":b.tier==="derma"?"tierAdviceDerma":"tierAdviceMakeup";
 var budgetKey=(b.tier==="luxury")?"budgetHigh":(b.tier==="mass")?"budgetLow":"budgetMid";
 var story=fill4(t4("storyTpl"),{name:brandName(b),country:L(COUNTRY,b.country),tier:L(TIER,b.tier),
  yearTxt:YEARS[b.zh]?fill4(t4("yearTxt"),{year:YEARS[b.zh]}):"",
  groupTxt:b.group==="ind"?t4("indTxt"):fill4(t4("groupTxt"),{group:L(GROUP,b.group)}),
  specialty:joinList(b.cats.map(function(c){return L(CAT,c);})),
  ings:joinList(st.ings.slice(0,4).map(function(i){return L(ING,i);})),
  effs:joinList(st.effs.map(function(e){return L(EFFECT,e);})),
  band:priceBandTxt(st),n:prods.length});
 var catsSeen=[];prods.forEach(function(p){if(catsSeen.indexOf(p.cat)<0)catsSeen.push(p.cat);});
 var lineRows=catsSeen.map(function(c){
   var ps=prods.filter(function(p){return p.cat===c;});
   var prices=ps.map(function(p){return p.price;});
   var band=fmtPrice(Math.min.apply(null,prices))+(Math.max.apply(null,prices)>Math.min.apply(null,prices)?" – "+fmtPrice(Math.max.apply(null,prices)):"");
   return '<li>'+esc(fill4(t4("lineRow"),{cat:L(CAT,c),n:ps.length,band:band,
     names:joinList(byRating(ps).slice(0,4).map(function(p){return productName(p);}))+ (ps.length>4?" …":"")}))+'</li>';}).join("");
 var stars=byRating(prods).slice(0,3).map(function(p){
   return '<li>'+esc(fill4(t4("starRow"),{pname:productName(p),price:fmtPrice(p.price),rating:p.rating.toFixed(2),
     value:valueScore(p).toFixed(1),vlabel:valueLabel(valueScore(p)),
     effs:joinList(p.effects.map(function(e){return L(EFFECT,e);})),
     ings:joinList(p.ing.map(function(i){return L(ING,i);})),size:p.size}))+'</li>';}).join("");
 var byValue=prods.slice().sort(function(x,y){return valueScore(y)-valueScore(x);});
 var worth=byValue.slice(0,3).map(function(p){return '<li>'+esc(fill4(t4("valueRow"),{pname:productName(p),price:fmtPrice(p.price),value:valueScore(p).toFixed(1),rating:p.rating.toFixed(2)}))+'</li>';}).join("");
 var notWorth=byValue.slice(-3).reverse().map(function(p){return '<li>'+esc(fill4(t4("valueRow"),{pname:productName(p),price:fmtPrice(p.price),value:valueScore(p).toFixed(1),rating:p.rating.toFixed(2)}))+'</li>';}).join("");
 var guide=fill4(t4("buyGuideTpl"),{skins:joinList(st.skins.map(function(s){return L(SKIN,s);})),
   tierAdvice:t4(tierKey),band:priceBandTxt(st),budgetAdvice:t4(budgetKey)});
 var storeN=0;try{storeN=STORES.filter(function(s){return storeSellsBrand(s,b);}).length;}catch(e){}
 var service=fill4(t4("serviceTpl"),{stores:storeN});
 return '<div class="panel rich-panel"><h3>'+esc(t4("storyT"))+'</h3><p class="note" style="font-size:14.5px">'+esc(story)+'</p>'
  +'<h3 style="margin-top:18px">'+esc(t4("linesT"))+'</h3><p class="note">'+esc(fill4(t4("linesIntro"),{n:prods.length}))+'</p><ul class="rich-list">'+lineRows+'</ul>'
  +'<h3 style="margin-top:18px">'+esc(t4("starT"))+'</h3><p class="note">'+esc(fill4(t4("starIntro"),{name:brandName(b)}))+'</p><ul class="rich-list">'+stars+'</ul>'
  +'<h3 style="margin-top:18px">'+esc(t4("buyGuideT"))+'</h3><p class="note" style="font-size:14.5px">'+esc(guide)+'</p>'
  +'<h3 style="margin-top:18px">'+esc(t4("worthT"))+'</h3><p class="note">'+esc(t4("worthIntro"))+'</p><ul class="rich-list">'+worth+'</ul>'
  +'<h3 style="margin-top:18px">'+esc(t4("notWorthT"))+'</h3><p class="note">'+esc(t4("notWorthIntro"))+'</p><ul class="rich-list">'+notWorth+'</ul>'
  +'<h3 style="margin-top:18px">'+esc(t4("serviceT"))+'</h3><p class="note" style="font-size:14.5px">'+esc(service)+'</p></div>';}
function productRichHtml(p){
 var b=p.brand,up=unitPrice(p),v=valueScore(p);
 var isMakeup=["lip","eye","blush","foundation","cushion","setting"].indexOf(p.cat)>=0;
 var claimExtra=p.cat==="kids"?t4("claimExtraKids"):isMakeup?t4("claimExtraMakeup")
   :(b.tier==="derma"||p.ing.indexOf("retinol")>=0||p.ing.indexOf("aha")>=0||p.ing.indexOf("bha")>=0)?t4("claimExtraDerma"):t4("claimExtraBase");
 var claims=fill4(t4("claimsTpl"),{effs:joinList(p.effects.map(function(e){return L(EFFECT,e);})),
   ings:joinList(p.ing.map(function(i){return L(ING,i);})),cat:L(CAT,p.cat),
   skins:joinList(p.skin.map(function(s){return L(SKIN,s);})),size:p.size,price:fmtPrice(p.price),claimExtra:claimExtra});
 var texture=fill4(t4("textureTpl"),{texture:catTxt(CAT_TEX,p.cat),
   scent:isMakeup||b.tier==="luxury"?t4("scentFragrance"):t4("scentMild"),
   shade:isMakeup?t4("shadeMakeup"):t4("shadeNone")});
 var sc=catScene(p.cat);
 var scene=fill4(t4("sceneTpl"),{scene:sc[0],season:sc[1],skins:joinList(p.skin.map(function(s){return L(SKIN,s);}))});
 var finish=fill4(t4("finishTpl"),{finish:catTxt(CAT_FINISH,p.cat),
   effs:joinList(p.effects.map(function(e){return L(EFFECT,e);}))});
 var pack=fill4(t4("packTpl"),{pack:catTxt(CAT_PACK,p.cat),size:p.size,price:fmtPrice(p.price),
   unitTxt:up?fill4(t4("unitTxt"),{unit:up.val+" "+up.unit}):""});
 var usage=(t2("usageByCat")||{})[p.cat]||"";
 var how=fill4(t4("howTpl"),{usage:usage,order:catTxt(CAT_ORDER_TXT,p.cat)});
 var series=byRating(PRODUCTS.filter(function(x){return x.brand===b&&x.id!==p.id;})).slice(0,5)
   .map(function(x){return '<li>'+esc(productName(x))+'（'+esc(L(CAT,x.cat))+' · '+esc(fmtPrice(x.price))+'）</li>';}).join("");
 var harsh=p.ing.indexOf("retinol")>=0||p.ing.indexOf("aha")>=0||p.ing.indexOf("bha")>=0;
 var a1=fill4((p.skin.indexOf("sensitive")>=0&&!harsh)?t4("faqSensitiveYes"):t4("faqSensitiveNo"),
   {skins:joinList(p.skin.map(function(s){return L(SKIN,s);}))});
 var a2=p.cat==="kids"?fill4(t4("faqKidsYes"),{age:kidsAgeTxt(b)}):t4("faqKidsNo");
 var sizeNum=parseFloat(p.size)||30;
 var weeks=sizeNum<=15?t4("weeksShort"):sizeNum<=60?t4("weeksMid"):t4("weeksLong");
 var a4=fill4(t4("faqTime"),{size:p.size,weeks:weeks});
 var alts=cheaperAlternatives(p);
 var altHtml=alts.length?'<h3 style="margin-top:18px">'+esc(t4("altCompareT"))+'</h3><ul class="rich-list">'
   +alts.map(function(x){return '<li>'+esc(fill4(t4("altRow"),{pname:productName(x),brand:brandName(x.brand),
     price:fmtPrice(x.price),rating:x.rating.toFixed(2),value:valueScore(x).toFixed(1),
     diff:fmtPrice(p.price-x.price)}))+'</li>';}).join("")+'</ul>':"";
 return '<div class="panel rich-panel"><h3>'+esc(t4("claimsT"))+'</h3><p class="note" style="font-size:14.5px">'+esc(claims)+'</p>'
  +'<p class="note">'+esc(t4("claimsNote"))+'</p>'
  +'<h3 style="margin-top:18px">'+esc(t4("textureT"))+'</h3><p class="note" style="font-size:14.5px">'+esc(texture)+'</p>'
  +'<h3 style="margin-top:18px">'+esc(t4("sceneT"))+'</h3><p class="note" style="font-size:14.5px">'+esc(scene)+'</p>'
  +'<h3 style="margin-top:18px">'+esc(t4("finishT"))+'</h3><p class="note" style="font-size:14.5px">'+esc(finish)+'</p>'
  +'<h3 style="margin-top:18px">'+esc(t4("packT"))+'</h3><p class="note" style="font-size:14.5px">'+esc(pack)+'</p>'
  +'<h3 style="margin-top:18px">'+esc(t4("howT"))+'</h3><p class="note" style="font-size:14.5px">'+esc(how)+'</p>'
  +(series?'<h3 style="margin-top:18px">'+esc(t4("seriesT"))+'</h3><p class="note">'+esc(t4("seriesIntro"))+'</p><ul class="rich-list">'+series+'</ul>':"")
  +altHtml
  +'<h3 style="margin-top:18px">'+esc(t4("faqT"))+'</h3><dl class="kv">'
  +'<dt>'+esc(t4("faqQ1"))+'</dt><dd>'+esc(a1)+'</dd>'
  +'<dt>'+esc(t4("faqQ2"))+'</dt><dd>'+esc(a2)+'</dd>'
  +'<dt>'+esc(t4("faqQ3"))+'</dt><dd>'+esc(pairingTxt(p))+'</dd>'
  +'<dt>'+esc(t4("faqQ4"))+'</dt><dd>'+esc(a4)+'</dd></dl></div>';}


ICONS.book='<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>';
ICONS.spark='<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>';
function scoreBars(st){var rows=[[t2("scoreOverall"),st.overall],[t("scoreRep"),parseFloat(st.rep)],
 [t("scoreIng"),parseFloat(st.ingS)],[t("scoreValue"),st.vavg],[t2("scoreMild"),parseFloat(st.mild)]];
 return rows.map(function(r){return '<div class="score-row"><span>'+esc(r[0])+'</span>'
  +'<span class="bar"><i style="width:'+(r[1]/5*100)+'%"></i></span><b>'+r[1].toFixed(1)+' / 5</b></div>';}).join("");}
function prosConsHtml(pc,prosLabel,consLabel){
 return '<div class="proscons"><div class="pc pros"><h4>'+esc(prosLabel)+'</h4><ul>'
  +pc.pros.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul></div>'
  +'<div class="pc cons"><h4>'+esc(consLabel)+'</h4><ul>'
  +pc.cons.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul></div></div>';}
function negHtml(b){var n=negList(b);
 if(!n.length)return '<div class="panel"><h3>'+esc(t2("negTitle"))+'</h3><p class="note">'+esc(t2("negNone"))+'</p></div>';
 return '<div class="panel"><h3>'+esc(t2("negTitle"))+'</h3>'+n.map(function(x){
  return '<div class="neg-item"><span class="tag gold">'+esc(x.date)+'</span> <span class="note">'+esc(t("source"))+' · '+esc(x.src)+'</span>'
   +'<p class="note" style="font-size:14.5px;margin:8px 0">'+esc(x.s[state.lang])+'</p>'
   +'<a class="buy-btn ghost" href="'+x.url+'" target="_blank" rel="noopener">'+esc(t("readOriginal"))+icon("ext",14)+'</a></div>';}).join("")+'</div>';}
function kidsPanelBrand(b){var kind=kidsBrandKind(b);
 var txt=kind==="yes"?t2("kidsYesTxt").replace("{age}",kidsAgeTxt(b)):kind==="only"?t2("kidsBrandTxt")
  :t2("kidsNoTxt").replace("{why}",brandProducts(b).length?kidsWhy(brandProducts(b)[0]):t2("whyAdult"));
 return '<div class="panel"><h3>'+esc(t2("kidsTitle"))+' '+kidsBadge(kind)+'</h3>'
  +'<p class="note" style="font-size:14.5px">'+esc(txt)+'</p></div>';}
function viewBrand(){var b=BRANDS[state.brandId];if(!b)return viewBrands();
 var st=brandStats(b),prods=byRating(st.ps),c=colors(b.en),pc=brandProsCons(b,st);
 var kind=kidsBrandKind(b);
 var pos=b.tier==="luxury"?t2("posHigh"):b.tier==="mass"?t2("posCheap"):b.tier==="derma"?t2("posDerma")
  :b.tier==="makeup"?t2("posMakeup"):t2("posMid");
 var best=prods.slice().sort(function(x,y){return valueScore(y)-valueScore(x);})[0];
 var worst=prods.slice().sort(function(x,y){return valueScore(x)-valueScore(y);})[0];
 var intro=brandIntro(b);
 var kv='<dt>'+esc(t("brandCountry"))+'</dt><dd>'+esc(L(COUNTRY,b.country))+'</dd>'
  +(YEARS[b.zh]?'<dt>'+esc(t2("founded"))+'</dt><dd>'+YEARS[b.zh]+'</dd>':'')
  +'<dt>'+esc(t("brandGroup"))+'</dt><dd>'+esc(b.group==="ind"?t("groupIndependent"):L(GROUP,b.group))+'</dd>'
  +'<dt>'+esc(t("brandTier"))+'</dt><dd>'+esc(L(TIER,b.tier))+'</dd>'
  +'<dt>'+esc(t("brandSpecialty"))+'</dt><dd>'+esc(joinList(b.cats.map(function(x){return L(CAT,x);}))) +'</dd>'
  +'<dt>'+esc(t2("coreIngRoute"))+'</dt><dd>'+esc(joinList(st.ings.map(function(i){return L(ING,i);}))) +'</dd>'
  +'<dt>'+esc(t2("mainEffects"))+'</dt><dd>'+esc(joinList(st.effs.map(function(e){return L(EFFECT,e);}))) +'</dd>'
  +'<dt>'+esc(t2("suitableFor"))+'</dt><dd>'+esc(joinList(st.skins.map(function(s){return L(SKIN,s);}))) +'</dd>'
  +'<dt>'+esc(t2("priceBand"))+'</dt><dd>'+esc(priceBandTxt(st))+' · '+esc(t("refPrice"))+'</dd>'
  +'<dt>'+esc(t2("valuePos"))+'</dt><dd>'+esc(pos)+' · '+esc(t2("valueScore"))+' '+st.vavg.toFixed(1)+' / 5（'+esc(valueLabel(st.vavg))+'）</dd>'
  +(best?'<dt>'+esc(t2("worthBuy"))+'</dt><dd>'+esc(productName(best))+' · '+fmtPrice(best.price)+'</dd>':'')
  +(worst&&prods.length>1?'<dt>'+esc(t2("notWorth"))+'</dt><dd>'+esc(productName(worst))+' · '+fmtPrice(worst.price)+'</dd>':'');
 var ingRows=st.ings.map(function(i){return '<div class="ing-row"><b>'+esc(L(ING,i))+'</b><span>'+esc(ingEff(i))+'</span></div>';}).join("");
 return '<button class="back-btn" data-action="nav" data-id="brands">'+icon("back",16)+esc(t("back"))+'</button>'
  +'<div class="detail-hero">'+(prods.length?'<div class="detail-ph imgph">'+prodImg(prods[0],"pimg",1)+'</div>':'<div class="detail-ph" style="background:linear-gradient(140deg,'+c[0]+','+c[1]+')"><span class="mono">'+esc(brandName(b).slice(0,2))+'</span><span class="bn">'+esc(b.en)+'</span></div>')
  +'<div><span class="tag gold">'+esc(L(COUNTRY,b.country))+'</span> <span class="tag">'+esc(L(TIER,b.tier))+'</span> '+kidsBadge(kind)
  +'<h1 class="page-title" style="margin:12px 0 4px">'+esc(brandName(b))+'</h1>'
  +'<p class="note" style="font-size:15px">'+esc(intro)+'</p>'
  +'<div class="panel" style="margin-top:14px"><h3>'+esc(t2("intro"))+'</h3><dl class="kv">'+kv+'</dl></div></div></div>'
  +brandRichHtml(b,st,prods)
  +'<div class="panel"><h3>'+esc(t2("review"))+' '+st.overall.toFixed(1)+' / 5</h3>'+scoreBars(st)
  +'<p class="note" style="margin-top:12px">'+esc(t2("reviewNote"))+'</p>'
  +prosConsHtml(pc,t2("pros"),t2("cons"))+'</div>'
  +'<div class="panel"><h3>'+esc(t2("ingEffTitle"))+'</h3>'+ingRows+'</div>'
  +kidsPanelBrand(b)+negHtml(b)+brandStoresHtml(b)
  +(prods.length?'<section>'+secHead(t("brandProducts"))+'<div class="grid">'
    +prods.map(function(p){return productCard(p);}).join("")+'</div></section>':'');}
function viewProduct(){var p=PRODUCTS[state.productId];if(!p)return viewProducts();
 var b=p.brand,c=colors(b.en+p.cat),ss=subScores(p),chs=channels(p);
 var pricedChs=chs.filter(function(x){return x.price!=null;});
 var minPrice=pricedChs.length?Math.min.apply(null,pricedChs.map(function(x){return x.price;})):null;
 var fav=state.favs[p.id],v=valueScore(p),up=unitPrice(p),pc=productProsCons(p);
 var desc=t("descTpl").replace("{brand}",brandName(b)).replace("{cat}",L(CAT,p.cat))
  .replace("{effects}",joinList(p.effects.map(function(e){return L(EFFECT,e);})))
  .replace("{ing}",joinList(p.ing.map(function(e){return L(ING,e);})))
  .replace("{skin}",joinList(p.skin.map(function(s){return L(SKIN,s);})));
 var related=byRating(PRODUCTS.filter(function(x){return x.cat===p.cat&&x.id!==p.id;})).slice(0,4);
 var alts=cheaperAlternatives(p);
 var lh=p.sync?syncLowHigh(p):null;
 var rows=chs.map(function(ch){
  var sold=ch.flags&&ch.flags.indexOf("soldout")>=0;
  var low=!!lh&&ch.real&&!sold&&Math.abs(ch.price-lh.loCny)<0.01&&lh.hiCny>lh.loCny;
  var meta="";
  if(ch.real&&ch.price!=null){
   var fl=(ch.flags||[]).map(function(f){return psT(f);});
   meta='<div class="note" style="font-size:12px">'+esc([ch.ship].concat(fl).concat([psT("checkedOn")+" "+PRICE_SYNC_DATE]).filter(Boolean).join(" · "))+'</div>';}
  var priceCell;
  if(ch.price==null)priceCell='<span class="note">'+esc(psT("none"))+'</span>';
  else if(ch.real){
   priceCell='<span class="price">'+esc(ch.native)+'</span>';
   if(curCode()!==ch.cur)priceCell+='<div class="note" style="font-size:12px">'+esc(psT("approx"))+" "+esc(fmtPrice(ch.price))+'</div>';
   if(low)priceCell+='<div class="note" style="font-size:12px;color:var(--good);font-weight:700">'+esc(psT("saveVs"))+" "+esc(fmtPrice(lh.hiCny-lh.loCny))+" ("+Math.round((1-lh.loCny/lh.hiCny)*100)+'%)</div>';
  }else priceCell='<span class="price">'+fmtPrice(ch.price)+'</span>';
  return '<tr class="'+(low?"lowest":"")+'"><td><b>'+esc(ch.name)+'</b>'
   +(low?'<span class="lowest-badge">'+esc(t("lowest"))+'</span>':'')+meta+'</td>'
   +'<td>'+priceCell+'</td>'
   +'<td class="note">'+esc(p.size)+'</td>'
   +'<td style="text-align:right"><a class="buy-btn'+(low?"":" ghost")+'" href="'+ch.url+'" target="_blank" rel="noopener">'+esc(ch.official?officialTxt():t("buy"))+icon("ext",14)+'</a></td></tr>';}).join("");
 var diffRows=syncDiffRows(p).map(function(r){
  var unit=r[7]?psNative(Math.round(r[1]/r[7]*10)/10,r[2])+"/"+(r[8]==="sheet"?psT("sheet"):r[8]):"";
  var fl=(r[4]||[]).map(function(f){return psT(f);});
  return '<tr><td><b>'+esc(psT(r[0]))+'</b><div class="note" style="font-size:12px">'
   +esc([psShip(r[3])].concat(fl).concat([psT("checkedOn")+" "+PRICE_SYNC_DATE]).filter(Boolean).join(" · "))+'</div></td>'
   +'<td><span class="price">'+esc(psNative(r[1],r[2]))+'</span>'
   +(unit?'<div class="note" style="font-size:12px">'+esc(psT("perUnit"))+" "+esc(unit)+'</div>':'')+'</td>'
   +'<td class="note">'+esc(psT(r[6]))+" "+esc(r[7]+(r[8]==="sheet"?psT("sheet"):r[8]))+'</td>'
   +'<td style="text-align:right"><a class="buy-btn ghost" href="'+r[5]+'" target="_blank" rel="noopener">'+esc(t("buy"))+icon("ext",14)+'</a></td></tr>';}).join("");
 var diffHtml=diffRows?'<h3 style="margin-top:18px">'+esc(psT("diffTitle"))+'</h3>'
  +'<table class="compare"><tbody>'+diffRows+'</tbody></table>':"";
 var isKids=p.cat==="kids";
 var kidsTxt=isKids?t2("kidsYesTxt").replace("{age}",kidsAgeTxt(b))
  :t2("kidsNoTxt").replace("{why}",kidsWhy(p));
 var ingRows=p.ing.map(function(i){return '<div class="ing-row"><b>'+esc(L(ING,i))+'</b><span>'+esc(ingEff(i))+'</span></div>';}).join("");
 var neg=negList(b);
 return '<button class="back-btn" data-action="nav" data-id="products">'+icon("back",16)+esc(t("back"))+'</button>'
  +'<div class="detail-hero"><div class="detail-ph imgph">'+prodImg(p,"pimg",1)+'</div>'
  +'<div><span class="tag gold">'+esc(L(COUNTRY,b.country))+'</span> <span class="tag">'+esc(L(CAT,p.cat))+'</span> '
  +(p.cat==="cream"&&p.use?'<span class="tag gold">'+esc(L(USE,p.use))+'</span> ':'')
  +kidsBadge(isKids?"yes":"no")
  +'<h1 class="page-title" style="margin:12px 0 4px">'+esc(brandName(b))+' · '+esc(productName(p))+'</h1>'
  
  +'<p class="note" style="font-size:15px;margin-top:12px">'+esc(desc)+'</p>'
  +'<div style="display:flex;align-items:center;gap:16px;margin-top:14px;flex-wrap:wrap">'
  +'<span class="price" style="font-size:30px">'+fmtPrice(p.price)+'</span><span class="note">'+esc(t("refPrice"))+' · '+esc(p.size)
  +(up?' · '+esc(t2("perUnit"))+' '+up.val+' '+esc(up.unit):'')+'</span>'+gradeBadge(p)
  +stars(p.rating)+'<span class="note">'+esc(t("rating"))+'</span></div>'
  +'<div class="btn-row"><button class="big-fav'+(fav?" on":"")+'" data-action="fav" data-id="'+p.id+'">'
  +icon("heart",18,!!fav)+esc(fav?t("favRemove"):t("favAdd"))+'</button>'
  +'<button class="big-fav" data-action="copy" data-id="'+p.id+'">'+icon("copy",17)+esc(t("copyName"))+'</button>'
  +'<button class="big-fav" data-action="brand" data-id="'+b.id+'">'+esc(brandName(b))+icon("chev",15)+'</button></div>'
  +'<div class="panel"><dl class="kv">'
  +'<dt>'+esc(t("suitableSkin"))+'</dt><dd>'+esc(joinList(p.skin.map(function(s){return L(SKIN,s);}))) +'</dd>'
  +'<dt>'+esc(t("effects"))+'</dt><dd>'+esc(joinList(p.effects.map(function(e){return L(EFFECT,e);}))) +'</dd>'
  +'<dt>'+esc(t("coreIng"))+'</dt><dd>'+esc(joinList(p.ing.map(function(e){return L(ING,e);}))) +'</dd>'
  +'<dt>'+esc(t("size"))+'</dt><dd>'+esc(p.size)+(up?' · '+esc(t2("perUnit"))+' '+up.val+' '+esc(up.unit):'')+'</dd>'
  +(p.cat==="cream"&&p.use?'<dt>'+esc(t3("useTime"))+'</dt><dd>'+esc(L(USE,p.use))+' · '+esc(t3("useTime_"+p.use))+'</dd>':'')
  +'<dt>'+esc(t("brandGroup"))+'</dt><dd>'+esc(b.group==="ind"?t("groupIndependent"):L(GROUP,b.group))+'</dd>'
  +'</dl></div></div></div>'
  +productRichHtml(p)
  +'<div class="panel"><h3>'+esc(t2("prodReview"))+' '+p.rating.toFixed(2)+' / 5</h3>'
  +'<div class="subscores"><div class="subscore"><b>'+ss.rep+'</b><span>'+esc(t("scoreRep"))+' 40%</span></div>'
  +'<div class="subscore"><b>'+ss.ing+'</b><span>'+esc(t("scoreIng"))+' 35%</span></div>'
  +'<div class="subscore"><b>'+v.toFixed(1)+'</b><span>'+esc(t2("valueScore"))+'</span></div></div>'
  +prosConsHtml(pc,t2("prodPros"),t2("prodCons"))
  +'<p class="note" style="margin-top:12px">'+esc(t("rankMethodText"))+'</p></div>'
  +'<div class="panel"><h3>'+esc(t2("valueTitle"))+' · '+v.toFixed(1)+' / 5（'+esc(valueLabel(v))+'）</h3>'
  +'<p class="note">'+esc(t2("valueNote"))+'</p>'
  +(alts.length?'<h4 style="margin:16px 0 10px">'+esc(t2("cheaperAlt"))+'</h4><div class="grid">'
    +alts.map(function(x){return productCard(x);}).join("")+'</div>'
    :'<p class="note" style="margin-top:10px">'+esc(t2("altNone"))+'</p>')+'</div>'
  +'<div class="panel"><h3>'+esc(t2("ingEffTitle"))+'</h3>'+ingRows
  +'<dl class="kv" style="margin-top:14px"><dt>'+esc(t2("caution"))+'</dt><dd>'+esc(cautionTxt(p))+'</dd>'
  +'<dt>'+esc(t2("usage"))+'</dt><dd>'+esc(p.cat==="cream"&&p.use?t3("usageCream_"+p.use):(t2("usageByCat")[p.cat]||""))+'</dd>'
  +'<dt>'+esc(t2("pairing"))+'</dt><dd>'+esc(pairingTxt(p))+'</dd></dl></div>'
  +'<div class="panel"><h3>'+esc(t2("kidsTitle"))+' '+kidsBadge(isKids?"yes":"no")+'</h3>'
  +'<p class="note" style="font-size:14.5px">'+esc(kidsTxt)+'</p></div>'
  +(neg.length?negHtml(b):'')
  +'<div class="panel"><h3>'+esc(t("compareTitle"))+'</h3>'
  +'<table class="compare"><thead><tr><th>'+esc(t("channel"))+'</th><th>'+esc(t("price"))+'</th><th>'+esc(t("size"))+'</th><th></th></tr></thead>'
  +'<tbody>'+rows+offlineRows(p)+'</tbody></table>'+diffHtml+'<p class="note" style="margin-top:12px">'+esc(t("priceNote"))+' '+esc(fxNote())+'</p></div>'
  +(related.length?'<section>'+secHead(t("related"))+'<div class="grid">'
    +related.map(function(x){return productCard(x);}).join("")+'</div></section>':'');}
function sortedProducts(list){var arr=list.slice();
 if(state.sort==="priceAsc")arr.sort(function(a,b){return a.price-b.price;});
 else if(state.sort==="priceDesc")arr.sort(function(a,b){return b.price-a.price;});
 else if(state.sort==="value")arr.sort(function(a,b){return valueScore(b)-valueScore(a)||b.rating-a.rating;});
 else arr.sort(function(a,b){return b.rating-a.rating||a.price-b.price;});
 return arr;}
function filterToolbar(count){
 var catChips='<div class="chips"><button class="chip'+(state.fCat==="ALL"?" on":"")+'" data-action="fCat" data-id="ALL">'+esc(t("all"))+'</button>'
  +CAT_ORDER.map(function(c){return '<button class="chip'+(state.fCat===c?" on":"")+'" data-action="fCat" data-id="'+c+'">'+esc(L(CAT,c))+'</button>';}).join("")+'</div>';
 return '<div class="toolbar">'+countryChips(state.fCountry,"fCountry")+'<span class="sp"></span>'
  +'<select id="sort-select" aria-label="'+esc(t("sortRating"))+'">'
  +'<option value="rating"'+(state.sort==="rating"?" selected":"")+'>'+esc(t("sortRating"))+'</option>'
  +'<option value="value"'+(state.sort==="value"?" selected":"")+'>'+esc(t2("sortValue"))+'</option>'
  +'<option value="priceAsc"'+(state.sort==="priceAsc"?" selected":"")+'>'+esc(t("sortPriceAsc"))+'</option>'
  +'<option value="priceDesc"'+(state.sort==="priceDesc"?" selected":"")+'>'+esc(t("sortPriceDesc"))+'</option></select>'
  +'<span class="count-note">'+esc(t("resultsN").replace("{n}",count))+'</span></div>'
  +'<div style="margin-bottom:18px">'+catChips+'</div>'
  +(state.fCat==="cream"?'<div class="chips" style="margin:-6px 0 18px">'
    +[["ALL",t("all")],["day",L(USE,"day")],["night",L(USE,"night")],["both",L(USE,"both")]].map(function(u){
      return '<button class="chip'+(state.fUse===u[0]?" on":"")+'" data-action="fUse" data-id="'+u[0]+'">'+esc(u[1])+'</button>';}).join("")+'</div>':'');}
function viewRank(){
 var modes=[["all","rankAll"],["cat","rankByCat"],["country","rankByCountry"],["value",null]];
 var tabs='<div class="chips">'+modes.map(function(m){
  var label=m[1]?t(m[1]):t2("rankValue");
  return '<button class="chip'+(state.rankMode===m[0]?" on":"")+'" data-action="rankMode" data-id="'+m[0]+'">'+esc(label)+'</button>';}).join("")+'</div>';
 var sub="";
 if(state.rankMode==="cat")sub='<div class="chips" style="margin-top:12px">'+CAT_ORDER.map(function(c){
  return '<button class="chip'+(state.rankCat===c?" on":"")+'" data-action="rankCat" data-id="'+c+'">'+esc(L(CAT,c))+'</button>';}).join("")+'</div>';
 if(state.rankMode==="cat"&&state.rankCat==="cream")sub+='<div class="chips" style="margin-top:12px">'
  +[["ALL",t("all")],["day",L(USE,"day")],["night",L(USE,"night")],["both",L(USE,"both")]].map(function(u){
   return '<button class="chip'+(state.rankUse===u[0]?" on":"")+'" data-action="rankUse" data-id="'+u[0]+'">'+esc(u[1])+'</button>';}).join("")+'</div>';
 if(state.rankMode==="country")sub='<div class="chips" style="margin-top:12px">'+["KR","CN","JP","INTL"].map(function(c){
  return '<button class="chip'+(state.rankCountry===c?" on":"")+'" data-action="rankCountry" data-id="'+c+'">'+esc(L(COUNTRY,c))+'</button>';}).join("")+'</div>';
 var list=PRODUCTS.filter(function(p){
  if(state.rankMode==="cat")return p.cat===state.rankCat&&(state.rankCat!=="cream"||state.rankUse==="ALL"||p.use===state.rankUse);
  if(state.rankMode==="country")return p.brand.country===state.rankCountry;
  return true;});
 if(state.rankMode==="value")list=list.slice().sort(function(a,b){return valueScore(b)-valueScore(a)||b.rating-a.rating;}).slice(0,20);
 else list=byRating(list).slice(0,20);
 return '<h1 class="page-title">'+esc(t("rankTitle"))+'</h1>'
  +tabs+sub+'<div class="rank-list" style="margin-top:18px">'
  +list.map(function(p,i){return rankRow(p,i);}).join("")+'</div>'
  +'<div class="panel"><h3>'+esc(t("rankMethod"))+'</h3><p class="note">'+esc(t("rankMethodText"))+'</p>'
  +'<p class="note" style="margin-top:8px">'+esc(t2("valueNote"))+'</p></div>';}

var KNOW_CATS={basics:["护肤基础","Skincare Basics","스킨케어 기초","スキンケア基礎"],
 ingredients:["成分百科","Ingredient Encyclopedia","성분 백과","成分百科"],
 concerns:["功效专题","Concern Guides","효능 주제","効能特集"],
 sun:["防晒知识","Sun Protection","선케어 지식","日焼け止め知識"],
 makeup:["彩妆技巧","Makeup Techniques","메이크업 테크닉","メイクテクニック"],
 bodyhair:["身体与头发","Body & Hair","바디·헤어","ボディ・ヘア"],
 people:["特殊人群","Special Groups","특수 대상","特殊な対象"],
 seasons:["季节护肤","Seasonal Skincare","계절 스킨케어","季節のスキンケア"],
 myths:["误区辟谣","Myth Busting","오해 바로잡기","誤解の解消"],
 medical:["医美常识","Aesthetic Medicine Basics","의료미용 상식","美容医療の常識"],
 shopping:["选购与真假辨别","Shopping & Authenticity","구매·진품 판별","購入・真贋判別"],
 storage:["保质期与储存","Expiry & Storage","유통기한·보관","使用期限・保管"],
 skincare:["护肤进阶","Skincare","스킨케어","スキンケア"],
 hair:["头发护理","Hair Care","헤어 케어","ヘアケア"],
 body:["身体护理","Body Care","바디 케어","ボディケア"],
 men:["男士护理","Men's Care","남성 케어","メンズケア"],
 kids:["儿童护理","Kids Care","어린이 케어","キッズケア"],
 safety:["安全与成分","Safety","안전·성분","安全・成分"]};
function A(cat,ing,t,s1,s2,s3,pts){return{cat:cat,ing:ing,t:t,secs:[s1,s2,s3],pts:pts};}
var ARTICLES=[
A("basics",null,{
"zh":"防晒补涂怎么做才不花妆",
"en":"How to Reapply Sunscreen Without Ruining Makeup",
"ko":"메이크업을 망치지 않는 선크림 덧바르기",
"ja":"メイクを崩さない日焼け止めの塗り直し"
},[{"zh": "为什么要补涂", "en": "Why reapplication matters", "ko": "덧바르기가 필요한 이유", "ja": "塗り直しが必要な理由"}, {"zh": "防晒膜会随着出汗、擦拭和皮脂分泌逐渐变得不均匀，单靠清晨涂的一次很难维持整天。出门前涂够量只是第一步，长时间在户外时补涂才能让防护保持完整。阴天和靠窗久坐时紫外线依然存在，也不要因为没晒热就省掉这一步。", "en": "Sunscreen film becomes uneven with sweat, rubbing, and sebum, so one morning layer rarely lasts all day. Applying enough before going out is only the first step, and reapplying during long outdoor time keeps coverage complete. Ultraviolet light is present on cloudy days and beside windows, so do not skip it just because your skin does not feel hot.", "ko": "자외선 차단막은 땀과 마찰, 피지로 인해 점점 고르지 않게 되므로 아침 한 번만으로는 하루 종일 유지하기 어렵습니다. 외출 전 충분히 바르는 것은 첫 단계일 뿐이며, 야외에 오래 있을 때는 덧발라야 차단이 유지됩니다. 흐린 날이나 창가에 오래 앉아 있을 때도 자외선은 있으므로 뜨겁지 않다고 생략하지 마세요.", "ja": "日焼け止めの膜は汗や摩擦、皮脂で徐々にムラになり、朝の一度だけでは一日持ちにくいものです。外出前に十分塗るのは第一歩で、屋外に長くいる場合は塗り直してカバーを保ちましょう。曇りの日や窓際に長く座るときも紫外線はあるため、熱く感じないからと省かないでください。"}],[{"zh": "什么时候补", "en": "When to reapply", "ko": "언제 덧바를까", "ja": "いつ塗り直すか"}, {"zh": "持续在户外时建议每两小时左右补一次，游泳、出汗多或用毛巾擦过脸后应提前补。通勤和午休外出前先补好，再等几分钟让成膜稳定，不要涂完立刻戴口罩摩擦。傍晚回家路上仍有日照时，同样按户外时长判断，而不是只看钟点。", "en": "During continuous outdoor time, reapply about every two hours, and sooner after swimming, heavy sweating, or wiping your face with a towel. Reapply before commuting or a lunch walk, then wait a few minutes for the film to set before a mask rubs it. If the trip home is still sunny, judge by time outdoors rather than by the clock alone.", "ko": "계속 야외에 있을 때는 약 두 시간마다 덧바르고, 수영이나 땀이 많았거나 수건으로 얼굴을 닦은 뒤에는 더 일찍 덧바르세요. 출퇴근이나 점심 산책 전에 덧바른 뒤 몇 분 기다려 막이 안정된 후 마스크를 쓰는 것이 좋습니다. 퇴근길에도 햇빛이 있다면 시각만이 아니라 야외에 있는 시간으로 판단하세요.", "ja": "屋外に続けている場合は約2時間ごとに塗り直し、水泳や大量の汗、タオルで顔を拭いた後は早めに塗り直してください。通勤や昼の外出前に塗り、数分待って膜を落ち着かせてからマスクで擦れないようにしましょう。帰宅時も日差しがある場合は、時刻だけでなく屋外にいる時間で判断してください。"}],[{"zh": "带妆怎么补", "en": "Reapplying over makeup", "ko": "메이크업 위에 덧바르기", "ja": "メイクの上から塗り直す"}, {"zh": "带妆时先用纸巾轻轻按压多余油光，不要来回擦，以免底妆斑驳。把防晒挤在手背，用海绵或粉扑少量多次地按压上脸，鼻翼、颧骨和额头这些高处要重点照顾。补完后再薄压一层散粉定妆，妆面会比直接推开涂抹更干净。 耳廓、发际线、颈部前侧和手背常被漏掉，补涂时要顺手带到。嘴唇可选用带防晒值的润唇产品，户外时间长时也要记得补。防晒喷雾适合身体大面积补涂，但面部使用时要先喷在手上再按压，避免吸入和涂抹不匀。", "en": "Over makeup, first press away excess shine gently with a tissue without rubbing back and forth. Put sunscreen on the back of your hand and press it on in small amounts with a sponge or puff, focusing on the nose, cheekbones, and forehead. Finish with a light layer of loose powder for a cleaner result than dragging product across the face. The ears, hairline, front of the neck, and backs of the hands are often missed, so include them when reapplying. Lips can use a lip balm with sun protection, and it also needs reapplication during long outdoor time. Spray sunscreen suits large body areas, but for the face spray it onto your hands first and press it on to avoid inhaling it and uneven coverage.", "ko": "메이크업 위에서는 먼저 휴지로 과한 유분만 가볍게 눌러 제거하고, 문지르면 베이스가 얼룩질 수 있으니 피하세요. 손등에 선크림을 덜어 스펀지나 퍼프로 조금씩 눌러 바르고, 코와 광대, 이마처럼 높은 부위를 신경 쓰세요. 마지막에 가루 파우더를 얇게 눌러주면 밀어 바르는 것보다 깔끔합니다. 귀, 헤어라인, 목 앞쪽, 손등은 자주 놓치므로 덧바를 때 함께 챙기세요. 입술은 자외선 차단 기능이 있는 립밤을 사용할 수 있으며 야외 시간이 길면 역시 덧발라야 합니다. 스프레이형은 몸의 넓은 부위에 적합하지만 얼굴에는 손에 뿌린 뒤 눌러 발라 흡입과 불균일한 도포를 피하세요.", "ja": "メイクの上では、まずティッシュで余分なテカリだけを軽く押さえ、こすってベースをムラにしないようにします。手の甲に出した日焼け止めをスポンジやパフで少しずつ押し当て、鼻や頬骨、額など高い部分を丁寧にカバーしましょう。仕上げにルースパウダーを薄く押さえると、引き延ばすよりきれいに仕上がります。 耳、髪の生え際、首の前側、手の甲は忘れやすいので、塗り直しのときに一緒に塗りましょう。唇には日焼け止め機能のあるリップクリームを使い、屋外に長くいる場合はこちらも塗り直してください。スプレータイプは体の広い範囲に向きますが、顔には手に出してから押し当て、吸い込みとムラを避けましょう。"}],[{"zh": "为什么要补涂", "en": "Why reapplication matters", "ko": "덧바르기가 필요한 이유", "ja": "塗り直しが必要な理由"}, {"zh": "什么时候补", "en": "When to reapply", "ko": "언제 덧바를까", "ja": "いつ塗り直すか"}, {"zh": "带妆怎么补", "en": "Reapplying over makeup", "ko": "메이크업 위에 덧바르기", "ja": "メイクの上から塗り直す"}]),
A("basics",null,{
"zh":"卸妆顺序：先局部后全脸",
"en":"Makeup Removal Order: Details First, Then the Whole Face",
"ko":"클렌징 순서: 부분부터 얼굴 전체로",
"ja":"クレンジングの順番：部分から顔全体へ"
},[{"zh": "先卸眼唇", "en": "Remove eye and lip makeup first", "ko": "눈과 입술부터 지우기", "ja": "目元と唇から落とす"}, {"zh": "眼妆和唇妆往往最防水、最难卸，应先用专用卸妆液浸湿化妆棉，敷十几秒再轻轻带走。不要用力来回搓眼皮，睫毛膏残留可以顺着睫毛方向慢慢擦净。先处理局部能避免彩妆被推满全脸，后续清洁也更省力。", "en": "Eye and lip makeup is often the most waterproof and hardest to remove, so soak a cotton pad with dedicated remover, hold it for several seconds, then lift gently. Do not scrub the eyelids back and forth, and wipe mascara residue slowly along the lashes. Handling details first keeps color from spreading across the whole face and makes later cleansing easier.", "ko": "눈과 입술 메이크업은 방수력이 강하고 지우기 어려우므로 전용 리무버를 적신 화장솜을 몇 초 올려둔 뒤 부드럽게 닦아내세요. 눈꺼풀을 세게 문지르지 말고 마스카라 잔여물은 속눈썹 방향으로 천천히 닦으세요. 부분을 먼저 처리하면 색조가 얼굴 전체로 번지지 않아 이후 세안이 수월합니다.", "ja": "目元と唇のメイクはウォータープルーフで落としにくいことが多いため、専用リムーバーを含ませたコットンを数秒置いてから優しく拭き取ります。まぶたを強くこすらず、マスカラの残りはまつ毛の向きに沿ってゆっくり拭きましょう。部分を先に処理すると色が顔全体に広がらず、その後の洗顔も楽になります。"}],[{"zh": "再卸全脸底妆", "en": "Then remove face makeup", "ko": "그다음 베이스 메이크업 지우기", "ja": "次にベースメイクを落とす"}, {"zh": "干手干脸取足量卸妆油或卸妆膏，先在掌心温热，再轻柔打圈溶解粉底和防晒。鼻翼、发际线和下颌线容易藏残留，要多停留几秒但不要加大力度。只涂防晒的日子也要卸妆，单靠清水很难洗净成膜成分。", "en": "With dry hands and a dry face, take enough cleansing oil or balm, warm it between your palms, then massage in gentle circles to dissolve foundation and sunscreen. The sides of the nose, hairline, and jawline hide residue easily, so linger there without pressing harder. Even on sunscreen-only days, remove it properly because water alone rarely clears film-forming ingredients.", "ko": "마른 손과 마른 얼굴에 클렌징 오일이나 밤을 충분히 덜어 손바닥에서 데운 뒤 부드럽게 원을 그리며 파운데이션과 선크림을 녹이세요. 콧방울, 헤어라인, 턱선은 잔여물이 남기 쉬우므로 힘을 세게 주지 말고 조금 더 머무르세요. 선크림만 바른 날도 지워야 하며 물만으로는 막 형성 성분을 씻어내기 어렵습니다.", "ja": "乾いた手と顔にクレンジングオイルやバームを十分に取り、手のひらで温めてから優しく円を描くようにファンデーションと日焼け止めを溶かします。小鼻、髪の生え際、あごのラインは残りやすいため、力を強めず少し長めに触れましょう。日焼け止めだけの日も落とす必要があり、水だけでは膜を作る成分を落としにくいものです。"}],[{"zh": "乳化与冲洗", "en": "Emulsify and rinse", "ko": "유화와 헹굼", "ja": "乳化とすすぎ"}, {"zh": "加少量温水继续打圈，卸妆油变白乳化后说明彩妆已被带起，再用温水彻底冲净。水温以不烫手为准，过热容易让皮肤在洗后更干更紧。冲洗时摸一摸脸颊，若仍有滑腻膜感，多半是乳化不充分或用量太少。 浓妆、防水防晒或油皮在闷热天可用温和洁面再洗一次，时间控制在一分钟内。干皮和敏感状态下，若卸妆后已干净清爽，不必强行二次清洁。洗完立刻擦干并进入保湿，不要让脸长时间裸着等水分蒸发。", "en": "Add a little lukewarm water and keep circling until the oil turns milky, showing makeup has lifted, then rinse thoroughly with lukewarm water. Keep water comfortable rather than hot, because excess heat can leave skin drier and tighter after washing. Touch your cheek while rinsing, and a slippery film usually means incomplete emulsification or too little product. After heavy makeup, waterproof sunscreen, or on oily skin in humid weather, a gentle cleanser can follow for under a minute. If dry or sensitive skin already feels clean and comfortable after removal, a second cleanse is not mandatory. Pat dry and moisturize right away instead of leaving the face bare while water evaporates.", "ko": "미온수를 조금 더해 계속 원을 그리면 오일이 하얗게 유화되며 메이크업이 떠오른 것이므로 미온수로 충분히 헹구세요. 물 온도는 뜨겁지 않게 유지해야 하며 너무 뜨거우면 세안 후 더 건조하고 당길 수 있습니다. 헹굴 때 볼을 만져 미끄러운 막이 느껴지면 유화가 부족하거나 양이 적었을 가능성이 큽니다. 진한 메이크업이나 방수 선크림을 썼거나 습한 날 지성 피부라면 순한 클렌저로 1분 이내에 한 번 더 씻을 수 있습니다. 건성이나 민감한 상태에서 이미 깨끗하고 편안하다면 2차 세안을 억지로 할 필요는 없습니다. 세안 후 바로 물기를 닦고 보습해 얼굴을 오래 방치하지 마세요.", "ja": "ぬるま湯を少し加えて円を描き続け、オイルが白く乳化してメイクが浮いたら、ぬるま湯でしっかりすすぎます。熱すぎる水は洗顔後に乾燥とつっぱりを招きやすいため、心地よい温度にしましょう。すすぎながら頬に触れ、ぬるつく膜が残る場合は乳化不足か量が少ないことが多いです。 濃いメイクやウォータープルーフの日焼け止め、湿気の多い日の脂性肌では、優しい洗顔料で1分以内にもう一度洗ってもよいでしょう。乾燥肌や敏感な状態で、落とした後にすっきり心地よければ無理にダブル洗顔する必要はありません。洗顔後はすぐ水分を拭き取り、顔を放置せず保湿しましょう。"}],[{"zh": "先卸眼唇", "en": "Remove eye and lip makeup first", "ko": "눈과 입술부터 지우기", "ja": "目元と唇から落とす"}, {"zh": "再卸全脸底妆", "en": "Then remove face makeup", "ko": "그다음 베이스 메이크업 지우기", "ja": "次にベースメイクを落とす"}, {"zh": "乳化与冲洗", "en": "Emulsify and rinse", "ko": "유화와 헹굼", "ja": "乳化とすすぎ"}]),
A("skincare",null,{
"zh":"酸类入门：从低频低浓度开始",
"en":"Acid Basics: Start Low and Slow",
"ko":"산 성분 입문: 낮은 농도와 빈도부터",
"ja":"酸ケア入門：低濃度・低頻度から"
},[{"zh": "先分清种类", "en": "Know the main types", "ko": "종류를 먼저 구분하기", "ja": "まず種類を知る"}, {"zh": "果酸偏向改善粗糙和暗沉感，水杨酸更常用于油脂较多的毛孔区域，杏仁酸相对温和、适合新手尝试。不同酸的刺激感差异很大，名字听起来温和也不等于可以天天用。先明确自己想解决的是粗糙、闭口感还是肤色不匀，再选一类，不要多管齐下。", "en": "Glycolic-type acids are often chosen for roughness and dullness, salicylic acid for oilier pore areas, and mandelic acid is often gentler for beginners. Irritation varies greatly by type, and a mild-sounding name does not mean daily use is wise. Decide whether roughness, congestion, or uneven tone is your main concern, then pick one type instead of combining several.", "ko": "글리콜산 계열은 거칠음과 칙칙함에, 살리실산은 유분이 많은 모공 부위에, 만델산은 초보자가 시도하기 비교적 순한 편으로 자주 선택됩니다. 자극감은 종류마다 크게 다르며 이름이 순해 보여도 매일 써도 된다는 뜻은 아닙니다. 거칠음, 답답한 모공, 고르지 않은 톤 중 무엇이 고민인지 정하고 한 종류만 고르세요.", "ja": "グリコール酸系はざらつきやくすみ感に、サリチル酸は皮脂の多い毛穴部分に、マンデル酸は初心者にも比較的穏やかで選ばれやすい酸です。刺激感は種類で大きく異なり、名前が穏やかでも毎日使えるとは限りません。ざらつき、毛穴の詰まり感、色ムラのどれが悩みか決め、一種類だけ選びましょう。"}],[{"zh": "频率慢慢加", "en": "Increase frequency slowly", "ko": "빈도는 천천히 늘리기", "ja": "頻度はゆっくり増やす"}, {"zh": "新手从每周一到两次、晚间使用开始，观察两周再决定是否增加。涂抹时避开眼周、嘴角和刚刮毛或有小破口的部位，薄涂一层即可。轻微刺感若很快消退可继续观察，持续灼热、明显泛红或脱皮就要停用并加强保湿。", "en": "Beginners should start once or twice a week in the evening and observe for two weeks before increasing. Avoid the eye area, mouth corners, freshly shaved skin, and any small breaks, and apply only a thin layer. Brief mild tingling can be watched, but ongoing burning, clear redness, or peeling means stop and focus on moisturizing.", "ko": "초보자는 저녁에 주 1~2회부터 시작해 2주 정도 지켜본 뒤 늘릴지 결정하세요. 눈가와 입가, 면도 직후나 작은 상처 부위는 피하고 얇게 한 겹만 바르세요. 가벼운 따끔거림이 금방 사라지면 지켜볼 수 있지만 지속적인 화끈거림, 뚜렷한 붉어짐, 각질이 생기면 중단하고 보습에 집중하세요.", "ja": "初心者は夜に週1〜2回から始め、2週間ほど様子を見てから増やすか決めましょう。目元や口角、剃毛直後や小さな傷のある部分は避け、薄く一層だけ塗ります。軽いピリつきがすぐ消える場合は様子を見られますが、持続する熱さ、明らかな赤み、皮むけがあれば中止して保湿を優先してください。"}],[{"zh": "不要叠加猛药", "en": "Avoid stacking strong actives", "ko": "강한 성분을 겹치지 않기", "ja": "強い成分を重ねない"}, {"zh": "酸类当晚尽量不要再叠加维甲类、去角质磨砂或高浓度抗氧化精华，以免刺激叠加。新手把酸类之夜和修护之夜分开，中间用保湿产品打底或收尾。护肤效果来自长期稳定，而不是一晚把所有功效成分都涂上脸。 使用酸类期间皮肤对日晒更敏感，白天防晒和遮阳要比平时更认真。出门前涂够防晒，户外久留时按时补涂，帽子和阴凉处也是很好的辅助。若正在暴晒旅行或皮肤状态不稳，先暂停酸类，等恢复平静再重新低频开始。", "en": "On acid nights, avoid layering retinoids, scrubs, or high-strength vitamin C to prevent stacked irritation. Beginners do better alternating acid nights with recovery nights and using moisturizer before or after. Results come from steady use over time, not from putting every active on your face in one night. Skin can be more sun-sensitive while using acids, so daytime sunscreen and shade matter even more than usual. Apply enough sunscreen before going out, reapply during long outdoor time, and use hats and shade as support. During intense sun travel or unstable skin days, pause acids and restart at low frequency once skin feels calm.", "ko": "산을 바르는 밤에는 레티노이드, 스크럽, 고농도 항산화 세럼를 겹치지 않아 자극이 쌓이는 것을 피하세요. 초보자는 산을 쓰는 밤과 회복하는 밤을 나누고 보습제를 전후에 사용하는 편이 좋습니다. 효과는 하룻밤에 모든 성분을 바르는 것이 아니라 꾸준한 사용에서 옵니다. 산을 사용하는 동안 피부는 햇빛에 더 민감해질 수 있으므로 낮의 자외선 차단과 그늘 활용이 평소보다 중요합니다. 외출 전 충분히 바르고 야외에 오래 있을 때는 덧바르며 모자와 그늘도 함께 활용하세요. 강한 햇빛 여행 중이거나 피부 상태가 불안정하면 산을 쉬고, 진정된 뒤 낮은 빈도로 다시 시작하세요.", "ja": "酸を使う夜は、レチノイドやスクラブ、高濃度の抗酸化美容液を重ねず、刺激の積み重なりを避けましょう。初心者は酸の夜と回復の夜を分け、前後に保湿剤を使う方が安心です。効果は一晩で全ての成分を塗ることではなく、安定した継続から生まれます。 酸を使っている間は肌が日差しに敏感になりやすいため、昼の紫外線対策と日陰の活用がいつも以上に大切です。外出前に十分塗り、屋外に長くいる場合は塗り直し、帽子や日陰も併用しましょう。強い日差しの旅行中や肌が不安定なときは酸を休み、落ち着いてから低頻度で再開してください。"}],[{"zh": "先分清种类", "en": "Know the main types", "ko": "종류를 먼저 구분하기", "ja": "まず種類を知る"}, {"zh": "频率慢慢加", "en": "Increase frequency slowly", "ko": "빈도는 천천히 늘리기", "ja": "頻度はゆっくり増やす"}, {"zh": "不要叠加猛药", "en": "Avoid stacking strong actives", "ko": "강한 성분을 겹치지 않기", "ja": "強い成分を重ねない"}]),
A("skincare",null,{
"zh":"屏障修护：先做减法再谈功效",
"en":"Barrier Care: Simplify Before Chasing Results",
"ko":"장벽 케어: 효능보다 먼저 줄이기",
"ja":"バリアケア：効果の前に引き算を"
},[{"zh": "状态不稳的信号", "en": "Signs your skin is unsettled", "ko": "피부 상태가 불안정한 신호", "ja": "肌が不安定なサイン"}, {"zh": "洗脸后紧绷、涂平常用品也刺痛、容易泛红起皮，往往说明皮肤正处于不稳定状态。这时继续叠加功效产品只会让不适感更明显，应先停下来观察。记录最近换过的新品、去角质频率和睡眠情况，有助于找到诱因。", "en": "Tightness after washing, stinging from usual products, and easy redness or flaking often mean skin is unsettled. Adding more active products then usually makes discomfort worse, so pause and observe first. Note recent new products, exfoliation frequency, and sleep to help find triggers.", "ko": "세안 후 당김, 평소 제품에도 따끔거림, 쉽게 붉어지고 각질이 일어나는 것은 피부가 불안정한 상태라는 신호일 수 있습니다. 이때 효능 제품을 더 겹치면 불편함이 커지기 쉬우므로 먼저 멈추고 지켜보세요. 최근 바꾼 제품, 각질 제거 빈도, 수면 상태를 기록하면 원인을 찾는 데 도움이 됩니다.", "ja": "洗顔後のつっぱり、いつもの製品でもしみる、赤みや皮むけが出やすい場合は、肌が不安定な状態のサインかもしれません。そのときに機能性製品を重ねると不快感が増しやすいため、まず止めて様子を見ましょう。最近変えた製品、角質ケアの頻度、睡眠を記録すると原因を探しやすくなります。"}],[{"zh": "把流程减到最简", "en": "Reduce the routine to basics", "ko": "루틴을 최소로 줄이기", "ja": "ケアを基本だけに減らす"}, {"zh": "修护期保留温和清洁、保湿和白天防晒三步，暂停酸类、磨砂和高浓度功效精华。洗脸水温放低，洁面时间缩短，毛巾按压吸水而不是来回摩擦。流程越简单，越容易判断皮肤是在好转还是被某一步刺激。", "en": "During recovery, keep only gentle cleansing, moisturizing, and daytime sunscreen, and pause acids, scrubs, and strong serums. Lower water temperature, shorten cleansing time, and pat dry with a towel instead of rubbing. A simpler routine makes it easier to tell whether skin is improving or reacting to a step.", "ko": "회복기에는 순한 세안, 보습, 낮 자외선 차단 세 단계만 남기고 산, 스크럽, 고농도 세럼은 쉬세요. 물 온도를 낮추고 세안 시간을 줄이며 수건으로 문지르지 말고 눌러 물기를 제거하세요. 루틴이 단순할수록 피부가 좋아지는지 특정 단계에 자극받는지 판단하기 쉽습니다.", "ja": "回復期は優しい洗顔、保湿、昼の紫外線対策の三つだけにし、酸やスクラブ、高濃度美容液は休みましょう。水温を下げ、洗顔時間を短くし、タオルでこすらず押さえて水分を取ります。手順がシンプルなほど、肌が良くなっているか、どの段階で刺激を受けているか分かりやすくなります。"}],[{"zh": "保湿选什么质地", "en": "Choosing a moisturizer texture", "ko": "보습제 제형 고르기", "ja": "保湿剤の質感の選び方"}, {"zh": "干紧明显时选含神经酰胺、甘油、角鲨烷等保湿成分的乳霜，油皮则可选清爽乳液避免闷感。保湿要在洗脸后趁微湿时涂，锁水效果通常更好。一次不要同时换三件新品，每次只引入一件，观察几天再决定去留。 连续多日不刺痛、不紧绷后，再把功效产品一件件低频加回，不要一夜全恢复。先加最温和、最需要的那一件，稳定一周再考虑下一件。若不适反复出现或范围扩大，应停止自行尝试并咨询专业人士。", "en": "When skin feels dry and tight, choose a cream with moisturizing ingredients such as ceramides, glycerin, or squalane, while oily skin may prefer a lighter lotion. Apply moisturizer on slightly damp skin after washing for better water retention. Introduce only one new product at a time and observe for several days before deciding to keep it. After several days without stinging or tightness, bring active products back one by one at low frequency instead of all at once. Start with the gentlest and most needed item, keep it stable for a week, then consider the next. If discomfort keeps returning or spreads, stop experimenting and consult a professional.", "ko": "건조하고 당김이 뚜렷하면 세라마이드, 글리세린, 스쿠알란 같은 보습 성분이 든 크림을 고르고, 지성 피부는 가벼운 로션이 답답함을 줄일 수 있습니다. 세안 후 약간 촉촉할 때 보습제를 바르면 수분 유지에 도움이 됩니다. 새 제품을 한 번에 세 개 바꾸지 말고 하나씩 도입해 며칠 지켜보세요. 며칠 동안 따끔거림과 당김이 없을 때 효능 제품을 한꺼번에가 아니라 하나씩 낮은 빈도로 다시 더하세요. 가장 순하고 필요한 것부터 시작해 일주일 안정된 뒤 다음을 고려하세요. 불편함이 반복되거나 범위가 넓어지면 스스로 실험을 멈추고 전문가와 상담하세요.", "ja": "乾燥とつっぱりが目立つときはセラミド、グリセリン、スクワランなどの保湿成分を含むクリームを選び、脂性肌は軽い乳液の方が重く感じにくいでしょう。洗顔後の少し湿った肌に塗ると水分を保ちやすくなります。新しい製品は一度に複数変えず、一つずつ数日様子を見て判断しましょう。 数日間しみやつっぱりがなければ、機能性製品を一度に全部ではなく、一つずつ低頻度で戻しましょう。最も穏やかで必要なものから始め、一週間安定してから次を考えます。不快感が繰り返したり広がったりする場合は、自己判断の試行を止めて専門家に相談してください。"}],[{"zh": "状态不稳的信号", "en": "Signs your skin is unsettled", "ko": "피부 상태가 불안정한 신호", "ja": "肌が不安定なサイン"}, {"zh": "把流程减到最简", "en": "Reduce the routine to basics", "ko": "루틴을 최소로 줄이기", "ja": "ケアを基本だけに減らす"}, {"zh": "保湿选什么质地", "en": "Choosing a moisturizer texture", "ko": "보습제 제형 고르기", "ja": "保湿剤の質感の選び方"}]),
A("skincare",null,{
"zh":"眼霜手法：量少、力轻、位置对",
"en":"Eye Cream Technique: Little Product, Light Touch, Right Place",
"ko":"아이크림 바르는 법: 적게, 가볍게, 정확한 위치에",
"ja":"アイクリームの塗り方：少量・軽く・正しい位置"
},[{"zh": "用量比想象中少", "en": "Use less than you think", "ko": "생각보다 적게 사용하기", "ja": "思うより少量で十分"}, {"zh": "双眼用量约一颗绿豆大小就足够，太多容易在眼周堆积并影响后续上妆。先在无名指指腹温热乳化，再点涂分布，避免一坨推开拉扯皮肤。眼霜的重点是均匀薄涂，而不是涂得厚才显得认真。", "en": "About a mung-bean amount is enough for both eyes, and too much can collect around the eyes and disturb makeup. Warm it on your ring fingertip first, then dot it around instead of dragging a thick blob across skin. The goal is an even thin layer, not thickness as proof of effort.", "ko": "양쪽 눈에는 녹두 한 알 정도면 충분하며 너무 많으면 눈가에 쌓이고 메이크업에 영향을 줄 수 있습니다. 약지 손가락 끝에서 먼저 데워 유화한 뒤 점을 찍듯 나누어 바르고, 덩어리를 밀어 피부를 당기지 마세요. 핵심은 두껍게 바르는 것이 아니라 고르게 얇게 바르는 것입니다.", "ja": "両目で緑豆一粒ほどで十分で、多すぎると目元に溜まってメイクに影響することがあります。薬指の腹で温めてなじませ、厚い塊を引き延ばして皮膚を引っ張らず、点置きして広げましょう。大切なのは厚く塗ることではなく、均一な薄い層にすることです。"}],[{"zh": "用无名指轻点", "en": "Tap with your ring finger", "ko": "약지로 가볍게 두드리기", "ja": "薬指で軽くたたく"}, {"zh": "无名指力量最轻，适合眼周这种薄而敏感的区域。下眼睑从内眼角向外轻点，上眼皮则避开睫毛根部，在眉骨下方轻轻带过。不要来回揉搓，也不要为了吸收而用力按压眼球周围。", "en": "The ring finger applies the lightest pressure and suits the thin, delicate eye area. Tap along the lower lid from inner to outer corner, and on the upper lid stay below the brow bone while avoiding the lash line. Do not rub back and forth or press hard around the eyeball to force absorption.", "ko": "약지는 힘이 가장 약해 얇고 민감한 눈가에 적합합니다. 아래 눈꺼풀은 안쪽에서 바깥쪽으로 가볍게 두드리고, 위 눈꺼풀은 속눈썹 뿌리를 피해 눈썹뼈 아래를 부드럽게 지나가세요. 앞뒤로 문지르거나 흡수를 위해 눈 주변을 세게 누르지 마세요.", "ja": "薬指は力が最も弱く、薄くデリケートな目元に適しています。下まぶたは目頭から目尻へ軽くたたき、上まぶたはまつ毛の生え際を避けて眉骨の下を優しくなでます。前後にこすったり、吸収させようと眼球周りを強く押したりしないでください。"}],[{"zh": "不要涂得太靠眼", "en": "Keep it away from the eye itself", "ko": "눈에 너무 가깝게 바르지 않기", "ja": "目に近づけすぎない"}, {"zh": "眼霜涂在眼眶骨周围即可，太靠近睫毛根部容易随眨眼带入眼睛引起不适。刚涂完不要立刻揉眼，也不要马上叠加厚重遮瑕。晨间使用后等一两分钟再上妆，底妆更不容易在眼下积线。 想放松时可用指腹沿眼眶轻轻打圈数次，力度以皮肤不被拉动为准。冰凉的金属按摩头能带来清爽感，但使用前要清洁，使用后也要擦净存放。眼周持续红肿、痒痛或视力不适时应停用产品并及时就医咨询。", "en": "Apply eye cream around the orbital bone, because placing it too close to the lash line can let blinking carry it into the eye. Avoid rubbing your eyes right after application and do not layer heavy concealer immediately. In the morning, wait a minute or two before makeup to reduce creasing under the eyes. For relaxation, circle lightly around the orbital bone a few times with pressure low enough that skin does not drag. A cool metal applicator can feel refreshing, but clean it before and after use. If redness, swelling, itching, pain, or vision discomfort persists, stop the product and seek medical advice promptly.", "ko": "아이크림은 눈확 뼈 주변에 바르면 되며 속눈썹 뿌리에 너무 가까우면 깜빡일 때 눈으로 들어갈 수 있습니다. 바른 직후 눈을 비비지 말고 두꺼운 컨실러도 바로 겹치지 마세요. 아침에는 1~2분 기다린 뒤 메이크업하면 눈 아래 주름에 끼는 현상을 줄일 수 있습니다. 편안함을 원하면 손가락 끝으로 눈확 주변을 몇 번 가볍게 원을 그리되 피부가 끌리지 않을 정도의 힘을 유지하세요. 차가운 금속 마사지 팁은 시원한 느낌을 줄 수 있지만 사용 전후에 닦아야 합니다. 붉어짐, 부기, 가려움, 통증, 시야 불편이 지속되면 제품을 중단하고 의료 상담을 받으세요.", "ja": "アイクリームは眼窩の骨の周りに塗れば十分で、まつ毛の生え際に近すぎると瞬きで目に入ることがあります。塗った直後に目をこすらず、厚いコンシーラーもすぐ重ねないでください。朝は1〜2分待ってからメイクすると、目の下のヨレを減らしやすくなります。 リラックスしたいときは、皮膚が引っ張られない力で眼窩の周りを数回軽く円を描きましょう。冷たい金属アプリケーターは爽快感がありますが、使用前後に清潔にしてください。赤み、腫れ、かゆみ、痛み、視界の不快感が続く場合は製品を止め、早めに医療機関へ相談してください。"}],[{"zh": "用量比想象中少", "en": "Use less than you think", "ko": "생각보다 적게 사용하기", "ja": "思うより少量で十分"}, {"zh": "用无名指轻点", "en": "Tap with your ring finger", "ko": "약지로 가볍게 두드리기", "ja": "薬指で軽くたたく"}, {"zh": "不要涂得太靠眼", "en": "Keep it away from the eye itself", "ko": "눈에 너무 가깝게 바르지 않기", "ja": "目に近づけすぎない"}]),
A("makeup",null,{
"zh":"粉底色号怎么选不假面",
"en":"Choosing a Foundation Shade That Looks Natural",
"ko":"자연스러워 보이는 파운데이션 색상 고르기",
"ja":"自然に見えるファンデーションの色選び"
},[{"zh": "先看肤色基调", "en": "Start with your undertone", "ko": "피부 톤의 바탕부터 보기", "ja": "まず肌のアンダートーンを見る"}, {"zh": "选色前先判断自己偏暖、偏冷还是中性，可观察手腕血管颜色和平时戴金饰银饰哪种更衬肤色。暖调选带黄调的色号，冷调选带粉调的色号，中性调则两者都可试。基调对了，即使明暗差一点也不容易显得灰或脏。", "en": "First decide whether your undertone is warm, cool, or neutral by checking wrist veins and whether gold or silver jewelry suits you better. Warm undertones suit yellow-based shades, cool undertones suit pink-based shades, and neutral undertones can try both. With the right undertone, a slight depth difference is less likely to look gray or muddy.", "ko": "색상을 고르기 전에 손목 혈관 색과 금, 은 액세서리 중 무엇이 더 어울리는지 보고 웜톤, 쿨톤, 뉴트럴톤을 판단하세요. 웜톤은 노란 기가 있는 색상, 쿨톤은 분홍 기가 있는 색상이 어울리고 뉴트럴톤은 둘 다 시도할 수 있습니다. 바탕 톤이 맞으면 밝기가 조금 달라도 회색이나 탁해 보일 가능성이 줄어듭니다.", "ja": "色を選ぶ前に、手首の血管の色や金と銀のアクセサリーのどちらが似合うかで、ウォーム、クール、ニュートラルを判断しましょう。ウォームには黄み寄り、クールにはピンク寄りが合い、ニュートラルは両方試せます。アンダートーンが合えば、明るさが少し違っても灰色っぽく濁りにくくなります。"}],[{"zh": "试在下颌线", "en": "Test along the jawline", "ko": "턱선에 테스트하기", "ja": "あごのラインで試す"}, {"zh": "试色不要只涂手背，手和脸的肤色常常不同。把两三个相近色号分别涂在下颌到颈部的交界处，选与脸和脖子衔接最自然的一条。涂开后等几分钟再看，有些粉底氧化后会变深或变黄。", "en": "Do not test only on the back of your hand, because hand and face color often differ. Apply two or three close shades along the jaw-to-neck boundary and choose the stripe that blends face and neck most naturally. Wait a few minutes after blending, because some foundations deepen or turn more yellow as they set.", "ko": "손과 얼굴의 피부색은 자주 다르므로 손등에만 테스트하지 마세요. 비슷한 색상 두세 개를 턱에서 목으로 이어지는 경계에 바르고 얼굴과 목이 가장 자연스럽게 연결되는 색을 고르세요. 바른 뒤 몇 분 기다려 일부 파운데이션이 어두워지거나 노랗게 변하는지도 확인하세요.", "ja": "手と顔の色は違うことが多いため、手の甲だけで試さないでください。近い色を2〜3色、あごから首の境目に塗り、顔と首が最も自然につながるものを選びましょう。なじませて数分待ち、一部のファンデーションが濃く黄みがかる変化も確認してください。"}],[{"zh": "在自然光下确认", "en": "Check in natural light", "ko": "자연광에서 확인하기", "ja": "自然光で確認する"}, {"zh": "专柜灯光容易让色号显得更白或更暖，最终判断要走到窗边或室外自然光下。分别看正面和侧面，确认没有明显分界线，也没有脖子比脸白很多的脱节感。若只能线上购买，先买小样或选支持试色的渠道更稳妥。 夏天晒黑后原色号可能偏白，冬天则可能偏深，备一深一浅两支混合使用很实用。混合时先在手背调匀再上脸，避免脸上一块深一块浅。追求提亮时也只选比肤色亮半度到一度，太白反而容易显毛孔和假面。", "en": "Store lighting can make shades look whiter or warmer, so make the final judgment by a window or outdoors in natural light. Check front and side views for a visible line or a neck that looks much lighter than the face. If buying online, samples or retailers that support shade testing are safer. After summer tanning your usual shade may look pale, while in winter it may look deep, so keeping one deeper and one lighter shade to mix is practical. Blend them on the back of your hand first to avoid patchiness on the face. For brightness, choose only half to one shade lighter than your skin, because too pale can emphasize pores and look mask-like.", "ko": "매장 조명은 색상을 더 하얗거나 따뜻하게 보이게 할 수 있으므로 최종 판단은 창가나 야외 자연광에서 하세요. 정면과 측면을 보고 뚜렷한 경계선이나 목이 얼굴보다 훨씬 하얗게 보이는 단절감이 없는지 확인하세요. 온라인으로만 구매한다면 샘플이나 색상 테스트가 가능한 곳이 더 안전합니다. 여름에 피부가 그을리면 평소 색상이 하얗게 보일 수 있고 겨울에는 어둡게 보일 수 있어, 어두운 색과 밝은 색을 하나씩 두고 섞어 쓰면 실용적입니다. 손등에서 먼저 고르게 섞어 얼굴에 얼룩이 생기지 않게 하세요. 밝아 보이게 하려면 피부보다 반 단계에서 한 단계만 밝게 고르세요. 너무 하얗면 모공이 도드라지고 가면처럼 보일 수 있습니다.", "ja": "店舗の照明では色が白く温かく見えやすいため、最終判断は窓際や屋外の自然光で行いましょう。正面と横から見て、はっきりした境目や、首が顔よりずっと白く見える違和感がないか確認してください。オンライン購入のみの場合は、サンプルや色試しができる販売店が安心です。 夏に日焼けすると普段の色が白く見え、冬には濃く見えることがあるため、濃い色と明るい色を一本ずつ用意して混ぜると実用的です。顔にムラが出ないよう、まず手の甲で均一に混ぜましょう。明るく見せたい場合も肌より半段階から一段階だけ明るくし、白すぎて毛穴が目立ち仮面のように見えるのを避けてください。"}],[{"zh": "先看肤色基调", "en": "Start with your undertone", "ko": "피부 톤의 바탕부터 보기", "ja": "まず肌のアンダートーンを見る"}, {"zh": "试在下颌线", "en": "Test along the jawline", "ko": "턱선에 테스트하기", "ja": "あごのラインで試す"}, {"zh": "在自然光下确认", "en": "Check in natural light", "ko": "자연광에서 확인하기", "ja": "自然光で確認する"}]),
A("makeup",null,{
"zh":"持妆定妆：薄层叠加比厚涂更久",
"en":"Long-Wear Makeup: Thin Layers Last Longer Than Thick Ones",
"ko":"지속력 메이크업: 두껍게보다 얇게 겹치기",
"ja":"持ちを良くするメイク：厚塗りより薄い重ね"
},[{"zh": "妆前保湿要适度", "en": "Moisturize, but not excessively", "ko": "메이크업 전 보습은 적당히", "ja": "下地前の保湿は適量に"}, {"zh": "妆前太干粉底容易卡纹，太油太滑又容易脱妆，保湿后要等表面微微收干再上底妆。油皮可在额头鼻翼用控油妆前，干皮则重点滋润容易起皮的部位。分区处理比全脸同一种打底更贴合真实肤况。", "en": "Too-dry skin makes foundation catch in lines, while too much slip makes it slide off, so let moisturizer settle until the surface is slightly tacky-dry. Oily skin can use oil-control primer on the forehead and nose, while dry skin needs extra moisture where flakes appear. Zoned prep fits real skin better than one product everywhere.", "ko": "메이크업 전 피부가 너무 건조하면 파운데이션이 주름에 끼고, 너무 미끄러우면 쉽게 무너지므로 보습 후 표면이 살짝 정리될 때까지 기다리세요. 지성 피부는 이마와 콧방울에 유분 조절 프라이머를, 건성 피부는 각질이 일어나는 부위에 보습을 더하세요. 부위별 준비가 얼굴 전체에 같은 제품을 쓰는 것보다 실제 피부에 잘 맞습니다.", "ja": "メイク前の肌が乾きすぎるとファンデーションが線に入り込み、滑りすぎると崩れやすいため、保湿後は表面が少し落ち着くまで待ちましょう。脂性肌は額と小鼻に皮脂コントロール下地を、乾燥肌は皮むけしやすい部分に追加保湿を使います。部位ごとの下準備は、顔全体に同じ製品を使うより実際の肌に合います。"}],[{"zh": "底妆少量多次", "en": "Apply base in thin layers", "ko": "베이스는 조금씩 여러 번", "ja": "ベースは少量を重ねる"}, {"zh": "粉底先薄涂一层，需要遮瑕的部位再局部叠加，整体会比一次厚涂更服帖。用湿润海绵按压能带走多余粉体，刷子则适合追求遮盖感时使用。眼下和鼻翼少放产品，这两处最容易积线卡粉。", "en": "Apply one thin layer of foundation first, then add only where coverage is needed, which sits better than one thick coat. A damp sponge pressing motion removes excess product, while a brush suits stronger coverage. Use less under the eyes and around the nose, where creasing and caking happen most easily.", "ko": "파운데이션을 먼저 얇게 한 겹 바르고 커버가 필요한 부위만 추가로 겹치면 한 번에 두껍게 바르는 것보다 밀착됩니다. 촉촉한 스펀지로 눌러주면 과한 제품을 덜어낼 수 있고, 브러시는 커버감을 원할 때 적합합니다. 눈 아래와 콧방울은 주름에 끼고 뭉치기 쉬우므로 제품을 적게 쓰세요.", "ja": "ファンデーションをまず薄く一層塗り、カバーが必要な部分だけ重ねると、一度の厚塗りより密着します。湿らせたスポンジで押さえると余分な製品を取り除け、ブラシはカバー感を出したいときに向きます。目の下と小鼻はヨレや厚ぼったさが出やすいため、量を少なめにしましょう。"}],[{"zh": "散粉只定易出油区", "en": "Powder only where oil appears", "ko": "파우더는 유분이 나오는 부위만", "ja": "パウダーはテカリやすい部分だけ"}, {"zh": "散粉不是全脸厚扑，重点压在额头、鼻翼、下巴等易出油区，脸颊保留光泽更显皮肤质感。粉扑取粉后先在手背匀一下，避免第一下就结块。干皮可只用小刷子扫过眼下和鼻翼，定妆又不显干。 定妆喷雾距离脸部约二十到三十厘米，画十字或画圈均匀喷洒，不要贴脸猛喷。喷完不要立刻摸脸，等自然干透再出门，成膜后持妆更稳定。补妆时先吸油再轻压粉饼，直接在油光上叠粉容易斑驳。", "en": "Loose powder should not be packed over the whole face; press it mainly on the forehead, nose, and chin, leaving cheek glow for skin-like texture. Even powder on the back of your hand after picking it up so the first press does not cake. Dry skin can sweep a small brush only under the eyes and around the nose to set without looking dry. Hold setting spray about twenty to thirty centimeters from the face and mist in a cross or circle rather than spraying close-up. Do not touch your face immediately; let it dry naturally so the film sets for longer wear. For touch-ups, blot oil first and then press powder lightly, because layering powder over shine often turns patchy.", "ko": "가루 파우더를 얼굴 전체에 두껍게 바르지 말고 이마, 콧방울, 턱 등 유분이 나오는 부위를 중심으로 눌러주세요. 볼의 광택을 남기면 피부 질감이 살아납니다. 퍼프에 묻힌 뒤 손등에서 고르게 정리해 첫 터치부터 뭉치지 않게 하세요. 건성 피부는 작은 브러시로 눈 아래와 콧방울만 쓸어 건조해 보이지 않게 고정할 수 있습니다. 픽서는 얼굴에서 약 20~30센티미터 떨어뜨려 십자나 원 모양으로 고르게 뿌리고 가까이에서 강하게 뿌리지 마세요. 뿌린 직후 얼굴을 만지지 말고 자연스럽게 마르게 두면 막이 안정되어 지속력이 좋아집니다. 수정 메이크업 때는 먼저 유분을 제거한 뒤 파우더를 가볍게 눌러주세요. 유분 위에 바로 파우더를 겹치면 얼룩지기 쉽습니다.", "ja": "ルースパウダーを顔全体に厚く付けず、額、小鼻、あごなどテカリやすい部分を中心に押さえ、頬のツヤを残すと肌感が出ます。パフに取った後は手の甲でならし、最初の一押しで固まらないようにしましょう。乾燥肌は小さなブラシで目の下と小鼻だけを掃き、乾いて見えずに固定できます。 フィックススプレーは顔から約20〜30センチ離し、十字や円を描くように均一に吹き付け、近距離で強く噴射しないでください。直後に顔に触れず自然に乾かすと膜が安定し、持ちが良くなります。お直しでは先に皮脂を押さえてからパウダーを軽く押し当て、テカリの上に直接重ねてムラになるのを避けましょう。"}],[{"zh": "妆前保湿要适度", "en": "Moisturize, but not excessively", "ko": "메이크업 전 보습은 적당히", "ja": "下地前の保湿は適量に"}, {"zh": "底妆少量多次", "en": "Apply base in thin layers", "ko": "베이스는 조금씩 여러 번", "ja": "ベースは少量を重ねる"}, {"zh": "散粉只定易出油区", "en": "Powder only where oil appears", "ko": "파우더는 유분이 나오는 부위만", "ja": "パウダーはテカリやすい部分だけ"}]),
A("hair",null,{
"zh":"头发护理：洗头皮、护发尾",
"en":"Hair Care: Cleanse the Scalp, Condition the Ends",
"ko":"헤어 케어: 두피는 씻고 모발 끝은 보호하기",
"ja":"ヘアケア：頭皮を洗い、毛先を守る"
},[{"zh": "洗发重点在头皮", "en": "Shampoo focuses on the scalp", "ko": "샴푸의 중심은 두피", "ja": "シャンプーは頭皮が中心"}, {"zh": "洗发水主要清洁头皮油脂和汗液，泡沫带过发丝即可，不必把长发堆在头顶用力揉搓。先用温水充分打湿，再用指腹按摩头皮一分钟左右。冲洗要彻底，残留的洗发产品会让头发更容易扁塌发痒感。", "en": "Shampoo mainly cleans oil and sweat from the scalp, and foam passing through lengths is enough without piling long hair on top and scrubbing. Wet hair thoroughly with lukewarm water, then massage the scalp with fingertips for about a minute. Rinse completely, because leftover product can make hair flatter and feel itchier.", "ko": "샴푸는 주로 두피의 유분과 땀을 씻는 것이며 거품이 모발을 지나가는 정도로 충분하고 긴 머리를 머리 위에 쌓아 세게 문지를 필요가 없습니다. 미온수로 충분히 적신 뒤 손가락 끝으로 두피를 약 1분 마사지하세요. 잔여물이 남으면 머리가 더 납작해지고 가려운 느낌이 들 수 있으니 충분히 헹구세요.", "ja": "シャンプーは主に頭皮の皮脂と汗を落とすもので、泡が毛束を通る程度で十分であり、長い髪を頭の上に集めて強くこする必要はありません。ぬるま湯で十分に濡らし、指の腹で頭皮を約1分マッサージしましょう。洗い残しは髪をぺたんとさせ、かゆみ感の原因にもなるため、しっかりすすいでください。"}],[{"zh": "护发素只涂中段到发尾", "en": "Conditioner goes on mid-lengths to ends", "ko": "린스는 중간부터 끝까지만", "ja": "コンディショナーは中間から毛先へ"}, {"zh": "护发素涂在耳朵以下的发段和发尾，避开头皮以免增加油腻和扁塌。停留两三分钟再冲净，冲到摸起来顺滑但不滑腻即可。细软发质用量要少，粗硬或烫染发可适当增加并配合发膜每周一两次。", "en": "Apply conditioner from below the ears to the ends, avoiding the scalp to prevent greasiness and flatness. Leave it for two to three minutes, then rinse until hair feels smooth but not slippery. Fine hair needs less, while coarse or chemically treated hair may benefit from a mask once or twice a week.", "ko": "린스는 귀 아래 모발과 끝부분에 바르고 두피는 피해 유분감과 납작해짐을 막으세요. 2~3분 둔 뒤 만졌을 때 부드럽지만 미끄럽지 않을 때까지 헹구세요. 가는 모발은 양을 적게 쓰고, 굵거나 염색·펌을 한 모발은 주 1~2회 헤어 마스크를 더할 수 있습니다.", "ja": "コンディショナーは耳より下の毛束と毛先に付け、頭皮を避けてべたつきとぺたんとした仕上がりを防ぎます。2〜3分置いてから、触って滑らかでもぬるつかない程度まですすぎましょう。細い髪は量を少なくし、太い髪やカラー・パーマ毛は週1〜2回のヘアマスクを加えてもよいでしょう。"}],[{"zh": "吹发前先吸水", "en": "Remove water before blow-drying", "ko": "드라이 전 물기 제거하기", "ja": "ドライヤー前に水分を取る"}, {"zh": "洗后用毛巾按压吸水，不要来回搓毛鳞片，湿发最脆弱时更要轻柔。吹发前在发尾抹少量免洗护发产品，并保持吹风机与头发十五厘米以上距离。吹到八九成干再用冷风收尾，毛躁感通常会减少。 卷发棒和直发夹使用前先喷隔热产品，温度不要一味调到最高，能定型即可。同一缕头发不要反复夹多次，停留时间越长损伤风险越高。发尾分叉靠护理产品无法真正接回，定期修剪一两厘米反而让整体更整齐。", "en": "After washing, press water out with a towel instead of rubbing, because wet hair is at its most fragile. Apply a little leave-in product to the ends before drying and keep the dryer at least fifteen centimeters away. Dry to about eighty or ninety percent, then finish with cool air to reduce frizz. Use heat-protectant before curling or straightening irons, and choose the lowest temperature that still styles your hair. Avoid passing over the same section repeatedly, because longer heat exposure raises damage risk. Split ends cannot truly be rejoined by products, so trimming one or two centimeters regularly keeps hair looking neater.", "ko": "감은 뒤 수건으로 문지르지 말고 눌러 물기를 제거하세요. 젖은 모발은 가장 약한 상태입니다. 드라이 전 끝부분에 씻어내지 않는 제품을 조금 바르고 드라이어와 머리카락 사이를 15센티미터 이상 유지하세요. 80~90퍼센트 말린 뒤 찬바람으로 마무리하면 부스스함이 줄어드는 경우가 많습니다. 고데기나 매직기를 쓰기 전 열 보호 제품을 뿌리고, 스타일링이 되는 가장 낮은 온도를 선택하세요. 같은 모발을 반복해서 집지 마세요. 열에 오래 노출될수록 손상 위험이 커집니다. 갈라진 끝은 제품으로 실제로 붙일 수 없으므로 정기적으로 1~2센티미터 다듬는 편이 전체를 깔끔하게 만듭니다.", "ja": "洗髪後はタオルでこすらず押さえて水分を取りましょう。濡れた髪は最も弱い状態です。乾かす前に毛先へ洗い流さないケアを少量付け、ドライヤーは髪から15センチ以上離します。8〜9割乾かしてから冷風で仕上げると、広がりが減りやすくなります。 ヘアアイロンを使う前に熱保護製品を使い、スタイリングできる最低限の温度を選びましょう。同じ毛束を何度も挟まないでください。熱に長くさらされるほどダメージのリスクが高まります。枝毛は製品で本当に元へ戻せないため、定期的に1〜2センチ切る方が全体を整えて見せます。"}],[{"zh": "洗发重点在头皮", "en": "Shampoo focuses on the scalp", "ko": "샴푸의 중심은 두피", "ja": "シャンプーは頭皮が中心"}, {"zh": "护发素只涂中段到发尾", "en": "Conditioner goes on mid-lengths to ends", "ko": "린스는 중간부터 끝까지만", "ja": "コンディショナーは中間から毛先へ"}, {"zh": "吹发前先吸水", "en": "Remove water before blow-drying", "ko": "드라이 전 물기 제거하기", "ja": "ドライヤー前に水分を取る"}]),
A("body",null,{
"zh":"身体护理：洗后三分钟最关键",
"en":"Body Care: The Three Minutes After Showering Matter Most",
"ko":"바디 케어: 샤워 후 3분이 가장 중요",
"ja":"ボディケア：シャワー後の3分が大切"
},[{"zh": "水温和时间别过头", "en": "Keep water and time moderate", "ko": "물 온도와 시간을 과하지 않게", "ja": "湯温と時間はほどほどに"}, {"zh": "洗澡水太热、时间太长都会带走皮肤表面油脂，洗后更容易干痒紧绷。日常淋浴控制在十到十五分钟，水温以温暖不烫为准。沐浴露重点清洁腋下、背部和脚部，手臂小腿出汗不多时可减少用量。", "en": "Water that is too hot and showers that run too long strip surface oils and can leave skin dry, itchy, and tight. Keep daily showers around ten to fifteen minutes with warm, not hot, water. Focus body wash on underarms, back, and feet, and use less on arms and calves when they are not very sweaty.", "ko": "물이 너무 뜨겁고 샤워 시간이 길면 피부 표면의 유분이 빠져나가 건조하고 가렵고 당기기 쉽습니다. 일상 샤워는 10~15분 정도로 하고 물은 뜨겁지 않게 따뜻하게 유지하세요. 바디워시는 겨드랑이, 등, 발을 중심으로 쓰고 땀이 많지 않은 팔과 종아리는 양을 줄일 수 있습니다.", "ja": "熱すぎる湯と長すぎるシャワーは肌表面の油分を奪い、乾燥やかゆみ、つっぱりにつながります。日常のシャワーは10〜15分ほど、熱くない温かさにしましょう。ボディソープは脇、背中、足を中心に使い、汗が多くない腕やふくらはぎは量を減らせます。"}],[{"zh": "趁微湿涂身体乳", "en": "Apply body lotion on damp skin", "ko": "약간 촉촉할 때 바디로션 바르기", "ja": "少し湿った肌にボディローションを"}, {"zh": "擦干后三分钟内、皮肤还微湿时涂身体乳，保湿成分更容易均匀铺开并锁住水分。小腿、手肘和脚跟最容易干燥，要多涂一层并轻轻按摩。夏天选清爽乳液，冬天或空调房久待时换成更滋润的乳霜。", "en": "Apply body lotion within three minutes after patting dry, while skin is still slightly damp, so it spreads evenly and locks in water. Calves, elbows, and heels dry out first and deserve an extra layer with gentle massage. Choose a light lotion in summer and a richer cream in winter or long hours in air conditioning.", "ko": "물기를 닦은 뒤 3분 이내, 피부가 약간 촉촉할 때 바디로션을 바르면 고르게 펴지고 수분을 가두기 쉽습니다. 종아리, 팔꿈치, 발뒤꿈치는 가장 먼저 건조해지므로 한 겹 더 바르고 부드럽게 마사지하세요. 여름에는 가벼운 로션을, 겨울이나 에어컨 공간에 오래 있을 때는 더 촉촉한 크림을 고르세요.", "ja": "水分を拭き取ってから3分以内、肌が少し湿っているうちにボディローションを塗ると、均一に広がって水分を閉じ込めやすくなります。ふくらはぎ、肘、かかとは乾きやすいため、もう一層塗って優しくマッサージしましょう。夏は軽いローション、冬やエアコンの部屋に長くいる場合は より保湿力のあるクリームを選んでください。"}],[{"zh": "去角质一周一两次", "en": "Exfoliate once or twice a week", "ko": "각질 제거는 주 1~2회", "ja": "角質ケアは週1〜2回"}, {"zh": "身体磨砂或酸类身体乳一周一两次即可，重点照顾膝盖、手肘和脚跟等粗糙处。刚刮毛、晒后发红或有小伤口时不要去角质，以免刺痛加重。去角质当晚更要认真涂保湿，第二天露肤部位也别忘防晒。 频繁洗手后及时补护手霜，指缘干燥时可睡前厚涂并戴棉手套一会儿。脚跟厚硬时先温水泡脚十分钟，擦干后涂含尿素的足霜再穿棉袜。手脚护理贵在每天少量坚持，而不是一周一次大工程。", "en": "Body scrub or acid body lotion once or twice a week is enough, focusing on rough knees, elbows, and heels. Skip exfoliation right after shaving, on sun-reddened skin, or over small wounds to avoid extra stinging. Moisturize carefully that night and remember sunscreen on exposed areas the next day. Reapply hand cream after frequent washing, and for dry cuticles apply a thick layer before bed with cotton gloves for a while. For hard heels, soak feet in warm water for ten minutes, dry them, apply urea foot cream, and wear cotton socks. Hands and feet improve with small daily care rather than one big weekly session.", "ko": "바디 스크럽이나 산 성분 바디로션은 주 1~2회면 충분하며 거친 무릎, 팔꿈치, 발뒤꿈치를 중심으로 하세요. 면도 직후, 햇빛으로 붉어진 피부, 작은 상처에는 각질 제거를 피해야 따끔거림이 심해지지 않습니다. 그날 밤 보습을 꼼꼼히 하고 다음 날 노출 부위 자외선 차단도 잊지 마세요. 손을 자주 씻은 뒤에는 핸드크림을 다시 바르고, 손톱 주변이 건조하면 자기 전 두껍게 바른 뒤 면장갑을 잠시 끼세요. 발뒤꿈치가 단단하면 따뜻한 물에 10분 담그고 말린 뒤 요소 성분 풋크림을 바르고 면양말을 신으세요. 손발 관리는 일주일에 한 번 큰 작업보다 매일 조금씩 꾸준히 하는 것이 중요합니다.", "ja": "ボディスクラブや酸配合ボディローションは週1〜2回で十分で、ざらつく膝、肘、かかとを中心に使います。剃毛直後、日焼けで赤い肌、小さな傷には角質ケアを避け、しみを強めないようにしましょう。その夜は保湿を丁寧に行い、翌日は露出部分の紫外線対策も忘れないでください。 手洗いが多いときはハンドクリームを塗り直し、甘皮が乾く場合は寝る前に厚く塗って綿手袋をしばらく付けましょう。かかとが硬いときは温水に10分浸け、乾かして尿素配合フットクリームを塗り、綿の靴下を履きます。手足のケアは週一度の大がかりな手入れより、毎日少しずつの継続が大切です。"}],[{"zh": "水温和时间别过头", "en": "Keep water and time moderate", "ko": "물 온도와 시간을 과하지 않게", "ja": "湯温と時間はほどほどに"}, {"zh": "趁微湿涂身体乳", "en": "Apply body lotion on damp skin", "ko": "약간 촉촉할 때 바디로션 바르기", "ja": "少し湿った肌にボディローションを"}, {"zh": "去角质一周一两次", "en": "Exfoliate once or twice a week", "ko": "각질 제거는 주 1~2회", "ja": "角質ケアは週1〜2回"}]),
A("men",null,{
"zh":"男士剃须后护理：少刺激、多保湿",
"en":"Men's After-Shave Care: Less Irritation, More Moisture",
"ko":"남성 면도 후 케어: 자극은 줄이고 보습은 늘리기",
"ja":"男性のシェービング後ケア：刺激を減らし保湿を"
},[{"zh": "剃须前先软化", "en": "Soften before shaving", "ko": "면도 전 부드럽게 하기", "ja": "剃る前に柔らかくする"}, {"zh": "剃须前用温水洗脸或敷热毛巾一两分钟，胡须软化后刀片阻力更小。涂足量剃须泡沫或凝胶，不要干剃，也不要用普通香皂凑合。刀片变钝、拉扯感明显时及时更换，钝刀是刺痛和倒生毛的常见诱因。", "en": "Wash with warm water or hold a warm towel on the face for a minute or two before shaving, because softened stubble creates less blade resistance. Use enough shaving foam or gel, avoid dry shaving, and do not substitute regular soap. Replace blades when they feel dull or tug, since dull blades commonly contribute to stinging and ingrown hairs.", "ko": "면도 전 따뜻한 물로 세안하거나 따뜻한 수건을 1~2분 올려 수염을 부드럽게 하면 날의 저항이 줄어듭니다. 면도 폼이나 젤을 충분히 바르고 마른 상태로 밀거나 일반 비누로 대신하지 마세요. 날이 무뎌지고 당김이 느껴지면 교체하세요. 무딘 날은 따끔거림과 인그로운 헤어의 흔한 원인입니다.", "ja": "剃る前に温水で洗顔するか温かいタオルを1〜2分当て、ひげを柔らかくすると刃の抵抗が減ります。シェービングフォームやジェルを十分に使い、乾いたまま剃ったり普通の石鹸で代用したりしないでください。刃が鈍く引っかかる感じがしたら交換しましょう。鈍い刃はしみや埋没毛のよくある原因です。"}],[{"zh": "顺着胡须方向剃", "en": "Shave with the grain first", "ko": "수염 방향대로 먼저 밀기", "ja": "まず毛の流れに沿って剃る"}, {"zh": "第一遍顺着胡须生长方向剃，皮肤拉紧但不要过度拉扯，短距离滑动比长距离推更可控。需要更干净时再横向修整，逆剃只留给不敏感的部位且不要反复刮同一处。颈部胡须方向常打转，先摸清走向再下刀能减少红点。", "en": "Shave with the grain on the first pass, keeping skin taut without overstretching, and use short strokes for control. For a closer finish, go across the grain next, reserving against-the-grain passes for non-sensitive areas without repeating the same spot. Neck hair often swirls, so feel its direction first to reduce red bumps.", "ko": "첫 번째는 수염이 자라는 방향대로 밀고 피부를 팽팽하게 하되 과하게 당기지 않으며 짧게 움직이면 조절이 쉽습니다. 더 깔끔하게 하려면 그다음 가로 방향으로 다듬고, 역방향은 민감하지 않은 부위에만, 같은 곳을 반복하지 마세요. 목 수염은 방향이 자주 바뀌므로 먼저 결을 확인하면 붉은 돌기를 줄일 수 있습니다.", "ja": "最初は毛の流れに沿って剃り、皮膚を張りすぎずに保ち、短いストロークでコントロールしましょう。よりきれいにしたい場合は次に横方向へ進み、逆剃りは敏感でない部分だけにし、同じ場所を繰り返さないでください。首の毛は流れが渦巻くことが多いため、先に方向を確認すると赤いぶつぶつを減らせます。"}],[{"zh": "剃后冷敷与保湿", "en": "Cool rinse and moisturize after", "ko": "면도 후 차갑게 헹구고 보습하기", "ja": "剃った後は冷やして保湿する"}, {"zh": "剃完用凉水冲净泡沫，轻轻拍干，不要用毛巾用力摩擦刚剃过的皮肤。随后涂无香精或低香的保湿乳液，帮助缓解干燥紧绷感。含酒精的须后水清凉感强但刺激也大，敏感或刚长痘时尽量避开。 剃须当晚不要在剃须区涂酸类、磨砂或高浓度功效产品，微小创口遇刺激更容易泛红。白天防晒也要涂够，新剃的皮肤对日晒更敏感。若红肿疼痛持续、出现脓点或范围扩大，应停用刺激产品并咨询医生。", "en": "Rinse foam away with cool water and pat dry instead of rubbing freshly shaved skin with a towel. Follow with a fragrance-free or lightly fragranced moisturizer to ease dryness and tightness. Alcohol-based aftershave feels cooling but can sting strongly, so avoid it when skin is sensitive or breaking out. On shaving nights, keep acids, scrubs, and strong actives off shaved areas, because tiny nicks react more easily. Apply enough sunscreen in the daytime, since freshly shaved skin is more sun-sensitive. If redness, swelling, or pain persists, or pus spots appear and spread, stop irritating products and consult a doctor.", "ko": "면도 후 찬물로 거품을 헹구고 수건으로 세게 문지르지 말고 가볍게 두드려 말리세요. 이어서 무향 또는 향이 약한 보습 로션을 발라 건조함과 당김을 완화하세요. 알코올 성분 애프터셰이브는 시원하지만 자극이 강할 수 있어 민감하거나 여드름이 났을 때는 피하는 편이 좋습니다. 면도한 밤에는 작은 상처가 자극에 쉽게 붉어지므로 산, 스크럽, 고농도 효능 제품을 면도 부위에 바르지 마세요. 갓 면도한 피부는 햇빛에 더 민감하므로 낮에는 자외선 차단을 충분히 바르세요. 붉어짐, 부기, 통증이 지속되거나 고름점이 생기고 번지면 자극 제품을 중단하고 의사와 상담하세요.", "ja": "剃った後は冷水で泡を流し、タオルで強くこすらず軽く押さえて乾かしましょう。その後、無香料または香りの弱い保湿剤を塗り、乾燥とつっぱりを和らげます。アルコール配合のアフターシェーブは清涼感がありますが刺激も強いため、敏感なときや吹き出物があるときは避けてください。 剃った夜は小さな傷が刺激に反応しやすいため、剃った部分に酸やスクラブ、高濃度の機能性製品を使わないでください。剃りたての肌は日差しに敏感なので、昼は紫外線対策を十分に行いましょう。赤み、腫れ、痛みが続く、または膿の点が出て広がる場合は、刺激のある製品を止めて医師に相談してください。"}],[{"zh": "剃须前先软化", "en": "Soften before shaving", "ko": "면도 전 부드럽게 하기", "ja": "剃る前に柔らかくする"}, {"zh": "顺着胡须方向剃", "en": "Shave with the grain first", "ko": "수염 방향대로 먼저 밀기", "ja": "まず毛の流れに沿って剃る"}, {"zh": "剃后冷敷与保湿", "en": "Cool rinse and moisturize after", "ko": "면도 후 차갑게 헹구고 보습하기", "ja": "剃った後は冷やして保湿する"}]),
A("kids",null,{
"zh":"儿童防晒：遮挡优先，涂抹补足",
"en":"Kids' Sun Protection: Shade and Clothing First, Sunscreen to Complete",
"ko":"어린이 자외선 차단: 가림이 먼저, 바르기는 보완",
"ja":"子どもの紫外線対策：遮ることを優先し、塗布で補う"
},[{"zh": "先靠遮挡和时段", "en": "Start with shade and timing", "ko": "그늘과 시간대부터 활용하기", "ja": "まず日陰と時間帯を活用する"}, {"zh": "儿童防晒的第一道防线是帽子、长袖衣物和阴凉处，防晒霜是露肤部位的补足。尽量避开正午前后最强的日照时段长时间户外活动，安排在清晨或傍晚更舒服。推车和遮阳伞能挡直射光，但地面反射的紫外线仍需留意。", "en": "For children, hats, long sleeves, and shade are the first line of defense, with sunscreen completing protection on exposed skin. Avoid long outdoor play around midday when sunlight is strongest, and choose morning or late afternoon when possible. Strollers and umbrellas block direct light, but reflected ultraviolet from the ground still matters.", "ko": "어린이 자외선 차단의 첫 번째 방어선은 모자, 긴소매 옷, 그늘이며 선크림은 노출 부위를 보완합니다. 햇빛이 가장 강한 정오 전후의 긴 야외 활동은 피하고 가능하면 아침이나 늦은 오후를 선택하세요. 유모차와 양산은 직사광선을 막지만 지면에서 반사되는 자외선도 주의해야 합니다.", "ja": "子どもの紫外線対策の第一線は帽子、長袖、日陰であり、日焼け止めは露出した肌を補うものです。日差しが最も強い正午前後の長い屋外遊びは避け、可能なら朝や夕方を選びましょう。ベビーカーや日傘は直射を遮りますが、地面から反射する紫外線にも注意が必要です。"}],[{"zh": "选儿童适用产品", "en": "Choose products made for children", "ko": "어린이용 제품 고르기", "ja": "子ども向け製品を選ぶ"}, {"zh": "优先选标注儿童适用、无香精或低香、成分相对简单的防晒产品，并按标签年龄说明使用。第一次用先在耳后或手腕内侧小面积试用，观察一天无不适再大面积涂。不要把成人高倍防晒随手给低龄儿童用，标签说明比倍数更重要。", "en": "Choose sunscreen labeled for children, fragrance-free or lightly fragranced, with a relatively simple formula, and follow the age guidance on the label. Try a small patch behind the ear or on the inner wrist first and observe for a day before wider use. Do not casually use adult high-protection products on young children, because label directions matter more than the number.", "ko": "어린이용으로 표시되고 무향 또는 향이 약하며 성분이 비교적 단순한 선크림을 고르고 라벨의 연령 안내를 따르세요. 처음에는 귀 뒤나 손목 안쪽에 소량 테스트해 하루 동안 불편함이 없는지 본 뒤 넓게 바르세요. 성인용 고차단 제품을 어린아이에게 함부로 쓰지 마세요. 숫자보다 라벨 설명이 더 중요합니다.", "ja": "子ども向けと表示され、無香料または香りが弱く、成分が比較的シンプルな日焼け止めを選び、ラベルの年齢案内に従いましょう。初めて使うときは耳の後ろや手首の内側で少量試し、一日様子を見てから広く塗ります。大人向けの高防御製品を幼い子どもに安易に使わず、数字よりラベルの指示を優先してください。"}],[{"zh": "涂够并补涂", "en": "Apply enough and reapply", "ko": "충분히 바르고 덧바르기", "ja": "十分に塗って塗り直す"}, {"zh": "出门前十五到三十分钟涂好露肤部位，脸、耳、颈后、手背和脚背都不要漏。儿童活动出汗多，户外每两小时左右补一次，玩水后擦干身体再补。涂抹时避开眼睛和嘴巴周围，孩子揉眼时及时用清水冲洗并安抚。 回家后用温水和儿童适用的温和清洁产品洗去防晒，不要用成人卸妆产品大力揉搓。洗后及时涂儿童保湿乳，皮肤干燥处可多涂一层。若出现持续红肿、瘙痒或皮疹，应停用该产品并咨询儿科或皮肤科医生。", "en": "Apply to exposed skin fifteen to thirty minutes before going out, including face, ears, back of neck, hands, and tops of feet. Active children sweat a lot, so reapply about every two hours outdoors and again after water play once skin is dried. Keep product away from eyes and mouth, and rinse with clean water promptly if a child rubs it into the eyes. At home, wash sunscreen off with lukewarm water and a gentle child-appropriate cleanser instead of scrubbing with adult makeup remover. Apply children's moisturizer after washing, with an extra layer on dry areas. If redness, swelling, itching, or a rash persists, stop the product and consult a pediatric or dermatology professional.", "ko": "외출 15~30분 전에 노출 부위에 바르고 얼굴, 귀, 목 뒤, 손등, 발등을 빠뜨리지 마세요. 아이들은 활동하며 땀을 많이 흘리므로 야외에서는 약 두 시간마다 덧바르고 물놀이 후에는 몸을 말린 뒤 다시 바르세요. 눈과 입 주변은 피하고 아이가 눈을 비비면 깨끗한 물로 바로 씻어주며 달래주세요. 집에 돌아오면 미온수와 어린이용 순한 세정제로 선크림을 씻어내고 성인용 클렌징 제품으로 세게 문지르지 마세요. 씻은 뒤 어린이 보습제를 바르고 건조한 부위는 한 겹 더 바르세요. 붉어짐, 부기, 가려움, 발진이 지속되면 제품을 중단하고 소아과나 피부과 전문가와 상담하세요.", "ja": "外出の15〜30分前に露出した肌へ塗り、顔、耳、首の後ろ、手の甲、足の甲を忘れないでください。子どもは活動で汗をかきやすいため、屋外では約2時間ごとに塗り直し、水遊びの後は肌を乾かしてから再度塗ります。目と口の周りは避け、子どもが目をこすったら清潔な水ですぐ洗い流して落ち着かせましょう。 帰宅後はぬるま湯と子ども向けの優しい洗浄剤で日焼け止めを落とし、大人用クレンジングで強くこすらないでください。洗った後は子ども用保湿剤を塗り、乾燥する部分にはもう一層重ねます。赤み、腫れ、かゆみ、発疹が続く場合は製品を止め、小児科や皮膚科の専門家に相談してください。"}],[{"zh": "先靠遮挡和时段", "en": "Start with shade and timing", "ko": "그늘과 시간대부터 활용하기", "ja": "まず日陰と時間帯を活用する"}, {"zh": "选儿童适用产品", "en": "Choose products made for children", "ko": "어린이용 제품 고르기", "ja": "子ども向け製品を選ぶ"}, {"zh": "涂够并补涂", "en": "Apply enough and reapply", "ko": "충분히 바르고 덧바르기", "ja": "十分に塗って塗り直す"}]),
A("safety",null,{
"zh":"成分表读法：看顺序也看位置",
"en":"How to Read an Ingredient List: Order and Position Matter",
"ko":"성분표 읽는 법: 순서와 위치를 함께 보기",
"ja":"成分表の読み方：順序と位置を見る"
},[{"zh": "排在前面的含量更高", "en": "Earlier ingredients are present in larger amounts", "ko": "앞에 있는 성분의 함량이 더 높다", "ja": "前に書かれた成分ほど多い"}, {"zh": "成分表通常按含量从高到低排列，排在前几位的往往决定产品的基本质地和主要作用。只在表尾出现的功效成分含量可能很低，不要仅凭广告大字就判断效果。含量低于一定比例的成分排序规则可能不同，因此表尾顺序不必过度解读。", "en": "Ingredient lists are usually ordered from highest to lowest amount, and the first few often determine texture and main function. An active ingredient appearing only at the very end may be present in a very small amount, so do not judge by advertising headlines alone. Ordering rules can differ below a certain percentage, so the exact tail order should not be overinterpreted.", "ko": "성분표는 보통 함량이 높은 순서대로 배열되며 앞쪽 몇 가지가 제품의 질감과 주요 기능을 결정하는 경우가 많습니다. 표의 맨 끝에 있는 효능 성분은 함량이 매우 적을 수 있으므로 광고 문구만으로 판단하지 마세요. 일정 비율 이하에서는 순서 규칙이 다를 수 있어 꼬리 부분의 순서를 과하게 해석할 필요는 없습니다.", "ja": "成分表は通常、含有量の多い順に並び、最初の数成分が質感と主な働きを決めることが多いものです。表の最後にだけ現れる機能成分は量が非常に少ない場合があるため、広告の大きな文字だけで判断しないでください。一定割合以下では順序のルールが異なる場合があり、末尾の順番を過度に解釈する必要はありません。"}],[{"zh": "认出常见类别", "en": "Recognize common categories", "ko": "흔한 범주 알아보기", "ja": "よくあるカテゴリを知る"}, {"zh": "水、甘油、油脂类常排在前面，分别承担溶剂、保湿和滋润角色。防腐剂、香精和色素多在后段出现，含量低但对敏感人群仍值得留意。看到不认识的成分先查其用途类别，不要因为名字长就默认有害或高级。", "en": "Water, glycerin, and oils often appear early as solvent, humectant, and emollient ingredients. Preservatives, fragrance, and colorants usually appear later in smaller amounts but still matter for sensitive users. Look up the function category of unfamiliar ingredients instead of assuming a long name means harmful or premium.", "ko": "물, 글리세린, 오일류는 앞쪽에 자주 등장해 용제, 보습, 유연 역할을 합니다. 방부제, 향료, 색소는 뒤쪽에 적은 양으로 나타나는 경우가 많지만 민감한 사람에게는 여전히 중요합니다. 낯선 성분은 이름이 길다고 해롭거나 고급이라고 단정하지 말고 용도 범주를 먼저 확인하세요.", "ja": "水、グリセリン、油分は前方に現れることが多く、溶剤、保湿、柔軟の役割を担います。防腐剤、香料、着色料は後方に少量で現れることが多いものの、敏感な人には重要です。知らない成分は名前が長いから有害や高級と決めつけず、まず用途のカテゴリを確認しましょう。"}],[{"zh": "结合自身避开清单", "en": "Check against your personal avoid list", "ko": "자신의 회피 목록과 대조하기", "ja": "自分の避けたい成分と照合する"}, {"zh": "曾经让你刺痛、泛红或长闭口的成分要记下来，买新品时先在成分表里搜索核对。香精、酒精和某些防腐剂是常见关注点，但是否适合要看个人反应而非一概而论。新品先小面积试用几天，比只看成分表更能验证适不适合自己。 除了成分表，还要看生产日期、保质期、批号、生产商和备案信息，来源不明的产品不要上脸。开封后使用期限的标志也要留意，过期或气味质地明显变化的产品应停用。宣称越夸张越要核对正规渠道说明，不把广告语当作功效保证。", "en": "Keep a note of ingredients that previously caused stinging, redness, or congestion, and check new products against that list. Fragrance, alcohol, and some preservatives are common concerns, but suitability depends on personal response rather than blanket rules. Patch-testing a new product for a few days verifies fit better than reading the list alone. Beyond ingredients, check production date, expiry, batch code, manufacturer, and registration information, and avoid products of unclear origin on your face. Note the period-after-opening symbol as well, and stop using products that are expired or clearly changed in smell or texture. The grander the claim, the more carefully you should verify official channel information instead of treating advertising as a guarantee.", "ko": "이전에 따끔거림, 붉어짐, 답답한 모공을 일으킨 성분을 기록해 두고 새 제품을 살 때 성분표에서 확인하세요. 향료, 알코올, 일부 방부제는 흔한 관심사이지만 적합성은 일률적인 규칙보다 개인 반응에 달려 있습니다. 새 제품은 며칠간 소량 테스트하는 것이 성분표만 보는 것보다 자신에게 맞는지 확인하는 데 좋습니다. 성분표 외에도 제조일, 유통기한, 배치 번호, 제조사, 신고 정보를 확인하고 출처가 불분명한 제품은 얼굴에 쓰지 마세요. 개봉 후 사용 기간 표시도 확인하고, 기한이 지났거나 냄새와 질감이 뚜렷이 변한 제품은 사용을 중단하세요. 주장이 과장될수록 광고를 효능 보장으로 여기지 말고 공식 채널 정보를 더 꼼꼼히 확인하세요.", "ja": "以前しみ、赤み、毛穴の詰まり感を起こした成分をメモし、新しい製品を買うときに成分表で照合しましょう。香料、アルコール、一部の防腐剤はよく注目されますが、合うかどうかは一律のルールより個人の反応によります。新しい製品は数日間少量で試す方が、成分表だけ見るより自分に合うか確かめられます。 成分表だけでなく、製造日、使用期限、ロット番号、製造者、届出情報を確認し、出所が不明な製品は顔に使わないでください。開封後使用期限の表示にも注意し、期限切れや匂い・質感が明らかに変わった製品は使用を止めましょう。宣伝が大げさなほど、広告を効果の保証とみなさず、公式チャネルの情報を丁寧に確認してください。"}],[{"zh": "排在前面的含量更高", "en": "Earlier ingredients are present in larger amounts", "ko": "앞에 있는 성분의 함량이 더 높다", "ja": "前に書かれた成分ほど多い"}, {"zh": "认出常见类别", "en": "Recognize common categories", "ko": "흔한 범주 알아보기", "ja": "よくあるカテゴリを知る"}, {"zh": "结合自身避开清单", "en": "Check against your personal avoid list", "ko": "자신의 회피 목록과 대조하기", "ja": "自分の避けたい成分と照合する"}]),
A("basics",null,{zh:"如何判断自己的肤质",en:"How to identify your skin type",ko:"내 피부 타입 판단법",ja:"自分の肌タイプの見分け方"},
 [{zh:"洗脸观察法",en:"The wash-and-wait test",ko:"세안 후 관찰법",ja:"洗顔後の観察法"},{zh:"温和洁面后不涂任何产品，等待30–60分钟：全脸紧绷干燥为干性，T区出油两颊正常为混合性，全脸油光为油性，无明显不适为中性。",en:"Cleanse gently, apply nothing and wait 30–60 minutes: tight and dry everywhere means dry skin; oily T-zone with normal cheeks means combination; shine everywhere means oily; no discomfort means normal.",ko:"순하게 세안한 뒤 아무것도 바르지 않고 30–60분 기다리세요. 전체가 당기고 건조하면 건성, T존만 기름지면 복합성, 전체가 번들거리면 지성, 불편함이 없으면 중성입니다.",ja:"やさしく洗顔し何も塗らず30–60分待ちます。全体がつっぱって乾燥すれば乾燥肌、Tゾーンだけ脂っぽければ混合肌、全体がテカれば脂性肌、不快感がなければ普通肌です。"}],
 [{zh:"敏感不是肤质是状态",en:"Sensitivity is a state, not a type",ko:"민감함은 타입이 아닌 상태",ja:"敏感はタイプではなく状態"},{zh:"任何肤质都可能敏感：泛红、刺痛、易过敏说明屏障受损。先停用功效产品，用温和保湿修护2–4周，再逐个加回。",en:"Any skin type can become sensitive: redness, stinging and reactivity signal a damaged barrier. Pause actives, repair with gentle moisturisers for 2–4 weeks, then reintroduce one by one.",ko:"어떤 피부 타입도 민감해질 수 있습니다. 붉어짐, 따가움, 쉽게 뒤집어짐은 장벽 손상 신호입니다. 기능성 제품을 멈추고 순한 보습으로 2–4주 회복한 뒤 하나씩 다시 추가하세요.",ja:"どの肌タイプも敏感になることがあります。赤み、ヒリヒリ、荒れやすさはバリア損傷のサインです。機能性製品を止め、やさしい保湿で2–4週間修復してから1つずつ戻してください。"}],
 [{zh:"肤质会随季节变化",en:"Skin type shifts with seasons",ko:"피부 타입은 계절 따라 변함",ja:"肌タイプは季節で変わる"},{zh:"夏天偏油、冬天偏干很常见。按当下状态调整质地：油时选清爽凝胶，干时叠加面霜，而不是全年一套不变。",en:"Oilier in summer and drier in winter is common. Adjust textures to the current state — light gels when oily, layered creams when dry — instead of one routine all year.",ko:"여름에는 지성, 겨울에는 건성으로 기우는 것이 흔합니다. 현재 상태에 맞춰 제형을 조절하세요. 기름질 때는 가벼운 젤, 건조할 때는 크림을 겹치는 식입니다.",ja:"夏は脂性寄り、冬は乾燥寄りになるのはよくあることです。今の状態に合わせて質感を調整し、脂っぽい時は軽いジェル、乾燥時はクリームを重ねてください。"}],
 {zh:"洗脸等待30–60分钟判断|敏感是屏障状态，先修护再功效|按季节调整质地",en:"Judge 30–60 minutes after cleansing|Sensitivity means repair first|Adjust textures by season",ko:"세안 후 30–60분 뒤 판단|민감하면 회복 먼저|계절 따라 제형 조절",ja:"洗顔後30–60分で判断|敏感ならまず修復|季節で質感を調整"}),
A("basics",null,{zh:"护肤步骤顺序与早晚流程",en:"Skincare order: morning and evening routines",ko:"스킨케어 순서와 아침·저녁 루틴",ja:"スキンケアの順序と朝・夜の流れ"},
 [{zh:"基本原则：先水后油、先薄后厚",en:"Rule: water before oil, thin before thick",ko:"원칙: 수분 먼저, 얇은 것 먼저",ja:"原則：水性から油性、薄いものから厚いもの"},{zh:"顺序为洁面→化妆水→精华→乳液/面霜→防晒（早上）或卸妆→洁面→化妆水→精华→面霜（晚上）。质地越水润越先用，油类和面霜最后锁水。",en:"Order: cleanser → toner → serum → lotion/cream → sunscreen (morning); makeup remover → cleanser → toner → serum → cream (evening). The more watery, the earlier; oils and creams seal last.",ko:"순서는 클렌저→토너→세럼→로션/크림→선크림(아침), 리무버→클렌저→토너→세럼→크림(저녁)입니다. 수분감이 많을수록 먼저, 오일과 크림은 마지막에 수분을 가둡니다.",ja:"順序は洗顔→化粧水→美容液→乳液・クリーム→日焼け止め（朝）、クレンジング→洗顔→化粧水→美容液→クリーム（夜）です。水っぽいものほど先に、オイルとクリームは最後に閉じ込めます。"}],
 [{zh:"早上重防护，晚上重修护",en:"Mornings protect, evenings repair",ko:"아침은 보호, 저녁은 회복",ja:"朝は防御、夜は修復"},{zh:"早上以抗氧化精华加防晒为主；晚上是视黄醇、酸类等功效成分的黄金时间，但一次只用一种强功效，避免叠加刺激。",en:"Mornings focus on antioxidant serum plus sunscreen; evenings suit actives like retinol or acids — but only one strong active at a time to avoid irritation.",ko:"아침은 항산화 세럼과 선크림 위주, 저녁은 레티놀이나 산 성분의 골든타임입니다. 단, 강한 기능성은 한 번에 하나만 사용해 자극을 피하세요.",ja:"朝は抗酸化美容液と日焼け止め中心、夜はレチノールや酸成分のゴールデンタイムです。ただし強い機能性は一度に1つだけにし、刺激を避けてください。"}],
 [{zh:"步骤不是越多越好",en:"More steps is not better",ko:"단계가 많다고 좋은 것은 아님",ja:"ステップは多いほど良いわけではない"},{zh:"基础三步（清洁、保湿、防晒）做好，胜过十步叠加。新增产品一次加一种，观察一周无不适再继续。",en:"Nailing the basic three — cleansing, moisturising, sunscreen — beats ten layered steps. Add one new product at a time and observe for a week.",ko:"기본 3단계(세정, 보습, 선케어)를 잘하는 것이 10단계 겹치기보다 낫습니다. 새 제품은 한 번에 하나씩 추가해 일주일 관찰하세요.",ja:"基本の3ステップ（洗浄・保湿・日焼け止め）を徹底する方が10ステップより効果的です。新商品は1つずつ追加し、1週間様子を見てください。"}],
 {zh:"先水后油、先薄后厚|早上防护晚上修护|一次只加一种新产品",en:"Water before oil, thin before thick|Protect by day, repair by night|Add one new product at a time",ko:"수분 먼저, 얇은 것 먼저|아침 보호 저녁 회복|새 제품은 하나씩",ja:"水性から油性、薄いものから|朝は防御、夜は修復|新商品は1つずつ"}),
A("ingredients","niacinamide",{zh:"成分百科：烟酰胺",en:"Ingredient guide: niacinamide",ko:"성분 백과: 나이아신아마이드",ja:"成分百科：ナイアシンアミド"},
 [{zh:"功效",en:"Benefits",ko:"효능",ja:"効能"},{zh:"维生素B3衍生物，能提亮肤色、淡化痘印、调节油脂分泌并辅助修护屏障，是少有的多面手成分。",en:"A vitamin B3 derivative that brightens tone, fades marks, regulates sebum and supports the barrier — a rare all-rounder.",ko:"비타민B3 유도체로 피부 톤 개선, 흔적 완화, 피지 조절, 장벽 회복을 돕는 다재다능한 성분입니다.",ja:"ビタミンB3誘導体で、トーンアップ、跡のケア、皮脂調整、バリア修復を助ける万能成分です。"}],
 [{zh:"用法与浓度",en:"Use and strength",ko:"사용법과 농도",ja:"使い方と濃度"},{zh:"2%–5%已足够日常提亮控油，10%刺激风险上升而收益递减。早晚可用，与维C同用一般无碍，高浓度叠加酸类易泛红。",en:"2–5% is enough for daily brightening and oil control; 10% raises irritation with diminishing returns. Use morning or night; generally fine with vitamin C, but high strengths layered with acids can flush.",ko:"2–5%면 일상 톤업과 피지 조절에 충분하고, 10%는 자극 위험이 커지며 효과는 체감됩니다. 아침저녁 사용 가능하고 비타민C와 함께 써도 대체로 괜찮지만, 고농도를 산과 겹치면 붉어질 수 있습니다.",ja:"2–5%で日常のトーンアップと皮脂調整には十分で、10%は刺激リスクが上がり効果は逓減します。朝夜使え、ビタミンCと一緒でも概ね問題ありませんが、高濃度を酸と重ねると赤くなることがあります。"}],
 [{zh:"禁忌",en:"Cautions",ko:"주의점",ja:"注意点"},{zh:"极少数人对烟酰胺不耐受会出现泛红刺痛，停用即可恢复。孕期外用一般认为温和，但功效产品建议先咨询医生。",en:"A small minority flush or sting with niacinamide; stopping resolves it. Topical use in pregnancy is generally considered gentle, but check active products with your doctor.",ko:"극소수는 나이아신아마이드에 붉어짐이나 따가움을 느낄 수 있으며 중단하면 회복됩니다. 임신 중 외용은 대체로 순하다고 보지만 기능성 제품은 의사와 상담하세요.",ja:"ごく少数がナイアシンアミドで赤みやヒリヒリを感じることがあり、中止すれば回復します。妊娠中の外用は概ねやさしいとされますが、機能性製品は医師に相談してください。"}],
 {zh:"提亮控油修护多面手|2%–5%足够|不耐受停用即恢复",en:"Brightening, oil control, barrier support|2–5% is enough|Stop if intolerant",ko:"톤업·피지·장벽 다재다능|2–5%면 충분|안 맞으면 중단",ja:"トーンアップ・皮脂・バリアの万能|2–5%で十分|合わなければ中止"}),
A("ingredients","retinol",{zh:"成分百科：视黄醇",en:"Ingredient guide: retinol",ko:"성분 백과: 레티놀",ja:"成分百科：レチノール"},
 [{zh:"功效",en:"Benefits",ko:"효능",ja:"効能"},{zh:"维生素A衍生物，加速角质更新、促进胶原合成，是证据最充分的抗老成分之一，也能改善痘痘与粗糙。",en:"A vitamin A derivative that speeds turnover and collagen synthesis; among the best-evidenced anti-ageing ingredients, it also helps acne and roughness.",ko:"비타민A 유도체로 각질 턴오버와 콜라겐 합성을 촉진하며, 근거가 가장 충분한 안티에이징 성분 중 하나로 트러블과 거칠음도 개선합니다.",ja:"ビタミンA誘導体でターンオーバーとコラーゲン合成を促進し、エビデンスが最も充実したエイジングケア成分の一つで、ニキビやざらつきにも働きます。"}],
 [{zh:"建立耐受",en:"Building tolerance",ko:"적응 과정",ja:"慣らし方"},{zh:"从低浓度每周2–3次晚上使用开始，干手干脸、豌豆大小，避开眼周唇周；干燥脱皮是常见反应，配合保湿面霜夹心法可缓解。",en:"Start low-strength, 2–3 nights a week, pea-sized on dry skin, avoiding eyes and lips. Dryness and flaking are common; the moisturiser-sandwich method helps.",ko:"저농도를 주 2–3회 저녁에 완두콩 크기로 마른 피부에 바르고 눈가와 입가를 피하세요. 건조와 각질은 흔한 반응이며 보습 크림 샌드위치법이 도움이 됩니다.",ja:"低濃度を週2–3回夜に、乾いた肌へえんどう豆大を塗り、目元と口元を避けてください。乾燥や皮むけはよくある反応で、保湿クリームのサンドイッチ法が役立ちます。"}],
 [{zh:"禁忌",en:"Cautions",ko:"주의점",ja:"注意点"},{zh:"孕期、哺乳期禁用；白天必须防晒；不要与酸类、强效维C同层叠加。儿童不推荐。",en:"Avoid in pregnancy and breastfeeding; daytime sunscreen is essential; don't layer with acids or strong vitamin C. Not for children.",ko:"임신·수유 중 금지, 낮에는 선크림 필수, 산 성분이나 고농도 비타민C와 겹치지 마세요. 어린이에게는 추천하지 않습니다.",ja:"妊娠・授乳中は禁止、日中の日焼け止め必須、酸や高濃度ビタミンCと重ねないでください。子供には推奨しません。"}],
 {zh:"抗老证据最充分|低频低浓度建立耐受|孕期禁用、白天防晒",en:"Best-evidenced anti-ageing active|Start low and slow|Avoid in pregnancy; sunscreen by day",ko:"안티에이징 근거 가장 충분|낮은 빈도·농도부터 적응|임신 중 금지, 낮 선크림",ja:"エイジングケアのエビデンス最充実|低頻度・低濃度から慣らす|妊娠中禁止、日中は日焼け止め"}),
A("ingredients","vitc",{zh:"成分百科：维生素C",en:"Ingredient guide: vitamin C",ko:"성분 백과: 비타민C",ja:"成分百科：ビタミンC"},
 [{zh:"功效",en:"Benefits",ko:"효능",ja:"効能"},{zh:"抗氧化、提亮肤色、辅助淡化色斑痘印，并参与胶原合成。早上使用可增强防晒的抗氧化防线。",en:"Antioxidant brightening that helps fade spots and marks and supports collagen. Morning use strengthens the antioxidant defence alongside sunscreen.",ko:"항산화와 톤업, 잡티와 흔적 완화를 돕고 콜라겐 합성에 관여합니다. 아침에 쓰면 선크림과 함께 항산화 방어선을 강화합니다.",ja:"抗酸化・トーンアップ、シミ・跡のケアを助け、コラーゲン合成にも関わります。朝使うと日焼け止めと共に抗酸化防御を強めます。"}],
 [{zh:"形态与保存",en:"Forms and storage",ko:"형태와 보관",ja:"形態と保管"},{zh:"原型维C（抗坏血酸）效果直接但易氧化变黄、刺激性较高；衍生物更温和稳定。开封后避光冷藏、3个月内用完，变深黄说明已氧化。",en:"Pure ascorbic acid is direct but oxidises and can irritate; derivatives are gentler and stabler. Store away from light, finish within about 3 months; deep yellow means oxidised.",ko:"순수 비타민C(아스코르브산)는 효과가 직접적이지만 산화되어 노랗게 변하고 자극이 있을 수 있으며, 유도체는 더 순하고 안정적입니다. 개봉 후 빛을 피해 보관하고 3개월 안에 사용하세요. 진한 노란색이면 산화된 것입니다.",ja:"ピュアビタミンC（アスコルビン酸）は効果が直接的ですが酸化して黄色くなり刺激もあり、誘導体はよりやさしく安定しています。開封後は遮光保管し約3か月で使い切り、濃い黄色は酸化のサインです。"}],
 [{zh:"搭配",en:"Pairing",ko:"조합",ja:"組み合わせ"},{zh:"与维E、阿魏酸搭配增效；与烟酰胺同用一般无碍；高浓度不要与酸类、视黄醇同层叠加，分早晚使用更稳妥。",en:"Pairs well with vitamin E and ferulic acid; generally fine with niacinamide; keep high strengths away from acids and retinol in the same layer — split morning/evening.",ko:"비타민E, 페룰릭애씨드와 함께 쓰면 효과가 좋아지고, 나이아신아마이드와도 대체로 괜찮습니다. 고농도는 산이나 레티놀과 같은 층에 겹치지 말고 아침저녁으로 나누세요.",ja:"ビタミンEやフェルラ酸と相性が良く、ナイアシンアミドとも概ね問題ありません。高濃度は酸やレチノールと同じ層に重ねず、朝夜に分けてください。"}],
 {zh:"抗氧化提亮淡印|变深黄即氧化|与维E阿魏酸增效",en:"Antioxidant brightening|Deep yellow means oxidised|Boost with vitamin E and ferulic acid",ko:"항산화 톤업·흔적 완화|진한 노란색이면 산화|비타민E·페룰릭애씨드와 시너지",ja:"抗酸化・トーンアップ・跡ケア|濃い黄色は酸化|ビタミンE・フェルラ酸で増強"}),
A("ingredients","bha",{zh:"成分百科：水杨酸与果酸",en:"Ingredient guide: salicylic acid and AHAs",ko:"성분 백과: 살리실산과 AHA",ja:"成分百科：サリチル酸とAHA"},
 [{zh:"区别",en:"The difference",ko:"차이점",ja:"違い"},{zh:"水杨酸（BHA）脂溶性，能进入毛孔疏通油脂，适合油皮、黑头闭口；果酸（AHA）水溶性，作用于表面角质，改善暗沉粗糙与痘印。",en:"Salicylic acid (BHA) is oil-soluble and unclogs pores — good for oily skin and blackheads. AHAs are water-soluble and work on surface texture, dullness and marks.",ko:"살리실산(BHA)은 지용성이라 모공 속 피지를 비워 지성 피부와 블랙헤드에 좋고, AHA는 수용성이라 표면 각질에 작용해 칙칙함, 거칠음, 흔적을 개선합니다.",ja:"サリチル酸（BHA）は脂溶性で毛穴の皮脂を整え、脂性肌や黒ずみに適しています。AHAは水溶性で表面の角質に働き、くすみ・ざらつき・跡を改善します。"}],
 [{zh:"用法",en:"How to use",ko:"사용법",ja:"使い方"},{zh:"从每周1–2次开始，晚上使用后加强保湿，次日防晒。刷酸期间停用磨砂、清洁面膜等去角质产品，避免过度。",en:"Start 1–2 times a week in the evening, moisturise well and use sunscreen next day. Pause scrubs and clay masks while using acids to avoid over-exfoliation.",ko:"주 1–2회 저녁부터 시작해 보습을 강화하고 다음 날 선크림을 바르세요. 산을 쓰는 동안 스크럽이나 클레이 마스크 같은 각질 제품은 멈춰 과한 각질 제거를 피하세요.",ja:"週1–2回夜から始め、保湿を強め翌日は日焼け止めを。酸を使う間はスクラブやクレイマスクなど角質ケアを止め、やり過ぎを避けてください。"}],
 [{zh:"禁忌",en:"Cautions",ko:"주의점",ja:"注意点"},{zh:"敏感肌、屏障受损期慎用；孕期大面积水杨酸不建议；不要与视黄醇同层叠加。儿童不推荐。",en:"Take care with sensitive or damaged skin; large-area salicylic acid is not advised in pregnancy; don't layer with retinol. Not for children.",ko:"민감성 피부와 장벽 손상 시기에는 주의하고, 임신 중 넓은 부위 살리실산은 권장하지 않으며, 레티놀과 겹치지 마세요. 어린이에게는 추천하지 않습니다.",ja:"敏感肌やバリア損傷期は注意し、妊娠中の広範囲サリチル酸は勧められず、レチノールと重ねないでください。子供には推奨しません。"}],
 {zh:"BHA疏通毛孔、AHA改善表面|每周1–2次起步|刷酸期停其他去角质",en:"BHA unclogs pores, AHA refines surface|Start 1–2 times weekly|Pause other exfoliants",ko:"BHA는 모공, AHA는 표면|주 1–2회부터|산 사용 중 다른 각질 케어 중단",ja:"BHAは毛穴、AHAは表面|週1–2回から|酸使用中は他の角質ケアを中止"}),
A("ingredients","ceramide",{zh:"成分百科：神经酰胺与积雪草",en:"Ingredient guide: ceramides and centella",ko:"성분 백과: 세라마이드와 병풀",ja:"成分百科：セラミドとツボクサ"},
 [{zh:"神经酰胺：屏障的砖墙",en:"Ceramides: the barrier's bricks",ko:"세라마이드: 장벽의 벽돌",ja:"セラミド：バリアのレンガ"},{zh:"角质层脂质的主要成分，与胆固醇、脂肪酸共同构成屏障。干敏、刷酸后、换季脱皮时补充神经酰胺能减少水分流失与刺痛。",en:"The main lipids of the stratum corneum, forming the barrier with cholesterol and fatty acids. Replenishing ceramides reduces water loss and stinging when dry, sensitive or peeling.",ko:"각질층 지질의 주요 성분으로 콜레스테롤, 지방산과 함께 장벽을 이룹니다. 건조·민감하거나 각질이 일어날 때 세라마이드를 보충하면 수분 손실과 따가움이 줄어듭니다.",ja:"角質層脂質の主成分で、コレステロールや脂肪酸と共にバリアを形成します。乾燥・敏感・皮むけ時にセラミドを補うと水分喪失とヒリヒリが減ります。"}],
 [{zh:"积雪草：舒缓修护",en:"Centella: soothe and repair",ko:"병풀: 진정과 회복",ja:"ツボクサ：鎮静と修復"},{zh:"积雪草提取物（含积雪草苷、羟基积雪草苷）舒缓泛红、辅助修护，痘痘肌与敏感肌都常用；与神经酰胺搭配是修护经典组合。",en:"Centella extract (madecassoside, asiaticoside) soothes redness and supports repair for acne-prone and sensitive skin; paired with ceramides it is a classic repair duo.",ko:"병풀 추출물(마데카소사이드, 아시아티코사이드)은 붉은기를 진정하고 회복을 도와 트러블·민감성 피부에 자주 쓰이며, 세라마이드와 함께하면 대표적인 회복 조합입니다.",ja:"ツボクサエキス（マデカッソシド、アジアチコシド）は赤みを鎮め修復を助け、ニキビ肌・敏感肌によく使われます。セラミドとの組み合わせは修復の定番です。"}],
 [{zh:"适合谁",en:"Who benefits",ko:"누구에게 적합한가",ja:"向いている人"},{zh:"屏障受损、敏感泛红、功效产品打底、儿童保湿都适合。两者刺激性低，可早晚长期使用。",en:"Damaged barriers, sensitivity, buffering actives and children's moisturising all benefit. Both are low-irritation and suit long-term morning/evening use.",ko:"장벽 손상, 민감·붉은기, 기능성 제품 바탕, 어린이 보습에 모두 적합합니다. 둘 다 자극이 낮아 아침저녁 장기 사용이 가능합니다.",ja:"バリア損傷、敏感・赤み、機能性製品の下地、子供の保湿に適しています。どちらも刺激が低く、朝夜の長期使用に向いています。"}],
 {zh:"神经酰胺补屏障脂质|积雪草舒缓泛红|低刺激可长期用",en:"Ceramides replenish barrier lipids|Centella soothes redness|Low irritation, long-term use",ko:"세라마이드로 장벽 지질 보충|병풀로 붉은기 진정|저자극 장기 사용 가능",ja:"セラミドでバリア脂質を補給|ツボクサで赤みを鎮静|低刺激で長期使用可"}),
A("ingredients","ha",{zh:"成分百科：玻尿酸与玻色因",en:"Ingredient guide: hyaluronic acid and Pro-Xylane",ko:"성분 백과: 히알루론산과 프로자일렌",ja:"成分百科：ヒアルロン酸とプロキシレン"},
 [{zh:"玻尿酸：吸水保湿",en:"Hyaluronic acid: water-binding hydration",ko:"히알루론산: 수분 결합 보습",ja:"ヒアルロン酸：水分結合の保湿"},{zh:"能结合数倍于自身重量的水分，不同分子量作用于不同层次。干燥环境中单用可能反吸皮肤水分，需后续面霜锁水。",en:"Binds many times its weight in water; different molecular weights work at different layers. In dry air it can draw water from skin if not sealed with cream afterwards.",ko:"자기 무게의 몇 배 수분을 결합하며 분자량에 따라 작용 층이 다릅니다. 건조한 환경에서 단독 사용 시 피부 수분을 끌어올 수 있어 뒤에 크림으로 가둬야 합니다.",ja:"自重の数倍の水分を結合し、分子量ごとに働く層が異なります。乾燥した環境で単独使用すると肌の水分を引くことがあるため、後でクリームで閉じ込めてください。"}],
 [{zh:"玻色因：紧致饱满",en:"Pro-Xylane: firmness and plumpness",ko:"프로자일렌: 탄력과 볼륨감",ja:"プロキシレン：ハリとふっくら感"},{zh:"欧莱雅集团的抗老成分，促进糖胺聚糖等基质成分合成，改善紧致与饱满度，刺激性低于视黄醇，适合敏感肌抗老。",en:"L'Oréal's anti-ageing ingredient that supports glycosaminoglycan synthesis for firmness and plumpness, gentler than retinol and suited to sensitive anti-ageing care.",ko:"로레알 그룹의 안티에이징 성분으로 글리코사미노글리칸 등 기질 성분 합성을 촉진해 탄력과 볼륨감을 개선하며, 레티놀보다 자극이 낮아 민감성 안티에이징에 적합합니다.",ja:"ロレアルグループのエイジングケア成分で、グリコサミノグリカンなど基質成分の合成を促しハリとふっくら感を改善します。レチノールより刺激が低く敏感肌のエイジングケアに適しています。"}],
 [{zh:"怎么选",en:"How to choose",ko:"선택법",ja:"選び方"},{zh:"干燥紧绷选玻尿酸补水打底；松弛细纹且怕刺激选玻色因；两者可叠加，玻尿酸在前、玻色因面霜在后。",en:"Choose hyaluronic acid for dry tightness; Pro-Xylane for laxity and lines without irritation. They layer well: hyaluronic first, Pro-Xylane cream after.",ko:"건조하고 당기면 히알루론산으로 수분을 채우고, 탄력 저하와 잔주름이 고민이며 자극이 걱정되면 프로자일렌을 고르세요. 둘을 겹칠 때는 히알루론산 먼저, 프로자일렌 크림 나중입니다.",ja:"乾燥・つっぱりにはヒアルロン酸で保湿し、たるみ・小ジワで刺激が心配ならプロキシレンを。重ねる場合はヒアルロン酸が先、プロキシレンクリームが後です。"}],
 {zh:"玻尿酸吸水需锁水|玻色因温和抗老|可叠加使用",en:"Seal hyaluronic acid with cream|Pro-Xylane is gentle anti-ageing|They layer well",ko:"히알루론산은 크림으로 가두기|프로자일렌은 순한 안티에이징|겹쳐 사용 가능",ja:"ヒアルロン酸はクリームで密封|プロキシレンはやさしいエイジングケア|重ねて使える"}),
A("concerns",null,{zh:"保湿与屏障修护专题",en:"Hydration and barrier repair",ko:"보습과 장벽 회복 주제",ja:"保湿とバリア修復特集"},
 [{zh:"干与缺水的区别",en:"Dry vs dehydrated",ko:"건조와 수분 부족의 차이",ja:"乾燥と水分不足の違い"},{zh:"干性肌缺油脂，表现为脱皮紧绷；缺水是任何肤质都可能的水分不足，表现为粗糙暗沉、细纹显现。前者补油脂面霜，后者补水精华加锁水。",en:"Dry skin lacks oil (flaking, tightness); dehydration is water lack in any skin type (roughness, dullness, fine lines). The first needs lipid creams, the second hydrating serums sealed in.",ko:"건성 피부는 유분이 부족해 각질과 당김이 나타나고, 수분 부족은 어떤 타입에도 생길 수 있어 거칠음, 칙칙함, 잔주름으로 나타납니다. 전자는 지질 크림, 후자는 수분 세럼과 밀폐가 필요합니다.",ja:"乾燥肌は油分不足で皮むけ・つっぱりが現れ、水分不足はどの肌タイプにも起こり、ざらつき・くすみ・小ジワとして現れます。前者は脂質クリーム、後者は保湿美容液と密封が必要です。"}],
 [{zh:"修护三件套",en:"The repair trio",ko:"회복 3종 세트",ja:"修復の3点セット"},{zh:"温和洁面、神经酰胺/积雪草保湿、严格防晒。修护期停用酸类、视黄醇、磨砂与功效面膜2–4周。",en:"Gentle cleansing, ceramide/centella moisturising and strict sunscreen. Pause acids, retinol, scrubs and active masks for 2–4 weeks while repairing.",ko:"순한 클렌징, 세라마이드/병풀 보습, 철저한 선케어가 핵심입니다. 회복 기간에는 산, 레티놀, 스크럽, 기능성 마스크를 2–4주 멈추세요.",ja:"やさしい洗顔、セラミド・ツボクサ保湿、徹底した日焼け止めが核です。修復期は酸、レチノール、スクラブ、機能性マスクを2–4週間止めてください。"}],
 [{zh:"判断修护完成",en:"Knowing when you're repaired",ko:"회복 완료 판단",ja:"修復完了の判断"},{zh:"洗脸后不紧绷、涂保湿不刺痛、泛红消退，即可逐个加回功效产品，每次间隔一周观察。",en:"No tightness after cleansing, no stinging from moisturiser and fading redness mean you can reintroduce actives one at a time, a week apart.",ko:"세안 후 당기지 않고 보습제를 발라도 따갑지 않으며 붉은기가 가라앉으면 기능성 제품을 하나씩, 일주일 간격으로 다시 추가할 수 있습니다.",ja:"洗顔後につっぱらず、保湿でヒリヒリせず、赤みが引けば、機能性製品を1つずつ1週間間隔で戻せます。"}],
 {zh:"分清缺油与缺水|修护期停功效2–4周|逐个加回功效产品",en:"Tell oil-lack from water-lack|Pause actives 2–4 weeks|Reintroduce one by one",ko:"유분 부족과 수분 부족 구분|회복기 기능성 2–4주 중단|하나씩 다시 추가",ja:"油分不足と水分不足を区別|修復期は機能性を2–4週間中止|1つずつ戻す"}),
A("concerns",null,{zh:"美白提亮与淡斑专题",en:"Brightening and dark-spot care",ko:"미백·톤업과 잡티 케어 주제",ja:"美白・トーンアップとシミケア特集"},
 [{zh:"先防晒，后美白",en:"Sunscreen first, brightening second",ko:"선케어 먼저, 미백 나중",ja:"まず日焼け止め、次に美白"},{zh:"紫外线是色斑与暗沉的主因。不防晒的美白等于白做：每天足量防晒，户外补涂并配合帽子口罩。",en:"UV is the main driver of spots and dullness. Brightening without sunscreen is wasted effort: apply enough daily, reapply outdoors and add hats or masks.",ko:"자외선은 잡티와 칙칙함의 주원인입니다. 선케어 없는 미백은 헛수고이니 매일 충분히 바르고 야외에서 덧바르며 모자와 마스크를 병행하세요.",ja:"紫外線はシミとくすみの主因です。日焼け止めなしの美白は無駄なので、毎日十分量を塗り、屋外では塗り直しと帽子・マスクを併用してください。"}],
 [{zh:"成分组合",en:"Ingredient combinations",ko:"성분 조합",ja:"成分の組み合わせ"},{zh:"烟酰胺、维C、熊果苷、传明酸、甘草等从不同环节抑制黑色素，可早晚分工：早上维C抗氧化，晚上烟酰胺修护提亮。",en:"Niacinamide, vitamin C, arbutin, tranexamic acid and licorice inhibit melanin at different steps. Split routines: vitamin C antioxidant in the morning, niacinamide at night.",ko:"나이아신아마이드, 비타민C, 알부틴, 트라넥삼산, 감초 등은 서로 다른 단계에서 멜라닌을 억제합니다. 아침 비타민C 항산화, 저녁 나이아신아마이드 회복·톤업으로 나누세요.",ja:"ナイアシンアミド、ビタミンC、アルブチン、トラネキサム酸、甘草などは異なる段階でメラニンを抑えます。朝はビタミンC抗酸化、夜はナイアシンアミド修復・トーンアップと分けてください。"}],
 [{zh:"预期管理",en:"Realistic expectations",ko:"기대치 관리",ja:"期待値の管理"},{zh:"化妆品只能改善外观、淡化表浅色沉，周期至少8–12周；深层色斑、黄褐斑需就医评估，不要相信速效祛斑宣称。",en:"Cosmetics improve appearance and fade superficial pigmentation over at least 8–12 weeks; deep spots and melasma need medical assessment. Distrust instant spot-removal claims.",ko:"화장품은 외관을 개선하고 표면 색소침착을 완화할 뿐이며 최소 8–12주가 걸립니다. 깊은 잡티와 기미는 의료 평가가 필요하니 즉효 잡티 제거 주장은 믿지 마세요.",ja:"化粧品は見た目を改善し表層の色素沈着を薄くするのみで、最低8–12週間かかります。深いシミや肝斑は医療評価が必要で、即効シミ取りの宣伝は信じないでください。"}],
 {zh:"防晒是美白前提|多成分分工抑制黑色素|周期8–12周起",en:"Sunscreen is the prerequisite|Combine melanin inhibitors|Allow 8–12 weeks",ko:"선케어가 미백의 전제|여러 성분으로 멜라닌 억제|8–12주 이상 소요",ja:"日焼け止めが美白の前提|複数成分でメラニン抑制|8–12週間以上かかる"}),
A("concerns",null,{zh:"祛痘控油与黑眼圈专题",en:"Acne, oil control and dark circles",ko:"트러블·피지 조절과 다크서클 주제",ja:"ニキビ・皮脂調整とクマ特集"},
 [{zh:"痘痘肌三步",en:"Three steps for acne-prone skin",ko:"트러블 피부 3단계",ja:"ニキビ肌の3ステップ"},{zh:"温和清洁不破坏屏障；水杨酸或壬二酸疏通毛孔、局部护理；保湿修护减少痘印。不要挤痘、不要频繁换产品。",en:"Cleanse gently without harming the barrier; use salicylic or azelaic acid to unclog pores and spot-care; moisturise to reduce marks. Don't squeeze or switch products constantly.",ko:"장벽을 해치지 않게 순하게 세정하고, 살리실산이나 아젤라산으로 모공을 비우며 국소 케어하고, 보습 회복으로 흔적을 줄이세요. 짜거나 제품을 자주 바꾸지 마세요.",ja:"バリアを傷めずやさしく洗い、サリチル酸やアゼライン酸で毛穴を整えて部分ケアし、保湿修復で跡を減らしてください。潰したり頻繁に商品を変えたりしないでください。"}],
 [{zh:"控油误区",en:"Oil-control myths",ko:"피지 조절 오해",ja:"皮脂調整の誤解"},{zh:"过度清洁与吸油会刺激皮脂腺代偿分泌。控油靠调节：清爽保湿、烟酰胺、散粉定妆，比一天洗三次脸有效。",en:"Over-cleansing and blotting trigger compensatory sebum. Regulation works better: light hydration, niacinamide and setting powder beat washing three times a day.",ko:"과한 세안과 기름종이는 피지선의 보상 분비를 자극합니다. 조절이 핵심으로, 가벼운 보습, 나이아신아마이드, 파우더 고정이 하루 세 번 세안보다 효과적입니다.",ja:"洗いすぎやあぶらとりは皮脂腺の代償分泌を招きます。調整が鍵で、軽い保湿、ナイアシンアミド、パウダー仕上げが1日3回洗顔より効果的です。"}],
 [{zh:"黑眼圈分型",en:"Types of dark circles",ko:"다크서클 유형",ja:"クマのタイプ"},{zh:"色素型靠防晒与提亮成分；血管型靠睡眠与咖啡因眼霜改善外观；结构型（泪沟阴影）化妆品作用有限，遮瑕与医美评估更实际。",en:"Pigment type: sunscreen and brighteners. Vascular type: sleep and caffeine eye cream improve appearance. Structural type (tear-trough shadow): cosmetics are limited; concealer or medical assessment is more realistic.",ko:"색소형은 선케어와 톤업 성분, 혈관형은 수면과 카페인 아이크림으로 외관 개선, 구조형(눈물고랑 그림자)은 화장품 효과가 제한적이라 컨실러나 의료 평가가 현실적입니다.",ja:"色素型は日焼け止めとトーンアップ成分、血管型は睡眠とカフェインアイクリームで見た目を改善、構造型（涙袋の影）は化粧品の効果が限られ、コンシーラーや医療評価が現実的です。"}],
 {zh:"清洁疏通保湿三步|控油靠调节不靠猛洗|黑眼圈先分型",en:"Cleanse, unclog, moisturise|Regulate oil, don't over-wash|Classify dark circles first",ko:"세정·모공·보습 3단계|피지는 조절로, 과세안 금지|다크서클 유형 먼저",ja:"洗浄・毛穴・保湿の3ステップ|皮脂は調整で、洗いすぎ禁止|クマはまずタイプ分け"}),
A("sun","spf",{zh:"防晒知识：SPF、PA与正确涂抹",en:"Sunscreen: SPF, PA and correct application",ko:"선케어 지식: SPF, PA와 올바른 도포",ja:"日焼け止め知識：SPF、PAと正しい塗り方"},
 [{zh:"SPF与PA看什么",en:"Reading SPF and PA",ko:"SPF와 PA 보는 법",ja:"SPFとPAの見方"},{zh:"SPF衡量防UVB（晒伤）能力，PA衡量防UVA（晒黑老化）能力。日常通勤SPF30、PA+++足够，户外暴晒选SPF50+、PA++++并配合遮挡。",en:"SPF measures UVB (burning) protection, PA measures UVA (tanning/ageing). SPF30 PA+++ suffices for commuting; choose SPF50+ PA++++ plus shade for prolonged outdoor exposure.",ko:"SPF는 UVB(화상) 방어, PA는 UVA(태닝·노화) 방어를 나타냅니다. 일상 출퇴근은 SPF30, PA+++면 충분하고, 야외 장시간 노출은 SPF50+, PA++++와 차단을 병행하세요.",ja:"SPFはUVB（日焼け）防御、PAはUVA（黒化・老化）防御を表します。日常の通勤はSPF30・PA+++で十分、屋外の長時間曝露はSPF50+・PA++++と遮蔽を併用してください。"}],
 [{zh:"用量与补涂",en:"Amount and reapplication",ko:"사용량과 덧바르기",ja:"使用量と塗り直し"},{zh:"面部用量约一元硬币大小（约1g），出门前15–20分钟涂抹；户外每2小时补涂，出汗游泳后立即补。涂不够，SPF50也会打折到个位数。",en:"Use about a coin-sized amount (~1g) for the face, 15–20 minutes before going out; reapply every 2 hours outdoors and after sweating or swimming. Under-applying can cut SPF50 to single digits.",ko:"얼굴 사용량은 동전 크기(약 1g)로 외출 15–20분 전에 바르고, 야외에서는 2시간마다, 땀·수영 후 즉시 덧바르세요. 적게 바르면 SPF50도 한 자릿수로 떨어질 수 있습니다.",ja:"顔の使用量は硬貨大（約1g）で外出15–20分前に塗り、屋外では2時間ごと、汗・水泳後はすぐ塗り直してください。少なすぎるとSPF50も一桁まで落ちることがあります。"}],
 [{zh:"物理与化学防晒",en:"Mineral vs chemical filters",ko:"무기자차와 유기자차",ja:"ノンケミカルとケミカル"},{zh:"物理防晒（氧化锌、二氧化钛）靠反射，温和适合敏感肌与儿童，但可能泛白；化学防晒质地清爽，敏感肌选无酒精香精款。儿童优先遮挡加儿童专用防晒。",en:"Mineral filters (zinc oxide, titanium dioxide) reflect UV — gentle for sensitive skin and children but may leave white cast. Chemical filters feel lighter; sensitive skin should choose alcohol/fragrance-free. For children, shade plus kids' sunscreen first.",ko:"무기자차(징크옥사이드, 티타늄디옥사이드)는 반사 방식이라 민감성 피부와 어린이에게 순하지만 백탁이 있을 수 있고, 유기자차는 가볍습니다. 민감성 피부는 알코올·향료 없는 제품을 고르세요. 어린이는 그늘과 어린이 전용 선크림을 우선하세요.",ja:"ノンケミカル（酸化亜鉛、二酸化チタン）は反射方式で敏感肌や子供にやさしいですが白浮きすることがあり、ケミカルは軽い質感です。敏感肌はアルコール・香料フリーを。子供は日陰と子供専用日焼け止めを優先してください。"}],
 {zh:"SPF防晒伤、PA防晒黑老化|面部一元硬币用量|户外2小时补涂",en:"SPF for burns, PA for tanning/ageing|Coin-sized amount for face|Reapply every 2 hours outdoors",ko:"SPF는 화상, PA는 태닝·노화|얼굴 동전 크기 사용량|야외 2시간마다 덧바르기",ja:"SPFは日焼け、PAは黒化・老化|顔は硬貨大の使用量|屋外は2時間ごとに塗り直し"}),
A("makeup",null,{zh:"底妆技巧：服帖不卡粉",en:"Base makeup: smooth, no caking",ko:"베이스 메이크업: 들뜸 없이 밀착",ja:"ベースメイク：密着してヨレない"},
 [{zh:"妆前准备",en:"Skin prep",ko:"메이크업 전 준비",ja:"下地の準備"},{zh:"底妆卡粉多半是皮肤干燥或角质堆积。妆前保湿到位、等待吸收再上妆；干皮选滋润型粉底，油皮选持妆型并分区定妆。",en:"Caking usually means dryness or dead-skin build-up. Moisturise well and let it absorb before makeup; dry skin suits hydrating foundations, oily skin long-wear formulas with zone setting.",ko:"베이스 들뜸은 대개 건조나 각질 때문입니다. 메이크업 전 보습을 충분히 하고 흡수된 뒤 바르세요. 건성은 촉촉한 파운데이션, 지성은 지속형과 부위별 고정이 좋습니다.",ja:"ベースのヨレは乾燥や角質の蓄積が主因です。下地前に保湿を徹底し吸収を待ってから塗ってください。乾燥肌は保湿系、脂性肌は持続系＋部位別仕上げが向いています。"}],
 [{zh:"上妆手法",en:"Application technique",ko:"바르는 방법",ja:"塗り方"},{zh:"少量多次、拍打而非涂抹：粉底先在面中铺开向外拍匀，鼻翼嘴角用余粉带过。气垫适合补妆与快速上妆，粉底液遮瑕与持久更强。",en:"Thin layers, patting not dragging: start at the centre and pat outward, using residue around nose and mouth. Cushions suit touch-ups and speed; liquid foundation wins on coverage and wear.",ko:"얇게 여러 번, 문지르지 말고 두드리세요. 얼굴 중앙에서 바깥쪽으로 펴고 코 옆과 입가는 남은 양으로 지나가세요. 쿠션은 수정과 빠른 메이크업, 리퀴드 파운데이션은 커버와 지속력이 강합니다.",ja:"薄く重ね、擦らず叩き込んでください。顔の中心から外側へ広げ、小鼻と口角は残りで。クッションは直しと速さ、リキッドはカバーと持続に優れます。"}],
 [{zh:"定妆与补妆",en:"Setting and touch-ups",ko:"고정과 수정",ja:"仕上げと直し"},{zh:"散粉轻压T区，干皮可只定眼下与鼻翼。补妆先吸油再补粉，直接叠粉易斑驳。",en:"Press loose powder lightly on the T-zone; dry skin can set only under-eyes and nose. Blot oil before touch-up powder to avoid patchiness.",ko:"루스 파우더를 T존에 가볍게 누르고, 건성은 눈 밑과 코 옆만 고정해도 됩니다. 수정할 때는 기름을 먼저 제거한 뒤 파우더를 발라야 얼룩이 없습니다.",ja:"ルースパウダーをTゾーンに軽く押さえ、乾燥肌は目元と小鼻だけでも構いません。直す時は皮脂を取ってから粉を重ねるとムラになりません。"}],
 {zh:"妆前保湿等吸收|少量多次拍打上妆|补妆先吸油",en:"Moisturise and let it absorb|Thin layers, pat on|Blot before touch-ups",ko:"메이크업 전 보습·흡수 대기|얇게 여러 번 두드리기|수정 전 기름 제거",ja:"下地前に保湿・吸収待ち|薄く重ねて叩き込む|直す前に皮脂を取る"}),
A("makeup",null,{zh:"眼妆唇妆与工具清洗",en:"Eye and lip makeup, and cleaning tools",ko:"아이·립 메이크업과 도구 세척",ja:"アイメイク・リップと道具の洗浄"},
 [{zh:"眼妆要点",en:"Eye makeup essentials",ko:"아이 메이크업 요점",ja:"アイメイクの要点"},{zh:"眼影先浅色打底、深色加深眼尾与睫毛根部，少量多次晕染无边界。眼线贴睫毛根部填满空隙，比画粗线更自然放大。",en:"Lay a light base shade, deepen the outer corner and lash line, blending thin layers seamlessly. Eyeliner should fill the lash roots rather than draw a thick line for a natural enlarging effect.",ko:"밝은 색으로 바탕을 깔고 어두운 색으로 눈꼬리와 속눈썹 뿌리를 깊게 하며 얇게 여러 번 경계 없이 블렌딩하세요. 아이라인은 굵게 그리기보다 속눈썹 뿌리 빈틈을 채우는 것이 자연스럽게 커 보입니다.",ja:"明るい色で下地を作り、濃い色で目尻とまつ毛の根元を深め、薄く重ねて境目なくぼかしてください。アイラインは太く引くよりまつ毛の根元の隙間を埋める方が自然に大きく見えます。"}],
 [{zh:"唇妆要点",en:"Lip makeup essentials",ko:"립 메이크업 요점",ja:"リップの要点"},{zh:"先润唇去死皮，唇线勾勒轮廓再填色；薄涂抿开显气色，厚涂显气场。哑光唇釉前不要涂太油的润唇膏，否则不上色。",en:"Moisturise and exfoliate lips first, outline then fill; blot for a tint or layer for impact. Avoid very oily balm under matte tints or colour won't grip.",ko:"먼저 립밤과 각질 정리를 하고 립라인으로 윤곽을 잡은 뒤 채우세요. 얇게 펴면 생기, 진하게 바르면 존재감이 살아납니다. 매트 틴트 전에는 너무 기름진 립밤을 피해야 발색이 됩니다.",ja:"まず保湿と角質ケアをし、リップラインで輪郭を描いてから塗ってください。薄く伸ばすと血色、濃く塗ると存在感が出ます。マットティントの前は油分の多いバームを避けないと発色しません。"}],
 [{zh:"工具清洗",en:"Cleaning tools",ko:"도구 세척",ja:"道具の洗浄"},{zh:"粉扑海绵每周洗、化妆刷每2–4周洗，用温和洗剂温水清洗后阴干。脏工具是痘痘与过敏的常见源头，不要共用。",en:"Wash puffs and sponges weekly, brushes every 2–4 weeks, with gentle cleanser and lukewarm water, then air-dry in shade. Dirty tools commonly cause breakouts and irritation; don't share them.",ko:"퍼프와 스펀지는 매주, 브러시는 2–4주마다 순한 세제와 미지근한 물로 씻어 그늘에서 말리세요. 더러운 도구는 트러블과 알레르기의 흔한 원인이며 공유하지 마세요.",ja:"パフとスポンジは毎週、ブラシは2–4週ごとにやさしい洗剤とぬるま湯で洗い、日陰で乾かしてください。汚れた道具はニキビや荒れの原因になりやすく、共用しないでください。"}],
 {zh:"眼影少量多次晕染|唇妆先润唇去死皮|粉扑每周洗、刷子2–4周洗",en:"Blend eyeshadow in thin layers|Prep lips before colour|Wash puffs weekly, brushes every 2–4 weeks",ko:"아이섀도는 얇게 여러 번 블렌딩|립은 보습·각질 정리 먼저|퍼프 매주, 브러시 2–4주마다 세척",ja:"アイシャドウは薄く重ねてぼかす|リップは保湿・角質ケア先行|パフは毎週、ブラシは2–4週ごとに洗浄"}),
A("bodyhair",null,{zh:"身体与头发护理",en:"Body and hair care",ko:"바디와 헤어 케어",ja:"ボディとヘアケア"},
 [{zh:"身体护理",en:"Body care",ko:"바디 케어",ja:"ボディケア"},{zh:"沐浴后3分钟内涂身体乳锁水效果最佳；鸡皮肤（毛周角化）可用含尿素或果酸的身体乳，坚持数周；磨砂每周1–2次足够。",en:"Apply body lotion within 3 minutes after showering for best moisture retention. Keratosis pilaris responds to urea or AHA lotions over weeks; scrub only 1–2 times weekly.",ko:"샤워 후 3분 안에 바디로션을 바르면 보습 유지가 가장 좋습니다. 모공각화증은 우레아나 AHA 로션을 몇 주 꾸준히 쓰면 도움이 되고, 스크럽은 주 1–2회면 충분합니다.",ja:"シャワー後3分以内にボディローションを塗ると保湿維持に最適です。毛孔性苔癬には尿素やAHAローションを数週間続けると良く、スクラブは週1–2回で十分です。"}],
 [{zh:"洗发与护发",en:"Shampoo and conditioning",ko:"샴푸와 컨디셔닝",ja:"シャンプーとコンディショニング"},{zh:"洗发水洗头皮、护发素护发尾，不要把护发素涂到头皮。油头可每天洗、干性头皮隔天洗，水温过高会刺激出油与头屑。",en:"Shampoo the scalp, condition the ends — keep conditioner off the scalp. Oily scalps can wash daily, dry scalps every other day; very hot water worsens oil and flakes.",ko:"샴푸는 두피, 컨디셔너는 모발 끝을 관리하고 컨디셔너를 두피에 바르지 마세요. 지성 두피는 매일, 건성 두피는 격일 세정이 좋고, 너무 뜨거운 물은 피지와 비듬을 악화시킵니다.",ja:"シャンプーは頭皮、コンディショナーは毛先をケアし、頭皮には付けないでください。脂性頭皮は毎日、乾燥頭皮は隔日洗髪が良く、熱すぎる湯は皮脂とフケを悪化させます。"}],
 [{zh:"防脱认知",en:"Hair-loss realism",ko:"탈모에 대한 인식",ja:"抜け毛の認識"},{zh:"防脱洗发水只能改善头皮环境，不能治疗脱发。持续大量脱发、发际线后移应就医皮肤科，排查激素与营养因素。",en:"Anti-hair-loss shampoos only improve scalp condition; they don't treat hair loss. Persistent heavy shedding or a receding hairline needs a dermatologist to check hormonal and nutritional factors.",ko:"탈모 방지 샴푸는 두피 환경 개선만 할 뿐 탈모를 치료하지 못합니다. 지속적이고 많은 탈모나 헤어라인 후퇴는 피부과에서 호르몬과 영양 요인을 확인하세요.",ja:"育毛シャンプーは頭皮環境の改善のみで、脱毛の治療にはなりません。持続的な大量脱毛や生え際の後退は皮膚科でホルモン・栄養要因を確認してください。"}],
 {zh:"浴后3分钟涂身体乳|洗发水洗头皮护发素护发尾|大量脱发就医",en:"Body lotion within 3 minutes|Shampoo scalp, condition ends|See a doctor for heavy shedding",ko:"샤워 후 3분 안에 바디로션|샴푸는 두피, 컨디셔너는 끝|많은 탈모는 병원",ja:"入浴後3分以内にボディローション|シャンプーは頭皮、コンディショナーは毛先|大量脱毛は受診"}),
A("people",null,{zh:"儿童与孕期护肤安全",en:"Skincare safety for children and pregnancy",ko:"어린이와 임신 중 스킨케어 안전",ja:"子供と妊娠中のスキンケア安全"},
 [{zh:"儿童原则",en:"Rules for children",ko:"어린이 원칙",ja:"子供の原則"},{zh:"儿童肌肤屏障弱、体表面积占比高，只用儿童专用温和产品：保湿、防晒（优先遮挡）、温和清洁。成人功效、美白、酸类、彩妆一律不用。",en:"Children's barrier is immature and surface-area ratio high: use only gentle kids' products for moisturising, sun protection (shade first) and cleansing. No adult actives, brightening, acids or makeup.",ko:"어린이 피부 장벽은 약하고 체표면적 비율이 높아 어린이 전용 순한 제품만 사용하세요. 보습, 선케어(그늘 우선), 순한 세정이 기본이며 성인 기능성, 미백, 산, 메이크업은 모두 사용하지 않습니다.",ja:"子供の肌バリアは未熟で体表面積比も高いため、子供専用のやさしい製品のみを使ってください。保湿、日焼け対策（日陰優先）、やさしい洗浄が基本で、大人用機能性・美白・酸・メイクは一切使いません。"}],
 [{zh:"儿童使用注意",en:"Using products on children",ko:"어린이 사용 주의",ja:"子供への使用注意"},{zh:"首次使用耳后测试，避开眼周与破损皮肤；出现红肿瘙痒立即停用并咨询医生。婴儿爽身粉避免含滑石粉款，防吸入。",en:"Patch-test behind the ear first, avoid eyes and broken skin; stop and consult a doctor if redness or itching appears. Avoid talc baby powders to prevent inhalation.",ko:"처음 사용할 때는 귀 뒤 테스트를 하고 눈가와 상처 부위를 피하세요. 붉어짐이나 가려움이 생기면 즉시 중단하고 의사와 상담하세요. 베이비파우더는 흡입 방지를 위해 탈크 제품을 피하세요.",ja:"初めて使う時は耳の後ろでテストし、目元と傷口を避けてください。赤みやかゆみが出たら直ちに中止し医師に相談してください。ベビーパウダーは吸入防止のためタルク製品を避けてください。"}],
 [{zh:"孕期原则",en:"Rules in pregnancy",ko:"임신 중 원칙",ja:"妊娠中の原則"},{zh:"孕期以温和保湿、物理防晒、温和清洁为主；视黄醇类禁用，水杨酸大面积不建议，美白祛痘功效产品先咨询产科医生。",en:"In pregnancy keep to gentle moisturising, mineral sunscreen and gentle cleansing; retinoids are out, large-area salicylic acid is not advised, and brightening/anti-acne actives need obstetric advice first.",ko:"임신 중에는 순한 보습, 무기자차 선크림, 순한 클렌징 위주로 하세요. 레티노이드는 금지, 넓은 부위 살리실산은 권장하지 않으며, 미백·트러블 기능성 제품은 산부인과 의사와 먼저 상담하세요.",ja:"妊娠中はやさしい保湿、ノンケミカル日焼け止め、やさしい洗顔を中心にしてください。レチノイドは禁止、広範囲サリチル酸は勧められず、美白・ニキビ機能性製品は産婦人科医に先に相談してください。"}],
 {zh:"儿童只用专用温和产品|耳后测试避开眼周|孕期禁用视黄醇",en:"Kids: dedicated gentle products only|Patch-test, avoid eyes|No retinoids in pregnancy",ko:"어린이는 전용 순한 제품만|귀 뒤 테스트, 눈가 피하기|임신 중 레티노이드 금지",ja:"子供は専用のやさしい製品のみ|耳の後ろテスト、目元を避ける|妊娠中レチノイド禁止"}),
A("people",null,{zh:"男士护肤入门",en:"Men's skincare basics",ko:"남성 스킨케어 입문",ja:"男性スキンケア入門"},
 [{zh:"男士皮肤特点",en:"Men's skin traits",ko:"남성 피부 특징",ja:"男性の肌の特徴"},{zh:"雄激素使男士皮脂分泌更旺、角质更厚，更易出油长痘；剃须又带来微小伤口与敏感。护理重点是清洁、控油保湿与防晒。",en:"Androgens make men's skin oilier with thicker stratum corneum, hence more shine and breakouts; shaving adds micro-cuts and sensitivity. Focus on cleansing, oil-control hydration and sunscreen.",ko:"남성호르몬으로 피지 분비가 많고 각질이 두꺼워 기름지고 트러블이 생기기 쉬우며, 면도는 미세 상처와 민감함을 만듭니다. 세정, 피지 조절 보습, 선케어가 핵심입니다.",ja:"男性ホルモンで皮脂分泌が多く角質も厚いため、テカリやニキビが出やすく、髭剃りは微細な傷と敏感さをもたらします。洗浄、皮脂調整保湿、日焼け止めが核です。"}],
 [{zh:"三步流程",en:"Three-step routine",ko:"3단계 루틴",ja:"3ステップの流れ"},{zh:"温和洁面（早晚）、清爽保湿乳、防晒。剃须后用舒缓保湿，避免酒精须后水刺激。功效需求再加烟酰胺或水杨酸。",en:"Gentle cleanser morning and night, light moisturiser, sunscreen. Soothe after shaving and avoid alcohol aftershaves. Add niacinamide or salicylic acid only if needed.",ko:"순한 클렌저(아침저녁), 가벼운 보습 로션, 선크림의 3단계입니다. 면도 후에는 진정 보습을 하고 알코올 애프터셰이브 자극을 피하세요. 필요하면 나이아신아마이드나 살리실산을 추가하세요.",ja:"やさしい洗顔（朝夜）、軽い保湿乳液、日焼け止めの3ステップです。髭剃り後は鎮静保湿し、アルコール入りアフターシェーブの刺激を避けてください。必要ならナイアシンアミドやサリチル酸を追加します。"}],
 [{zh:"常见误区",en:"Common mistakes",ko:"흔한 오해",ja:"よくある誤解"},{zh:"用香皂洗脸、只控油不保湿、从不防晒是男士三大误区。皮肤不需要性别专属配方，温和有效的产品男女通用。",en:"Washing with soap, oil control without moisturising and never using sunscreen are the big three mistakes. Skin doesn't need gender-specific formulas; gentle effective products work for everyone.",ko:"비누로 세안, 보습 없이 피지 조절만, 선크림을 전혀 안 바르는 것이 3대 오해입니다. 피부에 성별 전용 포뮬러는 필요 없으며 순하고 효과적인 제품은 남녀 모두 쓸 수 있습니다.",ja:"石鹸洗顔、保湿なしの皮脂調整、日焼け止めを全く塗らないことが三大誤解です。肌に性別専用処方は不要で、やさしく効果的な製品は男女共通です。"}],
 {zh:"清洁控油保湿防晒|剃须后舒缓避酒精|无需性别专属配方",en:"Cleanse, hydrate, sunscreen|Soothe after shaving, avoid alcohol|No gender-specific formulas needed",ko:"세정·보습·선케어|면도 후 진정, 알코올 피하기|성별 전용 포뮬러 불필요",ja:"洗浄・保湿・日焼け止め|髭剃り後は鎮静、アルコール回避|性別専用処方は不要"}),
A("seasons",null,{zh:"四季护肤调整指南",en:"Adjusting skincare by season",ko:"사계절 스킨케어 조정 가이드",ja:"四季のスキンケア調整ガイド"},
 [{zh:"春夏",en:"Spring and summer",ko:"봄·여름",ja:"春・夏"},{zh:"气温湿度升高，皮脂分泌旺盛：换清爽质地、加强防晒与抗氧化，花粉季敏感肌减少功效产品、加强屏障。",en:"Heat and humidity boost sebum: switch to lighter textures, strengthen sunscreen and antioxidants; in pollen season sensitive skin should cut actives and reinforce the barrier.",ko:"기온과 습도가 오르면 피지 분비가 늘어납니다. 가벼운 제형으로 바꾸고 선케어와 항산화를 강화하며, 꽃가루 시기 민감성 피부는 기능성 제품을 줄이고 장벽을 강화하세요.",ja:"気温と湿度が上がると皮脂分泌が増えます。軽い質感に替え、日焼け止めと抗酸化を強め、花粉の時期は敏感肌が機能性製品を減らしてバリアを強化してください。"}],
 [{zh:"秋冬",en:"Autumn and winter",ko:"가을·겨울",ja:"秋・冬"},{zh:"干燥寒冷使屏障脆弱：叠加面霜或护肤油、减少去角质频率、洁面水温降低。暖气房放加湿器，唇部手部加强保湿。",en:"Dry cold weakens the barrier: layer creams or facial oils, exfoliate less, lower cleansing water temperature. Use a humidifier in heated rooms and moisturise lips and hands.",ko:"건조하고 추운 날씨는 장벽을 약하게 합니다. 크림이나 페이스 오일을 겹치고 각질 제거 빈도를 줄이며 세안 물 온도를 낮추세요. 난방 실내에는 가습기를 두고 입술과 손 보습을 강화하세요.",ja:"乾燥した寒さはバリアを弱めます。クリームやフェイスオイルを重ね、角質ケア頻度を減らし、洗顔の湯温を下げてください。暖房の部屋には加湿器を置き、唇と手の保湿を強めてください。"}],
 [{zh:"换季过渡",en:"Season transitions",ko:"환절기 전환",ja:"季節の変わり目"},{zh:"换季时不要整套更换，一次调整一件产品，给皮肤一周适应。突然泛红脱皮先按敏感修护处理。",en:"Don't swap the whole routine at season change; adjust one product at a time and give skin a week. Sudden redness or peeling should be treated as sensitivity repair first.",ko:"환절기에 전체 루틴을 바꾸지 말고 한 번에 제품 하나만 조정해 피부에 일주일 적응 시간을 주세요. 갑작스러운 붉어짐과 각질은 먼저 민감 회복으로 처리하세요.",ja:"季節の変わり目に全てを替えず、一度に1製品だけ調整して肌に1週間慣らしてください。突然の赤みや皮むけはまず敏感修復として扱ってください。"}],
 {zh:"春夏清爽防晒|秋冬叠加面霜减去角质|换季一次调一件",en:"Light textures and sunscreen in summer|Layer creams, exfoliate less in winter|Change one product at a time",ko:"봄여름 가볍게·선케어|가을겨울 크림 겹치기·각질 줄이기|환절기 한 번에 하나만",ja:"春夏は軽く・日焼け止め|秋冬はクリーム重ね・角質ケア減|変わり目は1つずつ調整"}),
A("myths",null,{zh:"美容误区辟谣",en:"Beauty myths debunked",ko:"뷰티 오해 바로잡기",ja:"美容の誤解を解く"},
 [{zh:"误区一：天然等于安全",en:"Myth 1: natural equals safe",ko:"오해 1: 천연이면 안전하다",ja:"誤解1：天然＝安全"},{zh:"植物提取物同样可能致敏，合成成分也经过安全评估。判断标准是成分与浓度、个人耐受，而不是天然或化学标签。",en:"Plant extracts can also sensitise, and synthetic ingredients undergo safety assessment. Judge by ingredient, concentration and personal tolerance — not natural vs chemical labels.",ko:"식물 추출물도 알레르기를 일으킬 수 있고 합성 성분도 안전성 평가를 거칩니다. 판단 기준은 천연/화학 라벨이 아니라 성분과 농도, 개인 적응입니다.",ja:"植物エキスも感作することがあり、合成成分も安全性評価を受けています。判断基準は天然・化学のラベルではなく、成分と濃度、個人の耐性です。"}],
 [{zh:"误区二：刺痛说明有效",en:"Myth 2: stinging means it works",ko:"오해 2: 따가우면 효과가 있다",ja:"誤解2：ヒリヒリは効いている証拠"},{zh:"刺痛多是刺激或屏障受损信号，不是功效证明。持续刺痛泛红应停用，功效成分起效靠的是持续使用而非痛感。",en:"Stinging usually signals irritation or barrier damage, not efficacy. Persistent stinging and redness mean stop; actives work through consistent use, not pain.",ko:"따가움은 대개 자극이나 장벽 손상 신호이지 효능의 증거가 아닙니다. 지속되는 따가움과 붉어짐은 중단 신호이며, 기능 성분은 통증이 아닌 꾸준한 사용으로 효과가 납니다.",ja:"ヒリヒリは大抵刺激やバリア損傷のサインで、効能の証拠ではありません。持続するヒリヒリと赤みは中止のサインで、機能成分は痛みではなく継続使用で効きます。"}],
 [{zh:"误区三：贵妇膏能换脸",en:"Myth 3: luxury cream transforms skin",ko:"오해 3: 고가 크림이 피부를 바꾼다",ja:"誤解3：高級クリームで肌が変わる"},{zh:"价格包含品牌、包装与渠道成本，功效取决于成分与配方。平价产品用对成分同样有效，贵价产品也不保证适合你的肤质。",en:"Price includes brand, packaging and channel costs; efficacy depends on ingredients and formula. Affordable products with the right actives work too, and expensive ones aren't guaranteed to suit your skin.",ko:"가격에는 브랜드, 패키지, 채널 비용이 포함되며 효능은 성분과 포뮬러에 달려 있습니다. 저렴한 제품도 성분이 맞으면 효과적이고, 비싼 제품이 내 피부에 맞는다는 보장은 없습니다.",ja:"価格にはブランド、パッケージ、チャネル費用が含まれ、効能は成分と処方次第です。安い製品も成分が合えば効き、高価な製品が肌に合う保証はありません。"}],
 {zh:"天然不等于安全|刺痛是刺激信号|价格不等于功效",en:"Natural is not automatically safe|Stinging signals irritation|Price does not equal efficacy",ko:"천연이 곧 안전은 아님|따가움은 자극 신호|가격이 효능은 아님",ja:"天然＝安全ではない|ヒリヒリは刺激のサイン|価格＝効能ではない"}),
A("medical",null,{zh:"医美常识与风险提示",en:"Aesthetic medicine: basics and risks",ko:"의료미용 상식과 위험 안내",ja:"美容医療の常識とリスク"},
 [{zh:"先分清化妆品与医美",en:"Cosmetics vs medical aesthetics",ko:"화장품과 의료미용 구분",ja:"化粧品と美容医療の区別"},{zh:"化妆品只能作用于皮肤表面改善外观；注射、激光、手术属于医疗行为，有感染、栓塞、疤痕等风险，必须在正规医疗机构由执业医生操作。",en:"Cosmetics only improve surface appearance; injections, lasers and surgery are medical procedures with risks like infection, embolism and scarring, and must be done by licensed doctors in proper medical facilities.",ko:"화장품은 피부 표면 외관 개선만 가능하고, 주사·레이저·수술은 의료 행위로 감염, 색전, 흉터 등의 위험이 있어 정규 의료기관에서 면허 의사만 시술해야 합니다.",ja:"化粧品は肌表面の見た目改善のみで、注射・レーザー・手術は医療行為であり、感染・塞栓・瘢痕などのリスクがあるため、正規医療機関で免許を持つ医師のみが行うべきです。"}],
 [{zh:"如何选正规机构",en:"Choosing a legitimate provider",ko:"정규 기관 고르는 법",ja:"正規機関の選び方"},{zh:"查医疗机构执业许可证、医生执业资格与项目备案；拒绝无证工作室、上门注射与来源不明产品；术前充分沟通风险与术后护理，保留病历与票据。",en:"Check the facility's medical licence, the doctor's credentials and procedure registration. Refuse unlicensed studios, at-home injections and unknown-source products. Discuss risks and aftercare beforehand and keep records and receipts.",ko:"의료기관 개설 허가, 의사 면허, 시술 등록을 확인하세요. 무허가 스튜디오, 방문 주사, 출처 불명 제품을 거부하고, 시술 전 위험과 사후 관리를 충분히 상담하며 진료 기록과 영수증을 보관하세요.",ja:"医療機関の開設許可、医師免許、施術登録を確認してください。無許可スタジオ、訪問注射、出所不明製品を拒否し、施術前にリスクとアフターケアを十分相談して、カルテと領収書を保管してください。"}],
 [{zh:"术后与化妆品配合",en:"Aftercare and cosmetics",ko:"시술 후와 화장품 병행",ja:"術後と化粧品の併用"},{zh:"医美后皮肤屏障脆弱，遵医嘱使用修护保湿与严格防晒，暂停酸类视黄醇等功效产品；出现异常红肿疼痛及时复诊，不要自行用药。",en:"After procedures the barrier is fragile: follow medical advice for repair moisturising and strict sunscreen, pause acids and retinol, and return promptly for abnormal redness, swelling or pain instead of self-medicating.",ko:"시술 후 피부 장벽은 약하므로 의사 지시에 따라 회복 보습과 철저한 선케어를 하고 산·레티놀 등 기능성 제품은 중단하세요. 비정상적인 붉어짐, 붓기, 통증이 있으면 자가 투약하지 말고 즉시 재진하세요.",ja:"施術後はバリアが弱いため、医師の指示で修復保湿と徹底した日焼け止めを行い、酸やレチノールなど機能性製品を止めてください。異常な赤み・腫れ・痛みがあれば自己投薬せず速やかに再診してください。"}],
 {zh:"注射激光是医疗行为|查机构与医生资质|术后遵医嘱修护防晒",en:"Injections and lasers are medical procedures|Verify facility and doctor licences|Follow medical aftercare",ko:"주사·레이저는 의료 행위|기관과 의사 자격 확인|시술 후 의사 지시대로 회복·선케어",ja:"注射・レーザーは医療行為|機関と医師の資格確認|術後は医師の指示で修復・日焼け止め"}),
A("shopping",null,{zh:"化妆品选购与真假辨别",en:"Buying cosmetics and spotting fakes",ko:"화장품 구매와 진품 판별",ja:"化粧品の購入と真贋判別"},
 [{zh:"渠道优先",en:"Channel first",ko:"채널 우선",ja:"チャネル優先"},{zh:"优先品牌官方旗舰店、京东自营、丝芙兰、Olive Young等正规渠道；价格远低于官方价的代购与拼单假货风险高。",en:"Prefer official flagship stores, JD self-operated, Sephora, Olive Young and other authorised channels. Prices far below official levels via informal resellers carry high counterfeit risk.",ko:"브랜드 공식 플래그십, 징둥 직영, 세포라, 올리브영 등 정규 채널을 우선하세요. 공식가보다 훨씬 싼 구매대행과 공동구매는 가품 위험이 높습니다.",ja:"ブランド公式旗艦店、京東直営、セフォラ、オリーブヤングなど正規チャネルを優先してください。公式価格より大幅に安い個人輸入や共同購入は偽物リスクが高いです。"}],
 [{zh:"辨别要点",en:"What to check",ko:"판별 요점",ja:"判別の要点"},{zh:"核对备案信息、生产批号与保质期；包装印刷、气味质地与官方图对比；扫码验真以品牌官方渠道为准，第三方验真小程序不可全信。",en:"Check registration info, batch codes and expiry; compare packaging print, scent and texture with official images; verify codes only via the brand's official channel, not random third-party apps.",ko:"등록 정보, 생산 로트, 유통기한을 확인하고 포장 인쇄, 향, 제형을 공식 이미지와 비교하세요. 코드 검증은 브랜드 공식 채널 기준이며 제3자 검증 앱을 전적으로 믿지 마세요.",ja:"届出情報、製造ロット、使用期限を確認し、パッケージ印刷・香り・質感を公式画像と比較してください。コード検証はブランド公式チャネルが基準で、第三者アプリを鵜呑みにしないでください。"}],
 [{zh:"理性囤货",en:"Stock up rationally",ko:"합리적인 쟁여두기",ja:"合理的なストック"},{zh:"大促囤货按用量计算：精华30ml约用1–2个月，防晒50ml约1个月。囤超过保质期一半的量多半用不完，反而浪费。",en:"Calculate promo stock by usage: 30ml serum lasts 1–2 months, 50ml sunscreen about a month. Stocking beyond half the shelf life usually ends in waste.",ko:"세일 쟁여두기는 사용량으로 계산하세요. 세럼 30ml는 약 1–2개월, 선크림 50ml는 약 1개월 사용합니다. 유통기한 절반 이상 쟁이면 대개 다 쓰지 못해 낭비가 됩니다.",ja:"セールのストックは使用量で計算してください。美容液30mlは約1–2か月、日焼け止め50mlは約1か月持ちます。使用期限の半分以上を抱えると大抵使い切れず無駄になります。"}],
 {zh:"正规渠道优先|核对批号保质期|按用量囤货",en:"Authorised channels first|Check batch and expiry|Stock by usage rate",ko:"정규 채널 우선|로트와 유통기한 확인|사용량만큼 쟁이기",ja:"正規チャネル優先|ロットと使用期限確認|使用量分だけストック"}),
A("storage",null,{zh:"保质期与储存方法",en:"Expiry dates and storage",ko:"유통기한과 보관법",ja:"使用期限と保管方法"},
 [{zh:"未开封与开封后",en:"Unopened vs opened",ko:"미개봉과 개봉 후",ja:"未開封と開封後"},{zh:"未开封保质期通常3年左右；开封后看包装PAO标志（如12M表示12个月内用完）。精华、防晒开封后尽快用，变色变味立即停用。",en:"Unopened shelf life is usually around 3 years; after opening follow the PAO mark (12M means use within 12 months). Finish serums and sunscreen promptly; stop if colour or smell changes.",ko:"미개봉 유통기한은 보통 약 3년이며, 개봉 후에는 포장의 PAO 표시(12M은 12개월 내 사용)를 따르세요. 세럼과 선크림은 개봉 후 빨리 쓰고 색이나 냄새가 변하면 즉시 중단하세요.",ja:"未開封の使用期限は通常約3年で、開封後はパッケージのPAO表示（12Mは12か月以内）に従ってください。美容液と日焼け止めは開封後早めに使い、色や匂いが変わったら直ちに中止してください。"}],
 [{zh:"储存环境",en:"Storage conditions",ko:"보관 환경",ja:"保管環境"},{zh:"阴凉避光、远离浴室潮湿与暖气；不要放冰箱冷冻（面霜乳化体系可能破坏），维C精华可冷藏延缓氧化。",en:"Store cool and dark, away from bathroom humidity and heaters. Don't freeze creams (emulsions can break); vitamin C serums may be refrigerated to slow oxidation.",ko:"서늘하고 빛이 없는 곳에, 욕실 습기와 난방에서 멀리 보관하세요. 크림을 냉동하면 유화 체계가 깨질 수 있고, 비타민C 세럼은 냉장하면 산화를 늦출 수 있습니다.",ja:"涼しく暗い場所に、浴室の湿気と暖房から離して保管してください。クリームの冷凍は乳化系を壊すことがあり、ビタミンC美容液は冷蔵で酸化を遅らせられます。"}],
 [{zh:"过期处理",en:"Expired products",ko:"만료 제품 처리",ja:"期限切れ製品の処理"},{zh:"过期化妆品不要上脸，尤其眼部与防晒（防晒值失效）。可降级用于擦皮具等非皮肤用途，或直接丢弃。",en:"Never use expired cosmetics on the face, especially eye products and sunscreen (protection fails). Downgrade to non-skin uses like leather care or discard.",ko:"만료된 화장품은 얼굴에 쓰지 마세요. 특히 아이 제품과 선크림(차단 효과 상실)이 그렇습니다. 가죽 관리 등 피부 외 용도로 낮추거나 버리세요.",ja:"期限切れ化粧品は顔に使わないでください。特にアイメイクと日焼け止め（防御効果が失われます）。革製品の手入れなど肌以外に格下げするか廃棄してください。"}],
 {zh:"看PAO开封期限|阴凉避光储存|过期不上脸",en:"Follow the PAO mark|Store cool and dark|Never use expired products on face",ko:"PAO 개봉 기한 확인|서늘하고 어둡게 보관|만료 제품 얼굴 사용 금지",ja:"PAO開封期限を確認|涼しく暗く保管|期限切れは顔に使わない"})];

/* ---- 美容知识扩充 ---- */
function B(cat,ing,t,s1,s2,s3,pts){function o(a){return{zh:a[0],en:a[1],ko:a[2],ja:a[3]};}
 function sec(s){return[o(s[0]),o(s[1])];}
 return A(cat,ing,o(t),sec(s1),sec(s2),sec(s3),o(pts));}
ARTICLES.push(
B("ingredients",null,["成分百科：壬二酸","Ingredient guide: azelaic acid","성분 백과: 아젤라산","成分百科：アゼライン酸"],
[["功效","Benefits","효능","効能"],["壬二酸能抑制酪氨酸酶、抗菌抗炎，对痘痘、痘印、玫瑰痤疮泛红都有帮助，是少有的祛痘与淡印兼顾的成分，刺激性低于果酸。","Azelaic acid inhibits tyrosinase and is antibacterial and anti-inflammatory, helping acne, marks and rosacea redness. It is a rare ingredient that tackles breakouts and marks together, gentler than AHAs.","아젤라산은 티로시나아제를 억제하고 항균·항염 작용이 있어 여드름, 흔적, 주사 붉은기에 도움이 됩니다. 트러블과 흔적을 함께 잡는 드문 성분으로 AHA보다 자극이 낮습니다.","アゼライン酸はチロシナーゼを抑え、抗菌・抗炎症作用があり、ニキビ・跡・酒さの赤みに役立ちます。ニキビと跡を同時にケアできる珍しい成分で、AHAより刺激が低めです。"]],
[["用法","How to use","사용법","使い方"],["常见浓度10%–20%，从低浓度隔天晚上使用开始，初期可能轻微刺痒，属常见反应；坚持8–12周看淡印效果，白天防晒。","Common strengths are 10–20%. Start low on alternate nights; mild itching early on is common. Allow 8–12 weeks for marks, with sunscreen by day.","일반 농도는 10–20%이며 저농도를 격일 저녁부터 시작하세요. 초기에 가벼운 가려움은 흔한 반응입니다. 흔적 효과는 8–12주 지켜보고 낮에는 선크림을 바르세요.","一般的な濃度は10–20%で、低濃度を隔日夜から始めてください。初期の軽いかゆみはよくある反応です。跡への効果は8–12週間見て、日中は日焼け止めを。"]],
[["禁忌","Cautions","주의점","注意点"],["孕期外用壬二酸一般被认为相对温和，但仍建议咨询医生；不要与强酸、视黄醇同层叠加。儿童不推荐。","Topical azelaic acid in pregnancy is generally considered relatively gentle, but check with your doctor. Don't layer with strong acids or retinol. Not for children.","임신 중 외용 아젤라산은 대체로 비교적 순하다고 보지만 의사와 상담하세요. 강한 산이나 레티놀과 겹치지 마세요. 어린이에게는 추천하지 않습니다.","妊娠中の外用アゼライン酸は概ね比較的やさしいとされますが、医師に相談してください。強い酸やレチノールと重ねないでください。子供には推奨しません。"]],
["祛痘淡印兼顾|10%起步隔天用|坚持8–12周","Acne and marks together|Start at 10%, alternate nights|Allow 8–12 weeks","트러블·흔적 동시 케어|10%부터 격일 사용|8–12주 지속","ニキビと跡を同時ケア|10%から隔日使用|8–12週間継続"]),
B("ingredients","panthenol",["成分百科：泛醇","Ingredient guide: panthenol","성분 백과: 판테놀","成分百科：パンテノール"],
[["功效","Benefits","효능","効能"],["泛醇是维生素B5前体，保湿、舒缓、辅助修护屏障，刷酸或日晒后泛红干燥时很适用，刺激性极低。","Panthenol is a vitamin B5 precursor that hydrates, soothes and supports barrier repair — ideal for redness and dryness after acids or sun, with very low irritation.","판테놀은 비타민B5 전구체로 보습, 진정, 장벽 회복을 도와 산 사용 후나 햇볕 후 붉어짐과 건조에 적합하며 자극이 매우 낮습니다.","パンテノールはビタミンB5の前駆体で、保湿・鎮静・バリア修復を助け、酸使用後や日焼け後の赤み・乾燥に適し、刺激が非常に低いです。"]],
[["用法","How to use","사용법","使い方"],["早晚可用，可作功效产品打底缓冲刺激；与神经酰胺、积雪草搭配是经典修护组合。","Use morning and night, including as a buffer under actives. With ceramides and centella it forms a classic repair combination.","아침저녁 사용 가능하고 기능성 제품 바탕에 깔아 자극을 완화할 수 있습니다. 세라마이드, 병풀과 함께하면 대표적인 회복 조합입니다.","朝夜使え、機能性製品の下地として刺激を和らげることもできます。セラミドやツボクサとの組み合わせは修復の定番です。"]],
[["适合谁","Who benefits","누구에게 적합한가","向いている人"],["敏感肌、屏障受损、儿童保湿、孕期保湿都适合，是少数几乎人人可用的成分。","Sensitive skin, damaged barriers, children's and pregnancy moisturising all benefit; it is one of the few ingredients almost everyone can use.","민감성 피부, 장벽 손상, 어린이·임신 중 보습에 모두 적합하며 거의 누구나 쓸 수 있는 드문 성분입니다.","敏感肌、バリア損傷、子供・妊娠中の保湿に適し、ほぼ誰でも使える珍しい成分です。"]],
["保湿舒缓修护|可作功效打底|敏感儿童孕期可用","Hydrate, soothe, repair|Buffers actives|Fine for sensitive skin, kids, pregnancy","보습·진정·회복|기능성 바탕 가능|민감·어린이·임신 사용 가능","保湿・鎮静・修復|機能性の下地に|敏感肌・子供・妊娠中も可"]),
B("ingredients","peptide",["成分百科：胜肽","Ingredient guide: peptides","성분 백과: 펩타이드","成分百科：ペプチド"],
[["功效","Benefits","효능","効能"],["胜肽是氨基酸短链，不同种类分别主打紧致、淡纹、修护（如蓝铜胜肽）。刺激性低，是敏感肌抗老的常见选择，但起效慢、需长期坚持。","Peptides are short amino-acid chains; different types target firmness, lines or repair (e.g. copper peptides). Low irritation makes them a common sensitive-skin anti-ageing choice, but results are slow and need consistency.","펩타이드는 아미노산 짧은 사슬로 종류마다 탄력, 주름, 회복(예: 구리 펩타이드)을 담당합니다. 자극이 낮아 민감성 안티에이징에 자주 쓰이지만 효과가 느리고 꾸준함이 필요합니다.","ペプチドはアミノ酸の短鎖で、種類ごとにハリ・シワ・修復（例：銅ペプチド）を担います。刺激が低く敏感肌のエイジングケアに使われますが、効果はゆっくりで継続が必要です。"]],
[["蓝铜胜肽注意","Copper peptide notes","구리 펩타이드 주의","銅ペプチドの注意"],["蓝铜胜肽不要与维C、酸类同层叠加，以免影响活性；分早晚或隔天使用。普通胜肽与多数成分可共存。","Don't layer copper peptides with vitamin C or acids in the same routine; split morning/evening or alternate days. Regular peptides coexist with most ingredients.","구리 펩타이드는 비타민C나 산과 같은 층에 겹치지 마세요. 아침저녁으로 나누거나 격일로 사용하세요. 일반 펩타이드는 대부분 성분과 공존합니다.","銅ペプチドはビタミンCや酸と同じ層に重ねないでください。朝夜に分けるか隔日使用を。通常のペプチドは大半の成分と共存します。"]],
[["预期管理","Realistic expectations","기대치 관리","期待値の管理"],["胜肽改善的是细纹与紧致感的外观，周期以月计；深纹与松弛单靠化妆品有限，不要被速效宣称误导。","Peptides improve the look of fine lines and firmness over months; deep wrinkles and laxity respond limitedly to cosmetics alone. Don't be misled by instant claims.","펩타이드는 잔주름과 탄력감의 외관을 몇 달에 걸쳐 개선합니다. 깊은 주름과 처짐은 화장품만으로 한계가 있으니 즉효 주장에 속지 마세요.","ペプチドは小ジワとハリ感の見た目を数か月かけて改善します。深いシワやたるみは化粧品だけでは限界があるため、即効の宣伝に惑わされないでください。"]],
["低刺激抗老选择|蓝铜胜肽避维C酸类|起效以月计","Gentle anti-ageing option|Keep copper peptides from vitamin C/acids|Results take months","저자극 안티에이징 선택|구리 펩타이드는 비타민C·산 피하기|효과는 몇 달 단위","低刺激エイジングケア|銅ペプチドはビタミンC・酸を避ける|効果は月単位"]),
B("ingredients",null,["成分百科：传明酸","Ingredient guide: tranexamic acid","성분 백과: 트라넥삼산","成分百科：トラネキサム酸"],
[["功效","Benefits","효능","効能"],["传明酸（氨甲环酸）抑制黑色素生成与炎症后色沉，对黄褐斑、痘印外观有帮助，常与烟酰胺、维C复配美白。","Tranexamic acid inhibits melanin production and post-inflammatory pigmentation, helping the look of melasma and marks; it is often combined with niacinamide and vitamin C.","트라넥삼산은 멜라닌 생성과 염증 후 색소침착을 억제해 기미와 흔적 외관에 도움이 되며, 나이아신아마이드·비타민C와 자주 배합됩니다.","トラネキサム酸はメラニン生成と炎症後色素沈着を抑え、肝斑や跡の見た目を助け、ナイアシンアミドやビタミンCとよく配合されます。"]],
[["用法","How to use","사용법","使い方"],["外用常见2%–5%，早晚可用、刺激性低；美白周期至少8–12周并严格防晒，否则色沉易反复。","Topical strengths are commonly 2–5%, usable morning and night with low irritation. Allow at least 8–12 weeks with strict sunscreen or pigmentation returns.","외용 농도는 보통 2–5%로 아침저녁 사용 가능하고 자극이 낮습니다. 미백 주기는 최소 8–12주이며 철저한 선케어가 없으면 색소침착이 반복됩니다.","外用濃度は通常2–5%で朝夜使え刺激は低めです。美白周期は最低8–12週間で、徹底した日焼け止めがないと色素沈着が戻ります。"]],
[["禁忌","Cautions","주의점","注意点"],["口服传明酸是药品，必须遵医嘱，不要自行购买服用；外用化妆品与口服药不可混为一谈。孕期功效产品先咨询医生。","Oral tranexamic acid is a medicine requiring a doctor's guidance — never self-medicate. Don't confuse topical cosmetics with oral drugs. In pregnancy, check actives with your doctor.","경구 트라넥삼산은 의약품이라 의사 지시가 필요하니 자가 복용하지 마세요. 외용 화장품과 경구약을 혼동하지 마세요. 임신 중 기능성 제품은 의사와 상담하세요.","経口トラネキサム酸は医薬品で医師の指示が必要なため、自己服用しないでください。外用化粧品と経口薬を混同しないでください。妊娠中は機能性製品を医師に相談を。"]],
["抑制黑色素淡色沉|外用2%–5%|口服是药遵医嘱","Inhibits melanin and pigmentation|Topical 2–5%|Oral form is prescription medicine","멜라닌·색소침착 억제|외용 2–5%|경구는 의약품, 의사 지시","メラニン・色素沈着を抑制|外用2–5%|経口は医薬品、医師の指示で"]),
B("ingredients","arbutin",["成分百科：熊果苷与甘草","Ingredient guide: arbutin and licorice","성분 백과: 알부틴과 감초","成分百科：アルブチンと甘草"],
[["熊果苷","Arbutin","알부틴","アルブチン"],["熊果苷抑制酪氨酸酶活性，提亮肤色、淡化痘印；α-熊果苷稳定性与效果优于β型，常见浓度2%左右，刺激性低。","Arbutin inhibits tyrosinase to brighten tone and fade marks. Alpha-arbutin is stabler and more effective than beta, commonly around 2%, with low irritation.","알부틴은 티로시나아제를 억제해 톤업과 흔적 완화에 도움을 줍니다. 알파-알부틴이 베타형보다 안정성과 효과가 좋고 보통 2% 정도이며 자극이 낮습니다.","アルブチンはチロシナーゼを抑え、トーンアップと跡ケアを助けます。α-アルブチンはβ型より安定性と効果に優れ、通常2%前後で刺激は低めです。"]],
[["甘草提取物","Licorice extract","감초 추출물","甘草エキス"],["甘草中的光甘草定等成分抗炎舒缓并辅助提亮，敏感肌美白常用；与熊果苷、烟酰胺搭配温和有效。","Glabridin and other licorice compounds soothe inflammation and assist brightening, common in sensitive-skin brightening; they pair gently with arbutin and niacinamide.","감초의 글라브리딘 등 성분은 항염·진정과 톤업을 도와 민감성 미백에 자주 쓰이며, 알부틴·나이아신아마이드와 순하게 어울립니다.","甘草のグラブリジンなどは抗炎症・鎮静とトーンアップを助け、敏感肌の美白によく使われ、アルブチンやナイアシンアミドとやさしく組み合わさります。"]],
[["用法与预期","Use and expectations","사용법과 기대치","使い方と期待値"],["早晚可用，坚持8–12周；美白前提永远是防晒。孕期美白功效产品建议先咨询医生，儿童不推荐美白产品。","Use morning and night for 8–12 weeks; sunscreen remains the prerequisite. In pregnancy check brightening actives with your doctor; brightening products are not for children.","아침저녁 사용하며 8–12주 지속하세요. 미백의 전제는 언제나 선케어입니다. 임신 중 미백 기능성 제품은 의사와 상담하고, 어린이에게 미백 제품은 추천하지 않습니다.","朝夜使い8–12週間続けてください。美白の前提は常に日焼け止めです。妊娠中は美白機能性製品を医師に相談し、子供に美白製品は推奨しません。"]],
["温和提亮组合|α-熊果苷约2%|防晒是前提","Gentle brightening duo|Alpha-arbutin around 2%|Sunscreen first","순한 톤업 조합|알파-알부틴 약 2%|선케어가 전제","やさしいトーンアップ|α-アルブチン約2%|日焼け止めが前提"]),
B("ingredients","squalane",["成分百科：角鲨烷","Ingredient guide: squalane","성분 백과: 스쿠알란","成分百科：スクワラン"],
[["功效","Benefits","효능","効能"],["角鲨烷是皮肤自身脂质的稳定版，亲肤保湿、减少水分流失，质地比多数油类清爽，干皮与敏感肌都适用。","Squalane is the stable version of a lipid skin makes itself: skin-friendly hydration that reduces water loss, lighter than most oils, suited to dry and sensitive skin.","스쿠알란은 피부 자체 지질의 안정 버전으로 친화적 보습과 수분 손실 감소에 도움을 주며, 대부분 오일보다 가벼워 건성과 민감성 피부에 적합합니다.","スクワランは肌自身の脂質の安定版で、肌なじみの良い保湿と水分喪失の軽減を助け、大半のオイルより軽く、乾燥肌・敏感肌に適しています。"]],
[["用法","How to use","사용법","使い方"],["洁面后或面霜后滴2–3滴按压全脸，也可混入粉底改善服帖。油皮少量使用，痘肌先局部测试。","Press 2–3 drops over the face after cleansing or cream, or mix into foundation for better adherence. Oily skin should use little; acne-prone skin should patch-test first.","세안 후나 크림 후 2–3방울을 얼굴에 눌러 바르거나 파운데이션에 섞어 밀착력을 높이세요. 지성 피부는 소량, 트러블 피부는 먼저 국소 테스트하세요.","洗顔後やクリーム後に2–3滴を顔に押さえるか、ファンデーションに混ぜて密着を高めてください。脂性肌は少量、ニキビ肌はまず部分テストを。"]],
[["来源","Sources","원료","原料"],["现代角鲨烷多来自橄榄或甘蔗发酵，与深海鲨鱼无关；选购时看品牌原料说明即可，不必为来源焦虑。","Modern squalane mostly comes from olives or sugarcane fermentation, unrelated to deep-sea sharks. Check the brand's sourcing note rather than worrying.","현대 스쿠알란은 대부분 올리브나 사탕수수 발효에서 오며 심해 상어와 무관합니다. 브랜드 원료 설명을 확인하면 됩니다.","現代のスクワランは大半がオリーブやサトウキビ発酵由来で、深海ザメとは無関係です。ブランドの原料説明を確認すれば十分です。"]],
["亲肤保湿锁水|2–3滴按压使用|多为植物发酵来源","Skin-friendly moisture seal|Press on 2–3 drops|Mostly plant/fermentation sourced","친화적 보습·수분 유지|2–3방울 눌러 바르기|대부분 식물·발효 원료","肌なじみ保湿・密封|2–3滴を押さえて|大半は植物・発酵由来"]),
B("ingredients","ferment",["成分百科：二裂酵母与发酵成分","Ingredient guide: bifida ferment and ferments","성분 백과: 비피다 발효와 발효 성분","成分百科：ビフィダ発酵と発酵成分"],
[["功效","Benefits","효능","効能"],["二裂酵母发酵产物溶胞物主打修护、强韧屏障、改善粗糙暗沉，是多款经典精华的核心成分；发酵成分还包括酵母提取物、乳酸菌发酵产物等。","Bifida ferment lysate focuses on repair, barrier strength and smoother, brighter texture, and anchors several classic serums. Ferments also include yeast extract and lactobacillus ferment.","비피다 발효 용해물은 회복, 장벽 강화, 거칠음·칙칙함 개선이 핵심이며 여러 클래식 세럼의 핵심 성분입니다. 발효 성분에는 효모 추출물, 유산균 발효물 등도 있습니다.","ビフィダ発酵溶解質は修復、バリア強化、ざらつき・くすみ改善が核で、複数の定番美容液の中心成分です。発酵成分には酵母エキスや乳酸菌発酵物などもあります。"]],
[["用法","How to use","사용법","使い方"],["早晚可用，质地多清爽，适合打底叠加其他功效；屏障受损、熬夜暗沉时感受更明显。","Usable morning and night, usually light in texture and good under other actives; benefits show most when the barrier is damaged or skin looks tired.","아침저녁 사용 가능하고 제형이 가벼워 다른 기능성 바탕에 좋습니다. 장벽 손상이나 밤샘 칙칙함일 때 체감이 더 큽니다.","朝夜使え、質感は軽めで他の機能性の下地に適しています。バリア損傷や寝不足のくすみ時に実感しやすいです。"]],
[["注意","Cautions","주의점","注意点"],["发酵成分不是益生菌活菌，不会定植皮肤；极少数人可能不耐受，首次使用先局部测试。","Ferment ingredients are not live probiotics and don't colonise skin. A small minority may not tolerate them, so patch-test first.","발효 성분은 살아있는 유산균이 아니며 피부에 정착하지 않습니다. 극소수는 안 맞을 수 있어 처음에는 국소 테스트하세요.","発酵成分は生きた乳酸菌ではなく肌に定着しません。ごく少数が合わないことがあるため、最初は部分テストをしてください。"]],
["修护强韧屏障|清爽适合打底|不是活菌不定植","Repair and strengthen barrier|Light, good as a base|Not live bacteria, no colonisation","회복·장벽 강화|가벼워 바탕에 적합|살아있는 균 아님, 정착 없음","修復・バリア強化|軽く下地に適する|生菌ではなく定着しない"]));
ARTICLES.push(
B("ingredients","centella",["成分百科：积雪草","Ingredient guide: centella (cica)","성분 백과: 병풀(시카)","成分百科：ツボクサ（シカ）"],
[["功效","Benefits","효능","効能"],["积雪草提取物中的积雪草苷、羟基积雪草苷舒缓泛红、辅助修护，痘痘肌、敏感肌、刷酸后都常用，是韩系护肤的标志性成分。","Madecassoside and asiaticoside in centella soothe redness and support repair for acne-prone, sensitive and post-acid skin — a signature K-beauty ingredient.","병풀 추출물의 마데카소사이드, 아시아티코사이드는 붉은기를 진정하고 회복을 도와 트러블·민감성 피부와 산 사용 후에 자주 쓰이는 K-뷰티 대표 성분입니다.","ツボクサエキスのマデカッソシド、アジアチコシドは赤みを鎮め修復を助け、ニキビ肌・敏感肌・酸使用後によく使われるKビューティーの代表成分です。"]],
[["用法","How to use","사용법","使い方"],["早晚可用，精华、面霜、面膜形态都有；与神经酰胺、泛醇搭配修护效果更完整。","Use morning and night in serums, creams or masks; pairing with ceramides and panthenol makes repair more complete.","아침저녁 세럼, 크림, 마스크 형태로 사용 가능하며 세라마이드, 판테놀과 함께하면 회복이 더 완전해집니다.","朝夜、美容液・クリーム・マスクで使え、セラミドやパンテノールと組み合わせると修復がより完全になります。"]],
[["注意","Cautions","주의점","注意点"],["积雪草是舒缓辅助，不是药物；严重痤疮、湿疹、持续红肿应就医，不要只靠护肤品。","Centella is soothing support, not medicine. Severe acne, eczema or persistent swelling needs a doctor, not skincare alone.","병풀은 진정 보조일 뿐 약이 아닙니다. 심한 여드름, 습진, 지속되는 붓기는 화장품만으로 해결하지 말고 병원에 가세요.","ツボクサは鎮静の補助で薬ではありません。重いニキビ、湿疹、持続する腫れは化粧品だけに頼らず受診してください。"]],
["舒缓泛红辅助修护|配神经酰胺泛醇|不是药物","Soothes redness, supports repair|Pair with ceramides/panthenol|Not a medicine","붉은기 진정·회복 보조|세라마이드·판테놀과 조합|약이 아님","赤みを鎮め修復補助|セラミド・パンテノールと|薬ではない"]),
B("ingredients","proxylane",["成分百科：玻色因","Ingredient guide: Pro-Xylane","성분 백과: 프로자일렌","成分百科：プロキシレン"],
[["功效","Benefits","효능","効能"],["玻色因促进糖胺聚糖等真皮基质成分合成，改善紧致、饱满与细纹外观，刺激性明显低于视黄醇。","Pro-Xylane supports glycosaminoglycan synthesis in the dermal matrix, improving firmness, plumpness and fine-line appearance with far less irritation than retinol.","프로자일렌은 글리코사미노글리칸 등 진피 기질 성분 합성을 촉진해 탄력, 볼륨감, 잔주름 외관을 개선하며 레티놀보다 자극이 훨씬 낮습니다.","プロキシレンはグリコサミノグリカンなど真皮基質成分の合成を促し、ハリ・ふっくら感・小ジワの見た目を改善し、レチノールより刺激が大幅に低いです。"]],
[["适合谁","Who benefits","누구에게 적합한가","向いている人"],["怕刺激、敏感肌、眼周抗老优先考虑玻色因；想要更强抗老证据且耐受好的人选视黄醇，两者也可分早晚搭配。","Choose Pro-Xylane if you fear irritation, have sensitive skin or treat the eye area; retinol suits tolerant skin wanting stronger evidence. They can split morning/evening.","자극이 걱정되거나 민감성 피부, 눈가 안티에이징은 프로자일렌을 우선하고, 더 강한 근거를 원하며 적응이 좋은 사람은 레티놀을 고르세요. 아침저녁 나눠 병행도 가능합니다.","刺激が心配、敏感肌、目元のエイジングケアはプロキシレンを優先し、より強いエビデンスを望み耐性のある人はレチノールを。朝夜に分けて併用も可能です。"]],
[["浓度与价格","Strength and price","농도와 가격","濃度と価格"],["玻色因原料成本高，高浓度产品多在中高端价位；浓度不是唯一标准，配方与坚持使用同样重要。","Pro-Xylane raw material is costly, so high-strength products sit mid-to-premium. Concentration isn't everything; formula and consistency matter too.","프로자일렌 원료 비용이 높아 고농도 제품은 중고가대에 많습니다. 농도가 유일한 기준은 아니며 포뮬러와 꾸준한 사용도 중요합니다.","プロキシレンは原料コストが高く、高濃度製品は中〜高価格帯に多いです。濃度が唯一の基準ではなく、処方と継続使用も重要です。"]],
["温和紧致饱满|敏感眼周优先|高浓度价位较高","Gentle firmness and plumpness|First choice for sensitive/eye area|High strengths cost more","순한 탄력·볼륨감|민감·눈가 우선|고농도는 가격대 높음","やさしいハリ・ふっくら|敏感・目元に優先|高濃度は価格帯が高め"]),
B("ingredients","aha",["成分百科：果酸","Ingredient guide: AHAs","성분 백과: AHA(과일산)","成分百科：AHA（フルーツ酸）"],
[["功效","Benefits","효능","効能"],["果酸（甘醇酸、乳酸、杏仁酸等）加速表面角质更新，改善暗沉、粗糙、痘印与细纹；杏仁酸分子大、更温和，适合新手与敏感肌。","AHAs (glycolic, lactic, mandelic) speed surface turnover for dullness, roughness, marks and fine lines. Mandelic acid's larger molecule is gentler for beginners and sensitive skin.","AHA(글리콜릭, 락틱, 만델릭 등)는 표면 각질 턴오버를 촉진해 칙칙함, 거칠음, 흔적, 잔주름을 개선합니다. 만델릭산은 분자가 커서 초보자와 민감성 피부에 더 순합니다.","AHA（グリコール酸、乳酸、マンデル酸など）は表面のターンオーバーを速め、くすみ・ざらつき・跡・小ジワを改善します。マンデル酸は分子が大きく、初心者や敏感肌によりやさしいです。"]],
[["用法","How to use","사용법","使い方"],["从低浓度每周1–2次晚上开始，次日严格防晒；刷酸期停用磨砂与清洁面膜，出现持续刺痛脱皮立即降频或停用。","Start low, 1–2 nights a week, with strict sunscreen next day. Pause scrubs and clay masks; cut frequency or stop if stinging and peeling persist.","저농도를 주 1–2회 저녁부터 시작하고 다음 날 철저히 선케어하세요. 산 사용 중 스크럽과 클레이 마스크는 멈추고, 따가움과 각질이 지속되면 빈도를 줄이거나 중단하세요.","低濃度を週1–2回夜から始め、翌日は徹底した日焼け止めを。酸使用中はスクラブとクレイマスクを止め、ヒリヒリと皮むけが続けば頻度を下げるか中止してください。"]],
[["禁忌","Cautions","주의점","注意点"],["屏障受损、敏感爆发期禁用；不要与视黄醇同层叠加；孕期大面积刷酸不建议；儿童不推荐。","Avoid during barrier damage or sensitivity flares; don't layer with retinol; large-area acid use is not advised in pregnancy; not for children.","장벽 손상, 민감 폭발기에는 금지하고 레티놀과 겹치지 마세요. 임신 중 넓은 부위 산 사용은 권장하지 않으며 어린이에게는 추천하지 않습니다.","バリア損傷・敏感悪化期は禁止し、レチノールと重ねないでください。妊娠中の広範囲酸使用は勧められず、子供には推奨しません。"]],
["改善暗沉粗糙痘印|杏仁酸更温和|次日严格防晒","Dullness, roughness, marks|Mandelic is gentler|Strict sunscreen next day","칙칙함·거칠음·흔적 개선|만델릭산이 더 순함|다음 날 철저한 선케어","くすみ・ざらつき・跡改善|マンデル酸はよりやさしい|翌日は徹底した日焼け止め"]),
B("ingredients","caffeine",["成分百科：咖啡因","Ingredient guide: caffeine","성분 백과: 카페인","成分百科：カフェイン"],
[["功效","Benefits","효능","効能"],["咖啡因促进局部微循环、暂时减轻浮肿，是眼霜改善晨起肿眼泡与血管型黑眼圈外观的常用成分。","Caffeine supports local microcirculation and temporarily reduces puffiness, a common eye-cream ingredient for morning swelling and vascular dark-circle appearance.","카페인은 국소 미세순환을 도와 일시적으로 붓기를 줄이며, 아침 눈 붓기와 혈관형 다크서클 외관 개선 아이크림에 자주 쓰입니다.","カフェインは局所の微小循環を助け一時的にむくみを軽減し、朝の目の腫れや血管型クマの見た目改善アイクリームによく使われます。"]],
[["用法","How to use","사용법","使い方"],["眼霜取米粒大小，无名指点涂眼周不拉扯；配合冷藏眼膜或按摩，消肿感受更明显。","Use a rice-grain amount of eye cream, tapping with the ring finger without dragging. Chilled eye masks or gentle massage enhance de-puffing.","아이크림은 쌀알 크기로 약지를 이용해 당기지 말고 눈가에 두드리세요. 냉장 아이마스크나 마사지를 병행하면 붓기 완화가 더 뚜렷합니다.","アイクリームは米粒大を薬指で引っ張らず目元に叩き込んでください。冷やしたアイパックやマッサージを併用するとむくみ軽減がより明らかです。"]],
[["预期管理","Realistic expectations","기대치 관리","期待値の管理"],["咖啡因改善的是浮肿外观，结构型黑眼圈、泪沟阴影靠它有限；睡眠充足比任何眼霜都重要。","Caffeine improves puffiness appearance; structural dark circles and tear-trough shadows respond limitedly. Enough sleep matters more than any eye cream.","카페인은 붓기 외관을 개선할 뿐 구조형 다크서클과 눈물고랑 그림자에는 한계가 있습니다. 충분한 수면이 어떤 아이크림보다 중요합니다.","カフェインはむくみの見た目を改善するのみで、構造型クマや涙袋の影には限界があります。十分な睡眠はどんなアイクリームより重要です。"]],
["减轻浮肿外观|无名指点涂眼周|睡眠比眼霜重要","Reduces puffiness look|Tap with ring finger|Sleep beats eye cream","붓기 외관 완화|약지로 눈가 두드리기|수면이 아이크림보다 중요","むくみの見た目を軽減|薬指で目元に叩く|睡眠はアイクリームより重要"]),
B("ingredients","pdrn",["成分百科：PDRN","Ingredient guide: PDRN","성분 백과: PDRN","成分百科：PDRN"],
[["是什么","What it is","무엇인가","何か"],["PDRN是多聚脱氧核糖核苷酸，源自三文鱼等来源的DNA片段，医美注射领域应用已久；近年进入涂抹护肤，主打修护与弹性外观。","PDRN is polydeoxyribonucleotide, DNA fragments from sources such as salmon, long used in aesthetic injections and recently in topical skincare for repair and elasticity appearance.","PDRN은 폴리데옥시리보뉴클레오타이드로 연어 등에서 얻은 DNA 조각이며 의료미용 주사 분야에서 오래 쓰였고, 최근에는 회복과 탄력 외관을 내세워 바르는 스킨케어에 들어왔습니다.","PDRNはポリデオキシリボヌクレオチドで、サーモンなど由来のDNA断片です。美容医療の注射分野で長く使われ、近年は修復と弾力の見た目を掲げて塗るスキンケアに入りました。"]],
[["证据现状","Evidence status","근거 현황","エビデンスの現状"],["涂抹型PDRN的证据仍在积累，分子量大、透皮有限，效果预期应保守；不要把注射效果等同于涂抹产品。","Evidence for topical PDRN is still accumulating; its large molecule limits skin penetration, so keep expectations conservative and don't equate injection results with creams.","바르는 PDRN의 근거는 아직 축적 중이며 분자량이 커서 피부 침투가 제한적이므로 기대치를 보수적으로 잡고 주사 효과와 동일시하지 마세요.","塗るPDRNのエビデンスはまだ蓄積中で、分子量が大きく経皮吸収は限られるため、期待値は保守的にし、注射の効果と同一視しないでください。"]],
[["选购建议","Buying advice","구매 조언","購入アドバイス"],["优先选成分表靠前、品牌正规的产品；价格过高时先对比神经酰胺、积雪草等证据更充分的修护成分。","Prefer reputable brands listing it high in ingredients. If priced very high, compare first with better-evidenced repair ingredients like ceramides and centella.","성분표 앞쪽에 있고 브랜드가 정규적인 제품을 우선하세요. 가격이 너무 높으면 세라마이드, 병풀 등 근거가 더 충분한 회복 성분과 먼저 비교하세요.","成分表の上位にあり正規ブランドの製品を優先してください。価格が高すぎる場合は、セラミドやツボクサなどエビデンスがより充実した修復成分とまず比較を。"]],
["源自DNA片段|涂抹证据仍在积累|注射不等于涂抹","DNA-fragment ingredient|Topical evidence still building|Injections are not creams","DNA 조각 성분|바르는 근거는 축적 중|주사와 바르는 것은 다름","DNA断片成分|塗るエビデンスは蓄積中|注射とクリームは別物"]),
B("ingredients","propolis",["成分百科：蜂胶与蜂蜜","Ingredient guide: propolis and honey","성분 백과: 프로폴리스와 꿀","成分百科：プロポリスと蜂蜜"],
[["功效","Benefits","효능","効能"],["蜂胶抗菌抗炎、辅助修护，蜂蜜保湿滋润，两者常用于痘痘肌修护与干燥唇部护理，韩系精华中很常见。","Propolis is antibacterial and anti-inflammatory, supporting repair; honey hydrates and nourishes. Both appear in acne-repair and dry-lip care, common in K-beauty serums.","프로폴리스는 항균·항염과 회복 보조, 꿀은 보습·영양을 담당하며 트러블 회복과 건조한 입술 케어에 자주 쓰이고 K-뷰티 세럼에 흔합니다.","プロポリスは抗菌・抗炎症と修復補助、蜂蜜は保湿・栄養を担い、ニキビ修復や乾燥した唇のケアによく使われ、Kビューティー美容液に定番です。"]],
[["用法","How to use","사용법","使い方"],["蜂胶精华早晚可用，质地偏滋润，油皮秋冬更适合；蜂蜜唇膜睡前厚涂，次日温水擦掉去死皮。","Propolis serums suit morning/evening and feel nourishing — oily skin prefers autumn/winter. Apply honey lip masks thickly before bed and wipe with warm water next morning.","프로폴리스 세럼은 아침저녁 사용 가능하고 영양감이 있어 지성 피부는 가을겨울이 더 적합합니다. 꿀 립마스크는 자기 전 두껍게 바르고 다음 날 미지근한 물로 닦아 각질을 제거하세요.","プロポリス美容液は朝夜使え栄養感があり、脂性肌は秋冬がより適しています。蜂蜜リップマスクは就寝前に厚く塗り、翌朝ぬるま湯で拭って角質を取ってください。"]],
[["禁忌","Cautions","주의점","注意点"],["蜂产品过敏者禁用；蜂蜜食品一岁以下婴儿禁食，护肤品也不要给婴儿使用。","Avoid if allergic to bee products. Honey as food is forbidden under age one, and honey skincare should not be used on infants either.","벌 제품 알레르기가 있으면 금지하세요. 꿀 식품은 만 1세 미만 영아에게 금지이며 꿀 스킨케어도 영아에게 쓰지 마세요.","蜂製品アレルギーの人は禁止してください。蜂蜜食品は1歳未満の乳児に禁止で、蜂蜜スキンケアも乳児に使わないでください。"]],
["抗菌修护保湿滋润|油皮秋冬更适合|蜂过敏者禁用","Antibacterial repair, nourishing hydration|Oily skin: autumn/winter|Avoid with bee allergy","항균 회복·보습 영양|지성 피부는 가을겨울|벌 알레르기 금지","抗菌修復・保湿栄養|脂性肌は秋冬向き|蜂アレルギーは禁止"]),
B("ingredients","ginseng",["成分百科：人参提取物","Ingredient guide: ginseng extract","성분 백과: 인삼 추출물","成分百科：高麗人参エキス"],
[["功效","Benefits","효능","効能"],["人参皂苷抗氧化、促进微循环，主打提亮气色、改善暗沉疲态，是韩系高端护肤的标志性成分，雪花秀等品牌长期使用。","Ginsenosides are antioxidant and support microcirculation, targeting radiance and tired dullness — a signature of premium K-beauty, used long-term by brands like Sulwhasoo.","인삼 사포닌은 항산화와 미세순환을 도와 생기와 칙칙한 피로감 개선이 핵심이며, 설화수 등 K-뷰티 프리미엄 브랜드가 오래 사용한 대표 성분입니다.","高麗人参サポニンは抗酸化と微小循環を助け、血色と疲れたくすみの改善が核で、雪花秀などKビューティーのプレミアムブランドが長く使う代表成分です。"]],
[["适合谁","Who benefits","누구에게 적합한가","向いている人"],["熬夜暗沉、熟龄肌、干皮更易感受到滋润提亮；油皮选清爽质地，夏季少量使用。","Late-night dullness, mature and dry skin feel the nourishing radiance most; oily skin should choose light textures and use less in summer.","밤샘 칙칙함, 성숙한 피부, 건성 피부가 영양감과 톤업을 더 느끼기 쉽습니다. 지성 피부는 가벼운 제형을 고르고 여름에는 소량 사용하세요.","寝不足のくすみ、成熟肌、乾燥肌が栄養感とトーンアップを感じやすく、脂性肌は軽い質感を選び夏は少量にしてください。"]],
[["注意","Cautions","주의점","注意点"],["人参护肤是外观改善，不能替代睡眠与营养；对植物成分敏感者先局部测试，出现泛红停用。","Ginseng skincare improves appearance and can't replace sleep or nutrition. Those sensitive to botanicals should patch-test and stop if redness appears.","인삼 스킨케어는 외관 개선일 뿐 수면과 영양을 대체할 수 없습니다. 식물 성분에 민감한 사람은 먼저 국소 테스트하고 붉어지면 중단하세요.","高麗人参スキンケアは見た目の改善で、睡眠や栄養の代わりにはなりません。植物成分に敏感な人はまず部分テストし、赤みが出たら中止してください。"]],
["抗氧化提亮气色|韩系高端标志成分|不能替代睡眠","Antioxidant radiance|Signature premium K-beauty ingredient|No substitute for sleep","항산화·생기 톤업|K-뷰티 프리미엄 대표 성분|수면 대체 불가","抗酸化・血色トーンアップ|Kビューティープレミアムの代表|睡眠の代わりにならない"]));
ARTICLES.push(
B("concerns","retinol",["抗老紧致专题","Anti-ageing and firming guide","안티에이징·탄력 주제","エイジングケア・ハリ特集"],
[["衰老的两大来源","Two sources of ageing","노화의 두 가지 원인","老化の二大要因"],["自然老化（年龄、激素）与光老化（紫外线）共同作用，后者占外观老化的大头。防晒是性价比最高的抗老，越早开始越好。","Intrinsic ageing (age, hormones) and photoageing (UV) act together, with UV driving most visible ageing. Sunscreen is the best-value anti-ageing step; start as early as possible.","자연 노화(나이, 호르몬)와 광노화(자외선)가 함께 작용하며 후자가 외관 노화의 대부분을 차지합니다. 선케어가 가성비 최고의 안티에이징이며 일찍 시작할수록 좋습니다.","自然老化（年齢・ホルモン）と光老化（紫外線）が共に働き、後者が見た目の老化の大半を占めます。日焼け止めは最もコスパの良いエイジングケアで、早いほど良いです。"]],
[["成分梯队","Ingredient line-up","성분 라인업","成分の布陣"],["证据最充分：视黄醇；温和替代：玻色因、胜肽；日间防护：维C抗氧化加防晒。按耐受选一种主攻，不要全部叠加。","Strongest evidence: retinol. Gentler alternatives: Pro-Xylane, peptides. Daytime defence: vitamin C plus sunscreen. Pick one main active by tolerance instead of stacking all.","근거가 가장 충분한 것은 레티놀, 순한 대안은 프로자일렌과 펩타이드, 낮 방어는 비타민C 항산화와 선크림입니다. 적응에 맞춰 하나를 주력으로 고르고 전부 겹치지 마세요.","エビデンスが最も充実するのはレチノール、やさしい代替はプロキシレンとペプチド、日中の防御はビタミンC抗酸化と日焼け止めです。耐性に合わせて1つを主軸にし、全てを重ねないでください。"]],
[["预期管理","Realistic expectations","기대치 관리","期待値の管理"],["化妆品改善细纹与紧致感，周期3个月起；明显松弛、深纹需医美评估。睡眠、戒烟、控糖对皮肤状态的影响不亚于护肤品。","Cosmetics improve fine lines and firmness over 3+ months; marked laxity and deep wrinkles need medical assessment. Sleep, quitting smoking and sugar control rival skincare in impact.","화장품은 잔주름과 탄력감을 3개월 이상에 걸쳐 개선하고, 뚜렷한 처짐과 깊은 주름은 의료 평가가 필요합니다. 수면, 금연, 당 조절의 영향은 화장품 못지않습니다.","化粧品は小ジワとハリ感を3か月以上かけて改善し、明らかなたるみや深いシワは医療評価が必要です。睡眠、禁煙、糖質管理の影響は化粧品に劣りません。"]],
["防晒是最高性价比抗老|视黄醇证据最充分|周期3个月起","Sunscreen is best-value anti-ageing|Retinol has strongest evidence|Allow 3+ months","선케어가 최고 가성비 안티에이징|레티놀 근거 가장 충분|3개월 이상 소요","日焼け止めが最高コスパ|レチノールのエビデンス最充実|3か月以上かかる"]),
B("concerns","centella",["敏感肌修护专题","Sensitive skin repair guide","민감성 피부 회복 주제","敏感肌修復特集"],
[["敏感的信号","Signs of sensitivity","민감 신호","敏感のサイン"],["泛红、刺痛、干痒、换季爆皮、涂什么都疼，多是屏障受损。先停功效、修护屏障，而不是继续叠加舒缓产品。","Redness, stinging, dry itch, seasonal peeling and pain from everything usually mean barrier damage. Pause actives and repair the barrier instead of layering more soothing products.","붉어짐, 따가움, 건조 가려움, 환절기 각질, 무엇을 발라도 아픈 것은 대개 장벽 손상입니다. 기능성을 멈추고 장벽을 회복하세요. 진정 제품을 계속 겹치지 마세요.","赤み、ヒリヒリ、乾燥かゆみ、季節の皮むけ、何を塗っても痛いのは大抵バリア損傷です。機能性を止めてバリアを修復し、鎮静製品を重ね続けないでください。"]],
[["修护流程","Repair routine","회복 루틴","修復の流れ"],["温水温和洁面（晨间可只用清水）、神经酰胺/积雪草/泛醇保湿、物理防晒。持续2–4周，期间停酸、视黄醇、磨砂、功效面膜与频繁化妆。","Lukewarm gentle cleansing (water only in the morning is fine), ceramide/centella/panthenol moisturising and mineral sunscreen for 2–4 weeks, pausing acids, retinol, scrubs, active masks and frequent makeup.","미지근한 물로 순하게 세안(아침은 물만으로도 가능), 세라마이드/병풀/판테놀 보습, 무기자차 선크림을 2–4주 지속하며 산, 레티놀, 스크럽, 기능성 마스크, 잦은 메이크업을 멈추세요.","ぬるま湯でやさしく洗顔（朝は水だけでも可）、セラミド・ツボクサ・パンテノール保湿、ノンケミカル日焼け止めを2–4週間続け、酸・レチノール・スクラブ・機能性マスク・頻繁なメイクを止めてください。"]],
[["何时就医","When to see a doctor","언제 병원에 갈까","受診の目安"],["红肿热痛、渗液、瘙痒难忍、范围扩大或2周无改善，应就医皮肤科排查皮炎、玫瑰痤疮等，不要自行用激素药膏。","Heat, swelling, pain, oozing, unbearable itch, spreading areas or no improvement in 2 weeks need a dermatologist to rule out dermatitis or rosacea. Don't self-apply steroid creams.","열감, 붓기, 통증, 진물, 참기 힘든 가려움, 범위 확대, 2주 무개선이면 피부과에서 피부염, 주사 등을 확인하고 스테로이드 연고를 자가 사용하지 마세요.","熱感・腫れ・痛み・浸出液・耐えがたいかゆみ・範囲拡大・2週間改善なしは皮膚科で皮膚炎や酒さを確認し、ステロイド軟膏を自己使用しないでください。"]],
["先停功效修屏障|修护2–4周|红肿渗液就医","Pause actives, repair barrier|Repair for 2–4 weeks|See a doctor for swelling/oozing","기능성 중단·장벽 회복|2–4주 회복|붓기·진물은 병원","機能性を止めバリア修復|2–4週間修復|腫れ・浸出液は受診"]),
B("concerns","niacinamide",["毛孔粗大专题","Enlarged pores guide","모공 확장 주제","毛穴の開き特集"],
[["毛孔为什么显大","Why pores look large","모공이 커 보이는 이유","毛穴が大きく見える理由"],["油脂分泌旺、角质堆积、皮肤松弛与日晒都会让毛孔显大。毛孔没有肌肉，不能真正开合缩小，只能改善外观。","Excess sebum, dead-skin build-up, laxity and sun damage make pores look larger. Pores have no muscles and can't truly open or shrink — only their appearance improves.","피지 과다, 각질 축적, 피부 처짐, 햇볕 손상이 모공을 커 보이게 합니다. 모공에는 근육이 없어 실제로 열리고 닫히며 줄어들 수 없고 외관만 개선됩니다.","皮脂過多、角質蓄積、たるみ、日焼けダメージが毛穴を大きく見せます。毛穴に筋肉はなく実際に開閉・縮小できず、見た目のみ改善します。"]],
[["改善方法","What helps","개선 방법","改善方法"],["水杨酸疏通毛孔、烟酰胺调节油脂、视黄醇促进更新与紧致、防晒防松弛。坚持8–12周，拍照对比比照镜子更客观。","Salicylic acid unclogs, niacinamide regulates sebum, retinol supports turnover and firmness, sunscreen prevents laxity. Persist 8–12 weeks; photos compare more objectively than mirrors.","살리실산으로 모공을 비우고 나이아신아마이드로 피지를 조절하며 레티놀로 턴오버와 탄력을 돕고 선케어로 처짐을 막으세요. 8–12주 지속하고 거울보다 사진 비교가 객관적입니다.","サリチル酸で毛穴を整え、ナイアシンアミドで皮脂を調整し、レチノールでターンオーバーとハリを助け、日焼け止めでたるみを防いでください。8–12週間続け、鏡より写真比較が客観的です。"]],
[["避坑","Pitfalls","피해야 할 것","避けるべきこと"],["撕拉鼻贴、频繁挤压、冷热水交替洗脸都会刺激毛孔与屏障；收敛水多是酒精暂时紧绷感，不能缩小毛孔。","Peel-off strips, frequent squeezing and hot-cold alternating washing irritate pores and barrier. Astringent toners mostly give temporary alcohol tightness and can't shrink pores.","뜯어내는 코팩, 잦은 짜기, 냉온수 번갈아 세안은 모공과 장벽을 자극합니다. 수렴 토너는 대개 알코올의 일시적 조임감일 뿐 모공을 줄이지 못합니다.","剥がす鼻パック、頻繁な押し出し、冷温交互洗顔は毛穴とバリアを刺激します。収れん化粧水は大抵アルコールの一時的な引き締め感で、毛穴を縮められません。"]],
["毛孔不能真正缩小|酸+烟酰胺+防晒|避开撕拉鼻贴","Pores can't truly shrink|Acid + niacinamide + sunscreen|Avoid peel-off strips","모공은 실제로 줄지 않음|산+나이아신아마이드+선케어|뜯는 코팩 피하기","毛穴は実際に縮まない|酸＋ナイアシンアミド＋日焼け止め|剥がす鼻パック回避"]),
B("concerns","aha",["去角质专题","Exfoliation guide","각질 제거 주제","角質ケア特集"],
[["要不要去角质","Do you need it","각질 제거가 필요한가","角質ケアは必要か"],["健康皮肤28天左右自然更新，油皮、暗沉粗糙、闭口多的人适度去角质有帮助；干敏肌、屏障受损期不要去角质。","Healthy skin renews in about 28 days. Oily, dull, rough or congested skin benefits from moderate exfoliation; dry, sensitive or damaged skin should skip it.","건강한 피부는 약 28일 주기로 자연 턴오버합니다. 지성, 칙칙·거친 피부, 좁쌀이 많은 사람은 적당한 각질 제거가 도움이 되지만 건성·민감·장벽 손상 시기에는 하지 마세요.","健康な肌は約28日で自然にターンオーバーします。脂性・くすみ・ざらつき・詰まりが多い肌は適度な角質ケアが役立ち、乾燥・敏感・バリア損傷期は避けてください。"]],
[["化学优于物理","Chemical over physical","화학이 물리보다 나음","化学が物理より優れる"],["酸类（水杨酸、果酸、杏仁酸）均匀可控，优于磨砂颗粒的摩擦刺激。频率每周1–3次按耐受调整，身体可用果酸身体乳。","Acids (salicylic, AHA, mandelic) are even and controllable, better than scrub friction. Adjust 1–3 times weekly by tolerance; AHA body lotions work for the body.","산 성분(살리실산, AHA, 만델릭산)은 균일하고 조절 가능해 스크럽 마찰 자극보다 낫습니다. 빈도는 적응에 따라 주 1–3회, 몸에는 AHA 바디로션을 쓰세요.","酸成分（サリチル酸、AHA、マンデル酸）は均一で調整可能で、スクラブ摩擦より優れます。頻度は耐性に応じて週1–3回、体にはAHAボディローションを。"]],
[["过度信号","Signs of overdoing it","과다 신호","やり過ぎのサイン"],["刺痛、泛红、脱皮、涂保湿都疼，说明去角质过度：立即停用所有功效，按敏感修护2–4周再评估。","Stinging, redness, peeling and pain even from moisturiser mean over-exfoliation: stop all actives and repair as sensitive skin for 2–4 weeks before reassessing.","따가움, 붉어짐, 각질, 보습제를 발라도 아프면 각질 제거 과다입니다. 모든 기능성을 즉시 중단하고 민감 회복을 2–4주 한 뒤 재평가하세요.","ヒリヒリ、赤み、皮むけ、保湿でも痛いのは角質ケア過多です。全ての機能性を直ちに止め、敏感修復を2–4週間してから再評価してください。"]],
["油皮粗糙才需要|酸类优于磨砂|刺痛脱皮即停用","Only oily/rough skin needs it|Acids beat scrubs|Stop at stinging/peeling","지성·거친 피부만 필요|산이 스크럽보다 나음|따가움·각질이면 중단","脂性・ざらつき肌のみ必要|酸がスクラブより優れる|ヒリヒリ・皮むけで中止"]),
B("concerns","bha",["黑头闭口专题","Blackheads and closed comedones","블랙헤드·좁쌀 주제","黒ずみ・詰まり特集"],
[["成因区别","Different causes","원인 차이","原因の違い"],["黑头是毛孔口油脂氧化变黑，闭口是角质堵住毛孔形成的小颗粒。两者都靠疏通与调节油脂，不靠挤压。","Blackheads are oxidised sebum at pore openings; closed comedones are keratin-plugged pores forming small bumps. Both need unclogging and sebum regulation, not squeezing.","블랙헤드는 모공 입구 피지가 산화해 검어진 것이고, 좁쌀은 각질이 모공을 막아 생긴 작은 알갱이입니다. 둘 다 짜는 것이 아니라 모공을 비우고 피지를 조절해야 합니다.","黒ずみは毛穴口の皮脂が酸化して黒くなったもので、詰まりは角質が毛穴を塞いでできる小さな粒です。どちらも押し出しではなく、毛穴を整え皮脂を調整することが必要です。"]],
[["处理方法","How to treat","처리 방법","対処法"],["水杨酸每周2–3次疏通，泥膜每周1次吸附油脂，卸妆洁面彻底但不过度；闭口多时可考虑壬二酸或视黄醇，坚持6–8周。","Salicylic acid 2–3 times weekly to unclog, clay mask weekly to absorb oil, thorough but gentle cleansing. For many comedones consider azelaic acid or retinol for 6–8 weeks.","살리실산을 주 2–3회 사용해 모공을 비우고 클레이 마스크를 주 1회로 피지를 흡착하며, 세정은 철저하되 과하지 않게 하세요. 좁쌀이 많으면 아젤라산이나 레티놀을 6–8주 고려하세요.","サリチル酸を週2–3回で毛穴を整え、クレイマスク週1回で皮脂を吸着し、洗浄は徹底しつつ過度にしないでください。詰まりが多い場合はアゼライン酸やレチノールを6–8週間検討を。"]],
[["避坑","Pitfalls","피해야 할 것","避けるべきこと"],["不要用手挤、不要天天撕鼻贴、不要叠加多种酸。反复大面积闭口、红肿痘应就医排查激素与用药因素。","Don't squeeze by hand, use peel strips daily or stack multiple acids. Persistent widespread comedones or inflamed acne need a doctor to check hormonal and medication factors.","손으로 짜지 말고 코팩을 매일 뜯지 말며 여러 산을 겹치지 마세요. 반복적이고 넓은 좁쌀, 붉은 여드름은 병원에서 호르몬과 약물 요인을 확인하세요.","手で押し出さず、鼻パックを毎日剥がさず、複数の酸を重ねないでください。繰り返す広範囲の詰まりや炎症ニキビは病院でホルモン・薬剤要因を確認を。"]],
["疏通调节不靠挤|水杨酸每周2–3次|大面积反复就医","Unclog and regulate, don't squeeze|Salicylic 2–3 times weekly|See a doctor if widespread","비우고 조절, 짜지 않기|살리실산 주 2–3회|넓고 반복되면 병원","整えて調整、押し出さない|サリチル酸週2–3回|広範囲・繰り返しは受診"]),
B("concerns","caffeine",["眼部护理专题","Eye care guide","아이 케어 주제","アイケア特集"],
[["眼周特点","Eye-area traits","눈가 특징","目元の特徴"],["眼周皮肤薄、皮脂腺少，更易干燥细纹与浮肿。眼霜用量米粒大小足够，涂多反而易长脂肪粒样小颗粒。","Eye skin is thin with few sebaceous glands, prone to dryness, fine lines and puffiness. A rice-grain amount of eye cream suffices; excess can cause milia-like bumps.","눈가 피부는 얇고 피지선이 적어 건조, 잔주름, 붓기가 생기기 쉽습니다. 아이크림은 쌀알 크기면 충분하고 많이 바르면 오히려 비립종 같은 알갱이가 생길 수 있습니다.","目元の皮膚は薄く皮脂腺が少なく、乾燥・小ジワ・むくみが出やすいです。アイクリームは米粒大で十分で、多すぎると稗粒腫のような粒が出ることがあります。"]],
[["按问题选成分","Pick by concern","고민별 성분 선택","悩み別成分選択"],["浮肿血管型黑眼圈选咖啡因；细纹选视黄醇（低浓度）或玻色因；干燥选神经酰胺、角鲨烷；色素型靠防晒与提亮。","Puffiness/vascular circles: caffeine. Fine lines: low-strength retinol or Pro-Xylane. Dryness: ceramides, squalane. Pigment type: sunscreen and brighteners.","붓기·혈관형 다크서클은 카페인, 잔주름은 저농도 레티놀나 프로자일렌, 건조는 세라마이드·스쿠알란, 색소형은 선케어와 톤업 성분을 고르세요.","むくみ・血管型クマはカフェイン、小ジワは低濃度レチノールやプロキシレン、乾燥はセラミド・スクワラン、色素型は日焼け止めとトーンアップ成分を。"]],
[["手法与习惯","Technique and habits","방법과 습관","手法と習慣"],["无名指点涂不拉扯，防晒墨镜减少眯眼纹，卸眼妆用专用卸妆液湿敷不揉搓。睡眠与用眼习惯决定下限。","Tap with the ring finger, wear sunglasses to reduce squint lines, and soak off eye makeup with dedicated remover instead of rubbing. Sleep and eye habits set the floor.","약지로 당기지 말고 두드리고, 선글라스로 찡그림 주름을 줄이며, 아이 메이크업은 전용 리무버로 적셔 문지르지 말고 지우세요. 수면과 눈 사용 습관이 하한을 결정합니다.","薬指で引っ張らず叩き、サングラスで眇めジワを減らし、アイメイクは専用リムーバーで湿らせて擦らず落としてください。睡眠と目の使い方が下限を決めます。"]],
["米粒大小足够|按问题选成分|点涂不拉扯","Rice-grain amount suffices|Pick ingredients by concern|Tap, don't drag","쌀알 크기면 충분|고민별 성분 선택|당기지 말고 두드리기","米粒大で十分|悩み別に成分選択|引っ張らず叩く"]),
B("concerns","honey",["唇部护理专题","Lip care guide","립 케어 주제","リップケア特集"],
[["唇部特点","Lip traits","입술 특징","唇の特徴"],["嘴唇没有皮脂腺，水分流失快，干燥起皮、唇纹深多因保湿不足与舔唇习惯。唾液蒸发会带走更多水分，越舔越干。","Lips have no sebaceous glands and lose water fast; dryness, peeling and deep lines stem from insufficient moisture and lip-licking. Saliva evaporation takes more water — licking makes it drier.","입술에는 피지선이 없어 수분 손실이 빠릅니다. 건조, 각질, 깊은 입술 주름은 보습 부족과 입술 핥기 습관 때문입니다. 침이 증발하며 수분을 더 가져가 핥을수록 건조해집니다.","唇には皮脂腺がなく水分喪失が速いです。乾燥・皮むけ・深い唇ジワは保湿不足と唇を舐める習慣が原因で、唾液の蒸発がさらに水分を奪い、舐めるほど乾きます。"]],
[["护理方法","Care routine","케어 방법","ケア方法"],["白天润唇膏随时补，睡前厚涂唇膜；起皮时温水湿敷后轻擦，不要撕皮。户外选带SPF的润唇膏防晒伤脱皮。","Reapply lip balm by day and a thick lip mask before bed. For peeling, warm-compress then wipe gently — never tear skin. Outdoors choose SPF lip balm against sunburn peeling.","낮에는 립밤을 수시로 덧바르고 자기 전 립마스크를 두껍게 바르세요. 각질이 일면 따뜻한 물로 적신 뒤 가볍게 닦고 뜯지 마세요. 야외에서는 SPF 립밤으로 햇볕 각질을 막으세요.","日中はリップバームを随時塗り直し、就寝前にリップマスクを厚く塗ってください。皮むけ時は温湿布後にやさしく拭い、剥がさないでください。屋外ではSPFリップで日焼け皮むけを防いでください。"]],
[["唇炎信号","Cheilitis signals","구순염 신호","口唇炎のサイン"],["持续红肿、瘙痒、裂口不愈可能是唇炎或接触过敏，先停用口红唇釉，就医排查，不要自行涂激素药膏。","Persistent redness, itching or unhealing cracks may be cheilitis or contact allergy: stop lipsticks and tints, see a doctor, and don't self-apply steroid ointments.","지속되는 붉어짐, 가려움, 낫지 않는 갈라짐은 구순염이나 접촉 알레르기일 수 있습니다. 립스틱과 틴트를 중단하고 병원에서 확인하며 스테로이드 연고를 자가 사용하지 마세요.","持続する赤み、かゆみ、治らないひび割れは口唇炎や接触アレルギーの可能性があります。口紅やティントを止めて受診し、ステロイド軟膏を自己使用しないでください。"]],
["越舔越干|睡前厚涂唇膜|裂口不愈就医","Licking makes lips drier|Thick lip mask before bed|See a doctor for unhealing cracks","핥을수록 건조|자기 전 립마스크 두껍게|낫지 않는 갈라짐은 병원","舐めるほど乾く|就寝前にリップマスク厚く|治らないひび割れは受診"]),
B("concerns","niacinamide",["油皮与混合皮护理专题","Oily and combination skin guide","지성·복합성 피부 주제","脂性・混合肌特集"],
[["核心思路","Core approach","핵심 접근","核心の考え方"],["油皮控油不等于去油：温和清洁、清爽保湿、调节油脂、防晒不油腻。过度清洁与吸油会刺激代偿出油，越洗越油。","Oil control isn't stripping: gentle cleansing, light hydration, sebum regulation and non-greasy sunscreen. Over-cleansing and blotting trigger compensatory oil — the more you wash, the oilier it gets.","지성 피부 피지 조절은 기름 제거가 아닙니다. 순한 세정, 가벼운 보습, 피지 조절, 끈적이지 않는 선케어가 핵심이며 과한 세안과 기름 제거는 보상 분비를 자극해 씻을수록 기름집니다.","脂性肌の皮脂調整は油を取ることではありません。やさしい洗顔、軽い保湿、皮脂調整、べたつかない日焼け止めが核で、洗いすぎやあぶらとりは代償分泌を招き、洗うほど脂っぽくなります。"]],
[["成分与质地","Ingredients and textures","성분과 제형","成分と質感"],["烟酰胺、水杨酸、锌类成分调节油脂；选凝胶、乳液质地，避开厚重面霜与致痘油脂。混合皮分区护理：T区控油、两颊保湿。","Niacinamide, salicylic acid and zinc regulate sebum; choose gels and lotions, avoid heavy creams and comedogenic oils. Combination skin: zone care — T-zone oil control, cheeks hydration.","나이아신아마이드, 살리실산, 아연 성분이 피지를 조절합니다. 젤·로션 제형을 고르고 무거운 크림과 여드름 유발 오일을 피하세요. 복합성은 부위별로 T존 피지 조절, 볼 보습을 하세요.","ナイアシンアミド、サリチル酸、亜鉛成分が皮脂を調整します。ジェル・乳液質感を選び、重いクリームとコメドジェニックなオイルを避けてください。混合肌は部位別にTゾーン皮脂調整、頬保湿を。"]],
[["妆容配合","Makeup pairing","메이크업 병행","メイクとの併用"],["控油妆前加散粉定妆，补妆先吸油后补粉；防晒选摇摇乐或凝胶型，减少与底妆搓泥。","Oil-control primer plus powder setting; blot before touch-up powder. Shake-type or gel sunscreens reduce pilling with base makeup.","피지 조절 프라이머와 파우더 고정, 수정 시 기름 제거 후 파우더를 바르세요. 흔들어 쓰는 타입이나 젤형 선크림은 베이스 메이크업과의 밀림을 줄입니다.","皮脂調整プライマーとパウダー仕上げ、直しは皮脂を取ってから粉を。振るタイプやジェル型日焼け止めはベースメイクとのモロモロを減らします。"]],
["控油不等于去油|分区护理混合皮|补妆先吸油","Regulate, don't strip|Zone care for combination skin|Blot before touch-ups","조절이지 제거 아님|복합성은 부위별 케어|수정 전 기름 제거","調整であって除去ではない|混合肌は部位別ケア|直す前に皮脂を取る"]));
ARTICLES.push(
B("basics",null,["洁面选择与洗脸方法","Choosing cleansers and washing correctly","클렌저 선택과 세안법","洗顔料の選び方と洗い方"],
[["按肤质选洁面","Choose by skin type","피부 타입별 클렌저","肌タイプ別洗顔料"],["干敏肌选氨基酸表活、洗后不紧绷的温和洁面；油皮可选含水杨酸或皂基复配，但洗后紧绷脱皮说明过强。晨间干敏肌可只用清水。","Dry/sensitive skin: amino-acid surfactant cleansers with no tightness after. Oily skin may use salicylic or soap-blend cleansers, but tightness and peeling mean too strong. Dry/sensitive skin can rinse with water only in the morning.","건성·민감성 피부는 아미노산 계면활성제의 순한 클렌저로 세안 후 당기지 않는 것을, 지성 피부는 살리실산이나 비누 배합도 가능하지만 당김과 각질이 있으면 너무 강한 것입니다. 건성·민감성은 아침에 물만으로도 됩니다.","乾燥・敏感肌はアミノ酸系界面活性剤で洗顔後つっぱらないやさしい洗顔料を、脂性肌はサリチル酸や石鹸配合も可ですが、つっぱりや皮むけは強すぎるサインです。乾燥・敏感肌は朝は水だけでも構いません。"]],
[["洗脸方法","Washing technique","세안 방법","洗い方"],["温水打湿，洁面起泡后指腹轻揉30–60秒，T区可稍久，两颊带过即可；冲净后按压擦干，不要用毛巾摩擦。","Wet with lukewarm water, lather and massage with fingertips 30–60 seconds — longer on the T-zone, brief on cheeks. Rinse and pat dry; don't rub with a towel.","미지근한 물로 적시고 거품을 내어 손가락 끝으로 30–60초 가볍게 마사지하세요. T존은 조금 길게, 볼은 스치듯 하세요. 헹군 뒤 눌러 닦고 수건으로 문지르지 마세요.","ぬるま湯で濡らし、泡立てて指の腹で30–60秒やさしくマッサージしてください。Tゾーンは少し長く、頬は軽く。すすいで押さえて拭き、タオルで擦らないでください。"]],
[["误区","Myths","오해","誤解"],["洗脸仪、磨砂洁面天天用会伤屏障；冷热水交替不能缩毛孔；洗得越勤出油越多。一天两次足够。","Cleansing devices and scrub cleansers daily harm the barrier; alternating hot/cold water can't shrink pores; washing more makes more oil. Twice daily suffices.","클렌징 기기와 스크럽 클렌저를 매일 쓰면 장벽이 상하고, 냉온수 번갈아 세안은 모공을 줄이지 못하며, 자주 씻을수록 기름이 많아집니다. 하루 두 번이면 충분합니다.","洗顔器やスクラブ洗顔の毎日使用はバリアを傷め、冷温交互洗顔は毛穴を縮められず、洗うほど皮脂が増えます。1日2回で十分です。"]],
["洗后不紧绷为准|轻揉30–60秒|一天两次足够","No tightness after washing|Massage 30–60 seconds|Twice daily is enough","세안 후 당기지 않는 기준|30–60초 가볍게 마사지|하루 두 번 충분","洗顔後つっぱらない基準|30–60秒やさしく|1日2回で十分"]),
B("basics","ha",["面膜使用指南","Sheet mask guide","마스크팩 사용 가이드","シートマスクの使い方"],
[["面膜的作用边界","What masks can and can't do","마스크팩의 작용 범위","マスクの作用範囲"],["贴片面膜主要即时补水、舒缓、提亮外观，效果短暂；不能替代精华面霜的长期功效，更不能天天敷。","Sheet masks mainly give instant hydration, soothing and brighter appearance, briefly. They can't replace long-term serum/cream benefits and shouldn't be used daily.","시트 마스크는 주로 즉각 보습, 진정, 톤업 외관을 짧게 제공합니다. 세럼·크림의 장기 효능을 대체할 수 없고 매일 사용해서도 안 됩니다.","シートマスクは主に即時保湿、鎮静、トーンアップの見た目を短く与えます。美容液・クリームの長期効能の代わりにはならず、毎日使うべきではありません。"]],
[["正确用法","Correct use","올바른 사용법","正しい使い方"],["洁面后敷10–15分钟，取下轻拍吸收后涂面霜锁水；每周2–3次。敷到面膜纸干透反而倒吸水分，敷完不洗脸黏腻可轻拍或清水带过。","Apply 10–15 minutes after cleansing, pat in residue and seal with cream; 2–3 times weekly. Letting the sheet dry out draws water back. If sticky afterwards, pat or rinse lightly.","세안 후 10–15분 붙이고 떼어낸 뒤 가볍게 두드려 흡수시키고 크림으로 가두세요. 주 2–3회 사용합니다. 마스크가 마를 때까지 두면 오히려 수분을 빼앗고, 끈적이면 가볍게 두드리거나 물로 스치세요.","洗顔後10–15分貼り、剥がして軽く叩いて吸収させクリームで密封してください。週2–3回。シートが乾くまで置くと水分を逆に奪い、ベタつく場合は軽く叩くか水で軽く流してください。"]],
[["选购与禁忌","Choosing and cautions","구매와 주의점","選び方と注意"],["敏感肌选成分简单、无香精酒精的修护面膜；功效面膜（酸类、美白）频率更低。面膜后刺痛泛红立即停用，不要忍。","Sensitive skin: simple repair masks without fragrance/alcohol. Active masks (acid, brightening) less often. Stop immediately if stinging or redness follows — don't endure it.","민감성 피부는 성분이 단순하고 향료·알코올 없는 회복 마스크를 고르고, 기능성 마스크(산, 미백)는 빈도를 더 낮추세요. 마스크 후 따가움과 붉어짐이 있으면 참지 말고 즉시 중단하세요.","敏感肌は成分がシンプルで香料・アルコールなしの修復マスクを、機能性マスク（酸・美白）は頻度をさらに下げてください。マスク後にヒリヒリや赤みが出たら我慢せず直ちに中止を。"]],
["即时补水不替代精华|敷10–15分钟|每周2–3次","Instant hydration, not a serum replacement|10–15 minutes|2–3 times weekly","즉각 보습, 세럼 대체 불가|10–15분 사용|주 2–3회","即時保湿、美容液の代わりではない|10–15分|週2–3回"]),
B("basics",null,["精华选择与成分叠加","Choosing serums and layering actives","세럼 선택과 성분 겹치기","美容液の選び方と成分の重ね方"],
[["先定一个主诉求","Pick one main concern","주요 고민 하나 정하기","主な悩みを1つ決める"],["提亮、抗老、祛痘、修护一次主攻一个，精华1–2支足够。诉求全上、层层叠加只会刺激屏障，效果反而打折。","Target one of brightening, anti-ageing, acne or repair at a time; 1–2 serums suffice. Chasing everything with layers only irritates the barrier and dilutes results.","톤업, 안티에이징, 트러블, 회복 중 하나를 주력으로 하고 세럼 1–2개면 충분합니다. 모든 고민을 겹겹이 쌓으면 장벽만 자극하고 효과는 떨어집니다.","トーンアップ、エイジングケア、ニキビ、修復のうち1つを主軸にし、美容液1–2本で十分です。全ての悩みを重ねるとバリアを刺激するだけで効果も落ちます。"]],
[["叠加原则","Layering rules","겹치기 원칙","重ね方の原則"],["水性精华在前、油性在后；强功效（视黄醇、酸、高浓度维C）同层只用一种，其余分早晚。修护成分（泛醇、积雪草）可作打底缓冲。","Watery serums first, oily later. Only one strong active (retinol, acids, high vitamin C) per layer; split others morning/evening. Repair ingredients (panthenol, centella) can buffer underneath.","수분 세럼 먼저, 오일 세럼 나중입니다. 강한 기능성(레티놀, 산, 고농도 비타민C)은 같은 층에 하나만 쓰고 나머지는 아침저녁 나누세요. 회복 성분(판테놀, 병풀)은 바탕 완충으로 쓸 수 있습니다.","水性美容液が先、油性が後。強い機能性（レチノール、酸、高濃度ビタミンC）は同じ層に1つだけ、他は朝夜に分けてください。修復成分（パンテノール、ツボクサ）は下地の緩衝に使えます。"]],
[["观察周期","Observation period","관찰 주기","観察期間"],["新精华连用4周再判断，期间不换其他产品；出现持续刺痛、爆痘、泛红先停用排查，不要硬扛耐受。","Judge a new serum after 4 weeks without changing other products. Persistent stinging, breakouts or redness mean stop and troubleshoot — don't force tolerance.","새 세럼은 다른 제품을 바꾸지 않고 4주 사용한 뒤 판단하세요. 지속되는 따가움, 트러블 폭발, 붉어짐이 있으면 중단하고 원인을 확인하세요. 억지로 적응하지 마세요.","新しい美容液は他を変えず4週間使って判断してください。持続するヒリヒリ、ニキビ悪化、赤みが出たら中止して原因を確認し、無理に慣らさないでください。"]],
["一次主攻一个诉求|强功效同层一种|连用4周再判断","One concern at a time|One strong active per layer|Judge after 4 weeks","한 번에 고민 하나|강한 기능성은 층당 하나|4주 사용 후 판단","悩みは一度に1つ|強い機能性は層に1つ|4週間使って判断"]),
B("sun","spf",["防晒补涂、卸除与妆后防晒","Reapplying and removing sunscreen, sunscreen over makeup","선크림 덧바르기·지우기와 메이크업 후 선케어","日焼け止めの塗り直し・落とし方とメイク後の対策"],
[["补涂方法","Reapplication","덧바르기 방법","塗り直し方"],["户外每2小时补涂，出汗游泳后立即补。妆后补涂可用防晒喷雾（避开吸入、距离足够）或气垫防晒轻拍，效果不如素颜涂抹，遮挡更可靠。","Reapply every 2 hours outdoors and immediately after sweating/swimming. Over makeup, sprays (avoid inhaling, keep distance) or cushion sunscreen patting help but underperform bare-skin application; shade is more reliable.","야외에서는 2시간마다, 땀·수영 후 즉시 덧바르세요. 메이크업 후에는 선스프레이(흡입 피하고 거리 유지)나 쿠션 선크림 두드리기가 도움이 되지만 맨얼굴 도포보다 효과가 낮아 차단이 더 확실합니다.","屋外では2時間ごと、汗・水泳後はすぐ塗り直してください。メイク後はスプレー（吸入回避・距離確保）やクッション日焼け止めの叩き込みが役立ちますが素肌塗布より効果は低く、遮蔽がより確実です。"]],
[["卸除原则","Removal rules","지우기 원칙","落とし方の原則"],["普通防晒洁面可洗净，防水防晒与带妆需卸妆产品。判断标准：洗后无膜感、不假滑。过度卸妆伤屏障，不足则闷痘。","Regular sunscreen washes off with cleanser; waterproof sunscreen and makeup need remover. Judge by no film or slippery residue after washing. Over-removing harms the barrier; under-removing clogs pores.","일반 선크림은 클렌저로 지워지고 워터프루프 선크림과 메이크업은 리무버가 필요합니다. 세안 후 막감이나 미끄러움이 없는지로 판단하세요. 과한 클렌징은 장벽을 상하게 하고 부족하면 모공이 막힙니다.","通常の日焼け止めは洗顔で落ち、ウォータープルーフやメイクはクレンジングが必要です。洗顔後に膜感やぬるつきがないかで判断してください。落としすぎはバリアを傷め、不足は毛穴を塞ぎます。"]],
[["儿童与敏感肌","Children and sensitive skin","어린이와 민감성 피부","子供と敏感肌"],["儿童优先遮挡（帽子、衣物、阴凉），再用儿童专用物理防晒；敏感肌选无酒精香精的物理防晒，耳后测试。","For children, shade first (hats, clothing, shadow), then kids' mineral sunscreen. Sensitive skin: alcohol/fragrance-free mineral sunscreen, patch-tested behind the ear.","어린이는 그늘·모자·옷 차단을 우선하고 어린이 전용 무기자차 선크림을 쓰세요. 민감성 피부는 알코올·향료 없는 무기자차를 귀 뒤 테스트 후 사용하세요.","子供は日陰・帽子・衣服の遮蔽を優先し、子供専用ノンケミカル日焼け止めを。敏感肌はアルコール・香料フリーのノンケミカルを耳の後ろテスト後に。"]],
["户外2小时补涂|防水防晒需卸妆|儿童先遮挡","Reapply every 2 hours outdoors|Waterproof needs remover|Shade first for children","야외 2시간마다 덧바르기|워터프루프는 리무버 필요|어린이는 차단 먼저","屋外2時間ごとに塗り直し|ウォータープルーフはクレンジング|子供は遮蔽優先"]),
B("sun","panthenol",["晒后修复指南","After-sun repair guide","햇볕 후 회복 가이드","日焼け後修復ガイド"],
[["先降温保湿","Cool and hydrate first","먼저 진정·보습","まず冷却・保湿"],["晒后泛红发热先冷敷或凉水冲洗降温，再涂泛醇、积雪草、芦荟等舒缓保湿；不要立即刷酸、美白或去角质。","For red, hot after-sun skin, cool with cold compresses or cool water, then apply panthenol, centella or aloe soothing moisture. Don't immediately use acids, brightening or exfoliation.","햇볕 후 붉고 뜨거우면 냉찜질이나 찬물로 식힌 뒤 판테놀, 병풀, 알로에 등 진정 보습을 바르세요. 즉시 산, 미백, 각질 제거를 하지 마세요.","日焼け後の赤み・熱感は冷湿布や冷水で冷まし、パンテノール・ツボクサ・アロエなど鎮静保湿を塗ってください。直ちに酸・美白・角質ケアをしないでください。"]],
[["脱皮期护理","Peeling phase care","각질기 관리","皮むけ期のケア"],["晒后脱皮不要撕扯，厚涂保湿面霜，严格防晒避免色沉；新皮肤脆弱，功效产品停1–2周。","Don't tear peeling skin; apply thick moisturising cream and strict sunscreen to prevent pigmentation. New skin is fragile — pause actives 1–2 weeks.","햇볕 후 각질은 뜯지 말고 보습 크림을 두껍게 바르며 철저히 선케어해 색소침착을 막으세요. 새 피부는 약하므로 기능성 제품은 1–2주 중단하세요.","日焼け後の皮むけは剥がさず、保湿クリームを厚く塗り徹底した日焼け止めで色素沈着を防いでください。新しい肌は弱いため機能性製品は1–2週間止めてください。"]],
[["就医信号","Medical warning signs","병원 신호","受診サイン"],["大面积水泡、剧痛、发热头晕是重度晒伤或中暑信号，立即就医；儿童晒伤更要及时处理。","Widespread blisters, severe pain, fever or dizziness signal severe sunburn or heatstroke — seek medical care immediately, especially for children.","넓은 물집, 심한 통증, 발열·어지러움은 중증 햇볕 화상이나 열사병 신호이니 즉시 병원에 가세요. 어린이 햇볕 화상은 더 신속히 처리하세요.","広範囲の水ぶくれ、激痛、発熱・めまいは重度日焼けや熱中症のサインで、直ちに受診してください。子供の日焼けはより迅速に対処を。"]],
["先降温后舒缓保湿|脱皮不撕扯|水泡发热就医","Cool first, then soothe|Don't tear peeling skin|Blisters/fever: see a doctor","먼저 식히고 진정 보습|각질 뜯지 않기|물집·발열은 병원","まず冷まして鎮静保湿|皮むけを剥がさない|水ぶくれ・発熱は受診"]),
B("makeup",null,["眉妆技巧","Brow makeup techniques","눈썹 메이크업 테크닉","眉メイクのテクニック"],
[["眉形原则","Brow shape principles","눈썹 모양 원칙","眉形の原則"],["眉头对齐鼻翼、眉峰在眼球外侧上方、眉尾不低于眉头。先修杂毛定轮廓，再填充，不要一开始就画粗框。","Brow head aligns with the nostril, arch above the outer iris, tail no lower than the head. Trim stray hairs to define shape first, then fill — don't draw a thick outline first.","눈썹 앞머리는 콧방울, 산은 눈동자 바깥쪽 위, 꼬리는 앞머리보다 낮지 않게 하세요. 먼저 잔털을 정리해 윤곽을 잡고 채우세요. 처음부터 굵은 테두리를 그리지 마세요.","眉頭は小鼻、眉山は黒目の外側上、眉尻は眉頭より低くしないでください。まず余分な毛を整えて輪郭を決め、次に埋めてください。最初から太い枠を描かないでください。"]],
[["填充手法","Filling technique","채우기 방법","埋め方"],["眉笔一根根补空缺、眉粉大面积柔和、染眉膏统一颜色。颜色比发色浅一号更自然，眉头最淡、眉尾最深。","Pencils fill gaps hair by hair, powders soften large areas, brow mascara unifies colour. One shade lighter than hair looks natural; lightest at the head, deepest at the tail.","브로우 펜슬은 한 올씩 빈틈을, 파우더는 넓은 면을 부드럽게, 브로우 마스카라는 색을 통일합니다. 머리색보다 한 톤 밝으면 자연스럽고 앞머리 가장 연하게, 꼬리 가장 진하게 하세요.","アイブロウペンシルは1本ずつ隙間を、パウダーは広い面を柔らかく、眉マスカラは色を統一します。髪色より1トーン明るいと自然で、眉頭が最も薄く眉尻が最も濃くしてください。"]],
[["持久与卸除","Wear and removal","지속과 제거","持続と落とし方"],["油皮用防水眉笔或眉胶定型；卸妆时用卸妆液湿敷轻擦，逆着眉毛生长方向揉搓易掉毛。","Oily skin: waterproof pencils or brow gel to set. Remove by soaking with remover and wiping gently; rubbing against growth direction sheds brow hairs.","지성 피부는 워터프루프 펜슬이나 브로우 젤로 고정하세요. 지울 때는 리무버로 적셔 가볍게 닦고, 눈썹 결 반대 방향으로 문지르면 털이 빠지기 쉽습니다.","脂性肌はウォータープルーフペンシルや眉ジェルで固定してください。落とす時はリムーバーで湿らせてやさしく拭き、毛流れに逆らって擦ると抜けやすくなります。"]],
["眉头淡眉尾深|颜色浅发色一号|卸妆湿敷轻擦","Light head, deep tail|One shade lighter than hair|Soak and wipe gently to remove","앞머리 연하게 꼬리 진하게|머리색보다 한 톤 밝게|적셔 가볍게 닦아 제거","眉頭薄く眉尻濃く|髪色より1トーン明るく|湿らせてやさしく拭く"]),
B("makeup",null,["腮红、高光与修容","Blush, highlighter and contour","블러셔·하이라이터·컨투어","チーク・ハイライト・シェーディング"],
[["腮红位置","Blush placement","블러셔 위치","チークの位置"],["微笑时苹果肌最高点轻扫，向太阳穴晕开显气色；长脸横向扫缩短脸型，圆脸斜向上扫拉长轮廓。少量多次，避免猴屁股。","Sweep lightly on the highest apple-cheek point when smiling, blending toward temples for vitality. Long faces: horizontal sweep; round faces: diagonal upward. Thin layers avoid clown cheeks.","웃을 때 볼 가장 높은 곳에 가볍게 쓸어 관자놀이 쪽으로 블렌딩하면 생기가 돕니다. 긴 얼굴은 가로로, 둥근 얼굴은 대각선 위로 쓸어 윤곽을 조정하세요. 얇게 여러 번 발라 과하지 않게 하세요.","笑った時の頬の最も高い点に軽く掃き、こめかみへぼかすと血色が出ます。面長は横に、丸顔は斜め上に掃いて輪郭を調整してください。薄く重ねて濃くしすぎないでください。"]],
[["高光修容","Highlight and contour","하이라이터와 컨투어","ハイライトとシェーディング"],["高光打鼻梁、眉骨、颧骨上方提亮；修容扫下颌线、鼻翼两侧收窄。颜色选灰棕调，橙棕调易显脏。","Highlight the nose bridge, brow bone and upper cheekbones; contour the jawline and nose sides to narrow. Choose grey-brown tones; orange-brown looks muddy.","하이라이터는 콧대, 눈썹뼈, 광대 위에, 컨투어는 턱선과 콧방울 양옆에 쓸어 좁혀 보이게 하세요. 색은 회갈색 계열을 고르고 주황갈색은 탁해 보이기 쉽습니다.","ハイライトは鼻筋、眉骨、頬骨の上に、シェーディングは顎ラインと小鼻の両側に掃いて狭く見せてください。色はグレーブラウン系を選び、オレンジブラウンはくすみやすいです。"]],
[["质地选择","Texture choice","제형 선택","質感の選び方"],["干皮用膏状腮红服帖，油皮用粉状持久；先膏后粉叠加更显色持久，但下手要轻。","Cream blush adheres on dry skin, powder lasts on oily skin. Cream then powder layers for colour and wear — keep a light hand.","건성 피부는 크림 블러셔가 밀착되고 지성 피부는 파우더가 지속됩니다. 크림 후 파우더를 겹치면 발색과 지속이 좋아지지만 손을 가볍게 하세요.","乾燥肌はクリームチークが密着し、脂性肌はパウダーが持続します。クリームの後にパウダーを重ねると発色と持続が良くなりますが、手は軽くしてください。"]],
["苹果肌轻扫晕开|修容选灰棕调|少量多次","Sweep apple cheeks, blend out|Grey-brown contour|Thin layers","볼에 가볍게 쓸어 블렌딩|컨투어는 회갈색|얇게 여러 번","頬に軽く掃いてぼかす|シェーディングはグレーブラウン|薄く重ねる"]),
B("makeup",null,["卸妆方法与产品选择","Makeup removal: methods and products","메이크업 제거 방법과 제품 선택","クレンジングの方法と製品選び"],
[["按妆容选卸妆","Choose by makeup level","메이크업 정도별 선택","メイクの濃さで選ぶ"],["淡妆防晒用卸妆水或洁面；浓妆、防水彩妆用卸妆油或卸妆膏溶解更彻底。眼唇用专用卸妆液湿敷，不揉搓。","Light makeup/sunscreen: micellar water or cleanser. Heavy or waterproof makeup: cleansing oil or balm dissolves more thoroughly. Eyes/lips: dedicated remover soaked on, no rubbing.","연한 메이크업·선크림은 클렌징워터나 클렌저, 진한·워터프루프 메이크업은 클렌징 오일이나 밤이 더 철저히 녹입니다. 눈·입술은 전용 리무버로 적셔 문지르지 마세요.","薄いメイク・日焼け止めはクレンジングウォーターや洗顔、濃い・ウォータープルーフメイクはクレンジングオイルやバームがより徹底的に溶かします。目・唇は専用リムーバーで湿らせて擦らないでください。"]],
[["卸妆油用法","Cleansing oil technique","클렌징 오일 사용법","クレンジングオイルの使い方"],["干手干脸按摩溶解1分钟，加水乳化变白后再冲净；乳化不彻底是闷痘常见原因。卸妆后是否再洁面看产品说明与肤感。","Massage on dry hands/face for 1 minute, emulsify with water until milky, then rinse. Incomplete emulsification commonly causes breakouts. Whether to cleanse after depends on product directions and skin feel.","마른 손·얼굴에 1분 마사지해 녹이고 물을 더해 우윳빛으로 유화한 뒤 헹구세요. 유화가 불완전하면 트러블의 흔한 원인입니다. 이후 세안 여부는 제품 설명과 피부 감각을 보세요.","乾いた手・顔で1分マッサージして溶かし、水を加えて乳化し白くなってからすすいでください。乳化不足はニキビのよくある原因です。その後の洗顔は製品説明と肌感で判断を。"]],
[["避坑","Pitfalls","피해야 할 것","避けるべきこと"],["卸妆棉大力摩擦、一天卸多次、卸妆后紧绷脱皮都伤屏障。敏感肌减少化妆频率，比换卸妆产品更有效。","Hard rubbing with cotton, removing multiple times daily, or tightness/peeling after all harm the barrier. Sensitive skin benefits more from less frequent makeup than new removers.","화장솜으로 세게 문지르기, 하루 여러 번 지우기, 제거 후 당김·각질은 모두 장벽을 상하게 합니다. 민감성 피부는 리무버 교체보다 메이크업 빈도를 줄이는 것이 더 효과적입니다.","コットンで強く擦る、1日に何度も落とす、落とした後のつっぱり・皮むけは全てバリアを傷めます。敏感肌はリムーバー変更よりメイク頻度を減らす方が効果的です。"]],
["浓妆用油膏溶解|乳化彻底再冲净|不摩擦不紧绷","Oil/balm for heavy makeup|Emulsify fully before rinsing|No rubbing, no tightness","진한 메이크업은 오일·밤|완전히 유화 후 헹구기|문지르지 않고 당기지 않게","濃いメイクはオイル・バーム|完全に乳化してからすすぐ|擦らずつっぱらない"]),
B("bodyhair",null,["头皮护理与头屑","Scalp care and dandruff","두피 케어와 비듬","頭皮ケアとフケ"],
[["头屑成因","Causes of dandruff","비듬 원인","フケの原因"],["头屑多与马拉色菌、皮脂分泌、屏障干燥有关，分油性大片与干性细小两类。偶发头屑调整洗发即可，持续瘙痒红斑需就医。","Dandruff relates to Malassezia, sebum and dry barrier, in oily large-flake and dry fine types. Occasional flakes need shampoo adjustment; persistent itch and redness need a doctor.","비듬은 말라세지아, 피지 분비, 장벽 건조와 관련되며 지성 큰 조각과 건성 작은 조각으로 나뉩니다. 가끔 생기는 비듬은 샴푸 조정으로 되지만 지속 가려움과 붉은 반점은 병원이 필요합니다.","フケはマラセチア、皮脂分泌、バリア乾燥と関係し、脂性の大きな片と乾燥の細かい片に分かれます。時々のフケはシャンプー調整で済みますが、持続するかゆみと赤斑は受診が必要です。"]],
[["护理方法","Care routine","케어 방법","ケア方法"],["油性头屑用含酮康唑、二硫化硒或水杨酸的去屑洗发水，每周2–3次、泡沫停留3–5分钟；干性头屑减少洗发频率、用温和保湿洗发水。","Oily dandruff: anti-dandruff shampoo with ketoconazole, selenium sulfide or salicylic acid, 2–3 times weekly, foam left 3–5 minutes. Dry dandruff: wash less often with gentle moisturising shampoo.","지성 비듬은 케토코나졸, 셀레늄 설파이드, 살리실산 함유 비듬 샴푸를 주 2–3회, 거품을 3–5분 두세요. 건성 비듬은 세정 빈도를 줄이고 순한 보습 샴푸를 쓰세요.","脂性フケはケトコナゾール、硫化セレン、サリチル酸入りのフケ用シャンプーを週2–3回、泡を3–5分置いてください。乾燥フケは洗髪頻度を減らし、やさしい保湿シャンプーを。"]],
[["日常习惯","Daily habits","일상 습관","日常習慣"],["指腹按摩头皮不用指甲抓，吹风温度适中，枕套定期换洗。头皮精华、发膜不能替代药物治疗脂溢性皮炎。","Massage scalp with fingertips, not nails; moderate dryer heat; wash pillowcases regularly. Scalp serums and hair masks can't replace medical treatment for seborrheic dermatitis.","손가락 끝으로 두피를 마사지하고 손톱으로 긁지 마세요. 드라이어 온도는 적당히, 베갯잇은 정기적으로 세탁하세요. 두피 세럼과 헤어 마스크는 지루성 피부염 약물 치료를 대체할 수 없습니다.","指の腹で頭皮をマッサージし爪で掻かず、ドライヤーは適温に、枕カバーは定期的に洗ってください。頭皮美容液やヘアマスクは脂漏性皮膚炎の薬物治療の代わりにはなりません。"]],
["分油性干性头屑|去屑洗发停留3–5分钟|持续瘙痒就医","Oily vs dry dandruff|Leave anti-dandruff foam 3–5 minutes|Persistent itch: see a doctor","지성·건성 비듬 구분|비듬 샴푸 거품 3–5분|지속 가려움은 병원","脂性・乾燥フケを区別|フケ用泡を3–5分置く|持続するかゆみは受診"]),
B("bodyhair",null,["脱毛方法比较与护理","Hair removal methods and aftercare","제모 방법 비교와 관리","脱毛方法の比較とアフターケア"],
[["方法比较","Method comparison","방법 비교","方法の比較"],["剃毛方便但维持短、易倒生；脱毛膏无痛但可能刺激；蜜蜡维持久但疼痛；激光脱毛需多次疗程、效果持久，必须在正规机构操作。","Shaving is convenient but short-lived with ingrown risk; depilatory creams are painless but may irritate; waxing lasts longer but hurts; laser needs multiple sessions with lasting results at legitimate facilities.","면도는 편리하지만 유지가 짧고 인그로운 위험이 있으며, 제모 크림은 아프지 않지만 자극이 있을 수 있고, 왁싱은 오래가지만 아픕니다. 레이저 제모는 여러 회차가 필요하고 효과가 오래가며 정규 기관에서 해야 합니다.","剃毛は便利ですが持続が短く埋没毛リスクがあり、除毛クリームは痛くないが刺激の可能性があり、ワックスは長持ちするが痛いです。レーザー脱毛は複数回必要で効果が長く、正規機関で行うべきです。"]],
[["脱毛后护理","Aftercare","제모 후 관리","アフターケア"],["脱毛后保湿舒缓、24小时内避热水浴与功效产品、防晒防色沉；倒生毛不要硬挑，红肿疼痛就医。","Moisturise and soothe after, avoid hot baths and actives for 24 hours, use sunscreen against pigmentation. Don't force ingrown hairs; see a doctor for swelling or pain.","제모 후 보습·진정하고 24시간 내 뜨거운 목욕과 기능성 제품을 피하며 선케어로 색소침착을 막으세요. 인그로운 헤어를 억지로 뽑지 말고 붓기·통증이 있으면 병원에 가세요.","脱毛後は保湿・鎮静し、24時間以内は熱い風呂と機能性製品を避け、日焼け止めで色素沈着を防いでください。埋没毛を無理に抜かず、腫れ・痛みは受診を。"]],
[["禁忌人群","Who should avoid","금지 대상","避けるべき人"],["皮肤破损、湿疹、晒伤期不要脱毛；孕期激光脱毛不建议；儿童不推荐任何脱毛产品。","Don't remove hair over broken skin, eczema or sunburn. Laser hair removal is not advised in pregnancy; no hair-removal products for children.","피부 상처, 습진, 햇볕 화상 시기에는 제모하지 마세요. 임신 중 레이저 제모는 권장하지 않으며 어린이에게 어떤 제모 제품도 추천하지 않습니다.","皮膚の傷、湿疹、日焼け期は脱毛しないでください。妊娠中のレーザー脱毛は勧められず、子供に脱毛製品は推奨しません。"]],
["按维持与疼痛选方法|脱毛后保湿防晒|破损湿疹期禁止","Choose by duration vs pain|Moisturise and sunscreen after|Never over broken/eczema skin","유지와 통증으로 방법 선택|제모 후 보습·선케어|상처·습진 시기 금지","持続と痛みで方法選択|脱毛後は保湿・日焼け止め|傷・湿疹期は禁止"]));
ARTICLES.push(
B("people",null,["青少年护肤指南","Teen skincare guide","청소년 스킨케어 가이드","思春期スキンケアガイド"],
[["青春期特点","Puberty skin traits","사춘기 피부 특징","思春期の肌の特徴"],["激素变化使皮脂分泌旺盛，额头鼻子闭口痘痘多发。护理以温和清洁、清爽保湿、防晒为主，不要用成人强功效与美白产品。","Hormonal changes boost sebum, causing forehead/nose congestion and acne. Keep to gentle cleansing, light hydration and sunscreen; avoid adult strong actives and brightening products.","호르몬 변화로 피지 분비가 늘어 이마·코 좁쌀과 여드름이 많습니다. 순한 세정, 가벼운 보습, 선케어 위주로 하고 성인 강한 기능성과 미백 제품은 쓰지 마세요.","ホルモン変化で皮脂分泌が増え、額・鼻の詰まりやニキビが多発します。やさしい洗顔、軽い保湿、日焼け止めを中心にし、大人用強い機能性や美白製品は使わないでください。"]],
[["痘痘处理","Handling acne","여드름 처리","ニキビ対処"],["少量痘痘用水杨酸或壬二酸局部护理，不挤不抠；大面积红肿痘、结节囊肿应就医皮肤科，早期治疗防痘坑。","For few spots, spot-care with salicylic or azelaic acid without squeezing. Widespread inflamed, nodular or cystic acne needs a dermatologist early to prevent scars.","소량 여드름은 살리실산이나 아젤라산으로 국소 관리하고 짜지 마세요. 넓은 붉은 여드름, 결절·낭종은 피부과에서 일찍 치료해 흉터를 막으세요.","少量のニキビはサリチル酸やアゼライン酸で部分ケアし、押し出さないでください。広範囲の炎症・結節・嚢腫ニキビは皮膚科で早期治療し、跡を防いでください。"]],
[["避坑","Pitfalls","피해야 할 것","避けるべきこと"],["不要跟风刷酸、叠加网红功效、过度清洁去油。青少年皮肤恢复力强，简单护理加睡眠饮食规律比贵价产品重要。","Don't follow acid trends, stack viral actives or over-cleanse. Teen skin recovers well; simple care plus sleep and diet regularity beat expensive products.","산 트렌드를 따라 하거나 화제의 기능성을 겹치거나 과하게 세정하지 마세요. 청소년 피부는 회복력이 좋아 단순한 관리와 수면·식사 규칙이 비싼 제품보다 중요합니다.","酸ブームに乗ったり、話題の機能性を重ねたり、洗いすぎたりしないでください。思春期の肌は回復力が高く、シンプルなケアと睡眠・食事の規則が高価な製品より重要です。"]],
["清洁保湿防晒为主|红肿结节痘就医|不跟风刷酸","Cleanse, hydrate, sunscreen|Inflamed/nodular acne: see a doctor|Don't chase acid trends","세정·보습·선케어 위주|붉은 결절 여드름은 병원|산 트렌드 따라 하지 않기","洗顔・保湿・日焼け止め中心|炎症・結節ニキビは受診|酸ブームに乗らない"]),
B("people",null,["孕期与哺乳期护肤细化","Pregnancy and breastfeeding skincare in detail","임신·수유 중 스킨케어 상세","妊娠・授乳中スキンケア詳細"],
[["可用与慎用","Usable vs caution","사용 가능과 주의","使えるものと注意"],["温和保湿（神经酰胺、泛醇、玻尿酸）、物理防晒、温和清洁可放心用；视黄醇类禁用，水杨酸大面积不建议，美白祛痘功效先咨询医生。","Gentle moisturising (ceramides, panthenol, hyaluronic acid), mineral sunscreen and gentle cleansing are reassuring. Retinoids are out, large-area salicylic acid is not advised, and brightening/anti-acne actives need medical advice first.","순한 보습(세라마이드, 판테놀, 히알루론산), 무기자차 선크림, 순한 클렌징은 안심하고 쓸 수 있습니다. 레티노이드는 금지, 넓은 부위 살리실산은 권장하지 않으며 미백·트러블 기능성은 의사와 먼저 상담하세요.","やさしい保湿（セラミド、パンテノール、ヒアルロン酸）、ノンケミカル日焼け止め、やさしい洗顔は安心して使えます。レチノイドは禁止、広範囲サリチル酸は勧められず、美白・ニキビ機能性は先に医師へ相談を。"]],
[["妊娠纹与色沉","Stretch marks and pigmentation","임신선과 색소침착","妊娠線と色素沈着"],["妊娠纹与体质、体重增长速度有关，保湿按摩改善干燥瘙痒，不能保证预防；黄褐斑孕期常见，防晒最重要，产后多会淡化。","Stretch marks relate to constitution and weight-gain speed; moisturising massage eases dryness/itch but can't guarantee prevention. Melasma is common in pregnancy — sunscreen matters most and it often fades postpartum.","임신선은 체질과 체중 증가 속도와 관련되며 보습 마사지는 건조·가려움을 완화하지만 예방을 보장하지 않습니다. 기미는 임신 중 흔하며 선케어가 가장 중요하고 출산 후 대개 옅어집니다.","妊娠線は体質と体重増加速度と関係し、保湿マッサージは乾燥・かゆみを和らげますが予防は保証されません。肝斑は妊娠中によくあり、日焼け止めが最も重要で産後に薄くなることが多いです。"]],
[["哺乳期注意","Breastfeeding notes","수유 중 주의","授乳中の注意"],["哺乳期护肤原则与孕期相近；胸部涂抹产品喂奶前擦净，避免婴儿接触。任何口服美容产品哺乳期先咨询医生。","Breastfeeding skincare follows similar rules to pregnancy; wipe chest products off before feeding so the baby doesn't contact them. Check any oral beauty products with a doctor first.","수유 중 스킨케어 원칙은 임신 중과 비슷하며, 가슴에 바른 제품은 수유 전 닦아 아기가 접촉하지 않게 하세요. 경구 뷰티 제품은 수유 중 의사와 먼저 상담하세요.","授乳中スキンケアの原則は妊娠中と近く、胸に塗った製品は授乳前に拭き取って赤ちゃんが触れないようにしてください。経口美容製品は授乳中、先に医師へ相談を。"]],
["保湿物理防晒放心用|视黄醇禁用|防晒防黄褐斑","Moisture and mineral sunscreen are fine|No retinoids|Sunscreen against melasma","보습·무기자차 안심 사용|레티노이드 금지|선케어로 기미 예방","保湿・ノンケミカルは安心|レチノイド禁止|日焼け止めで肝斑予防"]),
B("myths",null,["误区辟谣二：排毒、缩毛孔与涂抹胶原","Myths 2: detox, pore shrinking, topical collagen","오해 2: 디톡스, 모공 축소, 바르는 콜라겐","誤解2：デトックス、毛穴縮小、塗るコラーゲン"],
[["皮肤排毒是伪概念","Skin detox is a myth","피부 디톡스는 가짜 개념","肌デトックスは誤概念"],["皮肤主要功能是屏障，排毒靠肝肾。所谓排毒面膜、排毒膏多是刺激或染色效果，爆痘不是排毒而是刺激过敏。","Skin's main job is barrier; detox is liver/kidney work. So-called detox masks/creams mostly irritate or stain — breakouts after them are irritation or allergy, not detox.","피부의 주요 기능은 장벽이며 디톡스는 간·신장이 합니다. 이른바 디톡스 마스크·크림은 대개 자극이나 착색 효과이며, 그 후 트러블은 디톡스가 아니라 자극·알레르기입니다.","肌の主な機能はバリアで、デトックスは肝臓・腎臓の仕事です。いわゆるデトックスマスク・クリームは大抵刺激や染色効果で、その後のニキビはデトックスではなく刺激・アレルギーです。"]],
[["毛孔不能开合","Pores can't open or close","모공은 열리고 닫히지 않음","毛穴は開閉しない"],["热水打开毛孔、冷水收缩毛孔没有依据；温度只影响油脂流动与暂时充血。改善毛孔外观靠疏通、控油、防晒。","Hot water opening and cold water closing pores has no basis; temperature only affects sebum flow and temporary flushing. Improve pore appearance by unclogging, oil control and sunscreen.","뜨거운 물이 모공을 열고 찬물이 조인다는 근거는 없으며, 온도는 피지 흐름과 일시적 충혈에만 영향을 줍니다. 모공 외관 개선은 모공 비우기, 피지 조절, 선케어로 하세요.","お湯が毛穴を開き冷水が閉じるという根拠はなく、温度は皮脂の流れと一時的な充血にのみ影響します。毛穴の見た目改善は毛穴ケア、皮脂調整、日焼け止めで。"]],
[["涂抹胶原的边界","Limits of topical collagen","바르는 콜라겐의 한계","塗るコラーゲンの限界"],["胶原蛋白分子大，涂抹主要保湿成膜，不能直接补充真皮胶原；促进自身胶原合成靠视黄醇、玻色因等成分与防晒。","Collagen molecules are large; topically they mainly moisturise and film-form, not replenish dermal collagen. Supporting your own collagen synthesis relies on retinol, Pro-Xylane and sunscreen.","콜라겐 분자는 커서 바르면 주로 보습과 막 형성을 할 뿐 진피 콜라겐을 직접 보충하지 못합니다. 자체 콜라겐 합성 촉진은 레티놀, 프로자일렌, 선케어에 달려 있습니다.","コラーゲン分子は大きく、塗っても主に保湿と被膜形成で真皮コラーゲンを直接補えません。自身のコラーゲン合成促進はレチノール、プロキシレン、日焼け止め次第です。"]],
["皮肤不排毒|毛孔不能开合|涂抹胶原只保湿","Skin doesn't detox|Pores can't open/close|Topical collagen only moisturises","피부는 디톡스하지 않음|모공은 열리고 닫히지 않음|바르는 콜라겐은 보습만","肌はデトックスしない|毛穴は開閉しない|塗るコラーゲンは保湿のみ"]),
B("myths",null,["误区辟谣三：面膜天天敷与酒精成分","Myths 3: daily masks and alcohol in skincare","오해 3: 매일 마스크팩과 알코올 성분","誤解3：毎日マスクとアルコール成分"],
[["面膜天天敷伤屏障","Daily masks harm the barrier","매일 마스크팩은 장벽 손상","毎日マスクはバリアを傷める"],["天天敷面膜使角质过度水合，屏障变脆弱、更易敏感爆痘。每周2–3次足够，敏感期暂停贴片面膜。","Daily sheet masks over-hydrate the stratum corneum, weakening the barrier and inviting sensitivity and breakouts. Two to three times weekly suffices; pause during sensitivity.","매일 마스크팩을 하면 각질이 과수화되어 장벽이 약해지고 민감·트러블이 쉬워집니다. 주 2–3회면 충분하고 민감 시기에는 시트 마스크를 중단하세요.","毎日シートマスクをすると角質が過水和し、バリアが弱まって敏感・ニキビが出やすくなります。週2–3回で十分で、敏感期はシートマスクを止めてください。"]],
[["酒精不是洪水猛兽","Alcohol isn't pure evil","알코올이 무조건 나쁜 것은 아님","アルコールは絶対悪ではない"],["乙醇在配方中作溶剂、促渗、清爽感，油皮耐受好可接受；干敏肌避开高浓度酒精产品。判断看整体配方与个人感受，不一票否决。","Ethanol serves as solvent, penetration enhancer and freshness agent; tolerant oily skin can accept it, while dry/sensitive skin should avoid high-alcohol products. Judge the whole formula and your feel, not a blanket ban.","에탄올은 포뮬러에서 용제, 침투 촉진, 산뜻한 감각을 담당하며 적응 좋은 지성 피부는 받아들일 수 있고 건성·민감성은 고농도 알코올 제품을 피하세요. 전체 포뮬러와 개인 감각으로 판단하고 일괄 거부하지 마세요.","エタノールは処方で溶剤、浸透促進、さっぱり感を担い、耐性のある脂性肌は受け入れられ、乾燥・敏感肌は高濃度アルコール製品を避けてください。処方全体と個人の感覚で判断し、一律に否定しないでください。"]],
[["防腐剂的必要性","Why preservatives are needed","방부제의 필요성","防腐剤の必要性"],["无防腐剂产品开封后易滋生微生物，风险高于正规防腐剂。选正规品牌、看备案，比追求零添加更安全。","Preservative-free products breed microbes after opening, riskier than proper preservatives. Choosing reputable registered brands is safer than chasing zero-additive claims.","방부제 없는 제품은 개봉 후 미생물이 번식하기 쉬워 정규 방부제보다 위험합니다. 정규 브랜드와 등록 확인이 무첨가 추구보다 안전합니다.","防腐剤なし製品は開封後に微生物が繁殖しやすく、正規防腐剤より危険です。正規ブランドと届出確認が無添加追求より安全です。"]],
["面膜每周2–3次|酒精看肤质配方|防腐剂是必需","Masks 2–3 times weekly|Alcohol depends on skin/formula|Preservatives are necessary","마스크 주 2–3회|알코올은 피부·포뮬러 따라|방부제는 필수","マスクは週2–3回|アルコールは肌・処方次第|防腐剤は必要"]),
B("medical",null,["光电医美常识","Light-based aesthetic treatments","광전 의료미용 상식","光・レーザー美容医療の常識"],
[["常见项目","Common treatments","흔한 시술","よくある施術"],["光子嫩肤改善色沉泛红，点阵激光改善痘坑毛孔，射频紧致轮廓，皮秒激光淡斑。都是医疗行为，需医生面诊评估肤质与风险。","IPL targets pigmentation/redness, fractional laser acne scars/pores, radiofrequency firmness, picosecond laser spots. All are medical procedures requiring in-person doctor assessment of skin and risks.","IPL은 색소침착·붉은기, 프락셔널 레이저는 여드름 흉터·모공, 고주파는 탄력, 피코 레이저는 잡티를 개선합니다. 모두 의료 행위라 의사 대면 평가가 필요합니다.","IPLは色素沈着・赤み、フラクショナルレーザーはニキビ跡・毛穴、ラジオ波はハリ、ピコレーザーはシミを改善します。全て医療行為で、医師の対面評価が必要です。"]],
[["术前术后","Before and after","시술 전후","術前・術後"],["术前停用酸类视黄醇、避开暴晒与敏感期；术后严格防晒、修护保湿，结痂不抠。效果多需疗程，不要期待一次换脸。","Before: pause acids/retinol, avoid sunburn and sensitivity flares. After: strict sunscreen, repair moisture, don't pick scabs. Results usually need a course — don't expect one-session transformation.","시술 전 산·레티놀을 중단하고 햇볕 화상과 민감 시기를 피하세요. 시술 후 철저한 선케어와 회복 보습을 하고 딱지를 뜯지 마세요. 효과는 대개 코스가 필요하니 한 번에 바뀌길 기대하지 마세요.","術前は酸・レチノールを止め、日焼けと敏感期を避けてください。術後は徹底した日焼け止めと修復保湿、かさぶたを剥がさないでください。効果は大抵コースが必要で、1回で変わる期待はしないでください。"]],
[["风险与选择","Risks and choosing","위험과 선택","リスクと選び方"],["色沉反黑、灼伤、水泡是光电常见风险，深肤色与黄褐斑人群更需谨慎。选正规医疗机构与执业医生，拒绝美容院无证操作。","Post-inflammatory darkening, burns and blisters are known risks; deeper skin tones and melasma need extra caution. Choose licensed medical facilities and doctors; refuse unlicensed salon operation.","색소침착 악화, 화상, 물집은 광전 시술의 흔한 위험이며 어두운 피부톤과 기미는 더 조심해야 합니다. 정규 의료기관과 면허 의사를 고르고 무허가 미용실 시술을 거부하세요.","色素沈着の悪化、火傷、水ぶくれは光治療の知られたリスクで、濃い肌色や肝斑はより慎重に。正規医療機関と免許医師を選び、無許可サロンの施術を拒否してください。"]],
["光电是医疗行为|术后严格防晒|拒绝无证操作","Light treatments are medical|Strict sunscreen after|Refuse unlicensed operation","광전은 의료 행위|시술 후 철저한 선케어|무허가 시술 거부","光治療は医療行為|術後は徹底した日焼け止め|無許可施術を拒否"]),
B("shopping",null,["成分表怎么看","How to read ingredient lists","성분표 보는 법","成分表の見方"],
[["排序规则","Ordering rules","순서 규칙","並び順の規則"],["成分按含量从高到低排列，1%以下可任意排序。功效成分排在防腐剂之后多为概念添加，含量通常很低。","Ingredients list in descending concentration; below 1% order is arbitrary. Actives listed after preservatives are usually concept additions at very low levels.","성분은 함량 높은 순으로 배열되며 1% 이하는 임의 순서입니다. 방부제 뒤에 있는 기능 성분은 대개 개념 첨가로 함량이 매우 낮습니다.","成分は含有量の高い順に並び、1%以下は任意順です。防腐剤の後にある機能成分は大抵コンセプト添加で含有量は非常に低いです。"]],
[["看什么","What to look for","무엇을 볼까","何を見るか"],["先看前五位决定质地与保湿体系，再看功效成分位置，最后看香精酒精防腐剂是否适合自己。成分名长不等于不安全。","First five ingredients define texture and moisturising system; then active positions; finally whether fragrance/alcohol/preservatives suit you. Long chemical names don't mean unsafe.","처음 다섯 성분이 제형과 보습 체계를 결정하고, 다음 기능 성분 위치, 마지막으로 향료·알코올·방부제가 맞는지 보세요. 성분명이 길다고 안전하지 않은 것은 아닙니다.","最初の5成分が質感と保湿系を決め、次に機能成分の位置、最後に香料・アルコール・防腐剤が合うかを見てください。成分名が長くても安全でないわけではありません。"]],
[["浓度宣称","Concentration claims","농도 주장","濃度表示"],["官方公开浓度才可信，第三方拆解浓度多为推测。浓度高不等于效果好，刺激与收益要平衡。","Only officially disclosed concentrations are trustworthy; third-party breakdowns are guesses. Higher concentration isn't automatically better — balance irritation and benefit.","공식 공개 농도만 믿을 수 있고 제3자 분석 농도는 대개 추측입니다. 농도가 높다고 효과가 좋은 것은 아니며 자극과 이익의 균형이 필요합니다.","公式公開濃度のみ信頼でき、第三者の分解濃度は大抵推測です。濃度が高いほど効果が良いわけではなく、刺激と利益のバランスが必要です。"]],
["含量从高到低排|前五位定质地|浓度只信官方","Descending concentration order|First five define texture|Trust only official concentrations","함량 높은 순 배열|처음 다섯이 제형 결정|농도는 공식만 신뢰","含有量の高い順|最初の5つが質感を決める|濃度は公式のみ信頼"]),
B("shopping",null,["免税店与海外购物指南","Duty-free and overseas shopping guide","면세점과 해외 쇼핑 가이드","免税店と海外ショッピングガイド"],
[["免税不等于最低价","Duty-free isn't always cheapest","면세가 최저가는 아님","免税が最安とは限らない"],["免税店价格受汇率、促销、积分影响，常与百货专柜、Olive Young、品牌官网活动价接近。先比价再买，不要因免税二字冲动囤货。","Duty-free prices shift with exchange rates, promos and points, often close to department counters, Olive Young or brand-site sale prices. Compare first; don't stockpile just for the duty-free label.","면세 가격은 환율, 프로모션, 포인트 영향을 받아 백화점 카운터, 올리브영, 브랜드 공식몰 세일가와 가까운 경우가 많습니다. 먼저 비교하고 면세라는 말에 충동적으로 쟁이지 마세요.","免税価格は為替、プロモーション、ポイントに左右され、百貨店カウンター、オリーブヤング、ブランド公式セール価格に近いことが多いです。まず比較し、免税の言葉で衝動的に抱えないでください。"]],
[["购物要点","Shopping essentials","쇼핑 요점","買い物の要点"],["核对护照航班信息、提货地点与时间，液体化妆品注意随身携带限制；保留小票，临期产品看清保质期再买。","Verify passport/flight details, pickup location and time; mind carry-on liquid limits for cosmetics. Keep receipts and check expiry on near-date products before buying.","여권·항공편 정보, 수령 장소와 시간을 확인하고 액체 화장품 기내 반입 제한을 주의하세요. 영수증을 보관하고 임박 제품은 유통기한을 확인한 뒤 사세요.","パスポート・フライト情報、受取場所と時間を確認し、液体化粧品の機内持込制限に注意してください。領収書を保管し、期限間近製品は使用期限を確認してから買ってください。"]],
[["退税与真假","Tax refunds and authenticity","택스 리펀과 진품","免税手続きと真贋"],["海外百货药妆购物保留退税单据按流程办理；只在正规门店购买，街边低价代购假货风险高，回国后难维权。","Keep tax-refund documents from overseas department/drugstore shopping and follow the process. Buy only at legitimate stores; cheap street resellers carry counterfeit risk with little recourse after returning home.","해외 백화점·드럭스토어 쇼핑 시 택스 리펀 서류를 보관해 절차대로 처리하세요. 정규 매장에서만 사고 길거리 저가 구매대행은 가품 위험이 높으며 귀국 후 구제가 어렵습니다.","海外の百貨店・ドラッグストアでは免税書類を保管し手続きに従ってください。正規店舗のみで買い、路上の安い転売は偽物リスクが高く帰国後の救済も困難です。"]],
["免税先比价|核对提货与液体限制|只在正规门店买","Compare duty-free prices first|Check pickup and liquid limits|Buy only at legitimate stores","면세도 먼저 가격 비교|수령·액체 제한 확인|정규 매장에서만 구매","免税もまず価格比較|受取・液体制限確認|正規店舗のみで購入"]),
B("storage",null,["旅行分装与携带指南","Travel decanting and carry-on guide","여행 소분과 휴대 가이드","旅行の小分けと持込ガイド"],
[["分装原则","Decanting rules","소분 원칙","小分けの原則"],["分装瓶提前清洗消毒、贴标签写名称日期，一周内用完；功效精华、防晒优先带原装小样，避免分装氧化污染。","Wash and disinfect decant bottles, label name and date, finish within a week. For active serums and sunscreen prefer original minis to avoid oxidation and contamination.","소분 병은 미리 세척·소독하고 이름과 날짜 라벨을 붙여 일주일 안에 쓰세요. 기능성 세럼과 선크림은 산화·오염 방지를 위해 원래 미니 사이즈를 우선하세요.","小分けボトルは事前に洗浄・消毒し、名前と日付ラベルを貼って1週間以内に使ってください。機能性美容液と日焼け止めは酸化・汚染防止のため元のミニサイズを優先を。"]],
[["携带限制","Carry-on limits","휴대 제한","持込制限"],["乘机随身液体单瓶不超过100ml、总量装入透明袋，具体以航空公司与机场规定为准；托运注意防漏防压，瓶口封膜。","For flights, carry-on liquids are max 100ml per bottle in a clear bag, per airline/airport rules. For checked baggage, seal bottle mouths against leaks and pressure.","항공 기내 액체는 병당 100ml 이하, 투명 봉투에 넣는 것이 원칙이며 항공사·공항 규정을 따르세요. 위탁 수하물은 병 입구를 밀봉해 누수와 압력을 막으세요.","飛行機の機内液体は1本100ml以下で透明袋に入れるのが原則で、航空会社・空港規定に従ってください。預け荷物は瓶口を封して漏れと圧力を防いでください。"]],
[["旅行护肤简化","Simplify travel skincare","여행 스킨케어 단순화","旅行スキンケアの簡素化"],["旅行带清洁、保湿、防晒三件套加一支修护精华足够；水土变化、暴晒、熬夜时暂停强功效，回程再恢复。","Travel with cleanser, moisturiser, sunscreen plus one repair serum. With climate change, sun and late nights, pause strong actives and resume after returning.","여행에는 클렌저, 보습, 선크림 3종과 회복 세럼 하나로 충분합니다. 기후 변화, 강한 햇볕, 밤샘 때는 강한 기능성을 중단하고 귀가 후 재개하세요.","旅行は洗顔、保湿、日焼け止めの3点と修復美容液1本で十分です。気候変化、強い日差し、夜更かし時は強い機能性を止め、帰宅後に再開してください。"]],
["分装贴标签一周用完|随身液体单瓶100ml内|旅行简化三件套","Label decants, finish in a week|Carry-on liquids ≤100ml each|Travel light: basic trio","소분 라벨·일주일 내 사용|기내 액체 병당 100ml 이내|여행은 기본 3종","小分けラベル・1週間で使用|機内液体は1本100ml以内|旅行は基本3点"]),
B("seasons","spf",["夏日清爽护理指南","Summer fresh-care guide","여름 산뜻한 케어 가이드","夏のさっぱりケアガイド"],
[["夏日特点","Summer traits","여름 특징","夏の特徴"],["高温高湿使皮脂汗液增多，毛孔堵塞、痘痘、晒黑老化集中爆发。护理核心：清爽保湿、严格防晒、适度疏通。","Heat and humidity boost sebum and sweat, concentrating congestion, acne and tanning/photoageing. Core care: light hydration, strict sunscreen, moderate unclogging.","고온다습하면 피지와 땀이 늘어 모공 막힘, 여드름, 태닝·노화가 집중됩니다. 핵심은 가벼운 보습, 철저한 선케어, 적당한 모공 관리입니다.","高温多湿で皮脂と汗が増え、毛穴詰まり、ニキビ、黒化・光老化が集中します。核は軽い保湿、徹底した日焼け止め、適度な毛穴ケアです。"]],
[["质地调整","Texture adjustments","제형 조정","質感の調整"],["面霜换乳液凝胶，精华选水性清爽款，防晒选摇摇乐或凝胶型；空调房干燥时局部叠加保湿，不必全脸厚涂。","Swap creams for lotions/gels, choose watery serums and shake/gel sunscreens. In air-conditioned dryness, layer moisture only where needed instead of thickly everywhere.","크림을 로션·젤로 바꾸고 세럼은 수분감 있는 가벼운 타입, 선크림은 흔드는 타입이나 젤형을 고르세요. 에어컨 건조 시에는 필요한 부위만 보습을 겹치고 전체를 두껍게 바르지 마세요.","クリームを乳液・ジェルに替え、美容液は水性の軽いタイプ、日焼け止めは振るタイプやジェル型を。エアコン乾燥時は必要な部位だけ保湿を重ね、全体を厚く塗らないでください。"]],
[["身体防晒","Body sun protection","바디 선케어","ボディの日焼け対策"],["脖子、手臂、脚背是漏涂重灾区，户外衣物帽子遮挡优先，防晒霜足量补涂。晒后及时舒缓保湿。","Neck, arms and feet are commonly missed; outdoors prioritise clothing/hat shade with generous sunscreen reapplication. Soothe and moisturise promptly after sun.","목, 팔, 발등은 빠뜨리기 쉬운 부위입니다. 야외에서는 옷·모자 차단을 우선하고 선크림을 충분히 덧바르세요. 햇볕 후에는 즉시 진정·보습하세요.","首、腕、足の甲は塗り忘れが多い部位です。屋外では衣服・帽子の遮蔽を優先し、日焼け止めを十分量塗り直してください。日焼け後は速やかに鎮静・保湿を。"]],
["清爽保湿严格防晒|质地换轻薄款|身体别漏涂","Light hydration, strict sunscreen|Switch to lighter textures|Don't miss body areas","가벼운 보습·철저한 선케어|제형은 가볍게 교체|바디 빠뜨리지 않기","軽い保湿・徹底した日焼け止め|質感を軽く替える|ボディの塗り忘れ注意"]));
/* ---- 图片 ---- */
function prodRid(id){var r=PROD_RID[id];return (r==null?id:r);}
var HD_RANGES=[641, 1376, 2197, 5208, 9002];
function hdPack(rid){for(var i=0;i<HD_RANGES.length;i++){if(rid<=HD_RANGES[i])return i+1;}return HD_RANGES.length;}
function prodHdSrc(id){var rid=prodRid(id);return "https://yanxuan-images-"+hdPack(rid)+".pages.dev/p/"+rid+".webp";}
/* image-clarity 2026-12-21: srcset HD1080 + local fallback, shared-image badge */
var HEAD_RID={
1690:1,1773:1,1739:1,1681:1,1706:1,1486:1,2403:1,2257:1,1760:1,890:1,2437:1,656:1,839:1,2376:1,2443:1,886:1,2356:1,568:1,2442:1,617:1,
2146:1,1094:1,1482:1,1327:1,1982:1,2140:1,1633:1,1208:1,1737:1,716:1,100:1,1430:1,2539:1,1746:1,1761:1,177:1,900:1,2303:1,153:1,2374:1,
2354:1,1174:1,772:1,545:1,2086:1,2093:1,575:1,583:1,561:1,659:1,1052:1,2135:1,2255:1,111:1,1823:1,1125:1,993:1,440:1,2176:1,101:1,
1016:1,80:1,2201:1,777:1,492:1,1830:1,1728:1,432:1,439:1,2461:1,175:1,156:1,1815:1,2459:1,137:1,564:1,2118:1,663:1,2139:1,1791:1,
1177:1,789:1,2075:1,703:1,4580:1,2508:1,2129:1,2512:1,1871:1,2728:1,1431:1,1747:1,95:1,1372:1,1325:1,1339:1,2320:1,976:1,2334:1,1145:1,
1503:1,2277:1,556:1,840:1,673:1,943:1,1367:1,2371:1,770:1,704:1,1805:1,1026:1,1019:1,1171:1,1234:1,2027:1,708:1,1092:1,60:1,2455:1,
2203:1,441:1,2160:1,497:1,1875:1,2236:1,1456:1,1860:1,1450:1,2012:1,1422:1,1413:1,429:1,1695:1,1418:1,1340:1,2332:1,784:1,2313:1,2322:1,
1157:1,2155:1,950:1,8:1,897:1,902:1,2145:1,1471:1,576:1,699:1,1349:1,2555:1,1676:1,2471:1,2537:1,1272:1,1817:1,2514:1,1653:1,1727:1,
2015:1,96:1,917:1,0:1,1862:1,149:1,1684:1,129:1,134:1,1748:1,1416:1,136:1,2312:1,1801:1,811:1,1937:1,676:1,822:1,1213:1,835:1,
527:1,2102:1,1338:1,1328:1,1124:1,620:1,1095:1,1691:1,1876:1,2420:1,994:1,2389:1,94:1,2458:1,484:1,138:1,1701:1,1261:1,1930:1,759:1,
713:1,1256:1,2375:1,1933:1,2433:1,2263:1,1191:1,1806:1,2154:1,1628:1,1028:1,2141:1,669:1,678:1,1570:1,1350:1,58:1,1644:1,2072:1,2399:1,
1735:1,1045:1,1863:1,1408:1,1316:1,2390:1,1763:1,1866:1,1749:1,1434:1,97:1,557:1,450:1,3034:1,1677:1,2457:1,1209:1,1809:1,1698:1,1909:1,
1730:1,487:1,1427:1,1423:1,1750:1,2754:1,1013:1,2335:1,531:1,1196:1,1193:1,1934:1,81:1,2387:1,684:1,2372:1,1058:1,4750:1,1259:1,483:1,
1035:1,1238:1,109:1,2232:1,2554:1,1808:1,2503:1,2515:1,1766:1,2059:1,1826:1,2463:1,1278:1,2307:1,806:1,117:1,648:1,2344:1,28:1,658:1,
2432:1,2422:1,686:1,1126:1,1018:1,170:1,1247:1,1357:1,1377:1,1473:1,2066:1,2398:1,187:1,433:1,476:1,174:1,1412:1,1693:1,2499:1,2413:1,
1406:1,1726:1,2030:1,1824:1,1707:1,1874:1,2545:1,13:1,1753:1,4716:1,1104:1,2308:1,543:1,2317:1,2:1,2531:1,768:1,1627:1,542:1,1802:1,
2436:1,2301:1,1023:1,2179:1,2199:1,154:1,702:1,1245:1,681:1,1335:1,1364:1,2468:1,1207:1,1634:1,1626:1,1637:1,1029:1,442:1,1043:1,489:1,
132:1,956:1,1705:1,1417:1,176:1,1756:1,24:1,662:1,1034:1,2123:1,219:1,2147:1,2357:1,2106:1,640:1,103:1,1199:1,817:1,1200:1,2441:1,
108:1,1105:1,1156:1,1509:1,1036:1,2229:1,621:1,2415:1,1924:1,186:1,2490:1,2254:1,7:1,434:1,2019:1,1472:1,120:1,1687:1,1825:1,130:1,
946:1,143:1,99:1,1869:1,2419:1,140:1,2044:1,1757:1,1444:1,4698:1,4718:1,2385:1,819:1,1929:1,2383:1,2486:1,1098:1,813:1,2125:1,1228:1,
29:1,2705:1,2358:1,22:1,1270:1,896:1,791:1,1454:1,1134:1,1135:1,37:1,1621:1,2252:1,1039:1,2423:1,2506:1,59:1,1497:1,147:1,169:1,
2414:1,124:1,2493:1,131:1,474:1,1410:1,1759:1,1683:1,945:1,2391:1,2549:1,496:1,1833:1,1868:1,2491:1,1440:1,157:1,2546:1,139:1,1110:1,
1345:1,1269:1,2194:1,554:1,1112:1,952:1,184:1,2343:1,23:1,2268:1,2087:1,2109:1,216:1,1254:1,2085:1,537:1,1024:1,1797:1,1266:1,1027:1,
2025:1,1020:1,168:1,2412:1,1432:1,141:1,2534:1,1436:1,1342:1,34:1,2319:1,12:1,2325:1,1173:1,519:1,534:1,2361:1,52:1,2171:1,758:1,
816:1,1203:1,623:1,1153:1,637:1,1176:1,408:1,2275:1,1622:1,3035:1,42:1,443:1,1271:1,494:1,1477:1,1865:1,490:1,1435:1,549:1,560:1,
1346:1,707:1,3900:1,2081:1,1011:1,159:1,2318:1,674:1,2264:1,2148:1,2092:1,1618:1,1255:1,1198:1,61:1,104:1,102:1,2202:1,991:1,150:1,
1331:1,409:1,1774:1,3031:1,1768:1,1818:1,2446:1,1752:1,1452:1,975:1,1785:1,2103:1,1201:1,626:1,924:1,48:1,642:1,1935:1,2110:1,2122:1,
2346:1,551:1,2270:1,2269:1,964:1,87:1,516:1,650:1,1510:1,1146:1,1109:1,172:1,65:1,1182:1,1478:1,1484:1,146:1,1411:1,1672:1,135:1,
387:1,1483:1,1811:1,1907:1,4027:1,1246:1,1341:1,1113:1,209:1,1594:1,2509:1,2151:1,872:1,573:1,959:1,2157:1,2520:1,624:1,2342:1,749:1,
2111:1,687:1,861:1,572:1,853:1,2444:1,1:1,1144:1,2445:1,1675:1,1837:1,2393:1,1984:1,1692:1,1879:1,1451:1,1861:1,412:1,2418:1,1858:1
};
var _ridCounts=null;
function ridCounts(){if(!_ridCounts){_ridCounts={};PROD_RID.forEach(function(r){_ridCounts[r]=(_ridCounts[r]||0)+1;});}return _ridCounts;}
function isSharedImg(id){var r=prodRid(id);return r!==id&&ridCounts()[r]>1;}
var SHARED_BADGE={zh:"示意图",en:"Illustration",ko:"예시 이미지",ja:"イメージ画像"};
function prodLocalSrc(id){return "assets/p/"+prodRid(id)+".webp";}
function prodSrcset(id){var rid=prodRid(id);return prodLocalSrc(id)+" "+(HEAD_RID[rid]?800:224)+"w, "+prodHdSrc(id)+" 1080w";}
window.imgFallback=function(im){
 if(im.getAttribute("data-fallback")==="hero")return;
 var m=(im.getAttribute("src")||"").match(/\/p\/(\d+)\.webp/);
 if(m&&im.src.indexOf("pages.dev")>=0&&im.getAttribute("data-fallback")!=="local"){
  im.setAttribute("data-fallback","local");im.removeAttribute("srcset");im.removeAttribute("sizes");
  im.onerror=function(){window.imgFallback(im);};im.src="assets/p/"+m[1]+".webp";return;}
 im.setAttribute("data-fallback","hero");im.onerror=null;im.classList.add("ld");
 im.removeAttribute("srcset");im.removeAttribute("sizes");
 if(im.src.indexOf("assets/hero.jpg")<0)im.src=IMG_HERO;};
function prodImg(p,cls,zoom){var eager=!!(zoom||(cls&&cls.indexOf("eager")>=0));var shared=isSharedImg(p.id);
 var sizes=zoom?"(max-width:640px) 100vw, 760px":"(max-width:640px) 100vw, 340px";
 var html='<img class="'+(cls||"pimg")+'" data-prod="'+p.id+'"'+(shared?' data-shared="1"':'')
  +' src="'+prodHdSrc(p.id)+'" srcset="'+prodSrcset(p.id)+'" sizes="'+sizes+'"'
  +' alt="'+esc(brandName(p.brand)+' '+productName(p))+'"'
  +' loading="'+(eager?"eager":"lazy")+'" decoding="async" fetchpriority="'+(eager?"high":"low")+'" onerror="imgFallback(this)"'
  +(zoom?' data-action="zoomImg" data-id="'+p.id+'" title="'+esc(t3("tapZoom"))+'" style="cursor:zoom-in"':'')+'>';
 if(zoom&&shared)html+='<span class="shared-badge">'+(SHARED_BADGE[state.lang]||SHARED_BADGE.zh)+'</span>';
 return html;}
window.zoomImg=function(id){var old=document.getElementById("img-zoom");if(old)old.remove();
 var d=document.createElement("div");d.id="img-zoom";
 d.style.cssText="position:fixed;inset:0;z-index:200;background:rgba(15,10,8,.92);display:flex;align-items:center;justify-content:center;padding:18px;cursor:zoom-out";
 d.innerHTML='<img data-prod="'+id+'"'+(isSharedImg(id)?' data-shared="1"':'')+' src="'+prodHdSrc(id)+'" srcset="'+prodSrcset(id)+'" sizes="100vw" loading="eager" decoding="async" fetchpriority="high" onerror="imgFallback(this)" alt="" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:14px;background:#fff">'
  +(isSharedImg(id)?'<span class="shared-badge" style="position:fixed;left:18px;bottom:18px">'+(SHARED_BADGE[state.lang]||SHARED_BADGE.zh)+'</span>':'');
 d.onclick=function(){d.remove();};document.body.appendChild(d);};
function productCard(p,rankNo,eager){var fav=state.favs[p.id];
 return '<article class="pcard" data-action="product" data-id="'+p.id+'" role="button" tabindex="0" aria-label="'+esc(productName(p))+'">'
 +'<div class="ph imgph">'+prodImg(p,eager?"pimg eager":"pimg")
 +'<span class="cat-tag">'+esc(p.cat==="cream"&&p.use?L(USE,p.use):L(CAT,p.cat))+'</span>'
 +'<button class="fav'+(fav?" on":"")+'" data-action="fav" data-id="'+p.id+'" aria-label="'+esc(t("favAdd"))+'">'+icon("heart",18,!!fav)+'</button>'
 +(rankNo?'<span class="rank-badge">TOP '+rankNo+'</span>':'')+'</div>'
 +'<div class="bd"><span class="brand">'+esc(brandName(p.brand))+' · '+esc(L(COUNTRY,p.brand.country))+'</span>'
 +'<span class="name">'+esc(productName(p))+'</span>'
 +'<span class="meta">'+esc(joinList(p.effects.map(function(e){return L(EFFECT,e);}))) +' · '+esc(p.size)+'</span>'
 +'<div class="row"><span class="price">'+fmtPriceP(p)+' <small>'+esc(priceSrcTag(p))+'</small>'+gradeBadge(p)+'</span>'+stars(p.rating)+'</div>'
 +'</div></article>';}
function brandRep(b){var ps=byRating(brandProducts(b));
 var hd=ps.filter(function(p){var r=prodRid(p.id);return r>=444&&PRODUCTS[r]&&PRODUCTS[r].brand===b;});
 return hd[0]||ps[0];}
function brandCard(b,eager){var ps=brandProducts(b);var n=ps.length;var rep=brandRep(b);
 var img=rep?'<span class="bimg-wrap imgph">'+prodImg(rep,"bimg"+(eager===1?" eager":""))+'</span>':'<span class="avatar">'+esc(brandName(b).slice(0,1))+'</span>';
 return '<button class="bcard" data-action="brand" data-id="'+b.id+'">'+img
 +'<b>'+esc(brandName(b))+'</b><span class="en">'+esc(b.en)+'</span>'
 +'<span class="tags"><span class="tag gold">'+esc(L(COUNTRY,b.country))+'</span>'
 +'<span class="tag">'+esc(L(TIER,b.tier))+'</span>'
 +(n?'<span class="tag">'+n+' '+esc(t("items"))+'</span>':'')+'</span></button>';}
/* ---- 线下门店 ---- */
var XT2={
zh:{stores:"线下门店",storeTitle:"线下门店",byCity:"按城市找门店",allCities:"全部城市",brandsInStore:"店内品牌",
 flagship:"品牌旗舰店",dept:"百货专柜",olive:"Olive Young",dutyfree:"免税店",sephora:"丝芙兰",drugstore:"药妆店",
 hours:"参考营业时间",hoursNote:"以店内公告为准",mapSearch:"地图搜索",officialQuery:"官方门店查询",
 storePrice:"代表产品渠道参考价",priceAsOf:"核价日期 2026-12-19，渠道参考价以店内为准",
 chFlagship:"品牌旗舰店价",chDept:"百货专柜价",chOlive:"Olive Young 价",chDuty:"免税店价",chSephora:"丝芙兰价",chDrug:"药妆店价",
 offlineCompare:"线下渠道价",viewStores:"查看线下门店",aiStoreAns:"{name}线下购买渠道（代表产品渠道参考价，核价日期 2026-12-19，以店内为准）："},
en:{stores:"Offline Stores",storeTitle:"Offline Stores",byCity:"Find stores by city",allCities:"All cities",brandsInStore:"Brands in store",
 flagship:"Brand flagship",dept:"Department store counter",olive:"Olive Young",dutyfree:"Duty free",sephora:"Sephora",drugstore:"Drugstore",
 hours:"Typical hours",hoursNote:"check in store",mapSearch:"Map search",officialQuery:"Official store locator",
 storePrice:"Hero product channel reference price",priceAsOf:"Checked 2026-12-19; channel reference price, confirm in store",
 chFlagship:"Flagship price",chDept:"Department store price",chOlive:"Olive Young price",chDuty:"Duty-free price",chSephora:"Sephora price",chDrug:"Drugstore price",
 offlineCompare:"Offline channel prices",viewStores:"View offline stores",aiStoreAns:"Where to buy {name} offline (hero-product channel reference prices, checked 2026-12-19, confirm in store):"},
ko:{stores:"오프라인 매장",storeTitle:"오프라인 매장",byCity:"도시별 매장 찾기",allCities:"전체 도시",brandsInStore:"매장 내 브랜드",
 flagship:"브랜드 플래그십",dept:"백화점 카운터",olive:"올리브영",dutyfree:"면세점",sephora:"세포라",drugstore:"드럭스토어",
 hours:"참고 영업시간",hoursNote:"매장 공지 기준",mapSearch:"지도 검색",officialQuery:"공식 매장 찾기",
 storePrice:"대표 제품 채널 참고가",priceAsOf:"확인일 2026-12-19, 채널 참고가이며 매장에서 확인하세요",
 chFlagship:"플래그십 가격",chDept:"백화점 가격",chOlive:"올리브영 가격",chDuty:"면세점 가격",chSephora:"세포라 가격",chDrug:"드럭스토어 가격",
 offlineCompare:"오프라인 채널 가격",viewStores:"오프라인 매장 보기",aiStoreAns:"{name} 오프라인 구매 채널(대표 제품 채널 참고가, 2026-12-19 확인, 매장에서 확인):"},
ja:{stores:"実店舗",storeTitle:"実店舗",byCity:"都市別に店舗を探す",allCities:"全都市",brandsInStore:"店内ブランド",
 flagship:"ブランド旗艦店",dept:"百貨店カウンター",olive:"オリーブヤング",dutyfree:"免税店",sephora:"セフォラ",drugstore:"ドラッグストア",
 hours:"参考営業時間",hoursNote:"店内告知が基準",mapSearch:"地図検索",officialQuery:"公式店舗検索",
 storePrice:"代表商品チャネル参考価格",priceAsOf:"確認日2026-12-19、チャネル参考価格で店内確認が必要",
 chFlagship:"旗艦店価格",chDept:"百貨店価格",chOlive:"オリーブヤング価格",chDuty:"免税店価格",chSephora:"セフォラ価格",chDrug:"ドラッグストア価格",
 offlineCompare:"実店舗チャネル価格",viewStores:"実店舗を見る",aiStoreAns:"{name}の実店舗購入チャネル（代表商品チャネル参考価格、2026-12-19確認、店内確認が必要）："}};
function t3(k){return (XT2[state.lang]&&XT2[state.lang][k])||XT2.zh[k]||k;}
XT2.zh.useTime="使用时间";XT2.en.useTime="When to use";XT2.ko.useTime="사용 시간";XT2.ja.useTime="使用タイミング";
XT2.zh.useTime_day="早上用";XT2.en.useTime_day="Morning";XT2.ko.useTime_day="아침 사용";XT2.ja.useTime_day="朝に使用";
XT2.zh.useTime_night="晚上用";XT2.en.useTime_night="Evening";XT2.ko.useTime_night="저녁 사용";XT2.ja.useTime_night="夜に使用";
XT2.zh.useTime_both="早上晚上都能用";XT2.en.useTime_both="Morning and evening";XT2.ko.useTime_both="아침·저녁 모두 사용";XT2.ja.useTime_both="朝も夜も使用可";
XT2.zh.usageCream_day="早上洁面、化妆水、精华之后涂日霜，再涂防晒，最后上底妆。日霜带防晒值也不能替代足量防晒，户外活动仍要单独涂防晒霜并补涂。";
XT2.en.usageCream_day="In the morning, apply day cream after cleanser, toner and serum, then sunscreen, then makeup. A day cream with SPF does not replace a full amount of sunscreen; outdoors, still apply and reapply sunscreen separately.";
XT2.ko.usageCream_day="아침에 세안, 토너, 세럼 후 데이 크림을 바르고 선크림, 메이크업 순으로 사용하세요. SPF가 있는 데이 크림도 충분한 양의 선크림을 대신하지 못하므로 야외에서는 선크림을 따로 바르고 덧바르세요.";
XT2.ja.usageCream_day="朝、洗顔・化粧水・美容液の後にデイクリーム、その後に日焼け止め、最後にベースメイクの順です。SPF入りのデイクリームでも十分な量の日焼け止めの代わりにはならないため、屋外では日焼け止めを別に塗り直してください。";
XT2.zh.usageCream_night="晚上卸妆洁面、化妆水、精华之后涂晚霜锁水修护。含视黄醇的晚霜避光使用、从低频开始建立耐受，白天务必防晒；不要与果酸、水杨酸等强功效同晚叠加。";
XT2.en.usageCream_night="At night, apply night cream after cleansing, toner and serum to seal in moisture and repair. Retinol night creams are for night use only: start slowly to build tolerance and wear sunscreen in the daytime; do not layer with strong acids the same night.";
XT2.ko.usageCream_night="저녁에 클렌징, 토너, 세럼 후 나이트 크림으로 수분을 잠그고 회복하세요. 레티놀 나이트 크림은 밤에만 사용하고 낮은 빈도부터 적응하며 낮에는 반드시 선크림을 바르세요. 같은 밤에 강한 산 성분과 겹쳐 바르지 마세요.";
XT2.ja.usageCream_night="夜、クレンジング・洗顔・化粧水・美容液の後にナイトクリームで保湿と修復を。レチノール入りは夜のみ使用し、低頻度から慣らし、昼は必ず日焼け止めを。同じ夜に強い酸と重ねないでください。";
XT2.zh.usageCream_both="早上晚上都能用：早上在精华之后、防晒之前；晚上在精华之后最后一步锁水。干皮可厚涂，油皮薄涂一层即可。";
XT2.en.usageCream_both="Usable morning and evening: in the morning after serum and before sunscreen; at night as the last step after serum. Dry skin can apply more, oily skin a thin layer.";
XT2.ko.usageCream_both="아침·저녁 모두 사용 가능합니다. 아침에는 세럼 후 선크림 전, 저녁에는 세럼 후 마지막 단계에 바르세요. 건성은 넉넉히, 지성은 얇게 바르세요.";
XT2.ja.usageCream_both="朝も夜も使えます。朝は美容液の後・日焼け止めの前、夜は美容液の後の最後に。乾燥肌は多めに、脂性肌は薄く塗ってください。";
XT2.zh.aiDayNightAns="日霜早上用，偏防护保湿，有些带防晒值或妆前打底，但不能替代足量防晒，顺序是精华→日霜→防晒→底妆。晚霜晚上用，偏修护滋养，含视黄醇等成分的只能晚上用，顺序是精华→晚霜。标「日晚通用」的早晚都能用。推荐：";
XT2.en.aiDayNightAns="Day cream is for the morning: protective hydration, sometimes with SPF or primer effect, but it does not replace a full amount of sunscreen. Order: serum, day cream, sunscreen, makeup. Night cream is for the evening: richer repair, and retinol formulas are night-only. Order: serum, night cream. Products marked Day & Night work both times. Picks from the catalog:";
XT2.ko.aiDayNightAns="데이 크림은 아침용으로 보호와 보습 중심이며 SPF나 프라이머 기능이 있어도 충분한 선크림을 대신하지 못합니다. 순서는 세럼→데이 크림→선크림→메이크업입니다. 나이트 크림은 저녁용으로 회복과 영양 중심이며 레티놀 제품은 밤에만 사용합니다. 순서는 세럼→나이트 크림입니다. 겸용 제품은 아침·저녁 모두 가능합니다. 추천:";
XT2.ja.aiDayNightAns="デイクリームは朝用で、保護と保湿が中心。SPFや下地機能があっても十分な日焼け止めの代わりにはなりません。順序は美容液→デイクリーム→日焼け止め→ベースメイク。ナイトクリームは夜用で修復と栄養が中心、レチノール配合は夜のみ。順序は美容液→ナイトクリーム。昼夜兼用は朝も夜も使えます。おすすめ:";
XT.zh.aiQuick.push("日霜和晚霜有什么区别");XT.en.aiQuick.push("Day cream vs night cream?");
XT.ko.aiQuick.push("데이 크림과 나이트 크림 차이");XT.ja.aiQuick.push("デイクリームとナイトクリームの違い");
ARTICLES.push(B("basics",null,
["日霜和晚霜有什么区别","Day cream vs night cream","데이 크림과 나이트 크림의 차이","デイクリームとナイトクリームの違い"],
[["日霜：早上防护","Day cream: morning protection","데이 크림: 아침 보호","デイクリーム：朝の保護"],
 ["日霜早上用，重点是保湿加防护，不少带防晒值、抗氧化或妆前打底效果，质地通常更轻薄、不易搓泥。顺序是洁面→化妆水→精华→日霜→防晒→底妆。注意带防晒值的日霜用量一般不足，不能替代足量防晒霜，户外仍要单独涂防晒并补涂。",
  "Day cream is used in the morning for hydration plus protection; many include SPF, antioxidants or a primer effect, with a lighter texture that layers well under makeup. Order: cleanser, toner, serum, day cream, sunscreen, makeup. An SPF day cream is usually applied too thinly to replace sunscreen, so outdoors still apply and reapply sunscreen separately.",
  "데이 크림은 아침에 보습과 보호를 위해 사용하며 SPF, 항산화, 프라이머 기능이 있는 경우가 많고 가벼워 메이크업 아래에 잘 맞습니다. 순서는 세안→토너→세럼→데이 크림→선크림→메이크업입니다. SPF 데이 크림은 양이 부족해 선크림을 대신하지 못하므로 야외에서는 선크림을 따로 바르고 덧바르세요.",
  "デイクリームは朝に保湿と保護のために使い、SPF・抗酸化・下地効果を持つものも多く、軽い質感でメイクの下地に適しています。順序は洗顔→化粧水→美容液→デイクリーム→日焼け止め→ベースメイク。SPF入りでも量が不足しがちで日焼け止めの代わりにはならないため、屋外では別に塗り直してください。"]],
[["晚霜：夜间修护","Night cream: overnight repair","나이트 크림: 밤사이 회복","ナイトクリーム：夜の修復"],
 ["晚霜晚上用，重点是滋养修护，质地往往更丰润，帮助锁水。视黄醇、果酸等光敏或刺激性成分多放在晚霜里，只能晚上用，从低频开始建立耐受，白天务必防晒，也不要同晚叠加多种强功效。顺序是卸妆洁面→化妆水→精华→晚霜。",
  "Night cream is used in the evening for nourishment and repair, usually richer to seal in moisture. Light-sensitive or stronger actives such as retinol and AHAs are typically placed in night creams: use at night only, build tolerance slowly, wear sunscreen in the daytime, and do not stack several strong actives the same night. Order: cleansing, toner, serum, night cream.",
  "나이트 크림은 저녁에 영양과 회복을 위해 사용하며 수분을 잠그도록 더 풍부한 질감인 경우가 많습니다. 레티놀, AHA 같은 광민감·강한 성분은 주로 나이트 크림에 들어가며 밤에만 사용하고 천천히 적응하며 낮에는 선크림을 바르고 같은 밤에 강한 성분을 겹치지 마세요. 순서는 클렌징→토너→세럼→나이트 크림입니다.",
  "ナイトクリームは夜に栄養と修復のために使い、保湿を閉じ込める豊かな質感が多いです。レチノールやAHAなど光に弱い・強い成分は主にナイトクリームに入り、夜のみ使用し、少しずつ慣らし、昼は日焼け止めを。同じ夜に強い成分を重ねないでください。順序はクレンジング→洗顔→化粧水→美容液→ナイトクリーム。"]],
[["日晚通用怎么选","Choosing day-and-night creams","겸용 크림 고르기","昼夜兼用クリームの選び方"],
 ["没有明确日夜区分的面霜标为日晚通用，早晚都能用：早上精华后、防晒前；晚上精华后最后一步。预算有限或皮肤稳定时，一瓶通用霜加足量防晒就够；干皮、熟龄肌或想用视黄醇时，再分日霜晚霜更合适。选购先看使用时间标注，再看成分和肤质匹配。",
  "Creams without a clear day/night split are marked Day & Night and work both times: mornings after serum and before sunscreen, evenings as the last step after serum. With a limited budget or stable skin, one all-purpose cream plus enough sunscreen is sufficient; dry or mature skin, or retinol users, benefit from separate day and night creams. Check the usage-time label first, then ingredients and skin-type fit.",
  "낮밤 구분이 없는 크림은 겸용으로 표시되며 아침에는 세럼 후 선크림 전, 저녁에는 세럼 후 마지막에 사용할 수 있습니다. 예산이 적거나 피부가 안정적이면 겸용 크림 하나와 충분한 선크림으로 충분하고, 건성·성숙 피부나 레티놀 사용자는 데이·나이트를 나누는 것이 좋습니다. 사용 시간 표시를 먼저 보고 성분과 피부 타입을 확인하세요.",
  "昼夜の区別がないクリームは昼夜兼用で、朝は美容液の後・日焼け止めの前、夜は美容液の後の最後に使えます。予算が限られる場合や肌が安定している場合は兼用クリームと十分な日焼け止めで十分で、乾燥肌・成熟肌やレチノール使用者は分けるのがおすすめです。まず使用タイミング、次に成分と肌タイプを確認してください。"]],
["日霜早上防护、不能替代足量防晒；晚霜夜间修护、视黄醇类只能晚上用；日晚通用早晚都能用，顺序都是精华之后。",
 "Day cream protects in the morning and does not replace sunscreen; night cream repairs overnight and retinol types are night-only; day-and-night creams work both times, always after serum.",
 "데이 크림은 아침 보호용으로 선크림을 대신하지 못하고, 나이트 크림은 밤 회복용으로 레티놀은 밤에만 사용하며, 겸용은 아침·저녁 모두 세럼 후 사용합니다.",
 "デイクリームは朝の保護で日焼け止めの代わりにならず、ナイトクリームは夜の修復でレチノールは夜のみ、兼用は朝も夜も美容液の後に使えます。"]));

XT2.zh.watsons="屈臣氏";XT2.en.watsons="Watsons";XT2.ko.watsons="왓슨스";XT2.ja.watsons="ワトソンズ";
XT2.zh.cosme="日本美妆口碑站";XT2.en.cosme="@cosme";XT2.ko.cosme="앳코스메";XT2.ja.cosme="@cosme";
XT2.zh.sasa="莎莎";XT2.en.sasa="Sasa";XT2.ko.sasa="사사";XT2.ja.sasa="ササ";
XT2.zh.chWatsons="屈臣氏价";XT2.en.chWatsons="Watsons price";XT2.ko.chWatsons="왓슨스 가격";XT2.ja.chWatsons="ワトソンズ価格";
XT2.zh.chCosme="日本美妆口碑站价";XT2.en.chCosme="@cosme price";XT2.ko.chCosme="앳코스메 가격";XT2.ja.chCosme="@cosme価格";
XT2.zh.chSasa="莎莎价";XT2.en.chSasa="Sasa price";XT2.ko.chSasa="사사 가격";XT2.ja.chSasa="ササ価格";
XT2.zh.storeCount="共 {n} 家门店";XT2.en.storeCount="{n} stores";XT2.ko.storeCount="총 {n}개 매장";XT2.ja.storeCount="全{n}店舗";
XT2.zh.allCountries="全部国家";XT2.en.allCountries="All countries";XT2.ko.allCountries="전체 국가";XT2.ja.allCountries="全国";
XT2.zh.loadMore="加载更多";XT2.en.loadMore="Load more";XT2.ko.loadMore="더 보기";XT2.ja.loadMore="もっと見る";
var CITY_COUNTRY={seoul:"KR",busan:"KR",jeju:"KR",daegu:"KR",incheon:"KR",gwangju:"KR",daejeon:"KR",suwon:"KR",ulsan:"KR",jeonju:"KR",cheongju:"KR",gangneung:"KR",chuncheon:"KR",pohang:"KR",changwon:"KR",
beijing:"CN",shanghai:"CN",guangzhou:"CN",shenzhen:"CN",chengdu:"CN",hangzhou:"CN",nanjing:"CN",wuhan:"CN",xian:"CN",chongqing:"CN",tianjin:"CN",suzhou:"CN",changsha:"CN",qingdao:"CN",dalian:"CN",xiamen:"CN",kunming:"CN",zhengzhou:"CN",shenyang:"CN",harbin:"CN",hongkong:"CN",taipei:"CN",
tokyo:"JP",osaka:"JP",kyoto:"JP",nagoya:"JP",fukuoka:"JP",sapporo:"JP",sendai:"JP",yokohama:"JP",kobe:"JP",hiroshima:"JP",okinawa:"JP"};
var CITIES={seoul:["首尔","Seoul","서울","ソウル"],busan:["釜山","Busan","부산","釜山"],jeju:["济州","Jeju","제주","済州"],
 daegu:["大邱","Daegu","대구","大邱"],incheon:["仁川","Incheon","인천","仁川"],
 beijing:["北京","Beijing","베이징","北京"],shanghai:["上海","Shanghai","상하이","上海"],
 guangzhou:["广州","Guangzhou","광저우","広州"],shenzhen:["深圳","Shenzhen","선전","深圳"],chengdu:["成都","Chengdu","청두","成都"],
 tokyo:["东京","Tokyo","도쿄","東京"],osaka:["大阪","Osaka","오사카","大阪"],kyoto:["京都","Kyoto","교토","京都"],nagoya:["名古屋","Nagoya","나고야","名古屋"],
 newyork:["纽约","New York","뉴욕","ニューヨーク"],paris:["巴黎","Paris","파리","パリ"],london:["伦敦","London","런던","ロンドン"],bangkok:["曼谷","Bangkok","방콕","バンコク"],
 gwangju:["光州","Gwangju","광주","光州"],daejeon:["大田","Daejeon","대전","大田"],suwon:["水原","Suwon","수원","水原"],
 ulsan:["蔚山","Ulsan","울산","蔚山"],jeonju:["全州","Jeonju","전주","全州"],cheongju:["清州","Cheongju","청주","清州"],
 gangneung:["江陵","Gangneung","강릉","江陵"],chuncheon:["春川","Chuncheon","춘천","春川"],pohang:["浦项","Pohang","포항","浦項"],
 changwon:["昌原","Changwon","창원","昌原"],hangzhou:["杭州","Hangzhou","항저우","杭州"],nanjing:["南京","Nanjing","난징","南京"],
 wuhan:["武汉","Wuhan","우한","武漢"],xian:["西安","Xi'an","시안","西安"],chongqing:["重庆","Chongqing","충칭","重慶"],
 tianjin:["天津","Tianjin","톈진","天津"],suzhou:["苏州","Suzhou","쑤저우","蘇州"],changsha:["长沙","Changsha","창사","長沙"],
 qingdao:["青岛","Qingdao","칭다오","青島"],dalian:["大连","Dalian","다롄","大連"],xiamen:["厦门","Xiamen","샤먼","廈門"],
 kunming:["昆明","Kunming","쿤밍","昆明"],zhengzhou:["郑州","Zhengzhou","정저우","鄭州"],shenyang:["沈阳","Shenyang","선양","瀋陽"],
 harbin:["哈尔滨","Harbin","하얼빈","ハルビン"],hongkong:["香港","Hong Kong","홍콩","香港"],taipei:["台北","Taipei","타이베이","台北"],
 singapore:["新加坡","Singapore","싱가포르","シンガポール"],kualalumpur:["吉隆坡","Kuala Lumpur","쿠알라룸푸르","クアラルンプール"],
 sydney:["悉尼","Sydney","시드니","シドニー"],dubai:["迪拜","Dubai","두바이","ドバイ"],losangeles:["洛杉矶","Los Angeles","로스앤젤레스","ロサンゼルス"],
 sanfrancisco:["旧金山","San Francisco","샌프란시스코","サンフランシスコ"],toronto:["多伦多","Toronto","토론토","トロント"],
 fukuoka:["福冈","Fukuoka","후쿠오카","福岡"],sapporo:["札幌","Sapporo","삿포로","札幌"],sendai:["仙台","Sendai","센다이","仙台"],
 yokohama:["横滨","Yokohama","요코하마","横浜"],kobe:["神户","Kobe","고베","神戸"],hiroshima:["广岛","Hiroshima","히로시마","広島"],
 okinawa:["冲绳","Okinawa","오키나와","沖縄"]};
function ST(city,type,name,area,hours,rule){return{city:city,type:type,name:name,area:area,hours:hours,rule:rule};}
var STORES=[
ST("seoul","olive",["Olive Young 明洞Town店","Olive Young Myeongdong Town","올리브영 명동타운점","オリーブヤング明洞タウン店"],["明洞","Myeongdong","명동","明洞"],"10:00–22:30","olive"),
ST("seoul","olive",["Olive Young 弘大Town店","Olive Young Hongdae Town","올리브영 홍대타운점","オリーブヤング弘大タウン店"],["弘大","Hongdae","홍대","弘大"],"10:00–22:30","olive"),
ST("seoul","olive",["Olive Young N 圣水店","Olive Young N Seongsu","올리브영 N 성수","オリーブヤングN聖水"],["圣水洞","Seongsu-dong","성수동","聖水洞"],"10:00–22:00","olive"),
ST("seoul","olive",["Olive Young 江南Town店","Olive Young Gangnam Town","올리브영 강남타운점","オリーブヤング江南タウン店"],["江南站","Gangnam Station","강남역","江南駅"],"10:00–22:30","olive"),
ST("seoul","dept",["乐天百货总店","Lotte Department Store Main","롯데백화점 본점","ロッテ百貨店本店"],["明洞","Myeongdong","명동","明洞"],"10:30–20:00","deptKR"),
ST("seoul","dept",["新世界百货江南店","Shinsegae Gangnam","신세계백화점 강남점","新世界百貨店江南店"],["江南·高速巴士客运站","Gangnam · Express Bus Terminal","강남·고속터미널","江南・高速バスターミナル"],"10:30–20:00","deptKR"),
ST("seoul","dept",["现代百货 The Hyundai Seoul","The Hyundai Seoul","더현대 서울","ザ・ヒュンダイ・ソウル"],["汝矣岛","Yeouido","여의도","汝矣島"],"10:30–20:00","deptKR"),
ST("seoul","dutyfree",["乐天免税店明洞总店","Lotte Duty Free Myeongdong","롯데면세점 명동본점","ロッテ免税店明洞本店"],["明洞","Myeongdong","명동","明洞"],"09:30–20:00","dutyKR"),
ST("seoul","dutyfree",["新罗免税店首尔店","The Shilla Duty Free Seoul","신라면세점 서울점","新羅免税店ソウル店"],["奖忠洞","Jangchung-dong","장충동","奨忠洞"],"09:30–20:00","dutyKR"),
ST("seoul","dutyfree",["新世界免税店明洞店","Shinsegae Duty Free Myeongdong","신세계면세점 명동점","新世界免税店明洞店"],["明洞","Myeongdong","명동","明洞"],"10:30–20:00","dutyKR"),
ST("seoul","flagship",["雪花秀旗舰店","Sulwhasoo Flagship Store","설화수 플래그십 스토어","雪花秀フラッグシップストア"],["江南·岛山大路","Gangnam · Dosan-daero","강남·도산대로","江南・島山大路"],"10:00–20:00","sulwhasoo"),
ST("seoul","flagship",["悦诗风吟明洞店","innisfree Myeongdong","이니스프리 명동점","イニスフリー明洞店"],["明洞","Myeongdong","명동","明洞"],"10:00–22:00","innisfree"),
ST("seoul","flagship",["3CE STYLENANDA 弘大店","3CE STYLENANDA Hongdae","3CE 스타일난다 홍대점","3CE STYLENANDA弘大店"],["弘大","Hongdae","홍대","弘大"],"11:00–22:00","3ce"),
ST("seoul","flagship",["伊蒂之屋明洞店","ETUDE Myeongdong","에뛰드 명동점","エチュード明洞店"],["明洞","Myeongdong","명동","明洞"],"10:00–22:00","etude"),
ST("busan","olive",["Olive Young 西面Town店","Olive Young Seomyeon Town","올리브영 서면타운점","オリーブヤング西面タウン店"],["西面","Seomyeon","서면","西面"],"10:00–22:30","olive"),
ST("busan","dept",["乐天百货釜山总店","Lotte Department Store Busan","롯데백화점 부산본점","ロッテ百貨店釜山本店"],["西面","Seomyeon","서면","西面"],"10:30–20:00","deptKR"),
ST("busan","dutyfree",["乐天免税店釜山店","Lotte Duty Free Busan","롯데면세점 부산점","ロッテ免税店釜山店"],["西面","Seomyeon","서면","西面"],"09:30–18:30","dutyKR"),
ST("jeju","olive",["Olive Young 济州莲洞店","Olive Young Jeju Yeon-dong","올리브영 제주연동점","オリーブヤング済州蓮洞店"],["莲洞","Yeon-dong","연동","蓮洞"],"10:00–22:30","olive"),
ST("jeju","dutyfree",["新罗免税店济州店","The Shilla Duty Free Jeju","신라면세점 제주점","新羅免税店済州店"],["莲洞","Yeon-dong","연동","蓮洞"],"10:00–19:00","dutyKR"),
ST("daegu","olive",["Olive Young 大邱东城路店","Olive Young Daegu Dongseongno","올리브영 대구동성로점","オリーブヤング大邱東城路店"],["东城路","Dongseongno","동성로","東城路"],"10:00–22:30","olive"),
ST("daegu","dept",["现代百货大邱店","Hyundai Department Store Daegu","현대백화점 대구점","現代百貨店大邱店"],["半月堂","Banwoldang","반월당","半月堂"],"10:30–20:00","deptKR"),
ST("incheon","olive",["Olive Young 仁川富平店","Olive Young Incheon Bupyeong","올리브영 인천부평점","オリーブヤング仁川富平店"],["富平","Bupyeong","부평","富平"],"10:00–22:30","olive"),
ST("incheon","dutyfree",["仁川机场免税店","Incheon Airport Duty Free","인천공항 면세점","仁川空港免税店"],["仁川国际机场","Incheon International Airport","인천국제공항","仁川国際空港"],"06:30–21:30","dutyKR"),
ST("beijing","dept",["北京SKP","Beijing SKP","베이징 SKP","北京SKP"],["大望路","Dawanglu","다왕루","大望路"],"10:00–22:00","deptCN"),
ST("beijing","sephora",["丝芙兰三里屯太古里店","Sephora Sanlitun Taikoo Li","세포라 싼리툰 타이쿠리점","セフォラ三里屯太古里店"],["三里屯","Sanlitun","싼리툰","三里屯"],"10:00–22:00","sephora"),
ST("shanghai","dept",["上海恒隆广场","Plaza 66 Shanghai","상하이 항룽광장","上海恒隆広場"],["南京西路","Nanjing West Road","난징서로","南京西路"],"10:00–22:00","deptCN"),
ST("shanghai","sephora",["丝芙兰南京东路店","Sephora Nanjing East Road","세포라 난징동로점","セフォラ南京東路店"],["南京东路","Nanjing East Road","난징동로","南京東路"],"10:00–22:00","sephora"),
ST("guangzhou","dept",["广州太古汇","Taikoo Hui Guangzhou","광저우 타이쿠후이","広州太古匯"],["天河路","Tianhe Road","톈허루","天河路"],"10:00–22:00","deptCN"),
ST("guangzhou","sephora",["丝芙兰天河城店","Sephora TeeMall","세포라 톈허청점","セフォラ天河城店"],["天河","Tianhe","톈허","天河"],"10:00–22:00","sephora"),
ST("shenzhen","dept",["深圳万象城","Shenzhen MixC","선전 완샹청","深圳万象城"],["罗湖","Luohu","뤄후","羅湖"],"10:00–22:00","deptCN"),
ST("chengdu","dept",["成都IFS","Chengdu IFS","청두 IFS","成都IFS"],["红星路","Hongxing Road","홍싱루","紅星路"],"10:00–22:00","deptCN"),
ST("tokyo","dept",["伊势丹新宿店","Isetan Shinjuku","이세탄 신주쿠점","伊勢丹新宿店"],["新宿","Shinjuku","신주쿠","新宿"],"10:00–20:00","deptJP"),
ST("tokyo","dept",["高岛屋日本桥店","Takashimaya Nihombashi","다카시마야 니혼바시점","高島屋日本橋店"],["日本桥","Nihombashi","니혼바시","日本橋"],"10:30–19:30","deptJP"),
ST("tokyo","drugstore",["松本清涩谷店","Matsumoto Kiyoshi Shibuya","마쓰모토키요시 시부야점","マツモトキヨシ渋谷店"],["涩谷","Shibuya","시부야","渋谷"],"10:00–22:00","drugJP"),
ST("osaka","dept",["阪急梅田总店","Hankyu Umeda Main Store","한큐 우메다 본점","阪急うめだ本店"],["梅田","Umeda","우메다","梅田"],"10:00–20:00","deptJP"),
ST("osaka","drugstore",["大国药妆道顿堀店","Daikoku Drug Dotonbori","다이코쿠 드럭 도톤보리점","ダイコクドラッグ道頓堀店"],["道顿堀","Dotonbori","도톤보리","道頓堀"],"10:00–22:00","drugJP"),
ST("kyoto","dept",["高岛屋京都店","Takashimaya Kyoto","다카시마야 교토점","高島屋京都店"],["河原町","Kawaramachi","가와라마치","河原町"],"10:00–20:00","deptJP"),
ST("nagoya","dept",["松坂屋名古屋店","Matsuzakaya Nagoya","마쓰자카야 나고야점","松坂屋名古屋店"],["荣","Sakae","사카에","栄"],"10:00–19:30","deptJP"),
ST("newyork","sephora",["丝芙兰时代广场店","Sephora Times Square","세포라 타임스스퀘어점","セフォラタイムズスクエア店"],["时代广场","Times Square","타임스스퀘어","タイムズスクエア"],"10:00–22:00","sephora"),
ST("paris","sephora",["丝芙兰香榭丽舍店","Sephora Champs-Élysées","세포라 샹젤리제점","セフォラシャンゼリゼ店"],["香榭丽舍大街","Champs-Élysées","샹젤리제","シャンゼリゼ"],"10:00–22:00","sephora"),
ST("london","dept",["哈罗德百货","Harrods","해러즈","ハロッズ"],["骑士桥","Knightsbridge","나이츠브리지","ナイツブリッジ"],"10:00–21:00","deptINTL"),
ST("bangkok","dept",["暹罗百丽宫","Siam Paragon","시암 파라곤","サイアムパラゴン"],["暹罗","Siam","시암","サイアム"],"10:00–22:00","deptINTL")];
/* ---- 门店扩充：连锁分店（商圈定位，地图/官方查询入口） ---- */
function addChain(type,prefix,suffix,branches,hours,rule){
 branches.forEach(function(x){STORES.push(ST(x[0],type,
  [prefix[0]+x[1]+suffix[0],prefix[1]+" "+x[2],prefix[2]+" "+x[3]+suffix[2],prefix[3]+x[4]+suffix[3]],
  [x[1],x[2],x[3],x[4]],hours,rule));});}
function addStore(city,type,name,area,hours,rule){STORES.push(ST(city,type,name,area,hours,rule));}
addChain("olive",["Olive Young ","Olive Young","올리브영","オリーブヤング"],["店","","점","店"],[
["seoul","东大门","Dongdaemun","동대문","東大門"],["seoul","新村","Sinchon","신촌","新村"],
["seoul","建大入口","Konkuk University","건대입구","建大入口"],["seoul","狎鸥亭罗德奥","Apgujeong Rodeo","압구정로데오","狎鴎亭ロデオ"],
["seoul","清潭","Cheongdam","청담","清潭"],["seoul","梨泰院","Itaewon","이태원","梨泰院"],
["seoul","惠化","Hyehwa","혜화","恵化"],["seoul","往十里","Wangsimni","왕십리","往十里"],
["seoul","鹭梁津","Noryangjin","노량진","鷺梁津"],["seoul","永登浦","Yeongdeungpo","영등포","永登浦"],
["seoul","木洞","Mokdong","목동","木洞"],["seoul","蚕室","Jamsil","잠실","蚕室"],
["seoul","论岘","Nonhyeon","논현","論峴"],["seoul","宣陵","Seolleung","선릉","宣陵"],
["seoul","合井","Hapjeong","합정","合井"],["seoul","延南洞","Yeonnam-dong","연남동","延南洞"],
["seoul","钟路","Jongno","종로","鍾路"],["seoul","光化门","Gwanghwamun","광화문","光化門"],
["seoul","大学路","Daehakro","대학로","大学路"],
["busan","海云台","Haeundae","해운대","海雲台"],["busan","南浦洞","Nampo-dong","남포동","南浦洞"],
["busan","釜山站","Busan Station","부산역","釜山駅"],["busan","广安里","Gwangalli","광안리","広安里"],
["busan","东莱","Dongnae","동래","東莱"],["busan","沙上","Sasang","사상","沙上"],
["jeju","济州市厅","Jeju City Hall","제주시청","済州市庁"],["jeju","西归浦","Seogwipo","서귀포","西帰浦"],
["jeju","涯月","Aewol","애월","涯月"],
["daegu","半月堂","Banwoldang","반월당","半月堂"],["daegu","寿城池","Suseongmot","수성못","寿城池"],
["daegu","大邱站","Daegu Station","대구역","大邱駅"],
["incheon","九月洞","Guwol-dong","구월동","九月洞"],["incheon","松岛","Songdo","송도","松島"],
["incheon","桂阳","Gyeyang","계양","桂陽"],
["gwangju","忠壮路","Chungjangno","충장로","忠壮路"],["gwangju","上武","Sangmu","상무","上武"],
["daejeon","屯山","Dunsan","둔산","屯山"],["daejeon","银杏洞","Eunhaeng-dong","은행동","銀杏洞"],
["suwon","水原站","Suwon Station","수원역","水原駅"],["suwon","光教","Gwanggyo","광교","光教"],
["ulsan","三山","Samsan","삼산","三山"],["jeonju","客舍街","Gaeksa-gil","객사길","客舎街"],
["cheongju","城安街","Seongan-gil","성안길","城安街"],["gangneung","中央洞","Jungang-dong","중앙동","中央洞"],
["chuncheon","明洞","Myeongdong","명동","明洞"],["pohang","迎日台","Yeongildae","영일대","迎日台"],
["changwon","上南","Sangnam","상남","上南"]],"10:00–22:30","olive");
addChain("sephora",["丝芙兰","Sephora","세포라","セフォラ"],["店","","점","店"],[
["beijing","王府井","Wangfujing","왕푸징","王府井"],["beijing","国贸","China World","궈마오","国貿"],
["shanghai","港汇恒隆","Grand Gateway 66","강후이항룽","港匯恒隆"],["shanghai","环球港","Global Harbor","환추강","環球港"],
["guangzhou","正佳广场","Grandview Mall","정자광장","正佳広場"],["shenzhen","海岸城","Coastal City","해안청","海岸城"],
["chengdu","太古里","Taikoo Li","타이쿠리","太古里"],["hangzhou","湖滨银泰","Hubin Yintai","후빈인타이","湖浜銀泰"],
["nanjing","德基广场","Deji Plaza","더지광장","徳基広場"],["wuhan","楚河汉街","Chu River Han Street","추허한제","楚河漢街"],
["xian","赛格国际","Saga International","싸이거궈지","賽格国際"],["chongqing","解放碑","Jiefangbei","제팡베이","解放碑"],
["suzhou","苏州中心","Suzhou Center","쑤저우중심","蘇州中心"],["changsha","IFS","IFS","IFS","IFS"],
["qingdao","万象城","MixC","완샹청","万象城"],["dalian","恒隆广场","Olympia 66","항룽광장","恒隆広場"],
["xiamen","SM城市广场","SM City Plaza","SM도시광장","SM城市広場"],
["losangeles","好莱坞","Hollywood","할리우드","ハリウッド"],["sanfrancisco","联合广场","Union Square","유니언스퀘어","ユニオンスクエア"],
["toronto","伊顿中心","Eaton Centre","이튼센터","イートンセンター"],["singapore","ION乌节路","ION Orchard","ION 오차드","IONオーチャード"],
["kualalumpur","KLCC","KLCC","KLCC","KLCC"],["sydney","QVB","QVB","QVB","QVB"],
["dubai","Dubai Mall","Dubai Mall","두바이몰","ドバイモール"]],"10:00–22:00","sephora");
addChain("drugstore",["松本清","Matsumoto Kiyoshi","마쓰모토키요시","マツモトキヨシ"],["店","","점","店"],[
["tokyo","新宿","Shinjuku","신주쿠","新宿"],["tokyo","池袋","Ikebukuro","이케부쿠로","池袋"],
["tokyo","银座","Ginza","긴자","銀座"],["tokyo","上野","Ueno","우에노","上野"],
["osaka","梅田","Umeda","우메다","梅田"],["kyoto","河原町","Kawaramachi","가와라마치","河原町"],
["fukuoka","天神","Tenjin","텐진","天神"],["sapporo","狸小路","Tanukikoji","다누키코지","狸小路"],
["yokohama","横滨站西口","Yokohama Station West","요코하마역 서쪽","横浜駅西口"],
["nagoya","名古屋站","Nagoya Station","나고야역","名古屋駅"]],"10:00–22:00","drugJP");
addChain("watsons",["屈臣氏","Watsons","왓슨스","ワトソンズ"],["店","","점","店"],[
["beijing","三里屯","Sanlitun","싼리툰","三里屯"],["shanghai","南京东路","Nanjing East Road","난징동로","南京東路"],
["guangzhou","北京路","Beijing Road","베이징루","北京路"],["shenzhen","东门","Dongmen","둥먼","東門"],
["chengdu","春熙路","Chunxi Road","춘시루","春熙路"],["hangzhou","湖滨","Hubin","후빈","湖浜"],
["hongkong","尖沙咀","Tsim Sha Tsui","침사추이","尖沙咀"],["taipei","西门町","Ximending","시먼딩","西門町"]],"10:00–22:00","watsons");
/* ---- 门店扩充：韩国百货 / 免税 / 旗舰店 ---- */
[["seoul","乐天百货蚕室店","Lotte Department Store Jamsil","롯데백화점 잠실점","ロッテ百貨店蚕室店","蚕室","Jamsil","잠실","蚕室"],
["seoul","新世界百货本店","Shinsegae Main Store","신세계백화점 본점","新世界百貨店本店","会贤","Hoehyeon","회현","会賢"],
["seoul","现代百货狎鸥亭本店","Hyundai Apgujeong Main","현대백화점 압구정본점","現代百貨店狎鴎亭本店","狎鸥亭","Apgujeong","압구정","狎鴎亭"],
["seoul","现代百货木洞店","Hyundai Mokdong","현대백화점 목동점","現代百貨店木洞店","木洞","Mokdong","목동","木洞"],
["seoul","乐天百货江南店","Lotte Gangnam","롯데백화점 강남점","ロッテ百貨店江南店","大峙洞","Daechi-dong","대치동","大峙洞"],
["seoul","现代百货贸易中心店","Hyundai Trade Center","현대백화점 무역센터점","現代百貨店貿易センター店","三成洞","Samseong-dong","삼성동","三成洞"],
["busan","新世界百货釜山Centum City店","Shinsegae Centum City","신세계백화점 센텀시티점","新世界百貨店センタムシティ店","海云台","Haeundae","해운대","海雲台"],
["busan","乐天百货釜山光复店","Lotte Busan Gwangbok","롯데백화점 부산광복점","ロッテ百貨店釜山光復店","光复洞","Gwangbok-dong","광복동","光復洞"],
["busan","现代百货釜山店","Hyundai Busan","현대백화점 부산점","現代百貨店釜山店","凡一洞","Beomil-dong","범일동","凡一洞"],
["daegu","乐天百货大邱店","Lotte Daegu","롯데백화점 대구점","ロッテ百貨店大邱店","漆星洞","Chilseong-dong","칠성동","漆星洞"],
["daegu","新世界百货大邱店","Shinsegae Daegu","신세계백화점 대구점","新世界百貨店大邱店","东大邱","Dongdaegu","동대구","東大邱"],
["incheon","乐天百货仁川店","Lotte Incheon","롯데백화점 인천점","ロッテ百貨店仁川店","九月洞","Guwol-dong","구월동","九月洞"],
["gwangju","新世界百货光州店","Shinsegae Gwangju","신세계백화점 광주점","新世界百貨店光州店","光泉洞","Gwangcheon-dong","광천동","光泉洞"],
["gwangju","乐天百货光州店","Lotte Gwangju","롯데백화점 광주점","ロッテ百貨店光州店","大仁洞","Daein-dong","대인동","大仁洞"],
["daejeon","新世界百货大田Art&Science店","Shinsegae Daejeon Art&Science","신세계백화점 대전 아트앤사이언스점","新世界百貨店大田アート＆サイエンス店","道龙洞","Doryong-dong","도룡동","道龍洞"],
["suwon","乐天百货水原店","Lotte Suwon","롯데백화점 수원점","ロッテ百貨店水原店","水原站","Suwon Station","수원역","水原駅"],
["ulsan","现代百货蔚山店","Hyundai Ulsan","현대백화점 울산점","現代百貨店蔚山店","三山洞","Samsan-dong","삼산동","三山洞"],
["jeonju","乐天百货全州店","Lotte Jeonju","롯데백화점 전주점","ロッテ百貨店全州店","孝子洞","Hyoja-dong","효자동","孝子洞"],
["jeju","乐天百货济州店","Lotte Jeju","롯데백화점 제주점","ロッテ百貨店済州店","莲洞","Yeon-dong","연동","蓮洞"]
].forEach(function(x){addStore(x[0],"dept",[x[1],x[2],x[3],x[4]],[x[5],x[6],x[7],x[8]],"10:30–20:00","deptKR");});
[["seoul","乐天免税店蚕室店","Lotte Duty Free Jamsil","롯데면세점 잠실점","ロッテ免税店蚕室店","蚕室","Jamsil","잠실","蚕室"],
["seoul","现代百货免税店江南店","Hyundai Duty Free Gangnam","현대백화점면세점 강남점","現代百貨店免税店江南店","三成洞","Samseong-dong","삼성동","三成洞"],
["seoul","现代百货免税店东大门店","Hyundai Duty Free Dongdaemun","현대백화점면세점 동대문점","現代百貨店免税店東大門店","东大门","Dongdaemun","동대문","東大門"],
["seoul","新世界免税店江南店","Shinsegae Duty Free Gangnam","신세계면세점 강남점","新世界免税店江南店","江南","Gangnam","강남","江南"],
["jeju","乐天免税店济州店","Lotte Duty Free Jeju","롯데면세점 제주점","ロッテ免税店済州店","莲洞","Yeon-dong","연동","蓮洞"],
["jeju","JDC济州免税店","JDC Jeju Duty Free","JDC 제주면세점","JDC済州免税店","济州国际机场","Jeju International Airport","제주국제공항","済州国際空港"],
["incheon","乐天免税店仁川机场店","Lotte Duty Free Incheon Airport","롯데면세점 인천공항점","ロッテ免税店仁川空港店","仁川国际机场","Incheon International Airport","인천국제공항","仁川国際空港"],
["incheon","新世界免税店仁川机场店","Shinsegae Duty Free Incheon Airport","신세계면세점 인천공항점","新世界免税店仁川空港店","仁川国际机场","Incheon International Airport","인천국제공항","仁川国際空港"],
["incheon","新罗免税店仁川机场店","The Shilla Duty Free Incheon Airport","신라면세점 인천공항점","新羅免税店仁川空港店","仁川国际机场","Incheon International Airport","인천국제공항","仁川国際空港"]
].forEach(function(x){addStore(x[0],"dutyfree",[x[1],x[2],x[3],x[4]],[x[5],x[6],x[7],x[8]],"09:30–20:00","dutyKR");});
addStore("seoul","flagship",["雪花秀北村旗舰店","Sulwhasoo Bukchon Flagship","설화수 북촌 플래그십","雪花秀北村フラッグシップ"],["北村","Bukchon","북촌","北村"],"10:00–20:00","brand:雪花秀");
addStore("seoul","flagship",["兰芝明洞店","LANEIGE Myeongdong","라네즈 명동점","ラネージュ明洞店"],["明洞","Myeongdong","명동","明洞"],"10:00–22:00","brand:兰芝");
addStore("seoul","flagship",["自然乐园明洞店","NATURE REPUBLIC Myeongdong","네이처리퍼블릭 명동점","ネイチャーリパブリック明洞店"],["明洞","Myeongdong","명동","明洞"],"10:00–22:00","brand:自然乐园");
addStore("seoul","flagship",["菲诗小铺明洞店","THE FACE SHOP Myeongdong","더페이스샵 명동점","ザフェイスショップ明洞店"],["明洞","Myeongdong","명동","明洞"],"10:00–22:00","brand:菲诗小铺");
addStore("seoul","flagship",["谜尚明洞店","MISSHA Myeongdong","미샤 명동점","ミシャ明洞店"],["明洞","Myeongdong","명동","明洞"],"10:00–22:00","brand:谜尚");
addStore("seoul","flagship",["思亲肤明洞店","SKINFOOD Myeongdong","스킨푸드 명동점","スキンフード明洞店"],["明洞","Myeongdong","명동","明洞"],"10:00–22:00","brand:思亲肤");
addStore("seoul","flagship",["3CE STYLENANDA Pink Hotel明洞店","3CE STYLENANDA Pink Hotel Myeongdong","3CE 스타일난다 핑크호텔 명동점","3CE STYLENANDAピンクホテル明洞店"],["明洞","Myeongdong","명동","明洞"],"11:00–22:00","brand:3CE");
addStore("seoul","flagship",["伊蒂之屋弘大店","ETUDE Hongdae","에뛰드 홍대점","エチュード弘大店"],["弘大","Hongdae","홍대","弘大"],"10:00–22:00","brand:伊蒂之屋");
addStore("seoul","flagship",["爱茉莉圣水","Amore Seongsu","아모레 성수","アモーレ聖水"],["圣水洞","Seongsu-dong","성수동","聖水洞"],"10:30–20:30","amore");
addStore("jeju","flagship",["悦诗风吟济州小屋","innisfree Jeju House","이니스프리 제주하우스","イニスフリー済州ハウス"],["济州","Jeju","제주","済州"],"09:00–18:00","brand:悦诗风吟");
/* ---- 门店扩充：中国百货 ---- */
[["beijing","北京国贸商城","China World Mall Beijing","베이징 궈마오상청","北京国貿商城","国贸","Guomao","궈마오","国貿"],
["shanghai","上海国金中心","Shanghai IFC","상하이 궈진중심","上海国金中心","陆家嘴","Lujiazui","루자쭈이","陸家嘴"],
["shanghai","上海新世界大丸百货","Shanghai New World Daimaru","상하이 신스제 다이마루","上海新世界大丸百貨","南京东路","Nanjing East Road","난징동로","南京東路"],
["guangzhou","广州天环广场","Parc Central Guangzhou","광저우 톈환광장","広州天環広場","天河","Tianhe","톈허","天河"],
["shenzhen","深圳万象天地","Shenzhen MixC World","선전 완샹톈디","深圳万象天地","南山","Nanshan","난산","南山"],
["chengdu","成都远洋太古里","Sino-Ocean Taikoo Li Chengdu","청두 타이쿠리","成都遠洋太古里","春熙路","Chunxi Road","춘시루","春熙路"],
["hangzhou","杭州大厦","Hangzhou Tower","항저우 다샤","杭州大厦","武林广场","Wulin Square","우린광장","武林広場"],
["nanjing","南京德基广场","Deji Plaza Nanjing","난징 더지광장","南京徳基広場","新街口","Xinjiekou","신제커우","新街口"],
["wuhan","武汉国际广场","Wuhan International Plaza","우한 궈지광장","武漢国際広場","解放大道","Jiefang Avenue","제팡다다오","解放大道"],
["xian","西安SKP","Xi'an SKP","시안 SKP","西安SKP","永宁门","Yongningmen","융닝먼","永寧門"],
["chongqing","重庆IFS国金中心","Chongqing IFS","충칭 IFS","重慶IFS","江北嘴","Jiangbeizui","장베이쭈이","江北嘴"],
["tianjin","天津海信广场","Hisense Plaza Tianjin","톈진 하이신광장","天津海信広場","小白楼","Xiaobailou","샤오바이러우","小白楼"],
["suzhou","苏州美罗商城","Suzhou Metro Mall","쑤저우 메이뤄상청","蘇州美羅商城","观前街","Guanqian Street","관첸제","観前街"],
["changsha","长沙IFS","Changsha IFS","창사 IFS","長沙IFS","五一广场","Wuyi Square","우이광장","五一広場"],
["qingdao","青岛海信广场","Hisense Plaza Qingdao","칭다오 하이신광장","青島海信広場","五四广场","May Fourth Square","우쓰광장","五四広場"],
["dalian","大连时代广场","Dalian Times Square","다롄 스다이광장","大連時代広場","人民路","Renmin Road","런민루","人民路"],
["shenyang","沈阳万象城","Shenyang MixC","선양 완샹청","瀋陽万象城","青年大街","Qingnian Avenue","칭녠다제","青年大街"],
["harbin","哈尔滨远大购物中心","Harbin Yuanda Shopping Center","하얼빈 위안다 쇼핑센터","ハルビン遠大ショッピングセンター","南岗","Nangang","난강","南崗"],
["kunming","昆明金格百货","Kunming Jin Ge Department Store","쿤밍 진거 백화점","昆明金格百貨","北京路","Beijing Road","베이징루","北京路"],
["zhengzhou","郑州丹尼斯大卫城","Dennis David City Zhengzhou","정저우 데니스 다웨이청","鄭州丹尼斯大衛城","二七广场","Erqi Square","얼치광장","二七広場"],
["xiamen","厦门磐基中心","Xiamen Panji Center","샤먼 판지중심","廈門磐基中心","莲花","Lianhua","롄화","蓮花"]
].forEach(function(x){addStore(x[0],"dept",[x[1],x[2],x[3],x[4]],[x[5],x[6],x[7],x[8]],"10:00–22:00","deptCN");});
/* ---- 门店扩充：日本百货 / 药妆 / 旗舰店 ---- */
[["tokyo","银座三越","Ginza Mitsukoshi","긴자 미츠코시","銀座三越","银座","Ginza","긴자","銀座"],
["tokyo","松屋银座","Matsuya Ginza","마쓰야 긴자","松屋銀座","银座","Ginza","긴자","銀座"],
["tokyo","新宿高岛屋","Takashimaya Shinjuku","다카시마야 신주쿠점","高島屋新宿店","新宿","Shinjuku","신주쿠","新宿"],
["tokyo","池袋西武","Seibu Ikebukuro","세이부 이케부쿠로점","西武池袋店","池袋","Ikebukuro","이케부쿠로","池袋"],
["osaka","大阪大丸心斋桥店","Daimaru Shinsaibashi","다이마루 신사이바시점","大丸心斎橋店","心斋桥","Shinsaibashi","신사이바시","心斎橋"],
["osaka","大阪高岛屋难波店","Takashimaya Osaka Namba","다카시마야 오사카 난바점","高島屋大阪難波店","难波","Namba","난바","難波"],
["kyoto","京都伊势丹","JR Kyoto Isetan","교토 이세탄","ジェイアール京都伊勢丹","京都站","Kyoto Station","교토역","京都駅"],
["fukuoka","福冈岩田屋","Iwataya Fukuoka","후쿠오카 이와타야","福岡岩田屋","天神","Tenjin","텐진","天神"],
["sapporo","札幌大丸","Daimaru Sapporo","다이마루 삿포로점","大丸札幌店","札幌站","Sapporo Station","삿포로역","札幌駅"],
["sendai","仙台藤崎","Fujisaki Sendai","센다이 후지사키","仙台藤崎","一番町","Ichibancho","이치반초","一番町"],
["yokohama","横滨高岛屋","Takashimaya Yokohama","다카시마야 요코하마점","高島屋横浜店","横滨站","Yokohama Station","요코하마역","横浜駅"],
["kobe","神户大丸","Daimaru Kobe","다이마루 고베점","大丸神戸店","元町","Motomachi","모토마치","元町"],
["hiroshima","广岛三越","Mitsukoshi Hiroshima","미츠코시 히로시마점","広島三越","胡町","Ebisu-cho","에비스초","胡町"]
].forEach(function(x){addStore(x[0],"dept",[x[1],x[2],x[3],x[4]],[x[5],x[6],x[7],x[8]],"10:00–20:00","deptJP");});
addStore("tokyo","drugstore",["唐吉诃德涩谷本店","Don Quijote Shibuya Main","돈키호테 시부야 본점","ドン・キホーテ渋谷本店"],["涩谷","Shibuya","시부야","渋谷"],"24小时","drugJP");
addStore("osaka","drugstore",["唐吉诃德道顿堀店","Don Quijote Dotonbori","돈키호테 도톤보리점","ドン・キホーテ道頓堀店"],["道顿堀","Dotonbori","도톤보리","道頓堀"],"24小时","drugJP");
addStore("osaka","drugstore",["大国药妆心斋桥店","Daikoku Drug Shinsaibashi","다이코쿠 드럭 신사이바시점","ダイコクドラッグ心斎橋店"],["心斋桥","Shinsaibashi","신사이바시","心斎橋"],"10:00–22:00","drugJP");
addStore("kyoto","drugstore",["杉药局京都四条店","Sugi Pharmacy Kyoto Shijo","스기약국 교토 시조점","スギ薬局京都四条店"],["四条","Shijo","시조","四条"],"10:00–22:00","drugJP");
addStore("tokyo","cosme",["@cosme TOKYO原宿店","@cosme TOKYO Harajuku","@cosme TOKYO 하라주쿠점","@cosme TOKYO原宿店"],["原宿","Harajuku","하라주쿠","原宿"],"11:00–21:00","cosme");
addStore("tokyo","flagship",["资生堂银座旗舰店","SHISEIDO THE STORE Ginza","시세이도 긴자 플래그십","SHISEIDO THE STORE銀座"],["银座","Ginza","긴자","銀座"],"11:00–20:00","brand:资生堂");
addStore("okinawa","dutyfree",["DFS冲绳那霸","DFS Okinawa Naha","DFS 오키나와 나하","DFS沖縄那覇"],["那霸","Naha","나하","那覇"],"09:00–21:00","dutyINTL");
/* ---- 门店扩充：港台与国际 ---- */
addStore("hongkong","dept",["香港海港城","Harbour City Hong Kong","홍콩 하버시티","香港ハーバーシティ"],["尖沙咀","Tsim Sha Tsui","침사추이","尖沙咀"],"10:00–22:00","deptINTL");
addStore("hongkong","dutyfree",["DFS香港T广场","DFS T Galleria Hong Kong","DFS 홍콩 T갤러리아","DFS香港Tギャラリア"],["尖沙咀东","Tsim Sha Tsui East","침사추이동","尖沙咀東"],"10:00–22:00","dutyINTL");
addStore("hongkong","sasa",["莎莎铜锣湾店","Sasa Causeway Bay","사사 코즈웨이베이점","ササ銅鑼湾店"],["铜锣湾","Causeway Bay","코즈웨이베이","銅鑼湾"],"10:00–22:00","watsons");
addStore("taipei","dept",["台北101","Taipei 101","타이베이 101","台北101"],["信义","Xinyi","신이","信義"],"11:00–21:30","deptINTL");
addStore("taipei","dept",["新光三越台北信义店","Shin Kong Mitsukoshi Taipei Xinyi","신광미츠코시 타이베이 신이점","新光三越台北信義店"],["信义","Xinyi","신이","信義"],"11:00–21:30","deptINTL");
addStore("taipei","drugstore",["康是美西门町店","Cosmed Ximending","코스메드 시먼딩점","康是美西門町店"],["西门町","Ximending","시먼딩","西門町"],"10:00–22:00","watsons");
addStore("singapore","dept",["新加坡义安城高岛屋","Takashimaya Ngee Ann City Singapore","싱가포르 다카시마야 니안시티","シンガポール高島屋義安城"],["乌节路","Orchard Road","오차드로","オーチャードロード"],"10:00–21:30","deptINTL");
/* ---- 门店分层：国家 → 道/省/都道府县 → 城市/郡 → 门店 ---- */
XT2.zh.allProv="全部地区";XT2.en.allProv="All regions";XT2.ko.allProv="전체 지역";XT2.ja.allProv="全地域";
XT2.zh.searchCity="搜索城市";XT2.en.searchCity="Search city";
XT2.ko.searchCity="도시 검색";XT2.ja.searchCity="都市検索";
XT2.zh.locatorNote="当地主要销售渠道，准确分店位置点下方地图查询";
XT2.en.locatorNote="Main local sales channel — tap a map below for the exact branch";
XT2.ko.locatorNote="현지 주요 판매 채널 · 정확한 매장 위치는 아래 지도에서 확인";
XT2.ja.locatorNote="現地の主要販売チャネル・正確な店舗位置は下の地図で確認";
XT2.zh.tapZoom="点图放大";XT2.en.tapZoom="Tap image to zoom";XT2.ko.tapZoom="이미지를 눌러 확대";XT2.ja.tapZoom="画像をタップで拡大";
var PROVINCES={
KR:[["seoul",["首尔特别市","Seoul","서울특별시","ソウル特別市"]],
["busan",["釜山广域市","Busan","부산광역시","釜山広域市"]],
["daegu",["大邱广域市","Daegu","대구광역시","大邱広域市"]],
["incheon",["仁川广域市","Incheon","인천광역시","仁川広域市"]],
["gwangju",["光州广域市","Gwangju","광주광역시","光州広域市"]],
["daejeon",["大田广域市","Daejeon","대전광역시","大田広域市"]],
["ulsan",["蔚山广域市","Ulsan","울산광역시","蔚山広域市"]],
["sejong",["世宗特别自治市","Sejong","세종특별자치시","世宗特別自治市"]],
["gyeonggi",["京畿道","Gyeonggi-do","경기도","京畿道"]],
["gangwon",["江原特别自治道","Gangwon-do","강원특별자치도","江原特別自治道"]],
["chungbuk",["忠清北道","Chungcheongbuk-do","충청북도","忠清北道"]],
["chungnam",["忠清南道","Chungcheongnam-do","충청남도","忠清南道"]],
["jeonbuk",["全北特别自治道","Jeonbuk-do","전북특별자치도","全北特別自治道"]],
["jeonnam",["全罗南道","Jeollanam-do","전라남도","全羅南道"]],
["gyeongbuk",["庆尚北道","Gyeongsangbuk-do","경상북도","慶尚北道"]],
["gyeongnam",["庆尚南道","Gyeongsangnam-do","경상남도","慶尚南道"]],
["jeju",["济州特别自治道","Jeju-do","제주특별자치도","済州特別自治道"]]],
CN:[["beijing",["北京市","Beijing","베이징시","北京市"]],
["shanghai",["上海市","Shanghai","상하이시","上海市"]],
["guangdong",["广东省","Guangdong","광둥성","広東省"]],
["sichuan",["四川省","Sichuan","쓰촨성","四川省"]],
["zhejiang",["浙江省","Zhejiang","저장성","浙江省"]],
["jiangsu",["江苏省","Jiangsu","장쑤성","江蘇省"]],
["hubei",["湖北省","Hubei","후베이성","湖北省"]],
["shaanxi",["陕西省","Shaanxi","산시성","陝西省"]],
["chongqing",["重庆市","Chongqing","충칭시","重慶市"]],
["tianjin",["天津市","Tianjin","톈진시","天津市"]],
["hunan",["湖南省","Hunan","후난성","湖南省"]],
["shandong",["山东省","Shandong","산둥성","山東省"]],
["liaoning",["辽宁省","Liaoning","랴오닝성","遼寧省"]],
["fujian",["福建省","Fujian","푸젠성","福建省"]],
["yunnan",["云南省","Yunnan","윈난성","雲南省"]],
["henan",["河南省","Henan","허난성","河南省"]],
["heilongjiang",["黑龙江省","Heilongjiang","헤이룽장성","黒竜江省"]],
["hongkong",["香港特别行政区","Hong Kong SAR","홍콩특별행정구","香港特別行政区"]],
["taiwan",["台湾地区","Taiwan","타이완","台湾"]]],
JP:[["tokyo",["东京都","Tokyo","도쿄도","東京都"]],
["osaka",["大阪府","Osaka","오사카부","大阪府"]],
["kyoto",["京都府","Kyoto","교토부","京都府"]],
["aichi",["爱知县","Aichi","아이치현","愛知県"]],
["fukuoka",["福冈县","Fukuoka","후쿠오카현","福岡県"]],
["hokkaido",["北海道","Hokkaido","홋카이도","北海道"]],
["miyagi",["宫城县","Miyagi","미야기현","宮城県"]],
["kanagawa",["神奈川县","Kanagawa","가나가와현","神奈川県"]],
["hyogo",["兵库县","Hyogo","효고현","兵庫県"]],
["hiroshima",["广岛县","Hiroshima","히로시마현","広島県"]],
["okinawa",["冲绳县","Okinawa","오키나와현","沖縄県"]]],
INTL:[["usa",["美国","United States","미국","アメリカ"]],
["france",["法国","France","프랑스","フランス"]],
["uk",["英国","United Kingdom","영국","イギリス"]],
["thailand",["泰国","Thailand","태국","タイ"]],
["singapore",["新加坡","Singapore","싱가포르","シンガポール"]],
["malaysia",["马来西亚","Malaysia","말레이시아","マレーシア"]],
["australia",["澳大利亚","Australia","호주","オーストラリア"]],
["uae",["阿联酋","UAE","아랍에미리트","UAE"]],
["canada",["加拿大","Canada","캐나다","カナダ"]]]};
var CITY_PROV={beijing:"beijing",shanghai:"shanghai",guangzhou:"guangdong",shenzhen:"guangdong",
chengdu:"sichuan",hangzhou:"zhejiang",nanjing:"jiangsu",suzhou:"jiangsu",wuhan:"hubei",xian:"shaanxi",
chongqing:"chongqing",tianjin:"tianjin",changsha:"hunan",qingdao:"shandong",dalian:"liaoning",
shenyang:"liaoning",xiamen:"fujian",kunming:"yunnan",zhengzhou:"henan",harbin:"heilongjiang",
hongkong:"hongkong",taipei:"taiwan",
tokyo:"tokyo",osaka:"osaka",kyoto:"kyoto",nagoya:"aichi",fukuoka:"fukuoka",sapporo:"hokkaido",
sendai:"miyagi",yokohama:"kanagawa",kobe:"hyogo",hiroshima:"hiroshima",okinawa:"okinawa",
newyork:"usa",losangeles:"usa",sanfrancisco:"usa",paris:"france",london:"uk",bangkok:"thailand",
singapore:"singapore",kualalumpur:"malaysia",sydney:"australia",dubai:"uae",toronto:"canada"};
/* 韩国全部市/郡：[key, 道, 中文, English, 한국어, 日本語] */
var KR_CITIES=[
["seoul", "seoul", "首尔", "Seoul", "서울", "ソウル"],
["busan", "busan", "釜山", "Busan", "부산", "釜山"],
["daegu", "daegu", "大邱", "Daegu", "대구", "大邱"],
["gunwi", "daegu", "军威郡", "Gunwi", "군위군", "軍威郡"],
["incheon", "incheon", "仁川", "Incheon", "인천", "仁川"],
["gwangju", "gwangju", "光州", "Gwangju", "광주", "光州"],
["daejeon", "daejeon", "大田", "Daejeon", "대전", "大田"],
["ulsan", "ulsan", "蔚山", "Ulsan", "울산", "蔚山"],
["sejong", "sejong", "世宗", "Sejong", "세종", "世宗"],
["suwon", "gyeonggi", "水原", "Suwon", "수원", "水原"],
["seongnam", "gyeonggi", "城南", "Seongnam", "성남", "城南"],
["goyang", "gyeonggi", "高阳", "Goyang", "고양", "高陽"],
["yongin", "gyeonggi", "龙仁", "Yongin", "용인", "龍仁"],
["bucheon", "gyeonggi", "富川", "Bucheon", "부천", "富川"],
["ansan", "gyeonggi", "安山", "Ansan", "안산", "安山"],
["anyang", "gyeonggi", "安养", "Anyang", "안양", "安養"],
["namyangju", "gyeonggi", "南杨州", "Namyangju", "남양주", "南楊州"],
["hwaseong", "gyeonggi", "华城", "Hwaseong", "화성", "華城"],
["pyeongtaek", "gyeonggi", "平泽", "Pyeongtaek", "평택", "平沢"],
["uijeongbu", "gyeonggi", "议政府", "Uijeongbu", "의정부", "議政府"],
["siheung", "gyeonggi", "始兴", "Siheung", "시흥", "始興"],
["paju", "gyeonggi", "坡州", "Paju", "파주", "坡州"],
["gimpo", "gyeonggi", "金浦", "Gimpo", "김포", "金浦"],
["gwangmyeong", "gyeonggi", "光明", "Gwangmyeong", "광명", "光明"],
["gwangju-gg", "gyeonggi", "广州（京畿）", "Gwangju (Gyeonggi)", "광주 (경기)", "広州（京畿）"],
["gunpo", "gyeonggi", "军浦", "Gunpo", "군포", "軍浦"],
["hanam", "gyeonggi", "河南", "Hanam", "하남", "河南"],
["osan", "gyeonggi", "乌山", "Osan", "오산", "烏山"],
["yangju", "gyeonggi", "杨州", "Yangju", "양주", "楊州"],
["icheon", "gyeonggi", "利川", "Icheon", "이천", "利川"],
["anseong", "gyeonggi", "安城", "Anseong", "안성", "安城"],
["guri", "gyeonggi", "九里", "Guri", "구리", "九里"],
["uiwang", "gyeonggi", "义王", "Uiwang", "의왕", "義王"],
["pocheon", "gyeonggi", "抱川", "Pocheon", "포천", "抱川"],
["yangpyeong", "gyeonggi", "杨平郡", "Yangpyeong", "양평군", "楊平郡"],
["yeoju", "gyeonggi", "骊州", "Yeoju", "여주", "驪州"],
["dongducheon", "gyeonggi", "东豆川", "Dongducheon", "동두천", "東豆川"],
["gwacheon", "gyeonggi", "果川", "Gwacheon", "과천", "果川"],
["gapyeong", "gyeonggi", "加平郡", "Gapyeong", "가평군", "加平郡"],
["yeoncheon", "gyeonggi", "涟川郡", "Yeoncheon", "연천군", "漣川郡"],
["chuncheon", "gangwon", "春川", "Chuncheon", "춘천", "春川"],
["wonju", "gangwon", "原州", "Wonju", "원주", "原州"],
["gangneung", "gangwon", "江陵", "Gangneung", "강릉", "江陵"],
["donghae", "gangwon", "东海", "Donghae", "동해", "東海"],
["taebaek", "gangwon", "太白", "Taebaek", "태백", "太白"],
["sokcho", "gangwon", "束草", "Sokcho", "속초", "束草"],
["samcheok", "gangwon", "三陟", "Samcheok", "삼척", "三陟"],
["hongcheon", "gangwon", "洪川郡", "Hongcheon", "홍천군", "洪川郡"],
["hoengseong", "gangwon", "横城郡", "Hoengseong", "횡성군", "横城郡"],
["yeongwol", "gangwon", "宁越郡", "Yeongwol", "영월군", "寧越郡"],
["pyeongchang", "gangwon", "平昌郡", "Pyeongchang", "평창군", "平昌郡"],
["jeongseon", "gangwon", "旌善郡", "Jeongseon", "정선군", "旌善郡"],
["cheorwon", "gangwon", "铁原郡", "Cheorwon", "철원군", "鉄原郡"],
["hwacheon", "gangwon", "华川郡", "Hwacheon", "화천군", "華川郡"],
["yanggu", "gangwon", "杨口郡", "Yanggu", "양구군", "楊口郡"],
["inje", "gangwon", "麟蹄郡", "Inje", "인제군", "麟蹄郡"],
["goseong-gw", "gangwon", "高城郡（江原）", "Goseong (Gangwon)", "고성군 (강원)", "高城郡（江原）"],
["yangyang", "gangwon", "襄阳郡", "Yangyang", "양양군", "襄陽郡"],
["cheongju", "chungbuk", "清州", "Cheongju", "청주", "清州"],
["chungju", "chungbuk", "忠州", "Chungju", "충주", "忠州"],
