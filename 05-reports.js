/* 颜选 GPT 审计可读源码 · 05-reports part 1/1
 * 来源: gpt-batch1-2026-12-21/work/index.html 第6个<script>块（原 27438 字符/111 行）
 * 内容: YX_REPORTS IIFE：检测报告数据与 viewReports，包裹 viewProduct/render
 * 说明: 仅为审计阅读拆分，超长数据行已展开为一行一条；按文件名顺序拼接即原脚本顺序。
 *       分片文件不是独立模块，不能单独运行；同名函数后定义覆盖先定义，见 docs/code-map.md。
 */

/* YX_REPORTS 2026-12-20 产品检测报告同步 */
(function(){
"use strict";
var REPORTS=[
{"id": "fda-lrp", "country": "US", "cat": "skincare", "result": "recall", "type": "recall", "date": "2025-03-11", "agency": ["美国食品药品管理局", "U.S. FDA", "미국 식품의약국", "米国食品医薬品局"], "brand": "La Roche-Posay", "product": ["理肤泉清痘净肤双重调理乳", "La Roche-Posay Effaclar Duo Dual Action Acne Treatment", "라로슈포제 에빠끌라 듀오", "ラロッシュポゼ エファクラ デュオ"], "batch": "MYX46W", "items": ["苯含量", "Benzene level", "벤젠 함량", "ベンゼン含有量"], "summary": ["过氧化苯甲酰祛痘产品检出苯含量升高，企业自愿在零售端召回该批次。", "Elevated benzene found in benzoyl peroxide acne product; voluntary retail-level recall of this lot.", "과산화벤조일 여드름 제품에서 벤젠 함량 상승이 확인되어 해당 제조번호를 자발적으로 회수했습니다.", "過酸化ベンゾイル配合のニキビ製品でベンゼン濃度上昇が確認され、該当ロットを自主回収しました。"], "url": "https://www.fda.gov/drugs/drug-alerts-and-statements/limited-number-voluntary-recalls-initiated-after-fda-testing-acne-products-benzene-findings-show", "match": "La Roche"},
{"id": "fda-wal1", "country": "US", "cat": "skincare", "result": "recall", "type": "recall", "date": "2025-03-11", "agency": ["美国食品药品管理局", "U.S. FDA", "미국 식품의약국", "米国食品医薬品局"], "brand": "Walgreens", "product": ["Walgreens祛痘洁面乳", "Walgreens Acne Control Cleanser", "월그린 여드름 클렌저", "Walgreens ニキビ洗顔料"], "batch": "23 09328", "items": ["苯含量", "Benzene level", "벤젠 함량", "ベンゼン含有量"], "summary": ["过氧化苯甲酰祛痘产品检出苯含量升高，企业自愿在零售端召回该批次。", "Elevated benzene found in benzoyl peroxide acne product; voluntary retail-level recall of this lot.", "과산화벤조일 여드름 제품에서 벤젠 함량 상승이 확인되어 해당 제조번호를 자발적으로 회수했습니다.", "過酸化ベンゾイル配合のニキビ製品でベンゼン濃度上昇が確認され、該当ロットを自主回収しました。"], "url": "https://www.fda.gov/drugs/drug-alerts-and-statements/limited-number-voluntary-recalls-initiated-after-fda-testing-acne-products-benzene-findings-show", "match": ""},
{"id": "fda-pro1", "country": "US", "cat": "skincare", "result": "recall", "type": "recall", "date": "2025-03-11", "agency": ["美国食品药品管理局", "U.S. FDA", "미국 식품의약국", "米国食品医薬品局"], "brand": "Proactiv", "product": ["Proactiv紧急祛痘膏5%", "Proactiv Emergency Blemish Relief Cream 5%", "프로액티브 응급 여드름 크림 5%", "プロアクティブ 緊急ニキビクリーム5%"], "batch": "V3305A; V3304A", "items": ["苯含量", "Benzene level", "벤젠 함량", "ベンゼン含有量"], "summary": ["过氧化苯甲酰祛痘产品检出苯含量升高，企业自愿在零售端召回该批次。", "Elevated benzene found in benzoyl peroxide acne product; voluntary retail-level recall of this lot.", "과산화벤조일 여드름 제품에서 벤젠 함량 상승이 확인되어 해당 제조번호를 자발적으로 회수했습니다.", "過酸化ベンゾイル配合のニキビ製品でベンゼン濃度上昇が確認され、該当ロットを自主回収しました。"], "url": "https://www.fda.gov/drugs/drug-alerts-and-statements/limited-number-voluntary-recalls-initiated-after-fda-testing-acne-products-benzene-findings-show", "match": ""},
{"id": "fda-pro2", "country": "US", "cat": "skincare", "result": "recall", "type": "recall", "date": "2025-03-11", "agency": ["美国食品药品管理局", "U.S. FDA", "미국 식품의약국", "米国食品医薬品局"], "brand": "Proactiv", "product": ["Proactiv去角质洁面", "Proactiv Skin Smoothing Exfoliator", "프로액티브 각질 제거제", "プロアクティブ 角質ケア洗顔料"], "batch": "V4204A", "items": ["苯含量", "Benzene level", "벤젠 함량", "ベンゼン含有量"], "summary": ["过氧化苯甲酰祛痘产品检出苯含量升高，企业自愿在零售端召回该批次。", "Elevated benzene found in benzoyl peroxide acne product; voluntary retail-level recall of this lot.", "과산화벤조일 여드름 제품에서 벤젠 함량 상승이 확인되어 해당 제조번호를 자발적으로 회수했습니다.", "過酸化ベンゾイル配合のニキビ製品でベンゼン濃度上昇が確認され、該当ロットを自主回収しました。"], "url": "https://www.fda.gov/drugs/drug-alerts-and-statements/limited-number-voluntary-recalls-initiated-after-fda-testing-acne-products-benzene-findings-show", "match": ""},
{"id": "fda-slmd", "country": "US", "cat": "skincare", "result": "recall", "type": "recall", "date": "2025-03-11", "agency": ["美国食品药品管理局", "U.S. FDA", "미국 식품의약국", "米国食品医薬品局"], "brand": "SLMD", "product": ["SLMD过氧化苯甲酰祛痘乳", "SLMD Benzoyl Peroxide Acne Lotion", "SLMD 과산화벤조일 여드름 로션", "SLMD 過酸化ベンゾイルニキビローション"], "batch": "2430600", "items": ["苯含量", "Benzene level", "벤젠 함량", "ベンゼン含有量"], "summary": ["过氧化苯甲酰祛痘产品检出苯含量升高，企业自愿在零售端召回该批次。", "Elevated benzene found in benzoyl peroxide acne product; voluntary retail-level recall of this lot.", "과산화벤조일 여드름 제품에서 벤젠 함량 상승이 확인되어 해당 제조번호를 자발적으로 회수했습니다.", "過酸化ベンゾイル配合のニキビ製品でベンゼン濃度上昇が確認され、該当ロットを自主回収しました。"], "url": "https://www.fda.gov/drugs/drug-alerts-and-statements/limited-number-voluntary-recalls-initiated-after-fda-testing-acne-products-benzene-findings-show", "match": ""},
{"id": "fda-wal2", "country": "US", "cat": "skincare", "result": "recall", "type": "recall", "date": "2025-03-11", "agency": ["美国食品药品管理局", "U.S. FDA", "미국 식품의약국", "米国食品医薬品局"], "brand": "Walgreens", "product": ["Walgreens润色祛痘膏", "Walgreens Tinted Acne Treatment Cream", "월그린 틴티드 여드름 크림", "Walgreens 色付きニキビクリーム"], "batch": "49707430", "items": ["苯含量", "Benzene level", "벤젠 함량", "ベンゼン含有量"], "summary": ["过氧化苯甲酰祛痘产品检出苯含量升高，企业自愿在零售端召回该批次。", "Elevated benzene found in benzoyl peroxide acne product; voluntary retail-level recall of this lot.", "과산화벤조일 여드름 제품에서 벤젠 함량 상승이 확인되어 해당 제조번호를 자발적으로 회수했습니다.", "過酸化ベンゾイル配合のニキビ製品でベンゼン濃度上昇が確認され、該当ロットを自主回収しました。"], "url": "https://www.fda.gov/drugs/drug-alerts-and-statements/limited-number-voluntary-recalls-initiated-after-fda-testing-acne-products-benzene-findings-show", "match": ""},
{"id": "nmpa-kosonma-shampoo", "country": "CN", "cat": "hair", "result": "fail", "type": "official", "date": "2025-04-03", "agency": ["国家药品监督管理局", "China NMPA", "중국 국가약품감독관리국", "中国国家薬品監督管理局"], "brand": "Kosonma", "product": ["Kosonma洗发液", "Kosonma Shampoo", "Kosonma 샴푸", "Kosonma シャンプー"], "batch": "2023-07-28生产", "items": ["甲基氯异噻唑啉酮类防腐剂", "MCI/MI preservative", "메틸클로로이소티아졸리논 방부제", "メチルクロロイソチアゾリノン防腐剤"], "summary": ["国家抽检防腐剂项目不符合规定。", "National sampling: preservative item non-compliant.", "국가 수거검사 방부제 항목 부적합.", "国家抽検で防腐剤項目が不適合。"], "url": "https://www.nmpa.gov.cn/xxgk/ggtg/hzhpggtg/hzhpchjgg/hzhpcjgjj/20250407174609154.html", "match": ""},
{"id": "nmpa-daiximei", "country": "CN", "cat": "mask", "result": "fail", "type": "official", "date": "2025-04-03", "agency": ["国家药品监督管理局", "China NMPA", "중국 국가약품감독관리국", "中国国家薬品監督管理局"], "brand": "黛西美", "product": ["黛西美巨补水天然海藻面膜", "Daiximei Seaweed Mask", "다이시메이 해조 마스크", "黛西美 海藻マスク"], "batch": "DXM2023/03/20", "items": ["菌落总数", "Total bacterial count", "총세균수", "一般細菌数"], "summary": ["菌落总数1.4×10³ CFU/g，限值≤1000 CFU/g。", "Bacterial count 1.4×10³ CFU/g, limit ≤1000 CFU/g.", "총세균수 1.4×10³ CFU/g, 기준 ≤1000 CFU/g.", "一般細菌数1.4×10³ CFU/g、基準≤1000 CFU/g。"], "url": "https://www.nmpa.gov.cn/xxgk/ggtg/hzhpggtg/hzhpchjgg/hzhpcjgjj/20250407174609154.html", "match": ""},
{"id": "nmpa-diewanhua", "country": "CN", "cat": "mask", "result": "fail", "type": "official", "date": "2025-04-03", "agency": ["国家药品监督管理局", "China NMPA", "중국 국가약품감독관리국", "中国国家薬品監督管理局"], "brand": "蝶婉花", "product": ["蝶婉花天然海藻面膜", "Diewanhua Seaweed Mask", "뎨완화 해조 마스크", "蝶婉花 海藻マスク"], "batch": "2024021801", "items": ["菌落总数", "Total bacterial count", "총세균수", "一般細菌数"], "summary": ["菌落总数1.2×10³ CFU/g，限值≤1000 CFU/g。", "Bacterial count 1.2×10³ CFU/g, limit ≤1000 CFU/g.", "총세균수 1.2×10³ CFU/g, 기준 ≤1000 CFU/g.", "一般細菌数1.2×10³ CFU/g、基準≤1000 CFU/g。"], "url": "https://www.nmpa.gov.cn/xxgk/ggtg/hzhpggtg/hzhpchjgg/hzhpcjgjj/20250407174609154.html", "match": ""},
{"id": "nmpa-bangwei", "country": "CN", "cat": "mask", "result": "fail", "type": "official", "date": "2025-04-03", "agency": ["国家药品监督管理局", "China NMPA", "중국 국가약품감독관리국", "中国国家薬品監督管理局"], "brand": "邦薇", "product": ["邦薇海藻胶原补水面膜", "Bangwei Seaweed Collagen Mask", "방웨이 해조 콜라겐 마스크", "邦薇 海藻コラーゲンマスク"], "batch": "YZ22090701F", "items": ["菌落总数", "Total bacterial count", "총세균수", "一般細菌数"], "summary": ["菌落总数7.5×10³ CFU/g，限值≤1000 CFU/g。", "Bacterial count 7.5×10³ CFU/g, limit ≤1000 CFU/g.", "총세균수 7.5×10³ CFU/g, 기준 ≤1000 CFU/g.", "一般細菌数7.5×10³ CFU/g、基準≤1000 CFU/g。"], "url": "https://www.nmpa.gov.cn/xxgk/ggtg/hzhpggtg/hzhpchjgg/hzhpcjgjj/20250407174609154.html", "match": ""},
{"id": "nmpa-youkezi", "country": "CN", "cat": "mask", "result": "fail", "type": "official", "date": "2025-04-03", "agency": ["国家药品监督管理局", "China NMPA", "중국 국가약품감독관리국", "中国国家薬品監督管理局"], "brand": "优卡姿", "product": ["优卡姿小颗粒海藻王面膜", "Youkezi Seaweed Mask", "유카쯔 해조 마스크", "優卡姿 海藻マスク"], "batch": "2024041101", "items": ["菌落总数", "Total bacterial count", "총세균수", "一般細菌数"], "summary": ["菌落总数2.7×10³ CFU/g，限值≤1000 CFU/g。", "Bacterial count 2.7×10³ CFU/g, limit ≤1000 CFU/g.", "총세균수 2.7×10³ CFU/g, 기준 ≤1000 CFU/g.", "一般細菌数2.7×10³ CFU/g、基準≤1000 CFU/g。"], "url": "https://www.nmpa.gov.cn/xxgk/ggtg/hzhpggtg/hzhpchjgg/hzhpcjgjj/20250407174609154.html", "match": ""},
{"id": "nmpa-mengyan", "country": "CN", "cat": "mask", "result": "fail", "type": "official", "date": "2025-01-20", "agency": ["国家药品监督管理局", "China NMPA", "중국 국가약품감독관리국", "中国国家薬品監督管理局"], "brand": "梦颜添美", "product": ["梦颜添美海藻嫩肤颗粒面膜", "Mengyantianmei Seaweed Mask", "멍옌톈메이 해조 마스크", "夢顔添美 海藻マスク"], "batch": "20230810", "items": ["菌落总数", "Total bacterial count", "총세균수", "一般細菌数"], "summary": ["菌落总数1.1×10⁵ CFU/g、霉菌酵母菌1.6×10² CFU/g，均超限值。", "Bacterial count 1.1×10⁵ CFU/g and mold/yeast 1.6×10² CFU/g, both above limits.", "총세균수 1.1×10⁵ CFU/g, 곰팡이·효모 1.6×10² CFU/g로 모두 기준 초과.", "一般細菌数1.1×10⁵ CFU/g、カビ・酵母1.6×10² CFU/gでいずれも基準超過。"], "url": "https://wen.hongyilan.com/60131.html", "match": ""},
{"id": "nmpa-osiyun", "country": "CN", "cat": "mask", "result": "fail", "type": "official", "date": "2025-01-20", "agency": ["国家药品监督管理局", "China NMPA", "중국 국가약품감독관리국", "中国国家薬品監督管理局"], "brand": "OSIYUN欧丝韵", "product": ["欧丝韵微酸积雪草小气泡面膜", "OSIYUN Centella Bubble Mask", "오시윤 병풀 버블 마스크", "OSIYUN ツボクサバブルマスク"], "batch": "", "items": ["菌落总数", "Total bacterial count", "총세균수", "一般細菌数"], "summary": ["菌落总数3.3×10⁶ CFU/g，限值≤1000 CFU/g。", "Bacterial count 3.3×10⁶ CFU/g, limit ≤1000 CFU/g.", "총세균수 3.3×10⁶ CFU/g, 기준 ≤1000 CFU/g.", "一般細菌数3.3×10⁶ CFU/g、基準≤1000 CFU/g。"], "url": "https://wen.hongyilan.com/60131.html", "match": ""},
{"id": "kca-tonymoly", "country": "KR", "cat": "sunscreen", "result": "fail", "type": "third", "date": "2025-06-26", "agency": ["韩国消费者院", "Korea Consumer Agency", "한국소비자원", "韓国消費者院"], "brand": "TONYMOLY", "product": ["托尼魅力绿茶水润防晒霜", "TONYMOLY Green Tea Moisture Sun Cream", "토니모리 더 촉촉 그린티 수분 선크림", "トニーモリー グリーンティー水分サンクリーム"], "batch": "", "items": ["4-MBC紫外线吸收剂/广告依据", "4-MBC UV filter / ad claims", "4-MBC 자외선 차단 성분·광고 근거", "4-MBC紫外線吸収剤・広告根拠"], "summary": ["含4-MBC（国内限值内），消费者院建议停用该成分；无依据宣称被要求改善。", "Contains 4-MBC (within Korean limit); agency advised discontinuing it and correcting unsubstantiated claims.", "4-MBC 함유(국내 기준 이내), 소비자원 사용 중단 권고 및 근거 없는 광고 개선 요구.", "4-MBC配合（韓国内基準内）、消費者院が使用中止を勧告し根拠のない表示の改善を要求。"], "url": "https://www.news1.kr/economy/trend/5826649", "match": "TONYMOLY"},
{"id": "kca-sidmool", "country": "KR", "cat": "sunscreen", "result": "fail", "type": "third", "date": "2025-06-26", "agency": ["韩国消费者院", "Korea Consumer Agency", "한국소비자원", "韓国消費者院"], "brand": "Sidmool", "product": ["Sidmool保湿防晒", "Sidmool Ultra Facial Moisturizing Sunscreen", "시드물 울트라 안면 모이스처 라이징", "シドムル 保湿日焼け止め"], "batch": "", "items": ["功能性宣称/广告依据", "Functional claims / ad substantiation", "기능성 표시·광고 근거", "機能性表示・広告根拠"], "summary": ["消费者院调查38款防晒：功能性宣称未经审查或无依据广告，被要求改善。", "Consumer agency tested 38 sunscreens: unreviewed functional claims or unsubstantiated advertising; correction required.", "소비자원 자외선차단제 38개 조사에서 심사받지 않은 기능성·근거 없는 광고로 개선 권고를 받았습니다.", "消費者院が日焼け止め38製品を調査し、未審査の機能性表示・根拠のない広告に改善勧告が出ました。"], "url": "https://www.news1.kr/economy/trend/5826649", "match": ""},
{"id": "kca-enesti", "country": "KR", "cat": "sunscreen", "result": "fail", "type": "third", "date": "2025-06-26", "agency": ["韩国消费者院", "Korea Consumer Agency", "한국소비자원", "韓国消費者院"], "brand": "Enesti", "product": ["Enesti防晒棒", "Enesti New UV Cut Perfect Sun Stick", "에네스티 뉴 유브이 컷 퍼펙트 썬스틱", "エネスティ UVカットサンスティック"], "batch": "", "items": ["功能性宣称/广告依据", "Functional claims / ad substantiation", "기능성 표시·광고 근거", "機能性表示・広告根拠"], "summary": ["消费者院调查38款防晒：功能性宣称未经审查或无依据广告，被要求改善。", "Consumer agency tested 38 sunscreens: unreviewed functional claims or unsubstantiated advertising; correction required.", "소비자원 자외선차단제 38개 조사에서 심사받지 않은 기능성·근거 없는 광고로 개선 권고를 받았습니다.", "消費者院が日焼け止め38製品を調査し、未審査の機能性表示・根拠のない広告に改善勧告が出ました。"], "url": "https://www.news1.kr/economy/trend/5826649", "match": ""},
{"id": "kca-bontree", "country": "KR", "cat": "sunscreen", "result": "fail", "type": "third", "date": "2025-06-26", "agency": ["韩国消费者院", "Korea Consumer Agency", "한국소비자원", "韓国消費者院"], "brand": "Bontree", "product": ["Bontree浆果精华防晒", "Bontree Berry Essence Sun Block", "본트리 베리 에센스 선블럭", "ボンツリー ベリーエッセンスサンブロック"], "batch": "", "items": ["功能性宣称/广告依据", "Functional claims / ad substantiation", "기능성 표시·광고 근거", "機能性表示・広告根拠"], "summary": ["消费者院调查38款防晒：功能性宣称未经审查或无依据广告，被要求改善。", "Consumer agency tested 38 sunscreens: unreviewed functional claims or unsubstantiated advertising; correction required.", "소비자원 자외선차단제 38개 조사에서 심사받지 않은 기능성·근거 없는 광고로 개선 권고를 받았습니다.", "消費者院が日焼け止め38製品を調査し、未審査の機能性表示・根拠のない広告に改善勧告が出ました。"], "url": "https://www.news1.kr/economy/trend/5826649", "match": ""},
{"id": "kca-fromrie", "country": "KR", "cat": "sunscreen", "result": "fail", "type": "third", "date": "2025-06-26", "agency": ["韩国消费者院", "Korea Consumer Agency", "한국소비자원", "韓国消費者院"], "brand": "Fromrie", "product": ["Fromrie纯素积雪草水感防晒精华", "Fromrie Vegan EGF Cica Water Sun Ampoule", "프롬리에 비건 이지에프 시카 워터 선앰플", "フロムリエ ヴィーガンシカウォーターサンアンプル"], "batch": "", "items": ["功能性宣称/广告依据", "Functional claims / ad substantiation", "기능성 표시·광고 근거", "機能性表示・広告根拠"], "summary": ["消费者院调查38款防晒：功能性宣称未经审查或无依据广告，被要求改善。", "Consumer agency tested 38 sunscreens: unreviewed functional claims or unsubstantiated advertising; correction required.", "소비자원 자외선차단제 38개 조사에서 심사받지 않은 기능성·근거 없는 광고로 개선 권고를 받았습니다.", "消費者院が日焼け止め38製品を調査し、未審査の機能性表示・根拠のない広告に改善勧告が出ました。"], "url": "https://www.news1.kr/economy/trend/5826649", "match": ""},
{"id": "kca-amalda", "country": "KR", "cat": "sunscreen", "result": "fail", "type": "third", "date": "2025-06-26", "agency": ["韩国消费者院", "Korea Consumer Agency", "한국소비자원", "韓国消費者院"], "brand": "Amalda", "product": ["Amalda Entry 8.14防晒霜", "Amalda Entry 8.14 Sun Cream", "아말다 엔트리 8.14 선크림", "アマルダ エントリー8.14サンクリーム"], "batch": "", "items": ["4-MBC紫外线吸收剂", "4-MBC UV filter", "4-MBC 자외선 차단 성분", "4-MBC紫外線吸収剤"], "summary": ["含4-MBC，消费者院建议企业停用该成分。", "Contains 4-MBC; agency advised discontinuing this ingredient.", "4-MBC 함유, 소비자원 사용 중단 권고.", "4-MBC配合、消費者院が使用中止を勧告。"], "url": "https://www.news1.kr/economy/trend/5826649", "match": ""},
{"id": "kca-genabelle", "country": "KR", "cat": "sunscreen", "result": "fail", "type": "third", "date": "2025-06-26", "agency": ["韩国消费者院", "Korea Consumer Agency", "한국소비자원", "韓国消費者院"], "brand": "Genabelle", "product": ["Genabelle舒缓防晒", "Genabelle Laser Soothing Sunscreen", "제나벨 레이저 수딩 선스크린", "ジェナベル スージングサンスクリーン"], "batch": "", "items": ["4-MBC紫外线吸收剂", "4-MBC UV filter", "4-MBC 자외선 차단 성분", "4-MBC紫外線吸収剤"], "summary": ["含4-MBC，消费者院建议企业停用该成分。", "Contains 4-MBC; agency advised discontinuing this ingredient.", "4-MBC 함유, 소비자원 사용 중단 권고.", "4-MBC配合、消費者院が使用中止を勧告。"], "url": "https://www.news1.kr/economy/trend/5826649", "match": ""},
{"id": "kca-innolab", "country": "KR", "cat": "sunscreen", "result": "fail", "type": "third", "date": "2025-06-26", "agency": ["韩国消费者院", "Korea Consumer Agency", "한국소비자원", "韓国消費者院"], "brand": "Innolab", "product": ["Innolab加州多重防护防晒霜", "Innolab California Multi-Protection Sun Cream", "이노랩 캘리포니아 멀티프로텍션 썬크림", "イノラボ カリフォルニアマルチプロテクションサンクリーム"], "batch": "", "items": ["4-MBC标注", "4-MBC labeling", "4-MBC 표시", "4-MBC表示"], "summary": ["含4-MBC 2%但成分表未标注，被要求改善。", "Contains 2% 4-MBC not shown in ingredient list; correction required.", "4-MBC 2% 함유했으나 전성분 미표시, 개선 요구.", "4-MBC 2%配合も成分表示になく、改善要求。"], "url": "https://www.news1.kr/economy/trend/5826649", "match": ""},
{"id": "kca-pass", "country": "KR", "cat": "sunscreen", "result": "pass", "type": "third", "date": "2025-06-26", "agency": ["韩国消费者院", "Korea Consumer Agency", "한국소비자원", "韓国消費者院"], "brand": "", "product": ["38款防晒苯与重金属检测", "38 sunscreens: benzene & heavy metals", "자외선차단제 38개 벤젠·중금속 검사", "日焼け止め38製品ベンゼン・重金属検査"], "batch": "", "items": ["苯/铅/砷/汞等重金属", "Benzene / lead / arsenic / mercury", "벤젠·납·비소·수은 등 중금속", "ベンゼン・鉛・ヒ素・水銀など重金属"], "summary": ["38款均未检出苯和重金属。", "No benzene or heavy metals detected in any of the 38 products.", "38개 모두 벤젠과 중금속 불검출.", "38製品すべてでベンゼン・重金属は不検出。"], "url": "https://www.news1.kr/economy/trend/5826649", "match": ""},
{"id": "pmda-faceshop", "country": "JP", "cat": "skincare", "result": "recall", "type": "recall", "date": "2025-04-22", "agency": ["日本医药品医疗器械综合机构", "Japan PMDA", "일본 의약품의료기기종합기구", "医薬品医療機器総合機構"], "brand": "THE FACE SHOP", "product": ["菲诗小铺艺华丹精华", "THE FACE SHOP Yehwadam Essence EX", "더페이스샵 예화담 에센스 EX", "ザフェイスショップ イェファダム エッセンスEX"], "batch": "C4A; C4B", "items": ["成分表标注", "Ingredient labeling", "전성분 표시", "成分表示"], "summary": ["外盒全成分表记有误，自主召回；品质无问题。", "Ingredient list error on outer box; voluntary recall, no quality issue.", "외상자 전성분 표기 오류로 자진 회수, 품질 문제 없음.", "外箱の成分表示誤りによる自主回収、品質問題なし。"], "url": "https://www.info.pmda.go.jp/rgo/MainServlet?recallno=3-2983", "match": "FACE SHOP"},
{"id": "pmda-peripera", "country": "JP", "cat": "makeup", "result": "recall", "type": "recall", "date": "2026-01-15", "agency": ["日本医药品医疗器械综合机构", "Japan PMDA", "일본 의약품의료기기종합기구", "医薬品医療機器総合機構"], "brand": "Peripera", "product": ["菲丽菲拉唇蜜", "Peripera G Lip Gloss", "페리페라 G 립글로스", "ペリペラ Gリップグロス"], "batch": "12/13/14/P01", "items": ["成分表标注", "Ingredient labeling", "전성분 표시", "成分表示"], "summary": ["包装成分表示有误，召回。", "Ingredient labeling error on packaging; recall.", "포장 성분 표시 오류로 회수.", "包装の成分表示誤りにより回収。"], "url": "https://www.info.pmda.go.jp/rgo/MainServlet?recallno=2-12638", "match": "Peripera"},
{"id": "pmda-himalaya", "country": "JP", "cat": "oral", "result": "recall", "type": "recall", "date": "2025-04-28", "agency": ["日本医药品医疗器械综合机构", "Japan PMDA", "일본 의약품의료기기종합기구", "医薬品医療機器総合機構"], "brand": "Himalaya", "product": ["喜马拉雅牙膏", "Himalaya Toothpaste", "히말라야 치약", "ヒマラヤ はみがき粉"], "batch": "B532400839等", "items": ["法定标注/功效宣称", "Labeling / efficacy claims", "법정 표시·효능 광고", "法定表示・効能標榜"], "summary": ["容器无法定表示且宣称药品功效，自主召回。", "Missing statutory labeling and drug-like efficacy claims; voluntary recall.", "법정 표시 누락 및 의약품 효능 광고로 자진 회수.", "法定表示なし・医薬品的効能標榜により自主回収。"], "url": "https://www.info.pmda.go.jp/rgo/MainServlet?recallno=2-12302", "match": ""},
{"id": "pmda-lash", "country": "JP", "cat": "makeup", "result": "recall", "type": "recall", "date": "2025-08-27", "agency": ["日本医药品医疗器械综合机构", "Japan PMDA", "일본 의약품의료기기종합기구", "医薬品医療機器総合機構"], "brand": "", "product": ["自助睫毛烫套装", "Self Eyelash Perm Set", "셀프 속눈썸 펌 세트", "セルフまつ毛コスメパーマセット"], "batch": "HL12; HC25; VY12", "items": ["成分配比", "Ingredient ratio", "성분 배합비", "成分配合比"], "summary": ["部分成分可能偏离制造配比规格，自主召回。", "Some ingredients may deviate from formulation specs; voluntary recall.", "일부 성분이 제조 배합 규격에서 벗어날 가능성으로 자진 회수.", "一部成分が配合規格から乖離する可能性があり自主回収。"], "url": "https://www.info.pmda.go.jp/rgo/MainServlet?recallno=2-12492", "match": ""},
{"id": "pmda-bee", "country": "JP", "cat": "body", "result": "recall", "type": "recall", "date": "2025-12-24", "agency": ["日本医药品医疗器械综合机构", "Japan PMDA", "일본 의약품의료기기종합기구", "医薬品医療機器総合機構"], "brand": "", "product": ["蜂乳奶油香皂", "Bee Milk Cream Soap", "봉유 크림 비누", "蜂乳クリーム石鹸"], "batch": "J1; JC; JS; L8", "items": ["异物混入", "Foreign matter", "이물 혼입", "異物混入"], "summary": ["容器与内塞间发现黑色纤维状异物，自主召回相关批次。", "Black fibrous foreign matter found between container and inner plug; voluntary recall.", "용기와 속마개 사이 검은 섬유상 이물 발견, 자진 회수.", "容器と中栓の間に黒い繊維状異物、自主回収。"], "url": "https://www.info.pmda.go.jp/rgo/MainServlet?recallno=2-12620", "match": ""},
{"id": "eu-onlynails", "country": "EU", "cat": "nail", "result": "fail", "type": "official", "date": "2025-11-28", "agency": ["欧盟安全门", "EU Safety Gate", "EU 세이프티 게이트", "EUセーフティゲート"], "brand": "ONLY NAILS", "product": ["ONLY NAILS霓虹猫眼甲油胶", "ONLY NAILS Neon Cat's Eyes Gel Nail Polish", "ONLY NAILS 네온 캣츠아이 젤네일", "ONLY NAILS ネオンキャッツアイジェルネイル"], "batch": "L0015", "items": ["TPO光引发剂（欧盟禁用）", "TPO photoinitiator (banned in EU)", "TPO 광개시제(EU 금지)", "TPO光重合開始剤（EU禁止）"], "summary": ["成分含欧盟禁用TPO，禁止销售。", "Contains TPO prohibited in EU cosmetics; marketing banned.", "EU 금지 성분 TPO 함유, 판매 금지.", "EU禁止成分TPO配合、販売禁止。"], "url": "https://ec.europa.eu/safety-gate-alerts/screen/webReport/alertDetail/10096851", "match": ""},
{"id": "eu-omerta", "country": "EU", "cat": "fragrance", "result": "fail", "type": "official", "date": "2025-12-12", "agency": ["欧盟安全门", "EU Safety Gate", "EU 세이프티 게이트", "EUセーフティゲート"], "brand": "Omerta", "product": ["Omerta淡香水100ml", "Omerta Eau de Parfum 100ml", "Omerta 오드퍼퓸 100ml", "Omerta オードパルファム100ml"], "batch": "B14755", "items": ["铃兰醛BMHCA（欧盟禁用）", "BMHCA (banned in EU)", "BMHCA(EU 금지)", "BMHCA（EU禁止）"], "summary": ["成分含欧盟禁用铃兰醛，禁止销售。", "Contains BMHCA prohibited in EU cosmetics; marketing banned.", "EU 금지 성분 BMHCA 함유, 판매 금지.", "EU禁止成分BMHCA配合、販売禁止。"], "url": "https://ec.europa.eu/safety-gate-alerts/screen/webReport/alertDetail/10096621", "match": ""}
];
var RT={
 title:["检测报告","Test reports","검사 보고서","検査レポート"],all:["全部","All","전체","すべて"],
 pass:["合格","Pass","적합","合格"],fail:["不合格","Non-compliant","부적합","不適合"],recall:["召回","Recall","회수","回収"],
 official:["官方抽检","Official sampling","공식 수거검사","公式抽検"],third:["第三方检测","Third-party test","제3자 검사","第三者検査"],
 recallT:["召回通告","Recall notice","회수 공고","回収通知"],brandFile:["品牌自检备案","Brand filing","브랜드 자체검사 신고","ブランド自己検査届出"],
 agency:["检测机构","Agency","검사 기관","検査機関"],date:["日期","Date","날짜","日付"],batch:["批次","Lot","제조번호","ロット"],
 items:["检测项目","Test items","검사 항목","検査項目"],result:["结果","Result","결과","結果"],source:["原文","Source","원문","原文"],
 none:["未查到公开检测报告","No public test report found","공개된 검사 보고서 없음","公開検査レポートなし"],
 search:["搜索品牌/产品/项目","Search brand/product/item","브랜드·제품·항목 검색","ブランド・製品・項目検索"],
 country:["国家","Country","국가","国"],cat:["品类","Category","카테고리","カテゴリ"],
 CN:["中国","China","중국","中国"],KR:["韩国","Korea","한국","韓国"],JP:["日本","Japan","일본","日本"],US:["美国","USA","미국","米国"],EU:["欧盟","EU","EU","EU"],
 skincare:["护肤","Skincare","스킨케어","スキンケア"],sunscreen:["防晒","Sunscreen","자외선차단","日焼け止め"],mask:["面膜","Mask","마스크팩","マスク"],
 hair:["头发","Hair","헤어","ヘア"],makeup:["彩妆","Makeup","메이크업","メイク"],body:["身体","Body","바디","ボディ"],
 oral:["口腔","Oral care","구강","オーラル"],nail:["美甲","Nail","네일","ネイル"],fragrance:["香水","Fragrance","향수","香水"],
 updated:["同步至","Synced to","동기화","同期日"]};
function rt(k){var v=RT[k];return v?v[li()]||v[0]:k;}
var RF={result:"ALL",country:"ALL",cat:"ALL",q:""};
function resColor(r){return r==="pass"?"#2E9E5B":r==="recall"?"#D64545":"#E08A00";}
function repCard(r){
 return '<button class="panel" style="display:block;width:100%;text-align:left;cursor:pointer" data-action="yx-rep" data-id="'+r.id+'">'
 +'<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="tag" style="background:'+resColor(r.result)+';color:#fff">'+esc(rt(r.result))+'</span>'
 +'<span class="tag">'+esc(rt(r.country))+'</span><span class="tag">'+esc(rt(r.cat))+'</span><span class="note">'+r.date+'</span></div>'
 +'<b style="display:block;margin:8px 0 4px">'+esc(r.product[li()])+'</b>'
 +'<span class="note">'+esc(r.items[li()])+' · '+esc(r.agency[li()])+'</span></button>';
}
function viewReports(){
 var list=REPORTS.filter(function(r){
  if(RF.result!=="ALL"&&r.result!==RF.result)return false;
  if(RF.country!=="ALL"&&r.country!==RF.country)return false;
  if(RF.cat!=="ALL"&&r.cat!==RF.cat)return false;
  if(RF.q){var hay=(r.brand+" "+r.product.join(" ")+" "+r.items.join(" ")).toLowerCase();
   if(hay.indexOf(RF.q.toLowerCase())<0)return false;}
  return true;});
 function chips(kind,vals){return '<div class="chips" style="margin:6px 0">'+vals.map(function(v){
  return '<button class="chip'+(RF[kind]===v?" on":"")+'" data-action="yx-repf" data-kind="'+kind+'" data-id="'+v+'">'
  +esc(v==="ALL"?rt("all"):rt(v))+'</button>';}).join("")+'</div>';}
 return '<h1 class="page-title">'+esc(rt("title"))+'</h1>'
 +'<p class="note">'+esc(rt("updated"))+' 2026-12-20 · '+REPORTS.length+'</p>'
 +'<input id="yx-rep-q" value="'+esc(RF.q)+'" placeholder="'+esc(rt("search"))+'" style="width:100%;padding:12px;border-radius:14px;border:1px solid var(--line);margin:8px 0">'
 +chips("result",["ALL","pass","fail","recall"])
 +chips("country",["ALL","CN","KR","JP","US","EU"])
 +chips("cat",["ALL","skincare","sunscreen","mask","hair","makeup","body","oral","nail","fragrance"])
 +(list.length?list.map(repCard).join(""):'<div class="panel">'+esc(rt("none"))+'</div>');
}
function viewReport(id){
 var r=REPORTS.filter(function(x){return x.id===id;})[0];if(!r)return viewReports();
 function row(k,v){return v?'<div class="yx-ing-row"><b style="min-width:84px">'+esc(rt(k))+'</b><span>'+esc(v)+'</span></div>':"";}
 return '<button class="back-btn" data-action="yx-nav" data-id="reports">← '+esc(rt("title"))+'</button>'
 +'<h1 class="page-title">'+esc(r.product[li()])+'</h1><div class="panel">'
 +'<span class="tag" style="background:'+resColor(r.result)+';color:#fff">'+esc(rt(r.result))+'</span> '
 +'<span class="tag">'+esc(rt(r.type==="recall"?"recallT":r.type))+'</span>'
 +'<p style="margin:12px 0">'+esc(r.summary[li()])+'</p><div class="yx-ing-list">'
 +row("agency",r.agency[li()])+row("date",r.date)+row("batch",r.batch)+row("items",r.items[li()])
 +row("country",rt(r.country))+row("cat",rt(r.cat))+'</div>'
 +'<p style="margin-top:14px"><a class="buy-btn" target="_blank" rel="noopener" href="'+r.url+'">'+esc(rt("source"))+' ↗</a></p></div>';
}
function prodReports(p){
 var name=((p.brand?((p.brand.en||"")+" "+(p.brand.zh||"")+" "+(p.brand.ko||"")):"")+" "+(p.nameZh||"")+" "+(p.nameOrig||"")).toLowerCase();
 return REPORTS.filter(function(r){return r.match&&name.indexOf(r.match.toLowerCase())>=0;});
}
var _vpR=viewProduct;
viewProduct=function(){
 var html=_vpR(),p=PRODUCTS[state.productId];if(!p)return html;
 var list=prodReports(p);
 var panel='<div class="panel"><h3>'+esc(rt("title"))+'</h3>'
  +(list.length?list.map(repCard).join(""):'<p class="note">'+esc(rt("none"))+'</p>')
  +'<button class="big-fav" data-action="yx-nav" data-id="reports">'+esc(rt("title"))+' →</button></div>';
 var ix=html.indexOf('<div class="panel rev-panel"');
 return ix>0?html.slice(0,ix)+panel+html.slice(ix):html+panel;
};
var _vtR=viewTools;
viewTools=function(){
 var html=_vtR();
 if(state.tool)return html;
 return html.replace('<div class="btn-row" style="margin-top:18px">',
  '<div class="btn-row" style="margin-top:18px"><button class="buy-btn" data-action="yx-nav" data-id="reports">'+esc(rt("title"))+'</button>');
};
var _renderR=render;
render=function(keepScroll){
 if(state.view==="reports"||state.view==="report"){
  var y=window.scrollY;renderChrome();
  document.getElementById("app").innerHTML=state.view==="reports"?viewReports():viewReport(state.reportId);
  renderModal();
  var q=document.getElementById("yx-rep-q");
  if(q)q.addEventListener("input",function(){RF.q=q.value;var pos=q.selectionStart;render(true);
   var q2=document.getElementById("yx-rep-q");if(q2){q2.focus();q2.setSelectionRange(pos,pos);}});
  if(keepScroll)window.scrollTo(0,y);else window.scrollTo(0,0);
  return;
 }
 _renderR(keepScroll);
};
document.addEventListener("click",function(ev){
 var el=ev.target.closest&&ev.target.closest("[data-action]");if(!el)return;
 var a=el.getAttribute("data-action"),id=el.getAttribute("data-id");
 if(a==="yx-rep"){state.view="report";state.reportId=id;render();}
 else if(a==="yx-repf"){RF[el.getAttribute("data-kind")]=id;render(true);}
 else if(a==="yx-nav"&&id==="reports"){state.view="reports";render();}
});
try{var _rv=(location.search.match(/[?&]view=([a-z]+)/)||[])[1];
 if(_rv==="reports")state.view="reports";
 var _rr=(location.search.match(/[?&]report=([a-z0-9-]+)/)||[])[1];
 if(_rr){state.view="report";state.reportId=_rr;}}catch(e){}
render(true);
})();

