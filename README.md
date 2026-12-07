# Hindi Shabd Abhyas (हिंदी शब्द अभ्यास) — Android app

Learn 10 new Hindi words every day, with English meanings and Hindi usage, quizzes on the words you have learned, random practice tests, search in Hindi or English, and a record of your daily words and scores.

This repository builds the Android app **entirely on GitHub**: no Android Studio and nothing to install on your computer. The app works fully offline: the words and screens are packed inside it.

## Disclaimer / अस्वीकरण

यद्यपि शब्दों और उनके अर्थों की शुद्धता का पूरा ध्यान रखा गया है, फिर भी यह शब्द-सूची कृत्रिम बुद्धिमत्ता (AI) की सहायता से तैयार की गई है, अतः उपयोगकर्ता अपने स्तर पर अर्थ का सत्यापन करने में उचित सावधानी बरतें।

Although due care has been taken for the correctness of words and meanings, as the word list is made using AI, due caution is needed at the users' end to verify the meaning.

---

## What is in this repository

| File or folder | What it is |
|---|---|
| `www/index.html` | The app: screens, styles and all the logic (JavaScript). |
| `www/words.json` | The word list (6,418 words): Hindi word, English meaning, Hindi usage. |
| `android-res/` | App icons and splash screens for all Android screen sizes. |
| `capacitor.config.json` | App name, package ID and Android settings. |
| `package.json` | The tools used to build (Capacitor 8) and the app's version number. |
| `scripts/prepare-android.js` | Puts the icons, splash screen and version number into the Android project. |
| `.github/workflows/build-android.yml` | Builds the app on GitHub. |
| `.github/workflows/create-signing-key.yml` | Makes your signing key (run once). |

---

## Step 1 — Put this repository on GitHub

1. Create a **new private repository** on GitHub (for example `hindi-shabd-abhyas-android`).
2. **Add file → Upload files**: upload everything from this folder, keeping the folders.
   - The `.github` folder starts with a dot, so your computer may hide it. If it does not upload, create the two workflow files in GitHub instead: **Add file → Create new file**, type the name `.github/workflows/build-android.yml`, and paste the contents. Do the same for `create-signing-key.yml`.
3. **Before the first Play Store upload**, change `appId` in `capacitor.config.json` to your own, for example `com.yourname.shabdabhyas`. It can never be changed after the app is published.

## Step 2 — Build a test app and try it on your phone

1. Open the **Actions** tab. If asked, enable workflows.
2. Click **Build Android app → Run workflow**. It takes about 5–10 minutes.
3. When it shows a green tick, open the run and download **test-apk-build-N** under *Artifacts*. Unzip it to get the `.apk`.
4. Copy the `.apk` to an Android phone and open it to install (allow "install unknown apps" when asked).

Every push to `main` builds the app again automatically.

## Step 3 — Create your signing key (once)

Google Play only accepts apps signed with your own key.

1. **Settings → Secrets and variables → Actions → New repository secret**
   - Name: `KEYSTORE_PASSWORD`
   - Value: a strong password (at least 6 characters). **Write it down somewhere safe.**
2. **Actions → Create signing key (run once) → Run workflow.**
3. Open the finished run and download **signing-key-DOWNLOAD-AND-KEEP-SAFE** (it is deleted after 1 day). Inside are:
   - `upload.keystore` — your key. **Keep it in two safe places.** Without it you cannot update the app.
   - `KEYSTORE_BASE64.txt` — the same key as text.
4. Add a second secret:
   - Name: `KEYSTORE_BASE64`
   - Value: the whole contents of `KEYSTORE_BASE64.txt`
5. Delete that run's artifact from GitHub once you have saved the files.

From now on, every build also makes a **signed `.aab`**: download **play-store-aab-build-N** from the run.

## Step 4 — Publish on Google Play

1. In **Google Play Console**, create the app and fill in the store listing (you can use the disclaimer above in the description).
2. Accept **Play App Signing** when asked: Google keeps the final key; yours is the *upload* key.
3. Upload the `.aab` to a **Closed testing** track.
4. New personal developer accounts must run a closed test with at least 12 testers for 14 days in a row before applying for production access.
5. Then apply for production access and publish.

## Updating the app

- **Words:** edit `www/words.json`. Each line is one word: `["हिंदी शब्द", "English meaning", "Usage sentence"],`
- **Colours and font sizes:** near the top of `www/index.html`, under *Design settings*.
- **Words per day / time zone:** `WORDS_PER_DAY` and `TIMEZONE` near the start of the script in `www/index.html`.
- **Version shown in the Play Store:** change `"version"` in `package.json` (for example `1.0.1`).

Commit the change; GitHub builds a new `.apk` and `.aab`. The build number goes up by itself on every build, as Google Play requires. Upload the new `.aab` in Play Console.

## Good to know

- **One user per phone.** Daily words and scores are saved inside the app on that phone. Uninstalling the app or clearing its data starts fresh.
- **Fully offline.** Everything is inside the app. Without internet, the app uses the phone's own Hindi font.
- **No 🔊 button.** Android's built-in web view has no speech, so the listen button is hidden in the Android app.
- **Requirements met:** Capacitor 8 targets Android 16 (API level 36), which Google Play requires for new apps.
