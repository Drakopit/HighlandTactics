# Highland Tactics

The product around the game. The game itself lives in
[GameForgeJS.Demos](https://github.com/Drakopit/GameForgeJS.Demos/tree/master/examples/highland-tactics-3d)
and its server in Highland.Server. This repository holds:

| Folder | What |
| --- | --- |
| `site/` | highlandtactics.com: lore, classes, media, news, downloads and support. A static page; links and copy are in `site/config.js`. |
| `src-tauri/` | The desktop app (Windows, Linux, macOS): a Tauri window around the web build. |
| `capacitor.config.json` | The mobile apps (Android, iOS). Capacitor generates `android/` and `ios/`. |
| `scripts/` | The web build, icon generator, Android build, site check and version tool (`version.mjs`). |
| `.github/workflows/` | CI, the site deploy (GitHub Pages), and the release builds for every platform (see Releases). |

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

**The rule: every change that affects the game ships as a release with its binaries.** Nothing
reaches players as source only.

- **Game and engine changes** (GameForgeJS.Demos `examples/highland-tactics-3d`, GameForgeJS `src`):
  the Game sync workflow checks them every 30 minutes. When either moved since `game.lock.json`, it
  bumps the patch version, records the two commits, tags `vX.Y.Z`, runs the release for that tag and
  rebuilds highlandtactics.com/play from the same game commit. Run it by hand (Actions → Game sync)
  to release at once.
- **App changes in this repository** (`src-tauri`, `android`, `ios`, `capacitor.config.json`, the
  build scripts): bump the version in the same pull request. CI fails the pull request otherwise, and
  merging the bump releases it.
- **Site-only changes** (`site/`) deploy the site and need no release.

Every release carries the binaries of all platforms, built from the game and engine commits in
`game.lock.json`:

- **Windows:** NSIS installer and MSI.
- **Linux:** .deb and AppImage.
- **macOS:** universal .dmg.
- **Android:** APK. It is debug-signed until a keystore is configured.
- **iOS:** unsigned .ipa.

The release workflow publishes them as a GitHub prerelease, and fails instead of publishing when
any of the seven is missing. Each binary is stamped with the release's version (Android
`versionCode` = major·10000 + minor·100 + patch). There are three ways to start one:

1. **Version bump on main (the usual way).** `npm run release:version -- 0.5.3` writes the version
   into package.json, the lock file, tauri.conf.json, Cargo.toml and Cargo.lock. Commit it, open a
   PR and merge: the push to `main` creates the tag `v0.5.3` and the release.
2. **Straight from your machine.** `npm run release -- 0.5.3` bumps, commits, tags and pushes the
   branch and `v0.5.3` together.
3. **By hand on GitHub.** Actions → Release → Run workflow with a tag (`v0.5.3`). If that tag already
   exists, its commit is built and the binaries are attached to its release, so a release created on
   github.com, which holds only the source archives, gets its binaries this way.

Don't create the release on github.com first: a release made there holds only the source archives
(that is what happened to v0.5.1). If one exists, run the workflow with its tag (way 3) to attach the
binaries.
`npm run release:check` (also run by CI) fails when the manifests disagree on the version.

Secrets the workflows use:

| Secret | Why | Without it |
| --- | --- | --- |
| `TOOLS_TOKEN` | Read access to the private GameForgeJS.Demos and GameForgeJS.Tools repositories, for the web build. | The release cannot build. |
| `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD` | Release signing for the APK. | The APK is debug-signed (it still installs by sideloading). |
| `TAURI_SIGNING_PRIVATE_KEY`, `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` (+ the variable `TAURI_UPDATER_PUBKEY`) | Signs the desktop updater files and writes `latest.json`, so the launcher's **Update** installs in place. | No in-place update: the launcher offers the installer download, as before. |

### In-place updates (the launcher)

The desktop launcher checks `https://www.highlandtactics.com/updates/latest.json` (the Tauri updater,
`plugins.updater` in `src-tauri/tauri.conf.json`) and, when a newer version exists, shows **Update
vX.Y.Z / Atualizar vX.Y.Z**: it downloads with a live progress bar (percentage, MB, speed), verifies
the signature, installs and relaunches. Offline, it says so and still plays; without a manifest or
when the update fails, it offers the installer download instead.

The manifest exists only for signed releases. One-time setup, done by the owner on their own machine
(never paste the private key or its password anywhere else):

```powershell
npx tauri signer generate -w $HOME\.tauri\highland.key        # asks for a password
gh secret set TAURI_SIGNING_PRIVATE_KEY -R Drakopit/HighlandTactics -f $HOME\.tauri\highland.key
gh secret set TAURI_SIGNING_PRIVATE_KEY_PASSWORD -R Drakopit/HighlandTactics   # type the password
gh variable set TAURI_UPDATER_PUBKEY -R Drakopit/HighlandTactics -f $HOME\.tauri\highland.key.pub
```

The next release then builds the `.sig` files (and the macOS `.app.tar.gz`), writes `latest.json`
with `scripts/updater-manifest.mjs` and attaches it; the Site workflow publishes it at
`/updates/latest.json`. Builds from before the key keep offering the download once; from the first
signed build on, updates install in place. Keep `highland.key` backed up: a lost key means players
must reinstall by hand once.

An App Store or TestFlight build also needs an Apple Developer account and signing set up. Until then the iOS artifact is an unsigned .ipa.

## The site

`npm run site:check` validates the page:

- every referenced file exists;
- links are https;
- all four callings are listed;
- the "Powered by GameForgeJS & LostDreams" credit is present.

The Donate and Newsletter buttons stay hidden until `links.donate` and `links.newsletter` are set in `site/config.js`. `site/CNAME` points GitHub Pages at highlandtactics.com.

Powered by GameForgeJS & LostDreams.
