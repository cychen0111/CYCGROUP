/* Reading guides for the three extra articles. The articles themselves are not copied here: only page numbers, our own words, and corrections.
   get: how to open the full text. how: [pages, slices, what is there]. fix: [page, correction]. words: [used there, used in this course, English]. qa: [question, answer] */
window.ARTS = [
  {
    id: 'solar', c: '#f2679f', s: 0,
    t: ['超高效率太陽電池：從愛因斯坦的光電效應談起', 'Ultra-high-efficiency solar cells, starting from Einstein\u2019s photoelectric effect'],
    cite: ['蔡進譯，物理雙月刊，第 27 卷第 5 期，701–719 頁，2005 年 10 月。', 'Tsai Chin-Yi, Physics Bimonthly (Taiwan), vol. 27, no. 5, pp. 701–719, October 2005. In Chinese.'],
    get: ['修課同學請到 TronClass 下載全文。版權屬於雜誌，所以不放在這個公開網站。', 'Enrolled students can download the full text from TronClass. The magazine holds the copyright, so it is not on this public site.'],
    link: [['TronClass', 'https://tronclass.ntou.edu.tw/']],
    why: ['一篇文章，從第 1 章的光電效應走到第 11 章的太陽能電池。大一先讀前 11 頁就好，大約 40 分鐘。', 'One article that leads from the photoelectric effect in Chapter 1 to the solar cells in Chapter 11. In your first year, read only the first 11 pages. About 40 minutes.'],
    how: [
      ['701–702', '1.3', ['光電效應：一個光子的能量夠大，才打得出電子。', 'The photoelectric effect: one photon needs enough energy to free an electron.']],
      ['703–704', '11.1, 11.4', ['pn 接面和光伏效應。', 'The pn junction and the photovoltaic effect.']],
      ['704–705', '11.6', ['電池的結構。', 'The structure of a cell.']],
      ['706–708', '11.3, 11.4, 11.5', ['電流和電壓的曲線、填滿因子和效率。', 'The current and voltage curve, the fill factor and the efficiency.']],
      ['709–711', '11.6', ['矽晶電池怎麼做出來。', 'How a silicon cell is made.']],
      ['711–718', '9.6, 11.7', ['效率的極限和第三代電池。比較難，大三以後再讀。', 'The limits of efficiency and third-generation cells. Harder. Save it for your third year or later.']]],
    fix: [
      ['703', ['「受體」的英文印成 donor，應該是 acceptor。', 'The word after 受體 is printed as "donor". It should be "acceptor".']],
      ['706', ['電子和電洞跑的方向寫反了。接面的電場把電子推向 n 側，把電洞推向 p 側。', 'The directions are swapped. The field pushes electrons to the n side and holes to the p side.']],
      ['710', ['邊緣沒有隔離好，並聯電阻會變小，不是變大。', 'If the edges are not isolated, the shunt resistance gets smaller, not larger.']],
      ['712', ['效率是 2005 年的數字。文章裡矽的紀錄是 24.7%，後來換了新的標準光譜，同一塊電池改成 25.0%。現在的紀錄在下面的表。', 'The efficiencies are from 2005. The silicon record of 24.7% later became 25.0% for the same cell, when the standard spectrum was revised. Today\u2019s records are in the table below.']],
      ['718', ['HOMO 和 LUMO 寫反了。HOMO 像價電帶，LUMO 像導電帶。鋁和 ITO 也寫反了，ITO 收集電洞，鋁收集電子。', 'HOMO and LUMO are swapped. HOMO is like the valence band and LUMO like the conduction band. Aluminum and ITO are swapped too: ITO collects holes and aluminum collects electrons.']]],
    qa: [
      [['光電效應和光伏效應都跟光和電子有關。差別在哪裡？', 'Both the photoelectric effect and the photovoltaic effect involve light and electrons. What is the difference?'], ['光電效應把電子打到材料外面。光伏效應的電子留在材料裡，被接面的電場分開，再送到外面的電路。', 'In the photoelectric effect the electron leaves the material. In the photovoltaic effect it stays inside. The field of the junction separates it from its hole, and it flows out through a wire.']],
      [['為什麼矽電池的效率到不了 50%？', 'Why can a silicon cell not reach 50%?'], ['能量太小的光子直接穿過去，能量太大的光子，多出來的能量變成熱。矽的上限大約是 29%（11.7）。', 'Photons with too little energy pass through. Photons with too much energy lose the rest as heat. The limit for silicon is about 29% (11.7).']],
      [['並聯電阻太小，I–V 曲線的哪裡會變差？', 'If the shunt resistance is too small, which part of the I–V curve suffers?'], ['靠近短路的那一段會變斜，填滿因子變小。電流不走外面的電路，從旁邊漏掉了。', 'The part near short circuit slopes down and the fill factor drops. Some current leaks past the junction and never reaches the load.']]]
  },
  {
    id: 'semi', c: '#ff8f5e', s: 0,
    t: ['化學與半導體（半導體簡史）', 'Chemistry and semiconductors, with a short history'],
    cite: ['十位作者合寫的報告，2009 年，36 頁。', 'A report by ten authors, 2009, 36 pages. In Chinese.'],
    get: ['修課同學請到 TronClass 下載全文。裡面有很多取自課本和期刊的圖，所以不放在這個公開網站。', 'Enrolled students can download the full text from TronClass. It contains many figures from books and journals, so it is not on this public site.'],
    link: [['TronClass', 'https://tronclass.ntou.edu.tw/']],
    why: ['前 11 頁先講歷史，再講能帶、摻雜和 pn 接面，可以配自主學習一和第 9、11 章。大約 50 分鐘。先看下面的年表，再讀會更快。', 'The first 11 pages give the history, then bands, doping and the pn junction. Read them with self-study 1 and Chapters 9 and 11. About 50 minutes. Look at the timeline below first.'],
    how: [
      ['1–4', '9.3', ['歷史：貓鬚偵測器、電晶體、積體電路，還有台灣。', 'History: the cat\u2019s whisker, the transistor, the integrated circuit, and Taiwan.']],
      ['4–9', '9.3, 11.2', ['能帶、電子和電洞、摻雜、費米能階。', 'Bands, electrons and holes, doping, the Fermi level.']],
      ['9–11', '9.4, 11.1, 11.3', ['pn 接面和二極體。', 'The pn junction and the diode.']],
      ['28–34', '9.5, 9.8, 11.7', ['OLED、電子紙、有機太陽能電池、量子點。有興趣再讀。', 'OLEDs, electronic paper, organic solar cells, quantum dots. Optional.']],
      ['11–14', '4.5', ['蝕刻。大三修半導體製程時再讀。', 'Etching. For a processing course in your third year.']],
      ['25–28', '4.7', ['光子晶體。公式比較難，大三以後再讀。', 'Photonic crystals. The equations are harder. For your third year or later.']],
      ['14–24', '', ['積體電路和 2008 年的產業數字，可以跳過。說法不夠準確，數字也舊了。', 'Integrated circuits and industry figures from 2008. Skip these pages: some statements are not accurate and the figures are old.']]],
    fix: [
      ['1', ['替電晶體取名字的是 John Pierce，不是 Gerald Pearson。Pearson 是 1954 年做出矽太陽能電池的三個人之一。', 'John Pierce named the transistor, not Gerald Pearson. Pearson was one of the three people who made the silicon solar cell in 1954.']],
      ['2', ['1952 年提出積體電路想法的人是 Dummer。Malvern 是他工作的地方。', 'The person who proposed the integrated circuit in 1952 was Dummer. Malvern is the town where he worked.']],
      ['4', ['9 eV 是二氧化矽的能隙。鑽石 5.5 eV，就已經是絕緣體。金屬則沒有能隙。', '9 eV is the gap of silicon dioxide. Diamond, at 5.5 eV, is already an insulator. A metal has no gap at all.']],
      ['5', ['「鋅化鎵」應該是砷化鎵 (GaAs)。', '鋅化鎵 should be 砷化鎵, gallium arsenide (GaAs).']],
      ['10', ['電洞離開 p 型以後，留下來的受體離子帶負電，不是正電。', 'When holes leave the p side, the acceptor ions left behind are negative, not positive.']],
      ['26', ['蛋白石和蝴蝶翅膀反射出來的，就是光子晶體擋下的那個顏色。透過去的光，看到的才是互補色。', 'Opals and butterfly wings reflect the very color that the crystal blocks. The complementary color is seen in the light that passes through.']],
      ['29', ['exciton 是激子：一個電子和一個電洞綁在一起，不是光子。現在的磷光材料，可以把另外 75% 也變成光。', 'An exciton is an electron and a hole bound together, not a photon. Today\u2019s phosphorescent emitters can also turn the other 75% into light.']],
      ['33', ['最早的量子點是 Yekimov 和 Brus 在 1980 年代初期做出來的。Bawendi 在 1993 年找到做出高品質量子點的方法。三個人一起得到 2023 年諾貝爾化學獎。', 'Yekimov and Brus made the first quantum dots in the early 1980s. In 1993 Bawendi found how to make them with high quality. The three shared the 2023 Nobel Prize in Chemistry.']]],
    words: [['空穴', '電洞', 'hole'], ['帶溝', '能隙', 'band gap'], ['載流子', '載子', 'carrier'], ['p-n 結', 'pn 接面', 'pn junction'], ['群體作用定律', '質量作用定律', 'law of mass action'], ['生命週期', '載子生命期', 'carrier lifetime'], ['芯片', '晶片', 'chip'], ['激發光子', '激子', 'exciton']],
    time: [
      ['1833', ['法拉第發現，硫化銀越熱越會導電，和金屬相反。', 'Faraday finds that silver sulfide conducts better when it is hot, the opposite of a metal.']],
      ['1874', ['布勞恩發現，金屬和方鉛礦的接點只讓電流走一個方向。', 'Braun finds that a metal point on galena lets current flow in only one direction.']],
      ['1940', ['歐爾在矽裡發現 pn 接面，照到光還會產生電壓。', 'Ohl discovers the pn junction in silicon. Under light it also gives a voltage.']],
      ['1947', ['巴丁和布拉頓做出第一顆電晶體。隔年，蕭克利想出接面電晶體。', 'Bardeen and Brattain make the first transistor. The next year Shockley conceives the junction transistor.']],
      ['1954', ['貝爾實驗室的富勒、查賓和皮爾森做出矽太陽能電池。', 'Fuller, Chapin and Pearson at Bell Labs make a silicon solar cell.']],
      ['1958', ['基爾比做出積體電路。隔年，諾伊斯提出可以量產的做法。', 'Kilby makes an integrated circuit. The next year Noyce shows how to mass-produce one.']],
      ['1960', ['阿塔拉和姜大元做出 MOS 電晶體。現在的晶片幾乎都用它。', 'Atalla and Kahng make the MOS transistor, the kind used in almost every chip today.']],
      ['1971', ['英特爾推出微處理器 4004，裡面有 2300 顆電晶體。', 'Intel introduces the 4004 microprocessor, with 2300 transistors.']],
      ['1977', ['工研院的積體電路示範工廠啟用，技術來自美國 RCA。', 'ITRI opens Taiwan\u2019s first integrated circuit demonstration plant, with technology from RCA.']],
      ['1980', ['聯電成立。1987 年台積電成立，專門替別人做晶片。', 'UMC is founded. In 1987 TSMC follows, making chips only for other companies.']],
      ['1990', ['赤崎勇、天野浩和中村修二在 1990 年代初期做出明亮的藍光 LED。', 'In the early 1990s Akasaki, Amano and Nakamura make bright blue LEDs.']],
      ['2009', ['鈣鈦礦太陽能電池的效率是 3.8%。2026 年到了 28.0%。', 'Perovskite solar cells start at 3.8%. By 2026 they reach 28.0%.']]],
    src: [['Computer History Museum', 'https://www.computerhistory.org/siliconengine/timeline/'], ['科技新報', 'https://technews.tw/2021/04/13/taiwan-magnificent-semiconductor-industry/'], ['Nobel Prize 2014', 'https://www.nobelprize.org/prizes/physics/2014/popular-information/'], ['Nobel Prize 2023', 'https://www.nobelprize.org/prizes/chemistry/2023/popular-information/']],
    qa: [
      [['法拉第 1833 年的發現，為什麼很奇怪？', 'Why was Faraday\u2019s finding in 1833 so strange?'], ['金屬越熱，越難導電。硫化銀剛好相反，因為加熱讓更多電子跳過能隙。', 'A metal conducts worse when it is hot. Silver sulfide does the opposite, because heat lifts more electrons across the gap.']],
      [['第 10 頁的圖，內建電場指向哪一邊？', 'In the figure on page 10, which way does the built-in field point?'], ['由 n 側指向 p 側。n 側留下帶正電的離子，p 側留下帶負電的離子。', 'From the n side to the p side. Positive ions are left on the n side and negative ions on the p side.']],
      [['第 2 節的施體 (donor) 和第 7 節的 Donor，意思一樣嗎？', 'Does "donor" mean the same thing in section 2 and in section 7?'], ['不一樣。第 2 節的施體是雜質，讓矽變成 n 型。有機太陽能電池的 donor 是給出電子的材料，自己負責傳電洞，角色像 p 型。', 'No. In section 2 a donor is an impurity that makes silicon n-type. In an organic solar cell the donor is the material that gives its electron away and then carries the hole, so it acts like the p-type side.']]]
  },
  {
    id: 'pvmat', c: '#f2679f', s: 2,
    t: ['Photovoltaic materials: Present efficiencies and future challenges', 'Photovoltaic materials: Present efficiencies and future challenges'],
    cite: ['光伏材料：現在的效率和未來的挑戰。A. Polman、M. Knight、E. C. Garnett、B. Ehrler、W. C. Sinke，Science，第 352 卷，aad4424，2016 年。', 'A. Polman, M. Knight, E. C. Garnett, B. Ehrler, W. C. Sinke, Science, vol. 352, aad4424, 2016.'],
    get: ['全文免費。作者之一所屬的荷蘭研究機構公開了 PDF，10 頁。', 'The full text is free. The Dutch research institute of one of the authors has made the PDF public. 10 pages.'],
    link: [['PDF (TNO)', 'https://publications.tno.nl/publication/34633785/C3aD09/w16016.pdf'], ['Science', 'https://doi.org/10.1126/science.aad4424']],
    why: ['一篇文章比較 16 種太陽能電池材料。大四和研究所找題目時很好用。大一可以先看圖 1 和表 1，認出學過的名詞。', 'One review compares 16 kinds of solar cells. It is useful when you look for a research topic. In your first year, try Figure 1 and Table 1 and find the words you know.'],
    how: [
      ['2', '9.6, 11.7', ['圖 1：單一接面的效率上限。能隙 1.34 eV 時最高，33.7%。', 'Figure 1: the limit for one junction, 33.7% at a band gap of 1.34 eV.']],
      ['3', '11.4, 11.5', ['圖 2：每種材料的 Jsc、Voc 和 FF，離理論上限有多遠。', 'Figure 2: how far Jsc, Voc and FF of each material are from the limit.']],
      ['4', '11.5', ['圖 3：一張圖看出每種材料缺的是光，還是載子。', 'Figure 3: one plot that shows whether a material loses light or carriers.']],
      ['5', '11.6, 11.7', ['圖 4：八種紀錄電池的剖面。', 'Figure 4: cross sections of eight record cells.']],
      ['8', '11.7', ['表 1：每種材料的強項，和還沒解決的問題。', 'Table 1: the strengths and the open questions of each material.']]],
    words: [['photovoltaics (PV)', '光伏、太陽光電', ''], ['recombination', '復合', ''], ['passivation', '鈍化', ''], ['light trapping', '光捕捉', ''], ['detailed balance', '細緻平衡', ''], ['absorber', '吸收層', ''], ['tandem cell', '疊層電池、串疊電池', ''], ['Earth-abundant', '地球上含量多的', '']],
    /* record efficiencies in percent: end of 2005 and October 2026 from NLR, 2016 from the article */
    rec: [
      [['矽晶', 'Crystalline silicon'], 25.0, 25.6, 28.3], [['砷化鎵', 'GaAs'], 26.0, 28.8, 29.1], [['CIGS', 'CIGS'], 19.7, 21.7, 23.6], [['CdTe', 'CdTe'], 16.7, 21.5, 23.1], [['鈣鈦礦', 'Perovskite'], 0, 21.0, 28.0], [['有機', 'Organic'], 4.8, 11.5, 20.1], [['染料敏化', 'Dye-sensitized'], 11.1, 11.9, 13.0], [['CZTSSe', 'CZTSSe'], 0, 12.6, 16.6], [['量子點', 'Quantum dot'], 0, 9.9, 19.1], [['三接面以上，不聚光', 'Three or more junctions, no lens'], 32.0, 38.8, 39.5], [['鈣鈦礦疊在矽上', 'Perovskite on silicon'], 0, 0, 35.5]],
    qa: [
      [['圖 3 裡，CdTe 的 j 是 0.96，v 只有 0.75。它缺的是光，還是載子？', 'In Figure 3, CdTe has j = 0.96 but v is only 0.75. Does it lose light or carriers?'], ['光幾乎都用到了，缺的是載子。電子和電洞在晶粒和介面上復合，電壓就變低。', 'It uses almost all the light. It loses carriers: electrons and holes recombine in the grains and at the interfaces, and the voltage drops.']],
      [['S–Q 模型算出矽的上限是 33.3%。再考慮 Auger 復合，變成多少？', 'The S–Q model gives 33.3% for silicon. What is the limit once Auger recombination is included?'], ['29.4%，就是 11.7 用的那個數字。', '29.4%, the number used in 11.7.']],
      [['從 2016 到 2026 年，進步最多的是哪三種？矽為什麼只多了 2.7？', 'Which three materials improved the most from 2016 to 2026? Why did silicon gain only 2.7?'], ['量子點、有機和鈣鈦礦。矽已經很靠近 29.4% 的上限，剩下的空間很小。', 'Quantum dots, organic cells and perovskites. Silicon is already close to its limit of 29.4%, so little room is left.']]]
  }
];
