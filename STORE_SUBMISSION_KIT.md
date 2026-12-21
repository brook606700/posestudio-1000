# 韓風人像引導大師 1000｜雙軌上架交付手冊（App Store & Google Play）

## 一、雙軌分工總覽

### Track A｜需要你本人申請的帳號（因涉及實名驗證與刷卡）
1. **GitHub 免費帳號**（`github.com`）— 免費，5 分鐘完成。建立新 Repo 後上傳本專案，系統會自動透過內建 GitHub Actions 部署 **PWA 正式網址**、**隱私權政策網址**，並可在雲端直接編譯出 **Android `.apk` / `.aab`**（免裝 Android Studio）。
2. **Google Play Console 開發者帳號**（`play.google.com/console`）— 一次性註冊費 **US$25**，需身分證／護照驗證。個人帳號新上架需 12 位封測人員連續測試 14 天。
3. **Apple Developer Program 開發者帳號**（`developer.apple.com`）— 年費 **US$99／年**，需 Apple ID 雙重認證與實名審核（通常 24–48 小時核准）。

---

### Track B｜我已幫你全部準備完成（全數封裝於 `PoseGuide_1000_Production_Ready.zip`）
- **完整 1,000 張韓風精緻畫報圖庫 + 擺拍引導資料庫**（50 大場景 × 20 張，480×640 WebP，100% 離線）
- **App 圖示與啟動頁全套資產**：1024×1024 App Store 圖示（無透明通道）、512×512 Play 圖示、192/512 PWA 圖示、180×180 Apple Touch Icon、2732×2732 啟動頁、1024×500 Google Play 精選圖片
- **4 張雙平台商店宣傳截圖**：`store_assets/screenshot_01..04.png`（1080×1920）
- **法遵必備網頁（繁中＋英文）**：`www/privacy.html`（隱私權政策）、`www/support.html`（技術支援）、`www/terms.html`（使用條款）
- **雲端自動化部署與編譯腳本**：`vercel.json` + `.github/workflows/deploy-web.yml`（自動上線 PWA）+ `build-android.yml`（雲端產出 APK/AAB）+ `build-ios.yml`

---

## 二、App Store Connect & Google Play 直接複製貼上文案

- **App 名稱（繁中，30字內）**：`韓風人像引導大師 1000`
- **App 名稱（英文）**：`PoseStudio 1000 - K-Editorial`
- **App Store 副標題（30字內）**：`50大場景×千張韓風畫報擺拍攻略`
- **Google Play 簡短說明（80字內）**：`專為人像攝影打造的隨身靈感庫！內建 50 大實拍場景、1,000 張韓風精緻畫報參考與擺拍引導語，100% 離線秒搜。`
- **App Store 關鍵字（100字元內）**：`人像攝影,擺拍,拍照姿勢,韓風,寫真,構圖,街拍,旅遊拍照,攝影引導,約會拍照,濾鏡,姿勢大全,男友視角`
- **完整介紹文案**：
  > 每次出遊、約會或幫另一半拍照，總是不知手該放哪裡、怎麼引導動作嗎？
  >
  > **《韓風人像引導大師 1000》** 嚴選 50 個最常遇到的實拍場景——從餐廳、咖啡廳、海邊、夜市霓虹、古堡教堂、日式神社到雨天街景與居家晨光——每個場景精選 20 張不重複的韓系雜誌級畫報示範，完整涵蓋 **全身、氛圍、半身、互動、特寫** 五大景別。
  >
  > **核心特色：**
  > - **1,000 張精緻韓風示範圖**：統一首爾雜誌質感，低仰角、逆光、框景、倒影一次掌握。
  > - **一秒即時搜尋**：輸入「餐廳」「海邊」「雨天」「逆光」，馬上跳出對應動作與取景靈感。
  > - **逐張專屬擺拍引導語**：直接照著唸就能引導被攝者擺出自然不做作的姿勢。
  > - **100% 離線使用**：出國無網路、山林露營或訊號不佳的餐廳一樣秒開流暢。
  > - **私密收藏清單**：拍前先收藏喜歡的構圖，現場照表操課零冷場。
- **分類**：攝影與錄影（Photo & Video）
- **年齡分級**：`4+`（App Store）／`普遍級 Everyone`（Google Play）
- **隱私權標籤 / 資料安全表填寫**：一律勾選 **「未蒐集任何資料（Data Not Collected）」**。
- **App Store 審核備註（Review Notes）**：
  > This app is a 100% offline portrait photography posing reference library containing 1,000 curated editorial pose cards across 50 scenes. No account login, network connection, or user data collection is required.

---

## 三、拿到帳號後的 3 步驟極速上線流程

1. **5 分鐘上線 Web PWA＋取得隱私權網址**：
   - 解壓 `PoseGuide_1000_Production_Ready.zip`，推上你的 GitHub Repo（或直接把整個資料夾拖進 [Vercel](https://vercel.com)）。
   - 立刻獲得正式 HTTPS 網址，例如 `https://your-app.vercel.app/`，隱私權網址即為 `https://your-app.vercel.app/privacy.html`，支援網址為 `https://your-app.vercel.app/support.html`。
2. **一鍵取得 Android `.aab` 上架 Google Play**：
   - 在 GitHub Repo 點擊 **Actions → Cloud Build Android APK & AAB → Run workflow**，約 4 分鐘即可直接下載編譯好的 `.apk`（手機試裝）與 `.aab`（上傳 Google Play Console）。
3. **封裝 iOS 上架 App Store**：
   - 在 Mac 執行 `npm install && npm run ios:init && npm run ios`，於 Xcode 選取你的 Apple Developer Team，點擊 `Product → Archive → Distribute App` 即可送審 TestFlight 與 App Store。
