# 韓風人像引導大師 1000｜Android & iOS 雙平台封裝指南

本專案已整合全部 **1,000 張高解析韓風畫報參考圖（480×640 WebP，50 大場景 × 20 張）** 與完整擺拍引導語，支援三種部署方式：

## 方式一：立即在電腦 / 手機瀏覽器執行（免安裝）
直接開啟 `www/index.html`，或在專案目錄執行：
```bash
npx serve www
```
部署至任何靜態空間（Cloudflare Pages / Vercel / GitHub Pages）後，iPhone Safari 點擊「分享 → 加入主畫面」、Android Chrome 點擊「安裝應用程式」即可離線使用。

## 方式二：打包 Android 原生 App（.apk / .aab）
需求：Node.js 18+、Android Studio
```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```
在 Android Studio 中點擊 `Build → Build Bundle(s) / APK(s)` 即可輸出安裝檔。

## 方式三：打包 iOS 原生 App（.ipa）
需求：macOS + Xcode 15+ + CocoaPods
```bash
npm install
npx cap add ios
npx cap sync ios
npx cap open ios
```
在 Xcode 中選擇自己的 Apple Team 簽章，直接安裝至 iPhone 或封裝上架 TestFlight / App Store。
