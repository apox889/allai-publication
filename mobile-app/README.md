# All AI Shorts - Mobile Inshorts App

A standalone, ultra-fast **React Native / Expo** mobile news app for the **All AI** publication. Styled in the signature **Inshorts** full-screen vertical swipe format, optimized for quick, high-signal AI news consumption.

---

## Key Features

- **Full-Screen Vertical Swipe**: Fluid vertical snap-to-card paging (like Inshorts / TikTok) with tactile haptic feedback on card changes.
- **60-Word "What Actually Changed" Summaries**: Strips corporate PR hype into honest, high-density delta summaries.
- **Key Takeaways & Live Artifacts**: Clean bullet points and technical terminal snippets (`npm`, `pip`, repo links) with single-tap clipboard copy.
- **Instant Category Filtering**: Filter across Antigravity, Claude, Codex, Quiet Releases, Viral Audits, Reddit Hypes, and Skills.
- **Offline First**: Bundled with a rich offline fallback dataset and persistent `AsyncStorage` caching. The app works even on an airplane with zero network.
- **In-App Full Story Reader**: Seamlessly opens source articles with `expo-web-browser` without leaving the app.
- **Bookmarks & Sharing**: Save articles to local reading list with count badge and native mobile OS sharing sheet.
- **Zero Website Disruption**: Reads directly from `https://allai.news/api/shorts.json` without modifying any existing website pages, Astro configs, or Vercel automation flows.

---

## Project Structure

```
mobile-app/
├── assets/                  # App icon, splash, and adaptive icons
├── src/
│   ├── components/
│   │   ├── ShortCard.tsx       # Full-screen Inshorts card
│   │   ├── HeaderBar.tsx       # Brand header, bookmarks, refresh
│   │   ├── CategoryFilter.tsx  # Horizontal category chip selector
│   │   └── BookmarksModal.tsx  # Offline saved reading list modal
│   ├── data/
│   │   └── fallbackData.ts     # Offline-ready initial dataset
│   ├── services/
│   │   └── api.ts              # API fetcher + AsyncStorage caching
│   └── types.ts                # TypeScript schemas
├── App.tsx                  # Main entry point & swipe engine
├── app.json                 # Expo project configuration
└── package.json
```

---

## How to Run

### 1. Install Dependencies
Navigate into the `mobile-app` directory:
```bash
cd "mobile-app"
npm install --legacy-peer-deps
```

### 2. Start the App
To start the Expo development server:
```bash
npm start
```
Or with npx:
```bash
npx expo start
```

### 3. Test on Your Phone (Expo Go)
1. Install **Expo Go** from the iOS App Store or Google Play Store on your smartphone.
2. Scan the QR code displayed in your terminal using:
   - **iOS**: Default Camera app.
   - **Android**: Expo Go app scanner.
3. The app will immediately bundle and load on your physical phone!

### 4. Run in Browser (Web Preview)
You can also run the app directly in your desktop or mobile browser:
```bash
npm run web
```

---

## Building Standalone iOS & Android Binaries

When you are ready to publish to the Apple App Store or Google Play Store, use **EAS Build** (Expo Application Services):

```bash
# 1. Install EAS CLI
npm install -g eas-cli

# 2. Login to your free Expo account
eas login

# 3. Configure project
eas build:configure

# 4. Build Android APK for testing
eas build -p android --profile preview

# 5. Build for Production (AAB / IPA)
eas build -p all --profile production
```
