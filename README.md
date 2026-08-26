# CodeDocs

A React Native + Expo mobile application that provides developers with a categorized library of programming language reference PDFs. Users can browse by category, download PDFs to their device, and share them via the native OS share sheet.

---

## Features

- **Browse by Category** — Front-End, Back-End, Database, and System-Level languages
- **Download PDFs** — Save any reference PDF directly to your device
- **Share PDFs** — Share downloaded PDFs using your device's native share sheet
- **Animated UI** — Smooth entrance animations on every screen
- **Cross-platform** — Runs on Android and iOS via Expo

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React Native | 0.79.2 | Core mobile framework |
| Expo | 53.0.9 | Development platform and build tools |
| React | 19.0.0 | UI component model |
| React Navigation | 7.x | Stack-based screen navigation |
| expo-linear-gradient | 14.1.x | Gradient overlays on Home screen |
| expo-file-system | via Expo | PDF download to device storage |
| expo-sharing | 13.1.x | Native OS share sheet |
| expo-asset | via Expo | Bundled asset resolution |
| @expo/vector-icons | 14.1.x | Ionicons for header icon |

---

## Project Structure

```
CodeDocs/
│
├── assets/
│   ├── Images/          # App icon, logo, background image
│   └── pdf/             # All PDF files organized by category
│       ├── Frontend/    # HTML, CSS, JavaScript, TypeScript, ReactJs, ReactNative, Bootstrap
│       ├── Backend/     # Python, Java, PHP, C#, ExpressJS, MongoDB, NodeJS
│       ├── Database/    # DBMS, SQL, MySQL, Oracle
│       └── SystemLevel/ # C, C++
│
├── src/
│   ├── screens/         # One file per application screen
│   │   ├── WelcomeScreen.jsx
│   │   ├── HomeScreen.jsx
│   │   ├── FrontendScreen.jsx
│   │   ├── BackendScreen.jsx
│   │   ├── DatabaseScreen.jsx
│   │   └── SystemLevelScreen.jsx
│   │
│   ├── components/      # Reusable UI components
│   │   └── PdfCard.jsx  # Card with Download + Share buttons (used in 4 screens)
│   │
│   ├── hooks/           # Custom hooks for reusable stateful logic
│   │   └── usePdfActions.js  # handleDownload + handleShare + state
│   │
│   ├── navigation/      # Navigation configuration
│   │   └── AppNavigator.jsx  # All screens, headers, and route setup
│   │
│   ├── data/            # Static PDF data, separated from UI
│   │   ├── frontendData.js
│   │   ├── backendData.js
│   │   ├── databaseData.js
│   │   └── systemLevelData.js
│   │
│   └── constants/       # Named constants
│       └── routes.js    # Route name constants (no magic strings)
│
├── App.js               # Entry point — renders AppNavigator
├── index.js             # Expo root registration
├── app.json             # Expo app configuration
└── eas.json             # EAS Build configuration
```

---

## Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/CodeDocs.git
cd CodeDocs

# Install dependencies
npm install
```

---

## Running the Application

```bash
# Start the Expo development server
npx expo start

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios
```

---

## Architecture

CodeDocs follows a **separation of concerns** architecture:

- **Screens** handle navigation and lay out the page structure
- **Components** handle reusable UI rendering (`PdfCard`)
- **Hooks** handle reusable stateful logic (`usePdfActions`)
- **Data** files hold static PDF asset references, kept separate from UI
- **Constants** eliminate magic strings for route names
- **Navigation** is centralized in one file, keeping `App.js` minimal

The four category screens (Frontend, Backend, Database, SystemLevel) were originally ~190 lines each with fully duplicated code. After refactoring, each is ~60 lines — the shared logic lives in `usePdfActions.js` and `PdfCard.jsx`.

---

## Screens

| Screen | Route Name | Description |
|---|---|---|
| WelcomeScreen | `Welcome` | Animated logo + Get Started button |
| HomeScreen | `CodeDocs` | Four category navigation buttons |
| FrontendScreen | `Frontend` | 7 Frontend PDFs (HTML, CSS, JS, TS, React, RN, Bootstrap) |
| BackendScreen | `Backend` | 7 Backend PDFs (Python, Java, PHP, C#, Express, Mongo, Node) |
| DatabaseScreen | `DataBase` | 4 Database PDFs (DBMS, SQL, MySQL, Oracle) |
| SystemLevelScreen | `SystemLevel` | 2 System PDFs (C, C++) |

---

## Reusable Components

### `PdfCard`

A reusable card component used on all four category screens.

```jsx
<PdfCard
  title="JavaScript"
  asset={require('./assets/pdf/Frontend/javaScript.pdf')}
  index={0}
  fadeAnim={fadeAnims[0]}
  translateAnim={translateYAnims[0]}
  loadingFile={loadingFile}
  onDownload={handleDownload}
  onShare={handleShare}
/>
```

### `usePdfActions` (Custom Hook)

Provides download and share functionality to any screen.

```js
const { loadingFile, handleDownload, handleShare } = usePdfActions();
```

---

## Future Improvements

- Add a PDF viewer so users can read documents in-app
- Add search functionality to find PDFs across all categories
- Add a "Favourites" feature to bookmark frequently used PDFs
- Add download progress indicator instead of a simple spinner
- Support offline detection with a friendly error message

---

## Developer

**Bharath Kunkipudi**  
Associate React Native Developer

---

## License

Private project. All rights reserved.
