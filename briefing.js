/* Daily Briefing Data & Interactive Controller (07:00 / 12:00 / 21:00 editions) */
(function () {
  'use strict';

  const EDITIONS = {
    '07': {
      id: '07',
      label: '07:00 早報',
      windowText: '美歐收盤與盤前焦點',
      updatedAt: '07:00',
      categories: {
        global: [
          {
            id: 'g07-1',
            rank: '01',
            title: '聯準會會議紀要顯示利率路徑偏向謹慎，美債 10 年期殖利率回升至 4.38%',
            originalTitle: 'Fed Minutes Signal Cautious Rate Path as 10-Year Treasury Yield Climbs to 4.38%',
            lang: 'EN',
            source: 'Bloomberg',
            time: '06:42',
            heat: 98,
            summary: [
              '多數聯準會官員在最新會議紀要中指出，核心服務業通膨降溫速度仍不均勻，降息節奏將維持漸進。',
              '利率期貨市場隨即下修明年第一季降息機率，美元指數反彈 0.45%，10 年期美債殖利率上行 7 個基點。',
              '華爾街機構普遍預期，年底前政策利率將維持數據依賴模式，重點觀察下週個人消費支出物價指數。'
            ],
            impact: '高估值科技股短線承壓，資金轉向銀行股與短天期公債防禦配置。',
            metrics: [
              { k: '10Y 美債', v: '4.38%' },
              { k: '美元指數', v: '+0.45%' },
              { k: '討論熱度', v: '98 / 100' }
            ]
          },
          {
            id: 'g07-2',
            rank: '02',
            title: '歐洲央行釋出擴大流動性工具訊號，歐元區銀行股指數收漲 1.6%',
            originalTitle: 'ECB Signals Broader Liquidity Backstop, Lifting Eurozone Bank Index by 1.6%',
            lang: 'EN',
            source: 'Financial Times',
            time: '06:18',
            heat: 94,
            summary: [
              '歐洲央行執行委員會成員表示，將針對企業信貸需求疲弱的成員國評估更具彈性的長期再融資工具。',
              '德法兩國公債利差收斂 4 個基點，歐洲銀行類股領漲大盤，單日成交量高於 20 日均量 18%。',
              '分析師認為此舉有助於緩和歐洲製造業融資成本壓力，但對歐元匯價形成溫和壓抑。'
            ],
            impact: '歐洲金融股淨利差預期獲得支撐，出口導向製造業受惠於偏弱歐元。',
            metrics: [
              { k: '歐銀指數', v: '+1.60%' },
              { k: '德法利差', v: '-4 bps' },
              { k: '討論熱度', v: '94 / 100' }
            ]
          },
          {
            id: 'g07-3',
            rank: '03',
            title: '日本央行總裁重申實質薪資增速達標，日圓匯價短線升破 151 關卡',
            originalTitle: 'BOJ Governor Reaffirms Real Wage Momentum, Sending Yen Past 151 per Dollar',
            lang: 'EN',
            source: 'Reuters',
            time: '05:55',
            heat: 91,
            summary: [
              '日本央行總裁在東京金融論壇指出，大型企業與中小企業薪資談判均呈現穩健擴張，通膨正向循環逐步確立。',
              '外匯市場解讀為年底會議調整政策利率的明確前兆，美元兌日圓自 152.40 快速回落至 150.85。',
              '日本 2 年期國債殖利率同步攀升至 0.62%，創 2008 年以來新高紀錄。'
            ],
            impact: '日圓利差交易部位面臨平倉風險，亞洲新興市場匯率波動幅度擴大。',
            metrics: [
              { k: 'USD/JPY', v: '150.85' },
              { k: '日債 2Y', v: '0.62%' },
              { k: '討論熱度', v: '91 / 100' }
            ]
          },
          {
            id: 'g07-4',
            rank: '04',
            title: '國際原油因北海供應修復與庫存增加回落 2.1%，布蘭特跌破每桶 74 美元',
            originalTitle: 'Brent Crude Drops 2.1% Below $74 on North Sea Supply Recovery and Inventory Build',
            lang: 'EN',
            source: 'Wall Street Journal',
            time: '05:20',
            heat: 87,
            summary: [
              '美國能源資訊局公布上週商業原油庫存增加 320 萬桶，高於市場原估的 110 萬桶增幅。',
              '北海主要油田完成歲修並恢復每日 28 萬桶產能，進一步緩解第四季現貨供應吃緊疑慮。',
              '航空與海運類股受燃油成本下降激勵走強，能源開採商則成為標普 500 跌幅最深板塊。'
            ],
            impact: '能源成本降溫有助於壓低全球年底通膨預期，支撐消費與運輸類股利潤率。',
            metrics: [
              { k: '布蘭特油價', v: '$73.40' },
              { k: '美原油庫存', v: '+320 萬桶' },
              { k: '討論熱度', v: '87 / 100' }
            ]
          },
          {
            id: 'g07-5',
            rank: '05',
            title: '高盛上調全球主權基金配置黃金比重預測，現貨金價守穩 2,680 美元',
            originalTitle: 'Goldman Sachs Raises Sovereign Gold Allocation Forecast as Spot Holds $2,680',
            lang: 'EN',
            source: 'CNBC',
            time: '04:48',
            heat: 84,
            summary: [
              '高盛大宗商品研究報告指出，新興市場央行過去三個季度平均每月淨買入黃金達 58 公噸。',
              '即便美債殖利率反彈，實質買盤與地緣避險需求仍使現貨金價穩守每盎司 2,680 美元支撐區。',
              '報告同步將未來 12 個月黃金目標價上修至 2,950 美元，並建議將黃金納入多元資產核心避險部位。'
            ],
            impact: '貴金屬礦業股現金流展望改善，黃金 ETF 連續六週呈現淨流入態勢。',
            metrics: [
              { k: '現貨黃金', v: '$2,684' },
              { k: '央行月買量', v: '58 公噸' },
              { k: '討論熱度', v: '84 / 100' }
            ]
          }
        ],
        local: [
          {
            id: 'l07-1',
            rank: '01',
            title: '央行公布 10 月金融情況：M1B 年增率回升至 4.82%，證券劃撥餘額創高',
            lang: 'ZH',
            source: '經濟日報',
            time: '06:35',
            heat: 96,
            summary: [
              '中央銀行最新統計顯示，受台股交投活絡與外資淨匯入帶動，10 月 M1B 年增率較上月上升 0.34 個百分點。',
              '代表散戶資金動能的證券劃撥存款餘額攀升至新台幣 3.58 兆元，連續三個月改寫歷史新高。',
              '央行官員指出，目前國內金融體系資金充裕，足以支應年底企業資本支出與季節性資金需求。'
            ],
            impact: '台股資金面維持正向格局，內資買盤對中小型科技股提供下檔支撐。',
            metrics: [
              { k: 'M1B 年增', v: '4.82%' },
              { k: '劃撥餘額', v: '3.58 兆元' },
              { k: '討論熱度', v: '96 / 100' }
            ]
          },
          {
            id: 'l07-2',
            rank: '02',
            title: '金管會核准三家金控開辦高資產財管 2.0 跨境數位專區',
            lang: 'ZH',
            source: '工商時報',
            time: '06:20',
            heat: 92,
            summary: [
              '金管會宣布擴大財富管理 2.0 業務範疇，開放符合資本適足率標準的金控銀行於高雄與台北專區試辦跨境外幣授信。',
              '新制允許銀行針對資產逾新台幣 1 億元之高資產客戶，簡化結構型商品與私募基金之線上風險適配流程。',
              '業界預估，此波開放將於未來一年內帶動國內高資產管理規模新增新台幣 2,400 億元以上。'
            ],
            impact: '大型民營金控手續費淨收益成長動能強化，有利提升全年股東權益報酬率。',
            metrics: [
              { k: '核准家數', v: '3 家金控' },
              { k: '預估增量', v: '2,400 億元' },
              { k: '討論熱度', v: '92 / 100' }
            ]
          },
          {
            id: 'l07-3',
            rank: '03',
            title: '台股主動式 ETF 首批募集規模突破 380 億元，科技與高股息策略最受青睞',
            lang: 'ZH',
            source: '鉅亨網',
            time: '06:05',
            heat: 89,
            summary: [
              '台灣首批主動式交易所買賣基金完成募集，四家投信合計吸金達新台幣 384 億元，超乎原先市場預估。',
              '申購結構顯示，聚焦 AI 供應鏈成長與動態高息輪動的兩檔基金占比高達 74%。',
              '投信業者表示，主動式 ETF 每日揭露持股並具即時交易優勢，預計明年第一季將有逾十檔新產品送件。'
            ],
            impact: '被動與主動資金雙軌進場，有助放大台股權值股與高息中型股的成交周轉率。',
            metrics: [
              { k: '募集規模', v: '384 億元' },
              { k: '科技高息比', v: '74%' },
              { k: '討論熱度', v: '89 / 100' }
            ]
          },
          {
            id: 'l07-4',
            rank: '04',
            title: '財政部前十月稅收超徵 2,150 億元，證交稅年增 36% 創同期新高',
            lang: 'ZH',
            source: '中央社',
            time: '05:40',
            heat: 85,
            summary: [
              '財政部公布累計前十月全國賦稅收入達新台幣 3.21 兆元，已提前達成全年預算目標的 97.4%。',
              '其中受惠於台股日均成交量維持在 4,100 億元水準，證交稅累計實徵淨額較去年同期大幅成長 36.2%。',
              '營所稅與綜所稅同步走揚，財政部預期全年稅收將優於預算數約 3,000 億元。'
            ],
            impact: '政府財政空間充裕，有助於降低明年公債發行壓力並穩定國內債市殖利率。',
            metrics: [
              { k: '累計稅收', v: '3.21 兆元' },
              { k: '證交稅年增', v: '+36.2%' },
              { k: '討論熱度', v: '85 / 100' }
            ]
          },
          {
            id: 'l07-5',
            rank: '05',
            title: '壽險業外匯價格變動準備金新制上路，避險成本比率單季下降 28 個基點',
            lang: 'ZH',
            source: '聯合報財經',
            time: '05:15',
            heat: 82,
            summary: [
              '配合金管會新版外匯價格變動準備金機制，六大壽險公司已陸續完成提存轉換，單月避險支出顯著收斂。',
              '受台美利差維持高檔影響，過去一年壽險傳統換匯避險成本居高不下，新制將強化長期自有準備緩衝能力。',
              '法人評估，避險成本壓力減輕後，壽險金控明年現金股利配發率可望回升至 45% 以上。'
            ],
            impact: '壽險族群獲利波動度收窄，外資對台灣金融股評價逐步由中性轉為偏多。',
            metrics: [
              { k: '成本降幅', v: '-28 bps' },
              { k: '預估配發率', v: '45%+' },
              { k: '討論熱度', v: '82 / 100' }
            ]
          }
        ],
        tech: [
          {
            id: 't07-1',
            rank: '01',
            title: 'NVIDIA 公布新一代機櫃級推論架構細節，每瓦推論吞吐量提升 2.4 倍',
            originalTitle: 'NVIDIA Details Next-Gen Rack-Scale Inference Architecture With 2.4x Tokens per Watt',
            lang: 'EN',
            source: 'The Information',
            time: '06:50',
            heat: 99,
            summary: [
              'NVIDIA 在技術簡報中揭露新一代高密度液冷機櫃設計，透過全銅背板與光學互連大幅縮短多節點延遲。',
              '針對長脈絡推理模型工作負載，實測每瓦電力可輸出之推論詞元數較前代平台提升 2.4 倍。',
              '雲端大廠將於明年第二季起展開小量部署，台灣散熱、電源與高階銅箔基板供應鏈同步受惠。'
            ],
            impact: 'AI 資料中心資本支出重心由訓練延伸至大規模推論，液冷與高壓電源規格全面升級。',
            metrics: [
              { k: '能效提升', v: '2.4x' },
              { k: '部署時程', v: '明年 Q2' },
              { k: '討論熱度', v: '99 / 100' }
            ]
          },
          {
            id: 't07-2',
            rank: '02',
            title: 'Anthropic 與 AWS 擴大客製化晶片訓練合作，投入 40 億美元建置新叢集',
            originalTitle: 'Anthropic and AWS Expand Custom Silicon Training Cluster With $4B Investment',
            lang: 'EN',
            source: 'TechCrunch',
            time: '06:28',
            heat: 95,
            summary: [
              'AWS 宣布追加 40 億美元策略投資，協助 Anthropic 全面採用新一代 Trainium 客製化晶片進行基礎模型訓練。',
              '雙方將共同最佳化編譯器與底層核心函式庫，目標將大型多模態模型訓練成本壓低 30% 以上。',
              '此合作凸顯超大規模雲端業者加速自研 ASIC 腳步，以分散對單一 GPU 供應商的依賴。'
            ],
            impact: '客製化 AI 晶片設計服務與先進封裝委外需求持續擴張，台系矽智財廠受關注。',
            metrics: [
              { k: '投資金額', v: '$40 億' },
              { k: '成本目標', v: '-30%' },
              { k: '討論熱度', v: '95 / 100' }
            ]
          },
          {
            id: 't07-3',
            rank: '03',
            title: '台積電 2 奈米試產良率突破 78%，蘋果與高通預訂首批 2027 年旗艦產能',
            originalTitle: 'TSMC 2nm Pilot Yield Tops 78% as Apple and Qualcomm Lock In Initial Capacity',
            lang: 'EN',
            source: 'Nikkei Asia',
            time: '06:02',
            heat: 93,
            summary: [
              '日經亞洲引述供應鏈消息指出，台積電新竹寶山與高雄廠區 2 奈米奈米片電晶體試產良率已跨越 78% 門檻。',
              '相較 3 奈米製程，2 奈米在相同功耗下可提升 15% 運算效能，並支援背面供電衍生節點。',
              '蘋果、高通與超微均已完成早期設計定案，先進製程晶圓代工報價預計較前代調升 12% 至 15%。'
            ],
            impact: '台積電在先進製程市占領先優勢擴大，設備與特用化學材料供應鏈訂單能見度延伸至 2027 年。',
            metrics: [
              { k: '2nm 良率', v: '78%+' },
              { k: '效能增幅', v: '+15%' },
              { k: '討論熱度', v: '93 / 100' }
            ]
          },
          {
            id: 't07-4',
            rank: '04',
            title: '歐盟 AI 法案企業合規指引正式發布，高風險系統須建立完整資料溯源紀錄',
            originalTitle: 'EU Publishes Final Enterprise Compliance Guide for High-Risk AI Data Provenance',
            lang: 'EN',
            source: 'The Verge',
            time: '05:30',
            heat: 88,
            summary: [
              '歐盟人工智慧辦公室發布最終版企業合規技術細則，明確界定金融授信、醫療診斷與招募系統之審計規範。',
              '跨國科技公司若未於期限內提供訓練資料來源摘要與紅隊演練報告，最高將面臨全球營收 3% 罰鍰。',
              '多家企業資安與治理軟體商隨即推出自動化合規稽核模組，鎖定歐洲跨國銀行與製造業客戶。'
            ],
            impact: 'AI 治理與資料溯源工具成為企業軟體採購新剛需，合規成本提高中小新創進入門檻。',
            metrics: [
              { k: '最高罰則', v: '營收 3%' },
              { k: '適用領域', v: '金融/醫療' },
              { k: '討論熱度', v: '88 / 100' }
            ]
          },
          {
            id: 't07-5',
            rank: '05',
            title: '三星電子啟動 HBM4 16 層堆疊驗證，導入混合鍵合技術迎戰記憶體競賽',
            originalTitle: 'Samsung Begins 16-High HBM4 Validation Using Hybrid Bonding Technology',
            lang: 'EN',
            source: 'ZDNet Korea',
            time: '04:55',
            heat: 85,
            summary: [
              '三星電子記憶體事業部證實已向主要 AI 加速器客戶交付 16 層堆疊 HBM4 工程樣品，頻寬突破每秒 2 TB。',
              '為解決高層數堆疊的散熱與厚度瓶頸，新世代產品導入無凸塊銅對銅混合鍵合製程，封裝高度控制在 775 微米內。',
              '市場關注其能否順利通過明年上半年客戶認證，以縮小與 SK 海力士在高頻寬記憶體市場的市占差距。'
            ],
            impact: '高頻寬記憶體供應商競爭加劇，有助緩解明年下半年 AI 伺服器記憶體短缺與價格漲勢。',
            metrics: [
              { k: '堆疊層數', v: '16 層' },
              { k: '單顆頻寬', v: '2 TB/s' },
              { k: '討論熱度', v: '85 / 100' }
            ]
          }
        ]
      }
    },
    '12': {
      id: '12',
      label: '12:00 午報',
      windowText: '台股盤中與亞洲科技鏈',
      updatedAt: '12:00',
      categories: {
        global: [
          {
            id: 'g12-1',
            rank: '01',
            title: '亞股早盤分化：日經 225 受日圓走強壓抑回檔 0.8%，韓股半導體權值股撐盤',
            originalTitle: 'Asian Equities Mixed: Nikkei Slides 0.8% on Stronger Yen While Korean Chips Hold',
            lang: 'EN',
            source: 'Bloomberg',
            time: '11:45',
            heat: 95,
            summary: [
              '東京股市出口權值股受日圓升破 151 壓力影響走低，汽車與精密機械板塊領跌日經 225 指數。',
              '南韓 KOSPI 指數在記憶體雙雄反彈帶動下翻紅小漲 0.35%，外資早盤於首爾市場轉為淨買超。',
              '亞太外匯交易員指出，市場正等待晚間美國耐久財訂單與初領失業金人數公布，短線觀望氣氛濃厚。'
            ],
            impact: '亞幣集體反彈緩解外資匯出壓力，資金明顯集中於具實質獲利支撐的硬體科技股。',
            metrics: [
              { k: '日經 225', v: '-0.82%' },
              { k: 'KOSPI', v: '+0.35%' },
              { k: '討論熱度', v: '95 / 100' }
            ]
          },
          {
            id: 'g12-2',
            rank: '02',
            title: '新加坡金管局啟動跨境代幣化結算二期沙盒，匯豐與星展參與即時清算',
            originalTitle: 'MAS Launches Phase 2 Tokenized Cross-Border Settlement Sandbox With HSBC and DBS',
            lang: 'EN',
            source: 'Reuters',
            time: '11:20',
            heat: 91,
            summary: [
              '新加坡金融管理局宣布 Project Guardian 進入第二階段，測試美元、星幣與日圓機構級代幣化存款即時結算。',
              '參與銀行實測顯示，跨境企業貨款清算時間由平均 2 天縮短至 12 秒以內，外匯結算手續費降低 40%。',
              '金管局預計於明年中發布商用標準框架，並與日本金融廳及瑞士央行展開互操作性對接。'
            ],
            impact: '亞洲機構級區塊鏈金融基礎設施進入商用前夜，傳統代理行跨境匯款業務面臨轉型壓力。',
            metrics: [
              { k: '清算時間', v: '< 12 秒' },
              { k: '費用降幅', v: '-40%' },
              { k: '討論熱度', v: '91 / 100' }
            ]
          },
          {
            id: 'g12-3',
            rank: '03',
            title: '中國人民銀行透過逆回購淨投放 2,600 億人民幣，維持月底銀行間流動性平穩',
            originalTitle: 'PBOC Injects 260B Yuan via Reverse Repos to Stabilize Month-End Liquidity',
            lang: 'EN',
            source: 'Financial Times',
            time: '10:55',
            heat: 88,
            summary: [
              '面對月底財政繳稅與地方債集中發行需求，中國人行今日開展 7 天期逆回購操作，利率維持 1.50% 不變。',
              '上海銀行間同業隔夜拆款利率應聲回落 9 個基點至 1.41%，在岸人民幣兌美元匯價持穩於 7.23 區間。',
              '市場機構普遍預期，年底前人行仍保有調降存款準備金率 25 個基點的操作空間。'
            ],
            impact: '中國短端資金面緊張緩解，對港股中資金融與地產債情緒形成短期托底效果。',
            metrics: [
              { k: '淨投放額', v: '2,600 億' },
              { k: 'SHIBOR 隔夜', v: '1.41%' },
              { k: '討論熱度', v: '88 / 100' }
            ]
          },
          {
            id: 'g12-4',
            rank: '04',
            title: '澳洲第三季核心通膨低於預期，澳幣盤中走軟並推升明年降息押注',
            originalTitle: 'Australia Core Inflation Cools Below Forecast, Weighing on Aussie Dollar',
            lang: 'EN',
            source: 'CNBC',
            time: '10:15',
            heat: 85,
            summary: [
              '澳洲統計局最新數據顯示，截尾均值通膨年增率放緩至 3.1%，低於經濟學家原估的 3.3%。',
              '受能源補貼與房租漲幅收斂影響，利率交換市場將澳洲央行首次降息時點由明年 5 月提前至 2 月。',
              '澳幣兌美元盤中下跌 0.52%，澳洲 3 年期公債殖利率應聲走低 11 個基點。'
            ],
            impact: '主要商品貨幣央行轉向寬鬆的步伐趨於一致，有利全球流動性環境逐步改善。',
            metrics: [
              { k: '核心 CPI', v: '3.1%' },
              { k: 'AUD/USD', v: '-0.52%' },
              { k: '討論熱度', v: '85 / 100' }
            ]
          },
          {
            id: 'g12-5',
            rank: '05',
            title: '倫敦金屬交易所期銅回升至每公噸 9,180 美元，電網投資需求支撐現貨溢價',
            originalTitle: 'LME Copper Rebounds to $9,180/t on Grid Modernization Demand',
            lang: 'EN',
            source: 'Mining.com',
            time: '09:40',
            heat: 81,
            summary: [
              '受歐美資料中心變電站與亞太再生能源併網建設加速帶動，LME 倉庫註冊倉單連續九個交易日下降。',
              '智利與秘魯兩大主產國礦場品位下滑限制新增供給，期銅 3 個月合約盤中反彈 1.15%。',
              '大宗商品分析師指出，銅礦供需缺口將於明年下半年進一步擴大，每公噸 9,000 美元具備強勁成本支撐。'
            ],
            impact: '重電設備、電線電纜與銅箔基板上游原物料報價維持高檔，考驗中游廠商轉嫁能力。',
            metrics: [
              { k: 'LME 期銅', v: '$9,180' },
              { k: '單日漲幅', v: '+1.15%' },
              { k: '討論熱度', v: '81 / 100' }
            ]
          }
        ],
        local: [
          {
            id: 'l12-1',
            rank: '01',
            title: '台股午盤量縮整理，矽光子與液冷散熱族群逆勢走強撐住多頭人氣',
            lang: 'ZH',
            source: '經濟日報',
            time: '11:50',
            heat: 97,
            summary: [
              '加權指數今日早盤開低後於平盤附近震盪，午盤預估成交量約新台幣 3,450 億元，權值電子股呈現狹幅整理。',
              '受惠於新一代機櫃級推論架構規格曝光，光收發模組、矽光子封裝與水冷快接頭概念股盤中漲幅普遍達 3% 至 6%。',
              '法人指出，大盤季線支撐力道穩固，短線資金呈現由大型權值股輪動至高成長次產業的特徵。'
            ],
            impact: 'AI 基礎設施規格升級題材仍是台股核心主軸，留意尾盤外資期貨淨空單變化。',
            metrics: [
              { k: '預估成交量', v: '3,450 億元' },
              { k: '強勢族群', v: '矽光子/液冷' },
              { k: '討論熱度', v: '97 / 100' }
            ]
          },
          {
            id: 'l12-2',
            rank: '02',
            title: '新台幣午盤隨亞幣反彈升值 6.8 分，暫收 32.38 元',
            lang: 'ZH',
            source: '工商時報',
            time: '11:35',
            heat: 91,
            summary: [
              '受日圓急升與月底出口商拋匯需求出籠雙重帶動，新台幣兌美元匯率早盤最高觸及 32.35 元。',
              '台北外匯經紀公司午盤成交量放大至 8.4 億美元，外資雙向操作明顯，未見大規模單邊匯出。',
              '匯銀主管分析，短線新台幣將在 32.25 至 32.55 元區間震盪，關鍵仍視晚間美國經濟數據對美元的牽動。'
            ],
            impact: '新台幣止貶回升有助緩和進口通膨與航空燃油匯兌成本，外銷電子業匯損風險仍屬可控。',
            metrics: [
              { k: 'USD/TWD', v: '32.38' },
              { k: '盤中升幅', v: '+6.8 分' },
              { k: '討論熱度', v: '91 / 100' }
            ]
          },
          {
            id: 'l12-3',
            rank: '03',
            title: '國泰金與富邦金法說釋出穩健展望，銀行端海外放款年增達雙位數',
            lang: 'ZH',
            source: '鉅亨網',
            time: '11:10',
            heat: 88,
            summary: [
              '兩大民營金控於本週法說會同步強調，受惠台商供應鏈南向與赴美設廠融資需求，海外企業放款餘額年增超過 11%。',
              '銀行淨利差在美債殖利率高檔支撐下維持穩健，信用卡手續費與財富管理收入雙雙創下同期新高。',
              '管理層對明年整體股利政策釋出正面訊號，強調將兼顧資本適足率與股東現金殖利率水準。'
            ],
            impact: '金融權值股具備高息防禦屬性，成為大盤震盪期間投信與壽險資金的重要停泊標的。',
            metrics: [
              { k: '海外放款', v: '+11% YoY' },
              { k: '財管動能', v: '同期新高' },
              { k: '討論熱度', v: '88 / 100' }
            ]
          },
          {
            id: 'l12-4',
            rank: '04',
            title: '經濟部公布 10 月外銷訂單連八紅，資訊通信與電子產品接單創歷年同月新高',
            lang: 'ZH',
            source: '中央社',
            time: '10:42',
            heat: 86,
            summary: [
              '經濟部統計處資料顯示，10 月外銷訂單金額達 562.4 億美元，年增率 5.8%，優於原先預期區間。',
              'AI 伺服器、高速交換器與先進製程晶片代工需求暢旺，帶動電子產品與資通信接單雙雙改寫同月紀錄。',
              '傳統貨品方面，機械與基本金屬受惠歐美庫存回補亦呈現溫和復甦，預期第四季整體接單將維持正成長。'
            ],
            impact: '基本面數據確認台灣出口動能延續至年底，支撐第四季國內生產毛額上修預期。',
            metrics: [
              { k: '外銷訂單', v: '$562.4 億' },
              { k: '年增率', v: '+5.8%' },
              { k: '討論熱度', v: '86 / 100' }
            ]
          },
          {
            id: 'l12-5',
            rank: '05',
            title: '台電宣布釋出 180 億元強韌電網變壓器標案，重電四雄明年產能滿載',
            lang: 'ZH',
            source: '自由財經',
            time: '10:05',
            heat: 83,
            summary: [
              '台電配合科學園區擴廠與再生能源併網時程，提前釋出新一波高壓變壓器與氣體絕緣開關設備採購標案。',
              '國內主要重電大廠表示，目前國內標案加上北美電力公司外銷訂單，整體在手訂單能見度已直達 2028 年。',
              '為因應交期壓力，相關廠商已於今年下半年完成自動化繞線產線擴充，毛利率可望維持 28% 以上水準。'
            ],
            impact: '政策與外銷雙引擎確立，重電設備產業具備跨年度獲利能見度。',
            metrics: [
              { k: '標案規模', v: '180 億元' },
              { k: '訂單能見度', v: '至 2028 年' },
              { k: '討論熱度', v: '83 / 100' }
            ]
          }
        ],
        tech: [
          {
            id: 't12-1',
            rank: '01',
            title: '聯發科發表天璣旗艦 AI 運算平台，端側多模態推論速度提升 42%',
            lang: 'ZH',
            source: '科技新報',
            time: '11:48',
            heat: 96,
            summary: [
              '聯發科於今日午間正式推出最新旗艦行動處理器，採用台積電第二代 3 奈米製程並內建全新第八代神經網路處理單元。',
              '新晶片支援 130 億參數模型於手機端離線即時執行，影像與語音多模態推論延遲較前代降低 42%。',
              '中國與國際一線手機品牌已確認於年底旗艦機種導入，預期將帶動聯發科旗艦晶片營收占比突破 22%。'
            ],
            impact: '端側 AI 應用加速落地智慧型手機，有助於刺激明年全球中高階換機潮。',
            metrics: [
              { k: '推論提速', v: '+42%' },
              { k: '端側參數', v: '130 億' },
              { k: '討論熱度', v: '96 / 100' }
            ]
          },
          {
            id: 't12-2',
            rank: '02',
            title: '鴻海宣布攜手墨西哥與美國德州廠區擴建 AI 伺服器液冷組裝產線',
            lang: 'ZH',
            source: '數位時代',
            time: '11:25',
            heat: 93,
            summary: [
              '鴻海科技集團公告加碼北美 AI 基礎設施產能投資，將於德州與墨西哥同步導入全自動液冷機櫃測試與組裝線。',
              '新產線具備單一機櫃 140 千瓦散熱驗證能力，可滿足北美四大雲端服務商明年上半年大量拉貨需求。',
              '公司強調北美在地化製造比重提升後，將有效降低關稅與跨境物流變數，強化客戶黏著度。'
            ],
            impact: '台灣伺服器代工龍頭加速北美在地化布局，鞏固高階 AI 機櫃市占領先地位。',
            metrics: [
              { k: '機櫃功耗', v: '140 kW' },
              { k: '量產區域', v: '美/墨雙廠' },
              { k: '討論熱度', v: '93 / 100' }
            ]
          },
          {
            id: 't12-3',
            rank: '03',
            title: 'Google Cloud 推出企業級 Agent 開發套件，支援跨資料庫安全權限管控',
            originalTitle: 'Google Cloud Debuts Enterprise Agent Kit With Cross-Database Governance',
            lang: 'EN',
            source: 'TechCrunch',
            time: '10:50',
            heat: 90,
            summary: [
              'Google Cloud 發布全新企業級代理人開發與治理平台，原生整合 BigQuery、Vertex AI 與主流企業 ERP 權限控管。',
              '系統內建細粒度動作審核軌跡與即時異常中斷機制，解決大型企業導入自動化 AI 代理時最擔憂的資料越權問題。',
              '首批導入之零售與金融企業回報，客服與內部報表自動化處理率平均提升 38%，人工覆核時間減半。'
            ],
            impact: '企業 AI 戰場全面轉向代理人工作流與權限治理，雲端平台生態系綁定效應加深。',
            metrics: [
              { k: '自動化提升', v: '+38%' },
              { k: '核心賣點', v: '權限稽核' },
              { k: '討論熱度', v: '90 / 100' }
            ]
          },
          {
            id: 't12-4',
            rank: '04',
            title: '日月光投控加速 CoWoS 先進封裝後段產能倍增，FOEB 面板級封裝進入驗證',
            lang: 'ZH',
            source: '電子時報',
            time: '10:20',
            heat: 87,
            summary: [
              '日月光投控證實今年先進封裝與測試營收已提前突破 5 億美元目標，明年資本支出將持續向高階封測傾斜。',
              '除承接晶圓代工大廠委外之 CoWoS 後段封測訂單外，扇出型面板級封裝（FOEB）試產線已進入客戶可靠度驗證。',
              '法人預期，隨著先進封裝比重攀升，日月光投控明年整體毛利率將較今年增加 1.5 至 2 個百分點。'
            ],
            impact: '先進封裝產能吃緊外溢效應持續發酵，封測龍頭受惠結構性獲利升級。',
            metrics: [
              { k: '先進封裝營收', v: '$5 億+' },
              { k: '毛利預估', v: '+1.8%p' },
              { k: '討論熱度', v: '87 / 100' }
            ]
          },
          {
            id: 't12-5',
            rank: '05',
            title: '低軌衛星直連手機服務通過亞太電信商實測，偏遠海域語音與簡訊延遲低於 1.2 秒',
            originalTitle: 'Direct-to-Cell Satellite Service Passes Asia-Pacific Carrier Trials Under 1.2s Latency',
            lang: 'EN',
            source: 'Nikkei Asia',
            time: '09:50',
            heat: 84,
            summary: [
              '日韓與東南亞多家主要電信營運商完成新一代低軌衛星直連標準 5G 手機實測，無需更換天線即可收發簡訊與緊急語音。',
              '測試結果顯示，在無地面基地台覆蓋的海域與山區，端對端連線建立時間與傳輸延遲穩定維持在 1.2 秒以內。',
              '台灣網通與地面接收站零組件廠同步切入下一代衛星酬載與相控陣列天線供應鏈，預計明年上半年開始放量。'
            ],
            impact: '衛星通訊由專用終端跨入大眾消費手機市場，台系高頻微波與低軌衛星概念股添長線動能。',
            metrics: [
              { k: '連線延遲', v: '< 1.2 秒' },
              { k: '商用進度', v: '明年 H1' },
              { k: '討論熱度', v: '84 / 100' }
            ]
          }
        ]
      }
    },
    '21': {
      id: '21',
      label: '21:00 晚報',
      windowText: '歐股動向與美股盤前研判',
      updatedAt: '21:00',
      categories: {
        global: [
          {
            id: 'g21-1',
            rank: '01',
            title: '美國初領失業金人數降至 21.3 萬人低於預期，美股期指盤前溫和走揚',
            originalTitle: 'US Initial Jobless Claims Fall to 213,000, Lifting Equity Futures Ahead of Open',
            lang: 'EN',
            source: 'Bloomberg',
            time: '20:42',
            heat: 98,
            summary: [
              '美國勞工部最新公布上週初領失業金人數減少 6,000 人至 21.3 萬人，顯示勞動市場仍具高度韌性。',
              '同期核心耐久財訂單月增 0.4% 優於預期，緩解市場對美國第四季製造業景氣急凍的擔憂。',
              '數據公布後，那斯達克 100 期指盤前上漲 0.42%，標普 500 期指上漲 0.28%，短債殖利率小幅走堅。'
            ],
            impact: '美國經濟軟著陸劇本再獲數據背書，有助提振科技權值股與景氣循環股開盤買氣。',
            metrics: [
              { k: '初領失業金', v: '21.3 萬' },
              { k: '那指期貨', v: '+0.42%' },
              { k: '討論熱度', v: '98 / 100' }
            ]
          },
          {
            id: 'g21-2',
            rank: '02',
            title: '歐股盤中由科技與醫療保健領漲，ASML 訂單能見度獲券商上修帶動漲逾 2.3%',
            originalTitle: 'European Stocks Advance Led by Tech and Healthcare as ASML Gains Over 2.3%',
            lang: 'EN',
            source: 'Reuters',
            time: '20:20',
            heat: 94,
            summary: [
              '泛歐 Stoxx 600 指數盤中上揚 0.65%，荷蘭半導體設備龍頭 ASML 獲外資券商調升評等至買進，股價跳漲 2.3%。',
              '報告指出，高數值孔徑極紫外光微影設備（High-NA EUV）明年出貨量可望超出原先財測區間。',
              '歐洲大型製藥廠受惠新藥臨床數據正向同步走高，抵銷部分汽車類股疲弱表現。'
            ],
            impact: '半導體設備資本支出循環回溫訊號明確，正向連動晚間美股費城半導體指數氣氛。',
            metrics: [
              { k: 'Stoxx 600', v: '+0.65%' },
              { k: 'ASML 盤中', v: '+2.34%' },
              { k: '討論熱度', v: '94 / 100' }
            ]
          },
          {
            id: 'g21-3',
            rank: '03',
            title: '美國主要雲端與軟體巨頭盤前財報展望亮眼，企業 AI 訂閱年經常性收入倍增',
            originalTitle: 'Major US Cloud Software Earnings Beat as Enterprise AI ARR Doubles YoY',
            lang: 'EN',
            source: 'Wall Street Journal',
            time: '19:55',
            heat: 92,
            summary: [
              '兩家北美指標企業軟體商於盤前公布季度財報，雲端資料平台與資安自動化模組雙雙超越華爾街預期。',
              '管理層揭露生成式 AI 附加功能付費轉換率達 24%，帶動單一企業客戶平均合約金額年增 19%。',
              '投資機構指出，軟體類股正逐步證明 AI 商業變現能力，有望接棒硬體成為年底美股補漲焦點。'
            ],
            impact: '市場對企業軟體變現疑慮顯著降溫，SaaS 與資安雲端板塊獲得資金回補。',
            metrics: [
              { k: 'AI 轉換率', v: '24%' },
              { k: '合約年增', v: '+19%' },
              { k: '討論熱度', v: '92 / 100' }
            ]
          },
          {
            id: 'g21-4',
            rank: '04',
            title: '英國央行副總裁強調漸進降息原則，英鎊兌美元回升至 1.268 水準',
            originalTitle: 'BOE Deputy Governor Stresses Gradual Rate Cuts, Lifting Sterling to 1.268',
            lang: 'EN',
            source: 'Financial Times',
            time: '19:30',
            heat: 87,
            summary: [
              '英國央行副總裁於倫敦演說中指出，英國服務業薪資黏性仍高於 2% 通膨目標所需水準，不宜過快調降基準利率。',
              '市場隨即將英國央行下一次降息預期推遲至明年第一季中段，英鎊兌美元盤中反彈 0.38%。',
              '英國 10 年期公債殖利率微升 3 個基點至 4.41%，富時 100 指數維持平盤附近整理。'
            ],
            impact: '歐美主要央行貨幣政策分歧收窄，主要非美貨幣短線貶值壓力獲得喘息。',
            metrics: [
              { k: 'GBP/USD', v: '1.268' },
              { k: '英債 10Y', v: '4.41%' },
              { k: '討論熱度', v: '87 / 100' }
            ]
          },
          {
            id: 'g21-5',
            rank: '05',
            title: '比特幣現貨 ETF 單日淨流入重返 6.2 億美元，機構衍生品未平倉量創高',
            originalTitle: 'Spot Bitcoin ETFs Log $620M Net Inflow as Institutional Open Interest Hits Record',
            lang: 'EN',
            source: 'CoinDesk',
            time: '19:05',
            heat: 85,
            summary: [
              '美國核准上市之比特幣現貨 ETF 昨日合計淨流入達 6.2 億美元，其中貝萊德旗下基金單日吸金占逾六成。',
              '芝加哥商業交易所（CME）比特幣期貨未平倉合約金額同步創下歷史新高，顯示退休金與對沖基金配置持續增加。',
              '數位資產分析機構指出，隨著合規託管與選擇權商品齊備，主流金融機構參與度已顯著超越過往週期。'
            ],
            impact: '合規數位資產配置逐步常態化，相關交易所、算力基礎設施與金融科技概念股表現活躍。',
            metrics: [
              { k: 'ETF 淨流入', v: '$6.2 億' },
              { k: 'CME 未平倉', v: '歷史新高' },
              { k: '討論熱度', v: '85 / 100' }
            ]
          }
        ],
        local: [
          {
            id: 'l21-1',
            rank: '01',
            title: '三大法人今日合計買超台股 142 億元，外資回補半導體與網通權值股',
            lang: 'ZH',
            source: '經濟日報',
            time: '20:30',
            heat: 97,
            summary: [
              '台股終場收漲 128 點，三大法人同步站在買方，其中外資及陸資買超新台幣 96.4 億元，投信連續第 14 個交易日買超。',
              '外資買超前五大個股集中於晶圓代工、高階網通交換器與大型金控，期貨淨空單同步縮減 2,850 口。',
              '法人表示，外資期現貨同步偏多操作，顯示市場對晚間美股與年底作帳行情信心逐步回溫。'
            ],
            impact: '籌碼面結構轉佳，有利台股指數穩步挑戰前波套牢區間壓力。',
            metrics: [
              { k: '三大法人', v: '+142 億元' },
              { k: '外資空單', v: '-2,850 口' },
              { k: '討論熱度', v: '97 / 100' }
            ]
          },
          {
            id: 'l21-2',
            rank: '02',
            title: '證交所通過創新板取消合格投資人限制細節，明年元月起全體投資人可交易',
            lang: 'ZH',
            source: '工商時報',
            time: '20:05',
            heat: 93,
            summary: [
              '台灣證券交易所正式公告創新板改革配套措施，明年 1 月起全面解除財力門檻限制，一般投資人簽署風險預告書即可進場。',
              '同步導入外部專家創新性審查機制並強化資訊揭露頻率，協助具高成長潛力之 AI、綠能與生技新創提升流動性。',
              '券商公會預估，新制上路後創新板日均成交量可望放大三至五倍，吸引更多海外台商回台掛牌。'
            ],
            impact: '台灣資本市場多層次籌資功能強化，有助活絡新創科技股評價與成交量能。',
            metrics: [
              { k: '實施日期', v: '明年 1 月' },
              { k: '量能預估', v: '3x–5x' },
              { k: '討論熱度', v: '93 / 100' }
            ]
          },
          {
            id: 'l21-3',
            rank: '03',
            title: '主計總處上修今年台灣經濟成長率至 4.12%，AI 出口與民間投資成雙核心',
            lang: 'ZH',
            source: '中央社',
            time: '19:40',
            heat: 90,
            summary: [
              '行政院主計總處發布最新國民所得預測，考量第三季商品出口與半導體設備進口大幅優於預期，上修全年 GDP 成長率 0.22 個百分點。',
              '民間固定投資實質成長率同步調升至 5.4%，反映先進製程擴廠與雲端資料中心建置動能強勁。',
              '消費者物價指數（CPI）全年預估維持 2.15%，明年可望進一步回落至 1.92% 之溫和區間。'
            ],
            impact: '台灣總體經濟呈現高成長、低通膨格局，強化外資長線配置台股之基本面理由。',
            metrics: [
              { k: '今年 GDP', v: '4.12%' },
              { k: '明年 CPI', v: '1.92%' },
              { k: '討論熱度', v: '90 / 100' }
            ]
          },
          {
            id: 'l21-4',
            rank: '04',
            title: '國內五大行庫 10 月新承做房貸利率攀升至 2.21%，購屋貸款件數月減 14%',
            lang: 'ZH',
            source: '鉅亨網',
            time: '19:15',
            heat: 87,
            summary: [
              '央行最新統計顯示，受第七波選擇性信用管制與銀行不動產放款集中度控管影響，五大行庫新承做房貸金額較上月明顯收斂。',
              '新承做房貸平均利率升至 2.21%，創 2009 年以來新高，投資客與換屋族觀望情緒濃厚。',
              '房仲業者指出，第四季六都建物買賣移轉棟數年減幅擴大，預售屋與中古屋議價空間正逐步浮現。'
            ],
            impact: '房市過熱風險有效降溫，銀行放款結構轉向企業金融與科技業資本支出授信。',
            metrics: [
              { k: '房貸利率', v: '2.21%' },
              { k: '核貸件數', v: '-14% MoM' },
              { k: '討論熱度', v: '87 / 100' }
            ]
          },
          {
            id: 'l21-5',
            rank: '05',
            title: '碳權交易所啟動首批國內減量額度公開交易，科技大廠搶先布局綠電憑證',
            lang: 'ZH',
            source: '經濟日報',
            time: '18:50',
            heat: 84,
            summary: [
              '台灣碳權交易所完成首批本土自願減量專案額度掛牌，涵蓋工業鍋爐汰換與智慧電網節能等六項認證案源。',
              '半導體與電子代工大廠積極進場詢價，作為因應明年碳費開徵與國際品牌供應鏈淨零稽核之彈性抵換工具。',
              '環境部表示，未來將持續擴充本土自然碳匯與再生能源專案供給，建立透明定價曲線。'
            ],
            impact: '企業碳定價正式進入財務試算階段，具備節能技術與綠電開發能力之業者享長期紅利。',
            metrics: [
              { k: '首批專案', v: '6 項認證' },
              { k: '核心買方', v: '半導體/代工' },
              { k: '討論熱度', v: '84 / 100' }
            ]
          }
        ],
        tech: [
          {
            id: 't21-1',
            rank: '01',
            title: 'OpenAI 與博通合作推進客製化推論晶片設計，預計 2027 年交由台積電量產',
            originalTitle: 'OpenAI and Broadcom Advance Custom Inference Chip Design for 2027 TSMC Production',
            lang: 'EN',
            source: 'Reuters',
            time: '20:45',
            heat: 99,
            summary: [
              '路透社引述知情人士報導，OpenAI 已與博通（Broadcom）敲定首款自研 AI 推論晶片架構規格，進入實體設計階段。',
              '該晶片專為大規模即時對話與程式碼生成推論最佳化，並已預訂台積電先進製程與 CoWoS 封裝產能。',
              '業界評估，這將使博通在客製化 AI 加速器市場的營收規模於未來兩年再成長 50% 以上。'
            ],
            impact: '超大型 AI 實驗室正式加入自研晶片行列，ASIC 設計夥伴與先進封裝產能需求持續滿載。',
            metrics: [
              { k: '合作夥伴', v: 'Broadcom' },
              { k: '量產目標', v: '2027 年' },
              { k: '討論熱度', v: '99 / 100' }
            ]
          },
          {
            id: 't21-2',
            rank: '02',
            title: '微軟 Azure 導入自研 800G 矽光子光模組，資料中心跨機櫃功耗降低 35%',
            originalTitle: 'Microsoft Azure Deploys 800G Silicon Photonics Transceivers, Cutting Inter-Rack Power by 35%',
            lang: 'EN',
            source: 'The Information',
            time: '20:12',
            heat: 95,
            summary: [
              '微軟基礎設施工程團隊發表新一代 800G 共同封裝光學（CPO）與可插拔矽光子模組部署成果，涵蓋美國中西部三座超大型 AI 園區。',
              '在萬卡級叢集同步訓練測試中，光電轉換延遲減少 28%，跨機櫃網路互連功耗大幅下降 35%。',
              '微軟同步預告將於明年展開 1.6T 光模組規格驗證，帶動高速光通訊元件規格提前世代交替。'
            ],
            impact: '矽光子由實驗室正式邁向超大規模資料中心商用，台系光收發模組與雷射磊晶廠迎來升級週期。',
            metrics: [
              { k: '功耗降幅', v: '-35%' },
              { k: '下一代規格', v: '1.6T 光模組' },
              { k: '討論熱度', v: '95 / 100' }
            ]
          },
          {
            id: 't21-3',
            rank: '03',
            title: '蘋果供應鏈傳出摺疊裝置螢幕折痕測試過關，軸承與超薄玻璃明年 Q3 啟動備貨',
            originalTitle: 'Apple Supply Chain Passes Crease-Free Foldable Display Test Ahead of Q3 Component Ramp',
            lang: 'EN',
            source: 'MacRumors',
            time: '19:45',
            heat: 91,
            summary: [
              '供應鏈報告指出，蘋果與面板夥伴共同開發之無折痕摺疊顯示結構已通過 20 萬次彎折耐久測試。',
              '關鍵零組件液態金屬精密軸承與強化超薄玻璃（UTG）預計於明年第三季起展開小量備貨，目標鎖定高階混合型行動裝置。',
              '台灣精密軸承廠與高階軟板供應商已獲列入首批合格名單，平均單機零組件產值較傳統機型提升逾兩倍。'
            ],
            impact: '消費性電子沉寂多時的硬體形態創新重燃話題，台系精密機構件與光學廠獲市場重新評價。',
            metrics: [
              { k: '彎折測試', v: '20 萬次' },
              { k: '備貨時程', v: '明年 Q3' },
              { k: '討論熱度', v: '91 / 100' }
            ]
          },
          {
            id: 't21-4',
            rank: '04',
            title: '開源程式碼推理模型新版本發布，於 SWE-bench 企業除錯基準測評拿下 68.4% 高分',
            originalTitle: 'New Open-Weights Coding Model Hits 68.4% on SWE-bench Enterprise Debugging Benchmark',
            lang: 'EN',
            source: 'Hacker News',
            time: '19:10',
            heat: 89,
            summary: [
              '新一代 72B 參數開源權重程式碼推理模型正式釋出，在真實開源專案跨檔案修補基準測試中創下開源模型新高。',
              '該模型採用 Apache 2.0 授權並支援量化後於企業內部雙卡工作站離線部署，大幅降低金融與科技業程式碼外洩疑慮。',
              '開發者社群實測顯示，其在 TypeScript、Python 與 Rust 系統重構任務上的表現已逼近主流閉源旗艦模型。'
            ],
            impact: '開源與閉源模型能力差距持續收斂，企業私有化部署 AI 開發工具成本大幅降低。',
            metrics: [
              { k: 'SWE-bench', v: '68.4%' },
              { k: '授權方式', v: 'Apache 2.0' },
              { k: '討論熱度', v: '89 / 100' }
            ]
          },
          {
            id: 't21-5',
            rank: '05',
            title: '全球機器人視覺晶片聯盟成立，統一工業人形機器人低延遲感測介面標準',
            originalTitle: 'Global Robotics Vision Alliance Forms to Standardize Low-Latency Humanoid Sensor Bus',
            lang: 'EN',
            source: 'IEEE Spectrum',
            time: '18:35',
            heat: 84,
            summary: [
              '美日台歐共 14 家晶片與自動化大廠宣布成立開放機器人視覺介面聯盟，針對多鏡頭立體視覺與觸覺感測器制定統一傳輸協定。',
              '新標準可將端到端感測至致動器控制延遲壓縮至 4 毫秒內，並降低不同感測器模組整合之韌體開發工時 50%。',
              '分析師指出，感測與邊緣運算標準化是人形機器人於 2027 年進入汽車與電子組裝產線量產的關鍵前提。'
            ],
            impact: '實體 AI 與機器人供應鏈加速標準化，帶動台灣光學鏡頭、精密減速機與邊緣運算模組需求。',
            metrics: [
              { k: '控制延遲', v: '< 4 ms' },
              { k: '創始成員', v: '14 家大廠' },
              { k: '討論熱度', v: '84 / 100' }
            ]
          }
        ]
      }
    }
  };

  const CATEGORY_META = {
    global: { label: '國外金融', desc: '美歐央行政策、匯債動向與全球市場焦點（外文自動翻譯為繁體中文）' },
    local: { label: '國內金融', desc: '台股籌碼、金管會法規、央行統計與國內金控動態' },
    tech: { label: '科技情報', desc: '半導體先進製程、AI 基礎設施與全球科技產業快訊' }
  };

  function getActiveEditionId(now) {
    const h = now.getHours();
    if (h >= 21) return '21';
    if (h >= 12) return '12';
    return '07';
  }

  function getNextUpdateInfo(now) {
    const slots = [7, 12, 21];
    const target = new Date(now);
    let nextHour = slots.find(h => h > now.getHours());
    if (nextHour === undefined) {
      target.setDate(target.getDate() + 1);
      nextHour = 7;
    }
    target.setHours(nextHour, 0, 0, 0);
    const diffMs = Math.max(0, target - now);
    const totalSec = Math.floor(diffMs / 1000);
    const hh = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const mm = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const ss = String(totalSec % 60).padStart(2, '0');
    const slotLabel = String(nextHour).padStart(2, '0') + ':00';
    return { slotLabel, countdown: `${hh}:${mm}:${ss}`, diffMs };
  }

  function formatDateLabel(now) {
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}/${m}/${d}`;
  }

  let currentEdition = getActiveEditionId(new Date());
  let currentCategory = 'global';
  let activeModalIndex = 0;

  const listEl = document.getElementById('brief-list');
  const catDescEl = document.getElementById('brief-cat-desc');
  const heroStatusEl = document.getElementById('hero-edition-status');
  const toolbarStatusEl = document.getElementById('toolbar-countdown');
  const editionBtns = [...document.querySelectorAll('[data-edition-btn]')];
  const catTabs = [...document.querySelectorAll('[data-cat-tab]')];
  const refreshBtn = document.getElementById('brief-refresh-btn');
  const modalEl = document.getElementById('brief-modal');

  if (!listEl || !modalEl) return;

  function renderList() {
    const edition = EDITIONS[currentEdition] || EDITIONS['21'];
    const items = edition.categories[currentCategory] || [];
    if (catDescEl) {
      catDescEl.textContent = `${edition.label} · ${CATEGORY_META[currentCategory].desc}`;
    }

    listEl.innerHTML = items.map((item, idx) => {
      const langBadge = item.lang === 'EN'
        ? '<span class="brief-tag brief-tag--tr">EN → 繁中</span>'
        : '<span class="brief-tag">繁中</span>';
      return `
        <li class="brief-row">
          <button type="button" class="brief-item" data-open-idx="${idx}" aria-label="閱讀第 ${item.rank} 則摘要：${item.title}">
            <span class="brief-rank">${item.rank}</span>
            <span class="brief-main">
              <span class="brief-title">${item.title}</span>
              <span class="brief-meta">
                <span>${item.source}</span>
                <span>${item.time}</span>
                ${langBadge}
                <span class="brief-heat">熱度 ${item.heat}</span>
              </span>
            </span>
            <span class="brief-cue" aria-hidden="true">摘要</span>
          </button>
        </li>
      `;
    }).join('');

    editionBtns.forEach(btn => {
      const on = btn.dataset.editionBtn === currentEdition;
      btn.setAttribute('aria-pressed', String(on));
      btn.classList.toggle('is-active', on);
    });

    catTabs.forEach(tab => {
      const on = tab.dataset.catTab === currentCategory;
      tab.setAttribute('aria-selected', String(on));
      tab.classList.toggle('is-active', on);
    });
  }

  function openModal(index) {
    const edition = EDITIONS[currentEdition] || EDITIONS['21'];
    const items = edition.categories[currentCategory] || [];
    const item = items[index];
    if (!item) return;

    activeModalIndex = index;

    const mCat = modalEl.querySelector('[data-m-cat]');
    const mRank = modalEl.querySelector('[data-m-rank]');
    const mTitle = modalEl.querySelector('[data-m-title]');
    const mOrigWrap = modalEl.querySelector('[data-m-orig-wrap]');
    const mOrig = modalEl.querySelector('[data-m-orig]');
    const mMeta = modalEl.querySelector('[data-m-meta]');
    const mSummary = modalEl.querySelector('[data-m-summary]');
    const mImpact = modalEl.querySelector('[data-m-impact]');
    const mMetrics = modalEl.querySelector('[data-m-metrics]');
    const prevBtn = modalEl.querySelector('[data-m-prev]');
    const nextBtn = modalEl.querySelector('[data-m-next]');

    if (mCat) mCat.textContent = `${CATEGORY_META[currentCategory].label} · ${edition.label}`;
    if (mRank) mRank.textContent = `TOP ${item.rank} / 05`;
    if (mTitle) mTitle.textContent = item.title;

    if (mOrigWrap && mOrig) {
      if (item.originalTitle) {
        mOrigWrap.hidden = false;
        mOrig.textContent = item.originalTitle;
      } else {
        mOrigWrap.hidden = true;
        mOrig.textContent = '';
      }
    }

    if (mMeta) {
      const trNote = item.lang === 'EN' ? '外文原訊已譯為繁體中文' : '繁體中文原訊整理';
      mMeta.textContent = `來源：${item.source} · 更新時間：${item.time} · ${trNote}`;
    }

    if (mSummary) {
      mSummary.innerHTML = item.summary.map(line => `<li>${line}</li>`).join('');
    }

    if (mImpact) {
      mImpact.textContent = item.impact;
    }

    if (mMetrics) {
      mMetrics.innerHTML = item.metrics.map(m =>
        `<div class="modal-metric"><span>${m.k}</span><b>${m.v}</b></div>`
      ).join('');
    }

    if (prevBtn) prevBtn.disabled = index <= 0;
    if (nextBtn) nextBtn.disabled = index >= items.length - 1;

    if (!modalEl.open && typeof modalEl.showModal === 'function') {
      modalEl.showModal();
    }
  }

  function updateClock() {
    const now = new Date();
    const autoEd = getActiveEditionId(now);
    const { slotLabel, countdown } = getNextUpdateInfo(now);
    const dateStr = formatDateLabel(now);
    const activeLabel = EDITIONS[currentEdition].label;

    if (heroStatusEl) {
      heroStatusEl.textContent = `${dateStr} · 目前版次 ${activeLabel} · 下次 ${slotLabel} 自動更新倒數 ${countdown}`;
    }
    if (toolbarStatusEl) {
      toolbarStatusEl.textContent = `下次更新 ${slotLabel}（${countdown}）`;
    }

    // Automatically roll over to the newly released edition on the exact hour (07:00, 12:00, 21:00)
    if (now.getMinutes() === 0 && now.getSeconds() === 0 && autoEd !== currentEdition) {
      currentEdition = autoEd;
      renderList();
    }
  }

  listEl.addEventListener('click', e => {
    const btn = e.target.closest('[data-open-idx]');
    if (!btn) return;
    openModal(Number(btn.dataset.openIdx));
  });

  editionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentEdition = btn.dataset.editionBtn;
      renderList();
      updateClock();
    });
  });

  catTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      currentCategory = tab.dataset.catTab;
      renderList();
    });
  });

  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      currentEdition = getActiveEditionId(new Date());
      renderList();
      updateClock();
      const orig = refreshBtn.textContent;
      refreshBtn.textContent = '已同步最新排程';
      setTimeout(() => { refreshBtn.textContent = orig; }, 1600);
    });
  }

  // Nav dropdown links jump directly to category tab
  document.querySelectorAll('[data-jump-cat]').forEach(link => {
    link.addEventListener('click', () => {
      const cat = link.dataset.jumpCat;
      if (CATEGORY_META[cat]) {
        currentCategory = cat;
        renderList();
      }
    });
  });

  // Modal controls
  const closeBtn = modalEl.querySelector('[data-m-close]');
  const prevBtn = modalEl.querySelector('[data-m-prev]');
  const nextBtn = modalEl.querySelector('[data-m-next]');

  if (closeBtn) closeBtn.addEventListener('click', () => modalEl.close());
  if (prevBtn) prevBtn.addEventListener('click', () => openModal(activeModalIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => openModal(activeModalIndex + 1));

  modalEl.addEventListener('click', e => {
    if (e.target === modalEl) modalEl.close();
  });

  renderList();
  updateClock();
  setInterval(updateClock, 1000);
})();
