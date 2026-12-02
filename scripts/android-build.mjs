// Builds the Android APK with the Gradle wrapper Capacitor generated (`npm run android:add`
// once, `npm run android:sync` after each web build). Without signing secrets it builds the
// debug APK, which installs by sideloading; with ANDROID_KEYSTORE_* set (CI release) it builds
// a signed release APK. The APK is copied to dist/highland-tactics.apk.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const android = path.join(root, 'android');
if (!existsSync(android)) throw new Error('No android/ project: run `npm run android:add` first.');

const signed = Boolean(process.env.ANDROID_KEYSTORE_PATH && process.env.ANDROID_KEYSTORE_PASSWORD && process.env.ANDROID_KEY_ALIAS);
const task = signed ? 'assembleRelease' : 'assembleDebug';
const signing = signed ? [
    `-Pandroid.injected.signing.store.file=${process.env.ANDROID_KEYSTORE_PATH}`,
    `-Pandroid.injected.signing.store.password=${process.env.ANDROID_KEYSTORE_PASSWORD}`,
    `-Pandroid.injected.signing.key.alias=${process.env.ANDROID_KEY_ALIAS}`,
    `-Pandroid.injected.signing.key.password=${process.env.ANDROID_KEY_PASSWORD ?? process.env.ANDROID_KEYSTORE_PASSWORD}`,
] : [];
// The full path: Windows shells do not look for gradlew.bat in the working directory.
const gradle = process.platform === 'win32' ? `"${path.join(android, 'gradlew.bat')}"` : './gradlew';
execFileSync(gradle, [task, '--no-daemon', ...signing], { cwd: android, stdio: 'inherit', shell: process.platform === 'win32' });

const variant = signed ? 'release' : 'debug';
const apk = path.join(android, 'app', 'build', 'outputs', 'apk', variant, `app-${variant}.apk`);
mkdirSync(path.join(root, 'dist'), { recursive: true });
copyFileSync(apk, path.join(root, 'dist', 'highland-tactics.apk'));
console.log(`APK (${variant}${signed ? ', signed' : ', debug-signed'}) → dist/highland-tactics.apk`);
