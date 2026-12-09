Hindi Shabd Abhyas (हिंदी शब्द अभ्यास) — installable Hindi vocabulary app
=========================================================================

Disclaimer / अस्वीकरण
---------------------
यद्यपि शब्दों और उनके अर्थों की शुद्धता का पूरा ध्यान रखा गया है, फिर भी यह शब्द-सूची कृत्रिम बुद्धिमत्ता (AI) की सहायता से तैयार की गई है, अतः उपयोगकर्ता अपने स्तर पर अर्थ का सत्यापन करने में उचित सावधानी बरतें।

Although due care has been taken for the correctness of words and meanings, as the word list is made using AI, due caution is needed at the users' end to verify the meaning.


What's in this folder
---------------------
index.html             The app: screens, styles and logic.
words.json             The word list (6,418 words): Hindi word, English meaning, Hindi usage.
manifest.webmanifest   App name, colours and icons, used when the app is installed.
sw.js                  Offline support: saves the app on the phone after the first visit.
icons/                 Home-screen and browser icons.

Keep all files together, in this folder structure.


1. Put the app online (one time, free)
--------------------------------------
Installing needs the app to be on an https web address. Either:

  Netlify Drop (easiest)
  - Go to https://app.netlify.com/drop
  - Drag this whole folder onto the page.
  - You get a link such as https://something.netlify.app — that is your app.

  GitHub Pages
  - Create a public repository, upload everything in this folder (keep icons/ as a folder).
  - Settings → Pages → deploy from the main branch.

Opening index.html by double-clicking it does NOT work: browsers block the word
list and offline support for files opened that way.


2. Install it
-------------
Open your app's link, then:

  Android (Chrome):   menu ⋮ → "Install app" (or "Add to Home screen").
  iPhone (Safari):    Share button → "Add to Home Screen".
  Computer (Chrome or Edge): the install icon at the right of the address bar.

It then appears on the home screen as "Hindi Shabd Abhyas" and opens from its own icon, full screen, without the browser's address bar.
After the first visit it also works without internet (the Hindi font needs one
online visit to be saved).


3. One user per installation
----------------------------
Daily words and quiz scores are saved on that device, inside the installed app.
Each phone or computer keeps its own progress. Uninstalling the app or clearing
the browser's data for the site starts fresh.


4. Changing things
------------------
Words:           edit words.json. Each line is one word:
                 ["हिंदी शब्द", "English meaning", "Usage sentence"],
Colours / sizes: near the top of index.html, under "Design settings":
                 --topbar, --strip, --word-size, --word-color, --meaning-size,
                 --meaning-color, --usage-size, --usage-color
Words per day:   WORDS_PER_DAY = 10, near the start of the script in index.html.
Time zone:       TIMEZONE = 'Asia/Kolkata' (when a new day starts).

After ANY change: upload the changed files again, and change VERSION at the top
of sw.js (for example to 'v2'). Installed apps then fetch the new version the
next time they open with internet.


5. Google Play Store (optional)
-------------------------------
To publish it in the Play Store, put the app online first (step 1), then open
https://www.pwabuilder.com, enter your app's link, and download the Android
package it builds. Publishing needs a Google Play developer account.
