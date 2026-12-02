# Highland Tactics

The product around the game. The game itself lives in
[GameForgeJS.Demos](https://github.com/Drakopit/GameForgeJS.Demos/tree/master/examples/highland-tactics-3d)
and its server in Highland.Server. This repository holds:

| Folder | What |
| --- | --- |
| `site/` | highlandtactics.com: lore, classes, media, news, downloads and support. A static page; links and copy are in `site/config.js`. |
| `src-tauri/` | The desktop app (Windows, Linux, macOS): a Tauri window around the web build. |
| `capacitor.config.json` | The mobile apps (Android, iOS). Capacitor generates `android/` and `ios/`. |
| `scripts/` | The web build, icon generator, Android build and site check. |
| `.github/workflows/` | CI, the site deploy (GitHub Pages), and the release builds for every platform on a `v*` tag. |

## Building locally

The checkouts sit side by side: `GameForgeJS`, `GameForgeJS.Tools`, `GameForgeJS.Demos` and this folder.

```sh
npm install
npm run build:web          # the player web build → app/ (network.dev: false, Online only)
npx tauri icon assets/icon.png -o src-tauri/icons
npm run desktop:build      # installers → src-tauri/target/release/bundle/
npm run android:add        # once: generates android/
npm run android:sync && npm run android:build   # → dist/highland-tactics.apk
```

- **Desktop** needs Rust, plus the WebKitGTK libraries on Linux.
- **Android** needs a JDK (21) and the Android SDK (`ANDROID_HOME`).
- **macOS and iOS** builds need a Mac. The release workflow runs them on `macos-latest`.

## Releases

Push a tag such as `v0.5.0`. The release workflow builds the web app from GameForgeJS.Demos `master`, then:

- **Windows:** NSIS installer and MSI.
- **Linux:** .deb and AppImage.
- **macOS:** universal .dmg.
- **Android:** APK. It is debug-signed until a keystore is configured.
- **iOS:** unsigned .ipa.

Everything is attached to a GitHub prerelease.

Secrets the workflows use:

| Secret | Why | Without it |
| --- | --- | --- |
| `TOOLS_TOKEN` | Read access to the private GameForgeJS.Demos and GameForgeJS.Tools repositories, for the web build. | The release cannot build. |
| `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD` | Release signing for the APK. | The APK is debug-signed (it still installs by sideloading). |

An App Store or TestFlight build also needs an Apple Developer account and signing set up. Until then the iOS artifact is an unsigned .ipa.

## The site

`npm run site:check` validates the page:

- every referenced file exists;
- links are https;
- all four callings are listed;
- the "Powered by GameForgeJS & LostDreams" credit is present.

The Donate and Newsletter buttons stay hidden until `links.donate` and `links.newsletter` are set in `site/config.js`. `site/CNAME` points GitHub Pages at highlandtactics.com.

Powered by GameForgeJS & LostDreams.
