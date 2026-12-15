# 壽司郎等位互動平台 · Sushiro Waiting Club

香港壽司郎（SUSHIRO Hong Kong）的**等位互動 Web 平台**互動示範：取號、等位進度、叫號提醒，配合 9 款原版小遊戲、Sushi Coins 積分、排行榜與壽司圖鑑。

> 本頁為設計示範，排隊與叫號均為**模擬數據**，並非真實門市系統。

## 開啟方式

直接開啟 `index.html` 即可（純靜態、離線可用，無需安裝或聯網）。

如已啟用 GitHub Pages，可透過倉庫網址訪問：
`https://wnaomi4e.github.io/7025C/`

## 功能

| 模組 | 內容 |
|---|---|
| 首頁 / 排隊 | 模擬取號、前方組數與預計等候、叫號自動推進、剩 5 組提醒、叫到號自動暫停遊戲 |
| 遊戲中心 | 9 款同事原版小遊戲以 iframe 原樣嵌入，玩法未改動 |
| 圖鑑 | 20 款壽司實物圖，三條解鎖線（遊戲掉落 / 等位加碼 / 到店打卡） |
| 積分與排行 | Sushi Coins 統一帳戶、本地持久化、防重複領獎 |
| 雙語 | 繁體中文 / English 一鍵切換 |

## 目錄結構

```text
index.html        頁面骨架（手機外框、五個分頁、彈窗、解鎖動畫層）
style.css         統一設計系統（壽司郎紅、圖鑑卡、動畫）
app.js            互動邏輯（等位、遊戲、積分、圖鑑、i18n）
games/            9 款原版小遊戲原始碼（iframe 直接嵌入，未改玩法）
  wasabi/         芥末剛剛好 / 壽司大捕撈
  stack/          壽司消消樂
  sushiro-play/   迴轉抓壽司 / 壽司小廚房 / 疊盤子結帳（三合一）
  merge/          合成大壽司
  hcx-sushiro/    Catch the Sushi
  sushi-master/   一日店長
assets/sushi/     壽司實物圖（離線可用）
```

## 啟用 GitHub Pages

1. 進入本倉庫 **Settings → Pages**
2. Build and deployment → Source 選 **Deploy from a branch**
3. Branch 選 **main** / **/(root)**，Save
4. 稍候即可透過 `https://wnaomi4e.github.io/7025C/` 訪問

> 免責聲明：本專案為設計作品示範，與壽司郎官方無關；取號、叫號、積分、排行榜皆為模擬數據。
