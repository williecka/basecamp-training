# BASE CAMP 棒球體能訓練日誌

[開啟訓練網站](https://williecka.github.io/basecamp-training/)

繁體中文的飛輪和重訓日誌，可依課表語音跟練、調整每組次數或分鐘，並記下實際完成的項目。個人訓練紀錄存在使用者的瀏覽器。

## 本機開發

使用 Node.js 24。在儲存庫根目錄執行以下指令，然後開啟終端顯示的本機網址。

```sh
node server.mjs
```

執行全部測試：

```sh
node --test
```

網站和測試都可直接執行。正式網站的 HTML、CSS、JavaScript、分解圖和三組台灣中文語音位於 `dist/`。一般修改只需編輯對應檔案。

## 共同維護與發布

維護者或 AI 工具可以 clone 這個儲存庫，從 `main` 建立分支，修改並執行測試後提交 pull request。GitHub Actions 會測試 pull request。合併到 `main` 後，通過測試的 `dist/` 會自動發布至 GitHub Pages。部署結果與網址見 Actions 的 **Test and publish BASE CAMP** 和 **github-pages** 環境。

- 課表和分類位於 `dist/data.js`、`dist/programs.js`、`dist/guy-program.js`、`dist/cycling-programs.js`、`dist/menu-categories.js`。
- 每日紀錄、備份格式與合併規則位於 `dist/engine.js`。調整時，請用舊紀錄測試相容性。
- 跟練時間、播放器、語音位於 `dist/follow-course.js`、`dist/follow-player.js`、`dist/follow-audio.js`。
- 教學圖片可用 `node scripts/generate-guides.mjs` 更新。若需要製作圖像校樣，先安裝選用的 `sharp` 套件再執行 `node scripts/render-guide-proof.mjs`。
- 新增內建語音時，在已安裝 Microsoft Hanhan、Yating、Zhiwei 的 Windows 電腦，依序執行 `node scripts/voice-manifest.mjs`、`./scripts/render-voices.ps1`、`node scripts/pack-voices.mjs`，並提交更新的 `dist/voices/`。一般網站部署直接使用已提交的音檔。

GitHub Pages 使用專案子路徑。HTML、模組、教學圖、音訊與教學連結請採相對路徑，讓其他靜態主機也能直接託管此網站。第一次在 fork 啟用發布時，在 **Settings → Pages → Source** 選 **GitHub Actions**。

## 從舊網址移轉訓練紀錄

1. 在原本用來記錄的裝置與瀏覽器，開啟[舊網站](https://basecamp-training.williecka.chatgpt.site)，選「備份與還原」→「匯出 JSON 備份」。
2. 到[新網站](https://williecka.github.io/basecamp-training/)，選「備份與還原」→「匯入並合併紀錄」，選擇剛下載的 JSON。
3. 查看「訓練紀錄」，核對最近一堂的日期、組數和重量。每週目標與聲音偏好可在新網址重新設定。

不同網址有各自的瀏覽器儲存空間。JSON 備份留在自己的裝置，避免將個人運動資料提交到公開儲存庫。
