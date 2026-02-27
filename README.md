# CameraHub · Ionic + Capacitor Photo Archive

![Ionic](https://img.shields.io/badge/Ionic-Angular%2017-3880ff?logo=ionic&logoColor=fff)
![Capacitor](https://img.shields.io/badge/Capacitor-6.0-119EFF?logo=capacitor&logoColor=fff)
![Android](https://img.shields.io/badge/Platform-Android-green?logo=android&logoColor=fff)
![License](https://img.shields.io/badge/License-TBD-lightgrey)

> CameraHub is a mobile-first experience that lets academic communities capture, curate, and share photographic memories through secure, collaborative galleries backed by Ionic, Capacitor, and Angular.

---

## 📬 Contact

- Maintainer: Pedro Henrique Costa Teixeira · [peh.costa11@gmail.com](mailto:peh.costa11@gmail.com)
- GitHub: @phcostat
- Instagram: @phcostat
- Issues: Open GitHub Issues with Ionic CLI version, device info, repro steps, and logs.

---

## ✨ Highlights

- **Native Camera Capture** – Guided workflow for shooting, annotating, and uploading new media.
- **Secure Access** – Route guards plus token-aware services keep private galleries protected.
- **Modular Services** – `auth`, `fotos`, `arquivo`, and `usuario` centralize API + storage logic.
- **Public & Private Galleries** – Seamless switch between community showcases and personal archives.
- **Offline-Friendly UX** – Capacitor storage hooks preserve drafts when the device loses signal.
- **Android-Ready Build** – Gradle project in `android/` prepared for signing and Play Store delivery.

---

## 🧱 Tech Stack

| Layer | Details |
| --- | --- |
| Framework | Ionic Angular 17, TypeScript, RxJS |
| Native Bridge | Capacitor 6, Android SDK 34 |
| Styling | SCSS modules + Ionic theming |
| Tooling | Ionic CLI, ESLint, Karma/Jasmine, Capacitor CLI |
| Testing | Jasmine specs for guards, models, services |

---

## 📁 Project Structure

```
src/
├─ app/
│  ├─ pages/             # foto-nova, fotos-publicas, login, menu, etc.
│  ├─ services/          # auth, fotos, arquivo, usuario providers
│  ├─ model/             # foto, arquivo, usuario interfaces
│  └─ guards/            # AuthGuard for protected routes
├─ assets/               # Icons, static media
├─ theme/                # SCSS variables + Ionic design tokens
├─ environments/         # environment.ts / environment.prod.ts
└─ global.scss           # Shared styles
android/                 # Native Android Gradle project
```

---

## ✅ Prerequisites

- Node.js 20 LTS & npm 10+
- Ionic CLI `npm i -g @ionic/cli`
- Android Studio + SDK 34 + Platform Tools
- Java 17 (Gradle requirement)
- Optional: REST/Firebase/Azure backend for persistence

---

## ⚡ Quick Start

```bash
git clone https://github.com/your-org/CameraHub.git
cd CameraHub
npm install
ionic serve
```

Browse to http://localhost:8100 to explore the shell.

---

## 🧪 Scripts & Tasks

| Command | Description |
| --- | --- |
| `ionic serve` | Live-reload dev server |
| `ionic build` | Production Angular bundle (www/) |
| `npm run lint` | ESLint with Ionic/Angular presets |
| `npm run test` | Karma + Jasmine unit specs |
| `ionic cap sync android` | Sync web bundle with native project |
| `ionic cap run android -l --external` | Live reload on device/emulator |
| `cd android && ./gradlew assembleDebug` | Debug APK |
| `cd android && ./gradlew bundleRelease` | Play Store AAB |

---

## 🔐 Environment Configuration

Update `src/environments/environment.ts` and `environment.prod.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'https://api.example.com',
  storageBucket: 'https://cdn.example.com',
  auth: {
    issuer: 'https://auth.example.com',
    audience: 'camera-hub-mobile',
    clientId: 'web-client-id'
  }
};
```

- `apiUrl`: REST backend for photos/users/auth
- `storageBucket`: CDN/object storage root
- `auth.*`: OAuth/JWT metadata
- Optional: feature flags for AI tagging, push, analytics

---

## 📱 Android Build Pipeline

```bash
ionic build
ionic cap sync android
cd android
./gradlew assembleDebug
./gradlew bundleRelease
```

Open `android/` in Android Studio for signing, emulators, logcat, and native plugins.

---

## 🛠 Architecture Notes

- **Routing**: Lazy modules guarded by `AuthGuard`.
- **Services**: Centralized REST/storage logic; extend for Firebase, Supabase, or Azure.
- **Models**: Strong typing for foto/arquivo/usuario.
- **Styling**: Global theming + per-page SCSS ensures cohesion.
- **Testing**: Jasmine specs scaffolded—expand before merging features.

---

## 🛣️ Roadmap

1. Cloud storage integration (Azure Blob/Firebase/S3).
2. AI-powered tagging + semantic search.
3. Push notifications for new gallery drops.
4. Role-based admin console.
5. Capacitor iOS parity launch.

---

## 🤝 Contributing

1. Fork & clone the repo.
2. Branch from `main`.
3. Follow Angular style guide; keep lint/tests green.
4. Add screenshots or short videos for UX changes.
5. Submit PR with context, approach, and testing evidence.

---

## ❓ FAQ

- **No backend?** Point services to mocks or stubs.
- **iOS support?** Capacitor-ready; add Xcode platform when needed.
- **Theme customization?** Adjust `theme/variables.scss` + page SCSS.

---



_“Capture every cohort’s story—securely, creatively, and collaboratively with CameraHub.”_
