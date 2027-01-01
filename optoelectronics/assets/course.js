/* Course data shared by every page: chapters, colors, weekly plan. [中文, English] */
window.COURSE = {
  title: ['光電科技導論', 'Fundamentals of Electro-optics'],
  term: ['115 學年度第 2 學期', 'Spring 2027'],
  voice: 'device', /* Chinese narration: 'device' = the visitor's own Taiwan Mandarin voice, 'file' = the recordings in audio/zh */
  /* 作業後台網址（Google Apps Script 網頁應用程式）。留空時，作業頁只顯示題目，不能繳交。 */
  api: 'https://script.google.com/macros/s/AKfycbwnbd5Xg9Mlw7n0gohmCdWOykSk09Oyh_78UM64cc8HMbmX11KxWyNG2K6G1mM6UvyU/exec',
  /* 十六週進度。k: class 上課、self 自主學習、exam 考試。p: 第 6、7、8 節，s 是片段，x 是其他活動 */
  weeks: [
    { w: 1, d: '2027-02-23', k: 'class', t: ['課程介紹、光的特性', 'Introduction, nature of light'], p: [{ s: ['1.1', '1.2'], x: ['課程介紹、分組、試用網站', 'Introduction to the course and this website'] }, { s: ['1.3', '1.4', '1.5'], x: ['動手做：兩片偏振片轉轉看', 'Try it: turn two polarizers'] }, { s: ['1.6', '1.7', '1.8'] }] },
    { w: 2, d: '2027-03-02', k: 'class', t: ['光的特性、光源與雷射安全', 'Nature of light, light sources and laser safety'], p: [{ s: ['1.9', '1.10', '1.11'] }, { s: ['2.1', '2.2', '2.3', '2.4'] }, { s: ['2.5', '2.6', '2.7'], x: ['動手做：看標籤，找出身邊雷射的等級', 'Try it: find the class of lasers around you'] }] },
    { w: 3, d: '2027-03-09', k: 'class', t: ['雷射安全、幾何光學', 'Laser safety, geometrical optics'], p: [{ s: ['2.8', '2.9'], x: ['例題：護目鏡要幾 OD；第 1 章作業檢討', 'Worked example: which OD? Review of homework 1'] }, { s: ['3.1', '3.2', '3.3'] }, { s: ['3.4', '3.5'], x: ['例題：稜鏡和面鏡', 'Worked examples: prisms and mirrors'] }] },
    { w: 4, d: '2027-03-16', k: 'class', t: ['幾何光學', 'Geometrical optics'], p: [{ s: ['3.6', '3.7'], x: ['例題：薄透鏡和造鏡者公式', 'Worked examples: thin lenses and the lensmaker equation'] }, { s: ['3.8', '3.9'], x: ['動手做：用放大鏡把窗外的景成像在紙上，估計焦距', 'Try it: image the window on paper and estimate the focal length'] }, { s: ['3.10'], x: ['例題：ABCD 矩陣；第 2 章作業檢討', 'Worked example: ABCD matrices. Review of homework 2'] }] },
    { w: 5, d: '2027-03-23', k: 'class', t: ['物理光學', 'Physical optics'], p: [{ s: ['4.1', '4.2'], x: ['第 3 章作業檢討', 'Review of homework 3'] }, { s: ['4.3', '4.4'], x: ['動手做：看肥皂膜的顏色', 'Try it: watch the colors of a soap film'] }, { s: ['4.5'], x: ['例題：設計一層抗反射膜', 'Worked example: design an antireflection film'] }] },
    { w: 6, d: '2027-03-30', k: 'class', t: ['物理光學、期中複習', 'Physical optics, midterm review'], p: [{ s: ['4.6', '4.7'], x: ['動手做：用光碟當光柵，量雷射筆的波長', 'Try it: use a CD as a grating and measure the wavelength of a pointer'] }, { s: ['4.8', '4.9'], x: ['例題：望遠鏡和布魯斯特角', 'Worked examples: telescopes and the Brewster angle'] }, { s: [], x: ['第 1–4 章總複習', 'Review of Chapters 1–4'] }] },
    { w: 7, d: '2027-04-06', k: 'self', t: ['自主學習一（清明連假，不用到教室）', 'Self-study 1 (holiday, no class)'], p: [] },
    { w: 8, d: '2027-04-13', k: 'exam', t: ['期中考：第 1–4 章', 'Midterm exam: Chapters 1–4'], p: [] },
    { w: 9, d: '2027-04-20', k: 'class', t: ['雷射', 'Lasers'], p: [{ s: ['5.1'], x: ['期中考檢討', 'Review of the midterm'] }, { s: ['5.2', '5.3'], x: ['例題：門檻增益', 'Worked example: threshold gain'] }, { s: ['5.4', '5.5'], x: ['例題：縱模的間隔', 'Worked example: mode spacing'] }] },
    { w: 10, d: '2027-04-27', k: 'class', t: ['雷射', 'Lasers'], p: [{ s: ['5.6', '5.7'], x: ['動手做：量雷射筆光斑隨距離變大多少', 'Try it: measure how a pointer beam spreads'] }, { s: ['5.8', '5.9'], x: ['例題：共振腔穩定條件', 'Worked example: cavity stability'] }, { s: ['5.10'], x: ['例題：同調長度；分組討論推測設計題', 'Worked example: coherence length. Group discussion of the design question'] }] },
    { w: 11, d: '2027-05-04', k: 'class', t: ['光偵測器與人類視覺', 'Optical detectors and human vision'], p: [{ s: ['6.1', '6.2', '6.3'] }, { s: ['6.4', '6.5', '6.6'] }, { s: ['6.7', '6.8', '6.9'] }] },
    { w: 12, d: '2027-05-11', k: 'class', t: ['光波導與光纖', 'Optical waveguides and fibers'], p: [{ s: ['7.1', '7.2', '7.3'] }, { s: ['7.4', '7.5', '7.6'] }, { s: ['7.7', '7.8', '7.9', '7.10'] }] },
    { w: 13, d: '2027-05-18', k: 'class', t: ['光纖通訊系統', 'Fiber optic telecommunication'], p: [{ s: ['8.1', '8.2', '8.3'] }, { s: ['8.4', '8.5', '8.6'] }, { s: ['8.7', '8.8', '8.9'] }] },
    { w: 14, d: '2027-05-25', k: 'class', t: ['成像、顯示與儲存光子元件', 'Imaging, display and storage'], p: [{ s: ['9.1', '9.2', '9.3'], x: ['課堂影片：能階、能帶與發光', 'Class video: levels, bands and light'] }, { s: ['9.4', '9.5'], x: ['課堂影片：藍光 LED 的故事', 'Class video: the story of the blue LED'] }, { s: ['9.6', '9.7'], x: ['課堂影片：How do solar panels work?', 'Class video: How do solar panels work?'] }] },
    { w: 15, d: '2027-06-01', k: 'class', t: ['儲存元件、全像術', 'Storage, holography'], p: [{ s: ['9.8', '9.9', '10.1'] }, { s: ['10.2', '10.3', '10.4'] }, { s: ['10.5', '10.6', '10.7'], x: ['期末複習重點', 'What to review for the final'] }] },
    { w: 16, d: '2027-06-08', k: 'exam', t: ['期末考：第 5–10 章', 'Final exam: Chapters 5–10'], p: [] }
  ],
  /* 預定的開放與截止時間（台灣時間）。作業後台開放後，以老師試算表裡的時間為準。 */
  tasks: {
    hw1: ['2027-02-23T08:00:00+08:00', '2027-03-08T23:59:00+08:00'],
    hw2: ['2027-03-02T08:00:00+08:00', '2027-03-15T23:59:00+08:00'],
    hw3: ['2027-03-09T08:00:00+08:00', '2027-03-22T23:59:00+08:00'],
    hw4: ['2027-03-23T08:00:00+08:00', '2027-04-07T23:59:00+08:00'],
    su1: ['2027-03-30T08:00:00+08:00', '2027-04-18T23:59:00+08:00'],
    hw5: ['2027-04-20T08:00:00+08:00', '2027-05-03T23:59:00+08:00'],
    hw6: ['2027-05-04T08:00:00+08:00', '2027-05-10T23:59:00+08:00'],
    hw7: ['2027-05-11T08:00:00+08:00', '2027-05-17T23:59:00+08:00'],
    su2: ['2027-05-18T08:00:00+08:00', '2027-05-25T12:00:00+08:00'],
    hw8: ['2027-05-18T08:00:00+08:00', '2027-05-31T23:59:00+08:00'],
    hw9: ['2027-05-25T08:00:00+08:00', '2027-06-06T23:59:00+08:00'],
    hw10: ['2027-06-01T08:00:00+08:00', '2027-06-07T23:59:00+08:00']
  },
  ishou: 'https://www.youtube.com/@I-SHOU%E9%9B%BB%E5%AD%90%E5%B7%A5%E7%A8%8B%E5%AD%B8%E7%B3%BB/playlists',
  /* 義守大學電子工程學系陳柏勳老師團隊的播放清單 */
  lists: [['PLC5Euxv4f_V8', '普通物理：從日常現象到宇宙定律', 'General Physics: from daily life to the laws of the universe', 39], ['PLBDs5TnRJRjY', '大學普通物理', 'University Physics', 11], ['PLfzch9eT46Rw', '微積分', 'Calculus', 16], ['PLV0NHFpIBHVM', '工程數學：把世界寫成方程式', 'Engineering Mathematics', 25], ['PLN55Yzh2zkjY', 'M00 數學與電學起步', 'M00 Getting started with math and electricity', 6], ['PLYGaPUJf0EqY', 'M01 晶體與量子最低必要知識', 'M01 Crystals and quantum essentials', 6], ['PLQ_TNnPkWMmA', '電磁學', 'Electromagnetics', 14], ['PLGfKWeYSeVt8', '基礎電路學', 'Basic Circuits', 7], ['PLLZHjORIjZG4', '半導體製程：把沙子做成晶片', 'Semiconductor processing: from sand to chips', 16], ['PLDYEtWPxVKIA', '半導體實驗室從零開始', 'Semiconductor lab from scratch', 11], ['PLNFlB8V4tjjY', '半導體英文：從沙粒到晶片', 'Semiconductor English: from sand to chips', 12]],
  links: 'https://sites.google.com/view/cycgroup/links',
  ch: [
    { n: 1, d: 'ch01', s: ['光的特性', 'Light'], nm: 415, c: '#b08cff', k: '#6233cc', t: ['光的特性', 'Nature and Properties of Light'],
      vid: [['9OVTIYTBsxs', '普通物理 29：電磁波就是光', 'General Physics 29: light is an electromagnetic wave', '14:46'], ['8akYhdANq7c', '普通物理 34：光子與物質波', 'General Physics 34: photons and matter waves', '15:20'], ['dWN5jwE9HaA', '普通物理 36：原子物理', 'General Physics 36: atomic physics', '14:50'], ['8-H6cG6FAL8', 'M01-04：為什麼電子需要波的描述', 'M01-04: why electrons need a wave description', '10:34']],
      deep: [['https://www.youtube.com/playlist?list=PLw9fh2FrjAqsHmq4KLlyt0XbjD4iJzeOO', '普通物理：電磁、光學與近代物理（臺灣大學 朱士維老師）', 'General Physics: electromagnetism, optics, modern physics, Prof. Chu Shi-Wei, NTU (in Chinese)'], ['https://www.youtube.com/watch?v=QCX62YJCmGk', '3Blue1Brown：光的扭轉與偏振（英文，有字幕）', '3Blue1Brown: light, twist and polarization'], ['https://www.youtube.com/watch?v=KTzGBJPuJwM', '3Blue1Brown：光在物質裡為什麼變慢（英文，有字幕）', '3Blue1Brown: why light slows down in matter']] },
    { n: 2, d: 'ch02', s: ['光源與雷射安全', 'Sources and safety'], nm: 450, c: '#8aa0ff', k: '#3350cc', t: ['光源與雷射安全', 'Light Sources and Laser Safety'],
      vid: [['rPfI3mVVsKU', 'M00-04：科學記號、對數與半對數圖', 'M00-04: scientific notation, logarithms and semi-log plots', '10:59'], ['9t7RM5LOTSg', '半導體英文 EP03：PN 接面', 'Semiconductor English EP03: the pn junction', '9:31']],
      deep: [['https://www.youtube.com/playlist?list=PLvW7gDEsaXYpDN8T-sV4SK9K0FO8GRqKm', 'LED 與雷射二極體製程與應用（陽明交大 盧廷昌老師）', 'LEDs and laser diodes, Prof. Lu Tien-Chang, NYCU (in Chinese)']] },
    { n: 3, d: 'ch03', s: ['幾何光學', 'Geometrical optics'], nm: 475, c: '#58bdff', k: '#0a6cad', t: ['基礎幾何光學', 'Basic Geometrical Optics'],
      vid: [['Rcl-FKRtdqw', '普通物理 30：反射與折射', 'General Physics 30: reflection and refraction', '14:41'], ['P3U1bxLdK78', '普通物理 31：成像與光學儀器', 'General Physics 31: image formation and optical instruments', '15:18'], ['zCZvfezyWfA', '工程數學 7：線性系統（矩陣）', 'Engineering Mathematics 7: linear systems (matrices)', '15:00']],
      deep: [['https://www.youtube.com/playlist?list=PLw9fh2FrjAqsHmq4KLlyt0XbjD4iJzeOO', '普通物理：電磁、光學與近代物理（臺灣大學 朱士維老師）', 'General Physics: electromagnetism, optics, modern physics, Prof. Chu Shi-Wei, NTU (in Chinese)'], ['https://www.youtube.com/watch?v=KTzGBJPuJwM', '3Blue1Brown：光在物質裡為什麼變慢（英文，有字幕）', '3Blue1Brown: why light slows down in matter'], ['https://www.youtube.com/watch?v=Cz4Q4QOuoo8', '3Blue1Brown：折射率的問與答（英文，有字幕）', '3Blue1Brown: questions about the index of refraction']] },
    { n: 4, d: 'ch04', s: ['物理光學', 'Physical optics'], nm: 500, c: '#3fe0c5', k: '#00756a', t: ['基礎物理光學', 'Basic Physical Optics'],
      vid: [['FiZzqBhn_SQ', '普通物理 14：波動', 'General Physics 14: waves', '14:45'], ['3fuNEKAsbxE', '普通物理 32：干涉與繞射', 'General Physics 32: interference and diffraction', '15:25'], ['_-_zmbPC9Hs', '工程數學 13：複數', 'Engineering Mathematics 13: complex numbers', '14:58'], ['PqTjw1-CZlc', '半導體製程 10：薄膜沉積', 'Semiconductor processing 10: thin-film deposition', '15:47'], ['_EIBApydilg', '半導體製程 6：微影', 'Semiconductor processing 6: lithography', '15:44']],
      deep: [['https://www.youtube.com/playlist?list=PLw9fh2FrjAqsHmq4KLlyt0XbjD4iJzeOO', '普通物理：電磁、光學與近代物理（臺灣大學 朱士維老師）', 'General Physics: electromagnetism, optics, modern physics, Prof. Chu Shi-Wei, NTU (in Chinese)'], ['https://www.youtube.com/@adoniskuo3003', '薄膜光學（中央大學 郭倩丞老師）', 'Thin-film optics, Prof. Kuo Chien-Cheng, NCU (in Chinese)'], ['https://www.youtube.com/watch?v=QCX62YJCmGk', '3Blue1Brown：光的扭轉與偏振（英文，有字幕）', '3Blue1Brown: light, twist and polarization']] },
    { n: 5, d: 'ch05', s: ['雷射', 'Lasers'], nm: 530, c: '#6ae883', k: '#1d7a33', t: ['雷射', 'Lasers'],
      vid: [['_SRA3SfyrOg', '電磁學 13：波導與共振腔', 'Electromagnetics 13: waveguides and resonant cavities', '22:02'], ['8akYhdANq7c', '普通物理 34：光子與物質波', 'General Physics 34: photons and matter waves', '15:20']],
      deep: [['https://www.youtube.com/playlist?list=PLv0njnu9xhcay0Pzrj-MEF8POrVTKP3yI', '光電子學（陽明交大 謝文峰老師）', 'Optoelectronics, Prof. Hsieh Wen-Feng, NYCU (in Chinese)'], ['https://www.youtube.com/playlist?list=PLvW7gDEsaXYpDN8T-sV4SK9K0FO8GRqKm', 'LED 與雷射二極體製程與應用（陽明交大 盧廷昌老師）', 'LEDs and laser diodes, Prof. Lu Tien-Chang, NYCU (in Chinese)']] },
    { n: 6, d: 'ch06', s: ['光偵測器與視覺', 'Detectors and vision'], nm: 553, c: '#c4e84a', k: '#5b7000', t: ['光偵測器與人類視覺', 'Optical Detectors and Human Vision'],
      vid: [['lVG-5_IHyw0', '普通物理 24：電流', 'General Physics 24: electric current', '15:00'], ['H-kNdxQVizg', '半導體實驗室 EP08：感測器元件', 'Semiconductor lab EP08: sensor devices', '15:00'], ['4IL08Yxt2Ns', '基礎電路學 CH6：運算放大器', 'Basic Circuits CH6: operational amplifiers', '14:47']],
      deep: [['https://www.youtube.com/playlist?list=PLv0njnu9xhcay0Pzrj-MEF8POrVTKP3yI', '光電子學（陽明交大 謝文峰老師）', 'Optoelectronics, Prof. Hsieh Wen-Feng, NYCU (in Chinese)'], ['https://www.youtube.com/playlist?list=PLvW7gDEsaXYrzphutmliUirqOtlzi1ZMN', '光電半導體元件（陽明交大 盧廷昌老師）', 'Optoelectronic semiconductor devices, Prof. Lu Tien-Chang, NYCU (in Chinese)']] },
    { n: 7, d: 'ch07', s: ['光纖', 'Optical fibers'], nm: 580, c: '#ffdd4d', k: '#806000', t: ['光波導與光纖', 'Optical Waveguides and Fibers'],
      vid: [['Rcl-FKRtdqw', '普通物理 30：反射與折射', 'General Physics 30: reflection and refraction', '14:41'], ['bLli90OPzXg', '工程數學 5：Bessel 函數與光纖', 'Engineering Mathematics 5: Bessel functions and optical fiber', '15:12'], ['_SRA3SfyrOg', '電磁學 13：波導與共振腔', 'Electromagnetics 13: waveguides and resonant cavities', '22:02']],
      deep: [['https://www.youtube.com/playlist?list=PLv0njnu9xhcay0Pzrj-MEF8POrVTKP3yI', '光電子學（陽明交大 謝文峰老師）', 'Optoelectronics, Prof. Hsieh Wen-Feng, NYCU (in Chinese)']] },
    { n: 8, d: 'ch08', s: ['光纖通訊', 'Fiber telecom'], nm: 600, c: '#ffb74f', k: '#995200', t: ['光纖通訊系統', 'Fiber Optic Telecommunication'],
      vid: [['rPfI3mVVsKU', 'M00-04：科學記號、對數與半對數圖', 'M00-04: scientific notation, logarithms and semi-log plots', '10:59'], ['FUDIWALEFCc', '工程數學 11：傅立葉', 'Engineering Mathematics 11: Fourier', '15:04'], ['SsFfLQPCpCE', '半導體英文 EP11：封裝', 'Semiconductor English EP11: packaging', '9:28']],
      deep: [['https://www.youtube.com/playlist?list=PLv0njnu9xhcay0Pzrj-MEF8POrVTKP3yI', '光電子學（陽明交大 謝文峰老師）', 'Optoelectronics, Prof. Hsieh Wen-Feng, NYCU (in Chinese)'], ['https://www.youtube.com/playlist?list=PLvW7gDEsaXYpDN8T-sV4SK9K0FO8GRqKm', 'LED 與雷射二極體製程與應用（陽明交大 盧廷昌老師）', 'LEDs and laser diodes, Prof. Lu Tien-Chang, NYCU (in Chinese)']] },
    { n: 9, d: 'ch09', s: ['成像與顯示', 'Imaging and display'], nm: 630, c: '#ff8f5e', k: '#b83c0c', t: ['成像、顯示與儲存光子元件', 'Photonic Devices for Imaging, Display, and Storage'],
      vid: [['UtAVh54jAjI', 'M01-01：矽的鍵結與晶格', 'M01-01: bonds and lattice of silicon', '10:02'], ['R5eXmRYFo5Y', '半導體英文 EP02：能帶', 'Semiconductor English EP02: energy bands', '9:20'], ['9t7RM5LOTSg', '半導體英文 EP03：PN 接面', 'Semiconductor English EP03: the pn junction', '9:31'], ['cLP2CodMZ0E', '普通物理 37：分子與固體', 'General Physics 37: molecules and solids', '15:46'], ['QGYmnez-nL8', '半導體製程 4：晶圓與磊晶', 'Semiconductor processing 4: wafers and epitaxy', '15:53']],
      deep: [['https://www.youtube.com/playlist?list=PLvW7gDEsaXYrzphutmliUirqOtlzi1ZMN', '光電半導體元件（陽明交大 盧廷昌老師）', 'Optoelectronic semiconductor devices, Prof. Lu Tien-Chang, NYCU (in Chinese)'], ['https://www.youtube.com/playlist?list=PLvW7gDEsaXYpDN8T-sV4SK9K0FO8GRqKm', 'LED 與雷射二極體製程與應用（陽明交大 盧廷昌老師）', 'LEDs and laser diodes, Prof. Lu Tien-Chang, NYCU (in Chinese)'], ['https://www.youtube.com/playlist?list=PLv0njnu9xhcay0Pzrj-MEF8POrVTKP3yI', '光電子學（陽明交大 謝文峰老師）', 'Optoelectronics, Prof. Hsieh Wen-Feng, NYCU (in Chinese)'], ['https://www.youtube.com/playlist?list=PLUl4u3cNGP63zDO4gelZKdchvCO1B_Hg9', 'MIT 2.627 太陽光電基礎（英文）', 'MIT 2.627 Fundamentals of Photovoltaics']] },
    { n: 10, d: 'ch10', s: ['全像術', 'Holography'], nm: 670, c: '#ff7486', k: '#bd2138', t: ['全像攝影基礎原理與應用', 'Basic Principles and Applications of Holography'],
      vid: [['3fuNEKAsbxE', '普通物理 32：干涉與繞射', 'General Physics 32: interference and diffraction', '15:25'], ['_-_zmbPC9Hs', '工程數學 13：複數', 'Engineering Mathematics 13: complex numbers', '14:58']],
      deep: [['https://www.youtube.com/playlist?list=PLw9fh2FrjAqsHmq4KLlyt0XbjD4iJzeOO', '普通物理：電磁、光學與近代物理（臺灣大學 朱士維老師）', 'General Physics: electromagnetism, optics, modern physics, Prof. Chu Shi-Wei, NTU (in Chinese)']] }
  ]
};
