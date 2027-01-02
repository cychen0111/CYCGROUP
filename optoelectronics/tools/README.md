# 光電科技導論：維護說明

網站沒有使用框架。每一章的內容都在 `chNN/lesson.js`，共用程式在 `assets/`。

| 想改什麼 | 改哪裡 |
| --- | --- |
| 章節內容、公式、檢查題、講解文字 | `chNN/lesson.js`，`x` 是畫面上的字，`n` 是講解（中文、英文）。講解也可以寫成一問一答：每句一行（用 `\n` 換行），開頭寫 `學生：` 或 `老師：`，英文寫 `Student:` 或 `Teacher:`，第 1 章就是這樣 |
| 十六週進度、預定截止日、影片與補充連結 | `assets/course.js` |
| 接上線上作業的網址 | `assets/course.js` 的 `api` |
| 中文講解的聲音 | `assets/course.js` 的 `voice`。`'file'`：播放錄音檔，台灣口音，每台裝置都一樣。`'device'`：用學生裝置內建的台灣國語語音，沒有時才播錄音檔 |
| 中文講解念錯的字 | `tools/tw_voice/words.txt`，一行一個詞加拼音，再執行下面第 1 步 |
| 專有名詞對照（英文、台灣說法、大陸譯名、解釋、必背） | `assets/terms.js`，一行一個詞 |
| 考前複習的重點、容易搞混的觀念、對錯題、計算題、考前六天 | `assets/review.js`。公式和選擇題直接取自各章的 `lesson.js`，不用另外改 |
| 講義 PDF 的版面 | 章節講義：`tools/print/handout.js`、`print.css`，圖用哪一步、多大在 `figs.js`。複習講義：`kit.js`、`kit.css` |
| 參考資料（書、網頁、YouTube、之後的課用的書） | `assets/refs.js`，一筆一行，寫明章、階段（0 大一、1 大二大三、2 大四到研究所）和種類。只放公開網頁的連結和書目，不放課本檔案 |
| 三篇補充文章的導讀、更正、年表 | `assets/refs-read.js`，只寫頁碼和自己的話，不放原文 |
| 讀原文的導讀 | `assets/reading.js`，只寫頁碼和問題，不放課本原文 |
| 作業開放與截止時間、題目答案、分數 | 老師的 Google 試算表，不在這裡 |

改完之後：

1. 講解文字有改時，執行 `python3 tools/narrate.py ch05`，只會重做改過的句子。需要的語音模型寫在 `narrate.py` 開頭。中文是合成的台灣口音（ZipVoice），老師是女聲，學生是男聲；英文是 Kokoro。
2. 章節內容、名詞或複習題有改時，重做講義：`python3 tools/handout.py 03` 做第 3 章，`mid`、`final` 做期中和期末的複習講義，可以一次寫好幾個。印出 PROBLEM 就是某一頁放不下。需要的程式和字型寫在 `handout.py` 開頭。
3. 執行 `python3 tools/build.py`，更新每一頁和版本號，學生才會看到新版本。
4. 推送到 GitHub，約一分鐘後上線。

作業的答案和評分標準不放在這個公開的儲存庫。
