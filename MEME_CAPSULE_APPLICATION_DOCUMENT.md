# MEME CAPSULE — COMPREHENSIVE APPLICATION SPECIFICATION DOCUMENT
**Package Identifier:** `com.meme.capsule`  
**Current Release Version:** `v3.9` (Build `versionCode 31`)  
**Official Domains:** [https://memecapsule.wtf](https://memecapsule.wtf) | `https://meme-capsule-eww.pages.dev`  
**Developer / Ownership:** Pratham Pandey & Team (`support@memecapsule.wtf` / `memecapsule.app@gmail.com`)  
**Document Classification:** System Specification, Feature Catalog & Play Store Listing Reference  

---

## TABLE OF CONTENTS
1. [Executive Summary](#1-executive-summary)
2. [Current Application Features (v3.9 / Build 31)](#2-current-application-features-v39--build-31)
   - [2.1 Discrete "Anti-Feed" Content Dispenser](#21-discrete-anti-feed-content-dispenser)
   - [2.2 4-Card 3D Perspective Spring Deck & Gestures](#22-4-card-3d-perspective-spring-deck--gestures)
   - [2.3 Tactile CTA Toolbar & Action Controls](#23-tactile-cta-toolbar--action-controls)
   - [2.4 Reaction Picker Dock & Custom Emoji System](#24-reaction-picker-dock--custom-emoji-system)
   - [2.5 Viral Sharing Bottom Sheet & Social Dispatch](#25-viral-sharing-bottom-sheet--social-dispatch)
   - [2.6 Meme Vault (Photo Gallery & Virtualized Preview Sheet)](#26-meme-vault-photo-gallery--virtualized-preview-sheet)
   - [2.7 Thematic Mood Boards ("Pinned Energy")](#27-thematic-mood-boards-pinned-energy)
   - [2.8 Age Gate (DOB 18+) & UGC Moderation / Reporting](#28-age-gate-dob-18--ugc-moderation--reporting)
   - [2.9 Full-Page Settings & Data Sovereignty](#29-full-page-settings--data-sovereignty)
   - [2.10 In-App Rating & Review Engine](#210-in-app-rating--review-engine)
   - [2.11 Neo-Brutalist Store & Monetization Engine](#211-neo-brutalist-store--monetization-engine)
   - [2.12 Push Notifications & Background Alerts](#212-push-notifications--background-alerts)
3. [Core Functionality & Technical Architecture](#3-core-functionality--technical-architecture)
   - [3.1 Zero-Account & Privacy-First Architecture](#31-zero-account--privacy-first-architecture)
   - [3.2 Hybrid Dual-Source Ingestion Pipeline](#32-hybrid-dual-source-ingestion-pipeline)
   - [3.3 12-Meme FIFO Rolling Prefetch Buffer](#33-12-meme-fifo-rolling-prefetch-buffer)
   - [3.4 Persistent Cross-Session Deduplication Engine](#34-persistent-cross-session-deduplication-engine)
   - [3.5 Native Android Java Bridge & Zero-Permission MediaStore](#35-native-android-java-bridge--zero-permission-mediastore)
   - [3.6 Smart Session Lifecycle Management](#36-smart-session-lifecycle-management)
   - [3.7 Serverless Edge Backend & 3-Tier D1 Database](#37-serverless-edge-backend--3-tier-d1-database)
   - [3.8 Multimodal AI Pre-Curator Pipeline](#38-multimodal-ai-pre-curator-pipeline)
   - [3.9 Offline Behavioral Telemetry & SQLite Queue](#39-offline-behavioral-telemetry--sqlite-queue)
4. [Installation & Build Requirements](#4-installation--build-requirements)
   - [4.1 End-User / Physical Device Requirements](#41-end-user--physical-device-requirements)
   - [4.2 Developer Toolchain & Compilation Requirements](#42-developer-toolchain--compilation-requirements)
   - [4.3 Android Manifest & Operating System Permissions](#43-android-manifest--operating-system-permissions)
   - [4.4 Environment Variables & Credentials](#44-environment-variables--credentials)
   - [4.5 Verification & Build Execution Commands](#45-verification--build-execution-commands)
5. [Current Google Play Store Listing](#5-current-google-play-store-listing)
   - [5.1 Core Store Metadata (Title, IDs, Category, Rating)](#51-core-store-metadata-title-ids-category-rating)
   - [5.2 Short Description (80 Characters)](#52-short-description-80-characters)
   - [5.3 Full Store Listing Description (Formatted Copy)](#53-full-store-listing-description-formatted-copy)
   - [5.4 Keyword Strategy & Discoverability Tags](#54-keyword-strategy--discoverability-tags)
   - [5.5 Store Graphic Assets & Technical Specs](#55-store-graphic-assets--technical-specs)
   - [5.6 In-App Products (SKUs) & Pricing Catalog](#56-in-app-products-skus--pricing-catalog)
   - [5.7 App Support & Legal Contact Information](#57-app-support--legal-contact-information)

---

## 1. EXECUTIVE SUMMARY

**Meme Capsule** is an anti-feed, arcade-style mobile entertainment application designed to eliminate algorithmic doomscrolling by delivering hand-curated digital comedy as discrete, high-impact "capsules." 

Rather than subjecting users to infinite-scroll algorithmic dopamine loops that track user behavior, Meme Capsule treats every meme as a sealed, collectible payload dispensed on demand. With a distinct high-contrast **Neo-Brutalist Cyberpunk** visual identity, native Android OS integrations (zero-permission Scoped Storage downloads, targeted viral share sheets, and haptic feedback), and zero-account privacy-first architecture, Meme Capsule provides instant, frictionless laughs while returning full digital sovereignty to the user.

---

## 2. CURRENT APPLICATION FEATURES (v3.9 / BUILD 31)

### 2.1 Discrete "Anti-Feed" Content Dispenser
* **Single-Interaction Dispenser:** Users tap a tactile, oversized **"HIT ME"** button (`#FF2A85` hot pink with black geometric borders and mechanical click offset) to open a single capsule.
* **Hacker Loader Cold Start:** During cold launches or initial buffer loads, an arcade terminal decryption sequence simulates green CRT text decryption with random hexadecimal code strings before displaying the meme.
* **Discrete Gratification Model:** Users view one meme at a time with deliberate finish points, eliminating compulsive feed-scrolling habits.

### 2.2 4-Card 3D Perspective Spring Deck & Gestures
* **Multi-Card Physics Stack (`MemeStack.tsx`):** Powered by `@react-spring/web` and `@use-gesture/react`, rendering a visual stack of 4 layered cards with progressive depth scale (`1.0 -> 0.95 -> 0.90 -> 0.85`), vertical offset, and solid drop shadows.
* **Multi-Directional Fluid Swipes:**
  * **Swipe Right (KEEP):** Dispatches the top card to the right with thumbs-up feedback.
  * **Swipe Left (SKIP):** Tosses the card to the left to reveal the next meme.
  * **Swipe Up (VAULT SAVE):** Propels the meme upward into the user's permanent local Meme Vault.
* **Double-Tap Shake & Neon Reaction:** Double-tapping a meme card within 320ms triggers an `animate-shake` haptic simulation and displays randomized bold neon badges (`DANK!`, `CRINGE!`, `SO REAL`, `GIGA DANK`, `EPIC!`).
* **Long-Press (600ms) Direct Download:** Holding the card pointer for 600ms automatically triggers a direct download to the native Android photo gallery via the Java MediaStore bridge.
* **Hidden Rewind Easter Egg:** Tapping/clicking twice in the negative space directly above the active meme canvas reverses playback to the previous meme from history (`MemeStackRef.triggerRevert`) with an animated reel slide-down transition.

### 2.3 Tactile CTA Toolbar & Action Controls
* **Centered Action Dock (`nav#ctaRow`):** Positioned immediately beneath the meme box with tactile active press offsets (`translate(3px, 3px)`), radial burst shockwaves (`@keyframes burstSparks`), and pop icons:
  * **`LIKE` (`#FF2A85`):** Toggles like status with particle ripple; long-press opens the reaction picker dock.
  * **`VAULT` (`#A855F7`):** Saves meme directly to local collection with a non-blocking, auto-clearing feedback toast.
  * **`PIN` (`#FACC15`):** Opens the Mood Board selector sheet to attach the meme to themed collections.
  * **`MORE (⋮)` (`#00E5FF`):** Opens a Neo-Brutalist popover (`#moreMenu`) with quick access to `SHARE`, `DOWNLOAD`, and `REPORT`.

### 2.4 Reaction Picker Dock & Custom Emoji System
* **Floating Reaction Dock:** Standardized Neo-Brutalist tiles anchored directly above the CTA toolbar.
* **Horizontal Preset Strip:** Quick-select emojis: `💀` (Dead), `🔥` (Fire), `😂` (LMAO), `🗿` (Bruh), `❤️` (Love), `👑` (King), `😭` (Crying), `🤡` (Clown), `🤯` (Mindblown), `💩` (Poop), `💯` (100), `🫡` (Salute).
* **Custom Reaction Bottom Sheet (`isAddEmojiModalOpen`):**
  * Interactive input to add any custom Unicode emoji.
  * "Your Custom Emojis" chip manager with single-item deletion (`✕`) and "CLEAR ALL".
  * 32-preset meme reaction quick-picker grid.

### 2.5 Viral Sharing Bottom Sheet & Social Dispatch
* **Zero-Breathing Space Docked Ribbon (`ShareModal.tsx`):** Docked flush to the top of the 3-tab bottom navigation dock.
* **Gesture-Driven Slide-Up Sheet:** Expands with smooth 320ms spring physics and supports 1:1 finger drag-to-dismiss.
* **Quick Social Dispatch Intent Buttons:**
  * WhatsApp (`com.whatsapp`)
  * WhatsApp Business (`com.whatsapp.w4b`)
  * Instagram (`com.instagram.android`)
  * Telegram (`org.telegram.messenger`)
  * Twitter / X (`com.twitter.android`)
  * Discord (`com.discord`)
  * Native System Share Sheet (`@capacitor/share`)
* **Auto-Attached Virality Payload:** Bundles high-resolution image bytes with formatted promotional caption:
  ```text
  💊 Caught this wild drop on MEME CAPSULE! 🔥
  "<Meme Title>"

  📲 Download Meme Capsule on Google Play:
  https://play.google.com/store/apps/details?id=com.meme.capsule
  ```

### 2.6 Meme Vault (Photo Gallery & Virtualized Preview Sheet)
* **Native Phone Album Architecture:** Modeled after Google Photos and Apple Photos with edge-to-edge square photo tiles (`aspect-square`).
* **Dynamic Grid Density:** Toggleable grid layout supporting `[2 | 3 | 4]` columns.
* **Instant Search & Category Pills:** Real-time text search and filter pills (`ALL`, `❤️ LIKED`, `REDDIT`, `CURATED`).
* **Multi-Select Batch Actions:** Selection mode with circular check indicators for batch Gallery Download, batch Mood Board Pinning, and batch Deletion.
* **Tiered Capacity:** Free tier stores up to 20 memes; Pro upgrade unlocks unlimited vault storage.
* **Virtualized Preview Sheet (`VaultPreviewSheet.tsx`):**
  * Virtualized 3-slot horizontal swipe gallery (`[prev, current, next]`) with 0.22s spring transitions and edge resistance damping.
  * Natural aspect-ratio detection (`sniffImageDimensions`) eliminating layout jumps and letterboxing.
  * High-contrast Neo-Brutalist bottom filmstrip with active auto-centering thumbnail carousel.
  * Direct gallery toolbar (`SAVE`, `SHARE`, `REMOVE`, `MORE`).

### 2.7 Thematic Mood Boards ("Pinned Energy")
* **Thematic Grouping:** Users create custom color-coded collections (e.g., *Late Night Coding*, *Work Despair*, *Shitposts*).
* **Quota & Ad Reward Flow:** Free tier includes 3 active boards. Reaching the limit triggers an on-demand modal where watching an AdMob rewarded video unlocks `+1` bonus board immediately. Pro unlocks unlimited mood boards permanently.
* **Synchronized State:** Dual persistence across `meme_pinboard` and `meme_favorites` ensures pinned thumbnails render reliably even during offline usage.

### 2.8 Age Gate (DOB 18+) & UGC Moderation / Reporting
* **Mandatory 18+ Date of Birth Gate (`DateOfBirthModal.tsx`):** Full-screen, non-dismissible modal presented on first launch following privacy consent. Auto-advancing DD/MM/YYYY keypad with Android DatePicker dialog integration. Users under 18 cannot enter.
* **Google Play UGC Report Engine (`ReportModal.tsx`):** Users can report memes violating community standards (`NSFW`, `Hate Speech`, `Harassment`, `Copyright`). Submitting triggers an asynchronous payload to `POST /api/report` and immediately adds the meme ID to local device suppression (`localStorage('reported_memes')`), permanently blocking it from reappearing.

### 2.9 Full-Page Settings & Data Sovereignty
* **Full-Width Category Layout:** Categorized into 3 dedicated sections:
  1. **Experience:** Feed prefetch buffer size, shake sensitivity, deduplication buffer reset.
  2. **Membership & App Guide:** Store quick launch, Pro entitlement status, Onboarding tutorial replay, and Play Store review trigger.
  3. **Privacy, Legal & Data:** Privacy Policy viewer, verified DOB status badge, telemetry opt-in/opt-out switch, and 4 granular local data wipe actions (*Clear Vault*, *Clear Mood Boards*, *Reset Deduplication History*, *Factory Reset*).
* **Version Footer:** Displays active build badge (`MEME CAPSULE v3.9 (BUILD 31)`).

### 2.10 In-App Rating & Review Engine
* **Intelligent Review Prompt (`RatingModal.tsx`):** Triggers automatically on card deck transitions after 8 memes viewed, then every 15 memes.
* **Safety Suppression:** Suppressed if user already registered feedback, if active modals/sheets are open, or if deferred via "REMIND ME IN 24 HOURS".
* **Interactive 5-Star Deck:** Neo-Brutalist star selection with dynamic reaction text ("GOD-TIER DANKNESS!", "CERTIFIED BANGERS!").
* **Native Play Store Deep Link:** Directly triggers Android market intent (`market://details?id=com.meme.capsule` with web fallback) and permanently marks rating completed.

### 2.11 Neo-Brutalist Store & Monetization Engine
* **Full-Screen Store Overlay:** Cyberpunk arcade styling with Anton typography, solid 0px border-radii, and rarity-coded badges (Common, Rare, Epic, Legendary).
* **AdMob Integration:** Interstitial ads placed strictly on tab switches (Home -> Vault, Home -> Settings) with a 30-second cooldown timer. Zero ads interrupt the swipe card deck.
* **Google Play Billing (`@capgo/native-purchases`):** In-app purchases with automatic receipt acknowledgement, pending payment state reconciliation, and one-tap purchase restoration.

### 2.12 Push Notifications & Background Alerts
* **Capacitor Push Notifications (`@capacitor/push-notifications`):** Integrated with Firebase Cloud Messaging (FCM) to deliver daily capsule drops and comedy drop notifications.

---

## 3. CORE FUNCTIONALITY & TECHNICAL ARCHITECTURE

```
                                  +------------------------------------+
                                  |         Meme Capsule Client        |
                                  |     (Capacitor 8 / React 19)       |
                                  +-----------------+------------------+
                                                    |
                         +--------------------------+--------------------------+
                         |                                                     |
                         v                                                     v
          +-------------------------------+                     +-------------------------------+
          |   FIFO Rolling Prefetch Engine |                     |   Native Android Java Bridge  |
          |    (12-Meme Image Memory)     |                     |      (MainActivity.java)      |
          +---------------+---------------+                     +---------------+---------------+
                          |                                                     |
         +----------------+----------------+                   +----------------+----------------+
         |                                 |                   |                |                |
         v                                 v                   v                v                v
+------------------+             +--------------------+ +-------------+ +---------------+ +--------------+
| Cloudflare Edge  |             | Reddit SFW Stream  | | MediaStore  | | FileProvider  | | Market Intent|
|  (/api/random)   |             | (Every 3rd Meme)   | | Scoped Save | | Targeted Share| | (Play Store) |
+--------+---------+             +--------------------+ +-------------+ +---------------+ +--------------+
         |
         v
+------------------+
|  Cloudflare D1   | <---> Cloudflare R2 (Image Assets, $0 Egress)
|  (Edge SQLite)   |
+------------------+
```

### 3.1 Zero-Account & Privacy-First Architecture
* **No Authentication Required:** The application features zero mandatory sign-up, login, email, phone number, or password requirements.
* **Local Data Sovereignty:** All personal preferences, vault favorites, custom mood boards, custom emoji lists, rating statuses, and deduplication histories reside exclusively on the user's physical device in `localStorage` and `IndexedDB`.
* **Zero PII Collection:** Device telemetry uses a cryptographically generated, irreversibly hashed SHA-256 string (`user_hash`). No hardware serials, IMEI, MAC address, GPS coordinates, or personal contacts are ever accessed or collected.

### 3.2 Hybrid Dual-Source Ingestion Pipeline
* **Primary Curated Stream:** Cloudflare Serverless Pages Function (`GET /api/random-meme`) querying active D1 records with zero-egress R2 image hosting.
* **Auxiliary Reddit Relay:** To provide continuous, infinite variety, every 3rd meme fetch (`totalMemesViewed % 3 === 0`) queries Reddit's comedy feeds (`meme-api.com/gimme`).
* **Client-Side SFW Guardrail:** Any Reddit payload bearing `nsfw: true` or `spoiler: true` is intercepted and immediately discarded by the client-side pipeline before reaching the DOM, silently falling back to curated internal backend memes.

### 3.3 12-Meme FIFO Rolling Prefetch Buffer
* **Zero-Latency Drops:** The app initializes and maintains a rolling prefetch queue of 12 upcoming memes (`PIPELINE_TARGET_SIZE = 12`).
* **Headless Background Image Caching:** Image assets are fetched in headless background threads and converted into cached browser memory objects (`new Image().src = url`) prior to being rendered in the visible stack.
* **Streaming Refill Threshold:** When the deck is consumed by 60% (`FIFO_REFILL_TRIGGER_SIZE = 4`), background refill streams trigger autonomously. Full-screen loading screens are completely eliminated during normal swiping.

### 3.4 Persistent Cross-Session Deduplication Engine
* **Ring-Buffer History Tracking:** The client maintains a rolling history buffer (`viewed_memes_history`) in local device storage.
* **Collision Suppression:** As memes are ingested, IDs are checked against recently viewed records. Duplicates are rejected and re-rolled at the network layer to ensure users do not receive repeated jokes in close succession.

### 3.5 Native Android Java Bridge & Zero-Permission MediaStore
* **Injected Interface (`window.MemeCapsuleAndroid`):** Built inside `MainActivity.java` to bypass webview limitations:
  * **Zero-Permission Gallery Saving:** Utilizes modern Android `MediaStore.Images.Media` API to write images into `Pictures/Meme Capsule/`. On Android 10+ (API 29 to 36), downloads require **zero runtime storage permissions** from the user.
  * **FileProvider Native Sharing:** Downloads target meme images into private application cache (`getCacheDir()/shared_memes/`) and serves them via Android `androidx.core.content.FileProvider` (`com.meme.capsule.fileprovider`) to ensure clean MIME type (`image/jpeg`) delivery to external apps.
  * **Direct Market Dispatch:** Implements `openPlayStoreListing()` using `android.intent.action.VIEW` targeting `market://details?id=com.meme.capsule` with graceful browser URL fallback.

### 3.6 Smart Session Lifecycle Management
* **Task-Switch Preservation vs. Cold-Start Reset:**
  * Uses `sessionStorage` (`meme_capsule_active_session_v1`) combined with native bridge checks (`window.MemeCapsuleAndroid.shouldRestoreRunningSession()`).
  * Switching between running apps or executing external share intents preserves the active meme and the 12-meme FIFO buffer.
  * Dismissing/swiping the app away from Android Recents (cold exit) triggers a clean reset to the Homepage (`screen = 'waiting'`, `activeTab = 'home'`) on the next launch.

### 3.7 Serverless Edge Backend & 3-Tier D1 Database
* **Edge Cloudflare Runtime:** Backend APIs (`/api/random-meme`, `/api/report`, `/api/analytics/events`) run on Cloudflare Pages Functions (V8 isolate edge execution across 300+ global data centers).
* **3-Tier Corpus Partitioning:** D1 SQLite database manages a corpus of 5,111+ memes partitioned via Migration 012:
  * `curation_status = 'keep'`: Publicly active memes (`is_active = 1`).
  * `curation_status = 'excluded'`: Explicitly rejected by human SuperAdmin.
  * `curation_status IS NULL`: Uncurated raw backlog.
* **O(1) Indexed Random Retrieval:** High-speed random selection without expensive `ORDER BY RANDOM()` table scans, querying an indexed `random_key` real column.
* **Zero Egress CDN:** Media assets served from Cloudflare R2 bucket (`memes`) incurring \$0.00 egress costs regardless of bandwidth volume.

### 3.8 Multimodal AI Pre-Curator Pipeline
* **Editorial Quality Control:** Offline Python processing runner (`ai-categoriser/categorise.py`) inspects raw meme batches before human review.
* **Multimodal Vision Models:** Leverages Google Gemini Vision and NVIDIA NIM (Llama 3.2 11B Vision Instruct) with an editorial humor taxonomy.
* **Automated Classification:** Analyzes image-text irony, humor mechanisms, sentiment, visual clarity, and flags NSFW or low-effort content, outputting structured scoring for SuperAdmin review.

### 3.9 Offline Behavioral Telemetry & SQLite Queue
* **Offline-First Event Logging:** Native Android SQLite database (`meme_capsule_analytics.db`) stores behavioral events (capsule opened, swipe direction, vault save, share dispatched).
* **Batch Dispatch:** Batches up to 200 events with automatic FIFO eviction capped at 1,000 events, uploading to `/api/analytics/events` only when network connectivity is verified.

---

## 4. INSTALLATION & BUILD REQUIREMENTS

### 4.1 End-User / Physical Device Requirements
| Specification Parameter | Minimum Requirement | Recommended Specification |
| :--- | :--- | :--- |
| **Operating System** | Android 7.0 (Nougat, API Level 24) | Android 12.0 to Android 15.0+ (API Level 31–36) |
| **Target SDK Version** | Android 16 Preview / Android 15 (API Level 36) | Android 16 (API Level 36) |
| **Processor Architecture** | ARM64 (`arm64-v8a`), ARMv7 (`armeabi-v7a`), x86_64 | 64-bit Octa-Core ARM64 processor |
| **RAM (System Memory)** | 2.0 GB RAM | 4.0 GB+ RAM (ensures fluid 60fps spring animations) |
| **Storage Capacity** | ~25 MB available free space | 100 MB+ (for local meme caching and gallery vault) |
| **Network Interface** | Active Internet (Wi-Fi, 4G, or 5G) | Stable connection (offline vault viewing supported) |
| **Display Hardware** | Capacitive Touchscreen (min 720x1280 px) | 1080x2400 px or higher, 90Hz/120Hz refresh rate |
| **Haptic Motor** | Standard device vibration motor | Linear resonant actuator (LRA) for crisp haptic taps |

### 4.2 Developer Toolchain & Compilation Requirements
| Component | Minimum Version | Verified Active Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Node.js** | `v18.18.0` LTS | `v20.x` or `v22.x` LTS | Frontend JavaScript runtime & Vite bundling |
| **Package Manager** | `npm` v9.0.0 | `npm` v10.x | Dependency management |
| **Java Development Kit** | JDK 17 (64-bit) | JDK 17 or JDK 21 (Temurin / OpenJDK) | Android Gradle compilation |
| **Android Studio** | Android Studio Iguana (2023.2+) | Android Studio Ladybug (2024.2+) | Native compilation, emulator, SDK manager |
| **Android SDK Platforms** | Android API Level 24 (`android-24`) | Android API Level 36 (`android-36`) | Target SDK platform |
| **Android Build-Tools** | `34.0.0` | `35.0.0` or `36.0.0-rc1` | Native Android DEX, AAPT2, and packaging |
| **Gradle Distribution** | Gradle 8.2 | Gradle `8.14.3-all` (`gradle-wrapper.properties`) | Android build automation |
| **Capacitor CLI** | `@capacitor/cli` ^8.0.0 | `@capacitor/cli` `^8.3.4` | Native container sync and plugin bridge |
| **TypeScript** | `v5.0.0` | `v5.8.2` | Type-safety and strict linting |
| **Vite** | `v5.0.0` | `v6.2.3` | Ultra-fast client frontend bundler |
| **Tailwind CSS** | Tailwind v4.0.0 | Tailwind CSS `^4.1.14` | Styling and `@theme` Neo-Brutalist design tokens |

### 4.3 Android Manifest & Operating System Permissions
Configured inside `android/app/src/main/AndroidManifest.xml`:

```xml
<!-- Network Access for API, Image Delivery, and AdMob -->
<uses-permission android:name="android.permission.INTERNET" />

<!-- Daily Capsule Notifications (Android 13+ / API 33+) -->
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />

<!-- Legacy External Storage (Strictly Android 9 and Below; Scoped Storage on API 29+) -->
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="28" />

<!-- Google Play Billing Engine for In-App Purchases -->
<uses-permission android:name="com.android.vending.BILLING" />

<!-- Targeted Package Visibility Queries for Viral Sharing -->
<queries>
    <package android:name="com.whatsapp" />
    <package android:name="com.whatsapp.w4b" />
    <package android:name="com.instagram.android" />
    <package android:name="com.facebook.katana" />
    <package android:name="com.twitter.android" />
    <package android:name="org.telegram.messenger" />
    <package android:name="com.discord" />
    <intent>
        <action android:name="android.intent.action.SEND" />
        <data android:mimeType="image/*" />
    </intent>
</queries>
```

### 4.4 Environment Variables & Credentials
* **`ANALYTICS_APP_TOKEN`:** Required for production Gradle release builds (`assembleRelease`, `bundleRelease`). Must be set in `android/local.properties` or exported in CI/CD environment variables. Release builds fail immediately if unset or placeholder.
* **`ADMOB_APP_ID`:** Configured in `strings.xml`: `ca-app-pub-2093403233028868~8795588038`.
* **Google Play Release Keystore:** Production signing keystore (`release.keystore`), keystore alias, and passwords for generating signed `.aab` artifacts.
* **`CAPSULE_TOKEN`:** GitHub personal access token placed in `.knowledge/.env` for cross-repo synchronization.

### 4.5 Verification & Build Execution Commands
```bash
# 1. Install workspace dependencies
npm install

# 2. Type-check and lint code
npm run lint

# 3. Compile frontend web assets
npm run build

# 4. Synchronize assets and plugins with Android container
npm run cap:sync

# 5. Build Debug APK (outputs to android/app/build/outputs/apk/debug/)
cd android && ./gradlew assembleDebug

# 6. Build Production Signed Android App Bundle (AAB for Google Play Console)
cd android && ./gradlew bundleRelease
```

---

## 5. CURRENT GOOGLE PLAY STORE LISTING

### 5.1 Core Store Metadata (Title, IDs, Category, Rating)
* **Application Title:** `Meme Capsule` *(Alternative keyword title: `Meme Capsule: Random Memes`)*
* **Package Identifier:** `com.meme.capsule`
* **Release Version:** `v3.9` (Version Code: `31`)
* **Primary Category:** `Entertainment`
* **Secondary Category / Tags:** `Humor`, `Comedy`, `Entertainment`, `Photos & Videos`, `Lifestyle`
* **Content Rating:** `Teen` / `Mature 18+` (due to unrestricted Internet humor, Reddit streams, and user-generated humor). Includes mandatory in-app 18+ Date of Birth verification on initial setup.
* **Contains Ads:** `Yes` (Google AdMob interstitials and rewarded video units).
* **In-App Purchases:** `Yes` (One-time non-consumable digital passes).

---

### 5.2 Short Description (80 Characters)
```text
Random curated memes with one tap. No feed, zero algorithms, pure meme chaos.
```
*(Character count: 78 / 80 max)*

*Alternate Short Description Options:*
* **Option B (Punchy):** `One tap. Random memes. No endless feed, zero algorithm. Pure humor drops.` *(74 chars)*
* **Option C (Anti-Doomscroll):** `Instant curated meme capsules. No doomscrolling, no algorithm. Tap and laugh.` *(77 chars)*

---

### 5.3 Full Store Listing Description (Formatted Copy)

```text
💊 TIRED OF ENDLESS DOOMSCROLLING? WELCOME TO MEME CAPSULE.

Meme Capsule destroys the algorithm. No endless scrolling feeds. No creepy tracking. No influencers trying to sell you supplements. Just one giant tactile button that dispenses pure, unadulterated internet comedy on demand.

One tap. One meme. Zero algorithms.

=========================================
⚡ WHY MEME CAPSULE HITS DIFFERENT
=========================================

🎰 THE ARCADE VENDING MACHINE FOR MEMES
Remember when the internet was fun? We took internet comedy and stuffed it inside a cyberpunk vending machine. Tap "HIT ME" to open a fresh capsule. Experience a discrete, curated laugh, react, share with the group chat, and get back to your life.

🃏 4-CARD 3D PERSPECTIVE DECK
Interact with your comedy with high-performance tactile spring physics:
• SWIPE RIGHT: Keep the vibe going.
• SWIPE LEFT: Skip to the next drop.
• SWIPE UP: Save directly to your private Meme Vault.
• DOUBLE-TAP: Shake the screen and drop loud neon reactions (DANK!, CRINGE!, SO REAL).
• LONG-PRESS: Instantly save the image to your phone gallery.

🔒 YOUR PRIVATE MEME VAULT
A native photo-gallery experience built right into your pocket:
• Search through your saved comedy with instant search and filter pills.
• Beautiful 2, 3, or 4-column photo grid views.
• Virtualized fullscreen photo viewer with natural image framing and instant swiping.
• Bulk selection mode: Save entire batches to your camera roll or delete in one tap.

📌 THEMATIC MOOD BOARDS ("PINNED ENERGY")
Organize your favorite drops into custom, color-coded mood boards:
• Curate collections like "Work Despair", "Late Night Coding", or "Group Chat Ammo".
• Keep your favorite punchlines ready for instant deployment during online debates.

🚀 ZERO-LATENCY INSTANT SHARING
Don't let good memes go to waste:
• 1-Tap quick dispatch directly to WhatsApp, Telegram, Instagram, Twitter/X, and Discord.
• Clean, high-definition image exports without awkward watermarks cluttering the comedy.

🛡️ ZERO LOGIN. ZERO TRACKING. COMPLETE PRIVACY.
We don't want your phone number. We don't want your email. We don't want your contacts.
• No account required — install and start laughing in 2 seconds flat.
• All your saved memes, boards, and history stay 100% on your personal device.
• Zero personal tracking cookies or invasive ad profiling.

=========================================
🔥 HAND-CURATED QUALITY + SFW REDDIT STREAMS
=========================================
Every meme inside our primary capsule library is vetted for authentic humor mechanisms, relatable absurdity, and crisp resolution. Supplemented by safe-for-work community streams, you get thousands of fresh drops that never get repetitive.

=========================================
💎 PRO UPGRADE (OPTIONAL ONE-TIME PASS)
=========================================
Love Meme Capsule? Upgrade to Pro with a one-time pass:
• Permanently remove all interstitial ads.
• Unlock unlimited offline Meme Vault capacity.
• Create unlimited thematic Mood Boards.
• No recurring subscriptions — own it forever with a single pass.

Stop letting social media algorithms dictate your dopamine. 

Tap the capsule. Unleash the chaos. Download Meme Capsule today!
```

---

### 5.4 Keyword Strategy & Discoverability Tags
* **Primary Target Keywords:** `memes`, `funny memes`, `random meme generator`, `daily memes`, `anti doomscroll`, `dank memes`, `reddit memes`, `comedy app`.
* **Secondary / Niche Keywords:** `meme vault`, `humor drops`, `offline memes`, `mood boards`, `clean memes`, `arcade comedy`, `no algorithm feed`.

---

### 5.5 Store Graphic Assets & Technical Specs
| Asset Type | Required Dimensions | Format & Specification | Asset Content & Visual Direction |
| :--- | :--- | :--- | :--- |
| **App Icon** | 512 x 512 px | 32-bit PNG, max 1024 KB, alpha enabled | High-contrast Neo-Brutalist pill capsule in arcade yellow (`#F4C300`) and neon purple (`#9B30FF`) with thick 4px black borders on deep pitch-black (`#131313`). |
| **Feature Graphic** | 1024 x 500 px | JPG or 24-bit PNG, no alpha, max 15MB | Wide Cyberpunk arcade banner: "ONE TAP. ZERO ALGORITHMS. PURE CHAOS." featuring 3D tilted phone mockup, neon burst rays, and capsule badge. |
| **Phone Screenshot 1** | 1080 x 2400 px | 24-bit PNG or JPG, 9:16 aspect ratio | **Hero Dispenser:** "ONE TAP. PURE CHAOS." showcasing the oversized "HIT ME" button and Hacker Loader decryption terminal. |
| **Phone Screenshot 2** | 1080 x 2400 px | 24-bit PNG or JPG, 9:16 aspect ratio | **3D Spring Deck:** "SWIPE, SHAKE & REACT" displaying the 4-card perspective deck, neon "DANK!" badge, and tactile CTA row. |
| **Phone Screenshot 3** | 1080 x 2400 px | 24-bit PNG or JPG, 9:16 aspect ratio | **Meme Vault:** "YOUR OFFLINE MEME VAULT" displaying the multi-column gallery album grid and fullscreen photo previewer. |
| **Phone Screenshot 4** | 1080 x 2400 px | 24-bit PNG or JPG, 9:16 aspect ratio | **Mood Boards:** "CURATE YOUR INTERNET ENERGY" showing custom color-coded boards ("Work Despair", "Shitposts"). |
| **Phone Screenshot 5** | 1080 x 2400 px | 24-bit PNG or JPG, 9:16 aspect ratio | **Instant Sharing:** "ZERO-LAG VIRAL DISPATCH" displaying the flush share ribbon and instant 1-tap WhatsApp/Telegram/Discord export. |

---

### 5.6 In-App Products (SKUs) & Pricing Catalog
Configured in Google Play Console under **Monetize with Play > In-app products**:

| Product Name | SKU (Product ID) | Type | Base Price (INR) | Equivalent USD | Features / Entitlements Granted |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Combo Pack (PRO)** | `meme_capsule_pro` | One-time non-consumable | **₹199** *(Tax Incl.)* | **\$2.49** | Flagship bundle: Permanently removes all interstitial ads + unlocks unlimited Mood Boards + unlimited Vault capacity. |
| **Remove Ads Forever** | `remove_ads_forever` | One-time non-consumable | **₹199** *(Tax Incl.)* | **\$2.49** | Permanently nukes all screen-transition interstitial and banner ads forever. Rewarded ads remain optional. |
| **Unlimited Mood Boards** | `unlimited_mood_boards` | One-time non-consumable | **₹49** *(Tax Incl.)* | **\$0.99** | Removes the 3-board free ceiling, allowing unlimited thematic mood board creation. |

*Tax Compliance Note: Google Play prices in India are GST 18% inclusive. Standard 15% Google Play service tier applies after local taxes.*

---

### 5.7 App Support & Legal Contact Information
* **Developer Name:** Pratham Pandey
* **Official Support Email:** `support@memecapsule.wtf` *(Alternative: `memecapsule.app@gmail.com`)*
* **Official Promotional Website:** [https://memecapsule.wtf](https://memecapsule.wtf)
* **Privacy Policy URL:** [https://memecapsule.wtf/privacy](https://memecapsule.wtf/privacy)
* **Press & About URL:** [https://memecapsule.wtf/about](https://memecapsule.wtf/about)
* **Grievance Officer:** Pratham Pandey (`memecapsule.app@gmail.com`)
* **Social Media Handles:**
  * Instagram: `https://www.instagram.com/capsule.meme/`
  * X (Twitter): `https://x.com/memecapsule_`
  * Threads: `https://www.threads.com/@capsule.meme`
