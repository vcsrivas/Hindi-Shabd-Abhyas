#!/usr/bin/env node
/**
 * Prepares the generated Android project (android/) after `npx cap add android`:
 *   1. copies the app's icons and splash screens from android-res/ into the project,
 *   2. sets the version shown in Google Play (versionName, from package.json)
 *      and the build number Google Play needs to increase on every upload (versionCode).
 *
 * VERSION_CODE comes from the environment (GitHub Actions passes its run number);
 * without it, the build number is 1.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const appDir = path.join(root, 'android', 'app');
const resSource = path.join(root, 'android-res');
const resTarget = path.join(appDir, 'src', 'main', 'res');
const gradleFile = path.join(appDir, 'build.gradle');

function fail(message) {
  console.error('prepare-android: ' + message);
  process.exit(1);
}

if (!fs.existsSync(appDir)) fail('android/ not found. Run "npx cap add android" first.');
if (!fs.existsSync(resSource)) fail('android-res/ not found.');

// 1. Icons and splash screens: our files replace Capacitor's defaults of the same name.
let copied = 0;
(function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dest);
    else { fs.copyFileSync(src, dest); copied++; }
  }
})(resSource, resTarget);
console.log(`prepare-android: copied ${copied} icon and splash files`);

// 2. Version name and build number.
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const versionName = String(pkg.version || '1.0.0');
const versionCode = parseInt(process.env.VERSION_CODE || '1', 10);
if (!Number.isInteger(versionCode) || versionCode < 1 || versionCode > 2100000000) {
  fail('VERSION_CODE must be a whole number from 1 to 2100000000.');
}

let gradle = fs.readFileSync(gradleFile, 'utf8');
const before = gradle;
gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${versionCode}`);
gradle = gradle.replace(/versionName\s+"[^"]*"/, `versionName "${versionName}"`);
if (gradle === before && !before.includes(`versionCode ${versionCode}`)) {
  fail('could not find versionCode / versionName in android/app/build.gradle');
}
fs.writeFileSync(gradleFile, gradle);
console.log(`prepare-android: version ${versionName} (build ${versionCode})`);
