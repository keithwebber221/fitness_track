# 健身記錄台（FitPulse HK）真 App 打包及小圈子分享套件

本壓縮包已為你預先配置好**全套原生 Android `.apk` 雲端自動打包設定、固定更新簽名證書、高清桌面圖示**及 **iPhone / Android 100% 全離線快取（Service Worker）**。你完全**唔需要**喺自己部電腦安裝 Android Studio 或寫任何指令，最快 3 分鐘即可拎到真 `.apk` 安裝檔自用及傳俾朋友！

## 方法一：用你現有的 GitHub 自動雲端編譯真 `.apk`（最推薦 · 免裝任何軟件）

1. **解壓縮本檔案**，將入面所有檔案及資料夾上載到你現有的 GitHub 倉庫根目錄（覆蓋原有的 `index.html`）。
   - **Mac / Windows 網頁拖拉上載小貼士**：因為 `.github` 資料夾以句號開頭，部分電腦預設會隱藏佢。如果你用網頁版「Add file → Upload files」拖拉後發現 GitHub 上面無 `.github/workflows/build-android-apk.yml`，只需喺 GitHub 撳 **「Add file → Create new file」**，檔名輸入 `.github/workflows/build-android-apk.yml`，然後打開本包入面 `github-workflow-backup/build-android-apk.yml` 全選貼上並撳 Commit 即可！
2. 上載完成後，點按 GitHub 倉庫頂部的 **「Actions」** 分頁：
   - 系統會自動啟動 `Build Signed Android APK (FitPulse HK)` 雲端編譯（約需 2–3 分鐘）。
   - 編譯完成出現綠剔後，你喺倉庫首頁右側的 **「Releases」**（或 App 內「設定 → 安裝/分享 App → 直接下載 FitPulseHK.apk」）即可一鍵下載簽妥名的 **`FitPulseHK.apk`**！
3. **日後更新唔洗走數據**：本套件的 `android-signing/fitpulse-circle.keystore` 已固定簽名金鑰——日後你修改完 `index.html` 再推上 GitHub，新產生的 `FitPulseHK.apk` 可以直接喺手機「覆蓋升級安裝」，所有舊訓練紀錄與身體參數 100% 完整保留。

## 方法二：60 秒極速免設定打包（PWABuilder 網頁一鍵轉 `.apk`）

如果你連 GitHub Actions 都唔想開，只要將本包入面的 `index.html`、`manifest.webmanifest`、`sw.js` 同 `icons/` 四樣嘢放上 GitHub Pages：
1. 打開微軟免費打包工具 **https://www.pwabuilder.com**
2. 貼入你的 GitHub Pages 網址（例如 `https://你的帳號.github.io/倉庫名/`）並撳 Start
3. 點按 **「Package for stores」→ 揀選「Android」→「Download Package」**，1 分鐘內即會下載簽好名的 `.apk` 安裝檔！

## 點樣分享俾小圈子同事／朋友？（Android 同 iPhone 都照顧晒）

打開 App 頂部 **「設定 → 安裝/分享 App → 複製分享訊息及連結」** 貼入 WhatsApp / Signal 群組：
- **Android / 華為朋友**：可直接傳送 `FitPulseHK.apk` 檔案俾佢哋安裝（首次安裝如手機提示「不明來源應用程式」，揀「允許／仍然安裝」即可），或開連結撳「一鍵安裝 App 到手機」。
- **iPhone 朋友**：Apple 限制非商店 App 不能直接裝安裝檔，但本套件已加入 `sw.js` 全離線引擎——iPhone 朋友只需用 Safari 開同一條連結，撳底部 **「分享 → 加至主畫面」**，即可獲得全螢幕、自訂圖示兼搭地鐵／地庫健身室零網絡都秒開的獨立 App 體驗。
- **私隱絕對獨立**：本 App 無任何中央伺服器，每位朋友安裝後輸入的年齡、身高、體重及訓練打卡只會儲存在**佢自己部手機的獨立加密儲存區**，大家互不相通，可放心分享。
