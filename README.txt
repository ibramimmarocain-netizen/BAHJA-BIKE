BAHJA BIKE — BAHIA PALACE GPS AUDIO TEST BUILD

This is a redesigned Android-friendly PWA build using the BAHJA BIKE logo supplied by the owner.

CURRENTLY INCLUDED
- Six interface languages: French, English, Spanish, Dutch, Italian and Arabic.
- Updated visual identity using the supplied red/green/gold logo.
- Existing Marrakech route and 28 GPS route points.
- Bahia Palace geofence configured at 31.620843, -7.984129.
- Arrival radius: 45 metres. Exit/reset radius: 70 metres to avoid repeated triggers while GPS drifts near the boundary.
- GPS fixes with accuracy worse than 45 metres are ignored for the Bahia arrival trigger.
- A visible 45 m geofence circle on the map.
- A simulated geofence test button (UI test only; not a real-world GPS test).
- Automatic audio playback queue logic, replay control, and no-overlap handling prepared for landmark recordings.

IMPORTANT AUDIO STATUS
The Bahia Palace narration MP3 was not present in the project files available for this build. Therefore, the geofence can detect and display arrival, but it cannot yet play the Palace narration. No other landmark audio has been fabricated or substituted.
When the approved recording is supplied, place it in an /audio folder and add its relative path to the BAHIA.audio object in index.html for the matching language key (fr, en, es, nl, it, ar). The audio path must match the tourist's selected language. Then increment the service-worker cache version and include the audio file in the CORE list if offline playback is required.

REAL DEVICE TEST
1. Host the PWA over HTTPS (GPS permissions require a secure origin).
2. Open it on the Android test phone and allow precise location access.
3. Select the language that matches the supplied recording.
4. Tap Start, keep the app in the foreground, and approach the Bahia Palace.
5. The real GPS trigger requires a location fix with reported accuracy <= 45 m and distance <= 45 m from the configured coordinates.
6. Leave beyond 70 m and re-enter to test a second arrival.
7. Test outdoors; GPS accuracy can vary with buildings, device and surroundings.

ANDROID LOCKDOWN
This web app does NOT itself lock Android or prevent the user leaving the browser. For the final dedicated phones, configure Android Dedicated Device / Device Owner Lock Task Mode using Android Enterprise or an appropriate device-management setup. That device policy is separate from this PWA package.

BACKGROUND LIMITATION
For this PWA test, keep the app open in the foreground. Browser geolocation and audio playback are not guaranteed when Android suspends the browser in the background or the screen is locked.

BAHJA BIKE — DEDICATED ANDROID PHONE / KIOSK REQUIREMENTS
=========================================================

IMPORTANT: The owner has specified ONE company-owned Android phone for EACH
bicycle. Each phone is handed to a tourist and must remain dedicated to the
BAHJA BIKE experience. The tourist must not be able to leave the app. Only an
authorized administrator may exit kiosk mode or change device settings.

Required device policy (must be configured on EVERY phone):
1. Enrol the phone as a fully managed / Dedicated Device (Android Enterprise
   Device Owner) using a supported EMM/MDM provider, or provision a native
   Android kiosk app as Device Owner.
2. Allowlist BAHJA BIKE only in Android Lock Task Mode. Do not rely on the
   browser's full-screen or PWA standalone display as a security lock.
3. Disable access to Home, Recents, the app launcher, Settings, notification
   shade/quick settings, status-bar controls, and other apps for the tourist.
4. Configure the BAHJA BIKE app to launch automatically after boot and
   automatically return to the app if it is restarted.
5. Keep GPS/location enabled and prevent the tourist from changing location
   permissions or disabling location services.
6. Permit exit from Lock Task Mode only through a protected administrator
   procedure (administrator PIN/credentials or managed-device policy).
   Never expose the admin exit credential in the tourist interface.
7. Apply the same policy to every bicycle phone; record each device's bike
   number and test it before handing it to a tourist.

Deployment distinction:
- This ZIP is a web/PWA package. It does not contain Android Device Owner
  privileges and cannot independently prevent a user from leaving the browser.
- Installing the PWA, setting display=standalone, or hiding browser controls is
  NOT equivalent to kiosk mode.
- To enforce the requirement, deploy through a kiosk-capable Android wrapper
  configured as Device Owner, or use an EMM/MDM solution that supports
  managed web apps and Lock Task Mode. Validate the chosen deployment method
  on the exact Android model before purchasing/configuring all phones.
- Do not mark a phone as kiosk-secured until Home/Recents/Settings/notifications
  and reboot behavior have been physically tested with a tourist-level account.

Administrator acceptance test for each phone:
[ ] Phone is assigned to one bicycle and is company-owned.
[ ] On boot, BAHJA BIKE launches without the tourist opening other apps.
[ ] Home and Recents cannot leave BAHJA BIKE.
[ ] Settings, notification shade and quick settings are inaccessible.
[ ] Tourist cannot disable GPS or change app permissions.
[ ] Restarting the phone returns to BAHJA BIKE.
[ ] Only the administrator can exit kiosk mode using the protected procedure.

See KIOSK_SETUP_AR.txt for the Arabic deployment checklist.


WELCOME PHOTO SLIDESHOW UPDATE (2026-12-12)
=========================================
When the tourist presses START, the reception screen opens and starts the
existing start-recording.mp3 welcome narration. The eight welcome photographs
are selected by the narration's currentTime/duration ratio, so the slideshow
advances in sync with the audio timeline. On audio ended, the slideshow is
hidden and the BAHJA BIKE launch image and "لننطلق" label are revealed.

Eight scenes:
1. Bahia Palace courtyard
2. Koutoubia Mosque (existing local hero-koutoubia-bahja.jpeg)
3. Jemaa el-Fna
4. Bab Agnaou
5. Saadian Tombs
6. Koutoubia Gardens
7. El Badi Palace
8. Moulay El Yazid / Kasbah Mosque

PHOTO DELIVERY NOTE:
The existing Koutoubia image is bundled locally. The seven additional
photographs are referenced by their public image URLs in index.html; they are
not embedded in this ZIP. They therefore require an internet connection and
may not be available offline. Check each remote source and usage terms before
commercial deployment. If fully offline playback is required, replace these
URLs with locally stored, licensed image files and add them to the service
worker CORE cache.

PHOTO SOURCES (referenced in index.html):
- Bahia Palace: Wikimedia Commons, Bahia Palace large court
  https://commons.wikimedia.org/wiki/File:Bahia_Palace_large_court.jpg
- Koutoubia Mosque: existing project asset hero-koutoubia-bahja.jpeg
- Jemaa el-Fna: ViaMichelin image CDN
  https://www.viamichelin.com/
- Bab Agnaou: AD Middle East image page
  https://www.admiddleeast.com/story/historic-city-gates-across-the-middle-east-and-north-africa-to-know
- Saadian Tombs: Bohemia tourist-site image
  https://www.bohemia.bg/
- Koutoubia Gardens: Lonely Planet image
  https://www.lonelyplanet.com/
- El Badi Palace: My Marrakech Tours image
  https://www.mymarrakechtours.com/
- Moulay El Yazid Mosque: Wikimedia Commons file
  https://commons.wikimedia.org/wiki/File:Moulay_El_Yazid_Mosque_in_Marrakech.jpg

The remote image links were not downloaded into the ZIP in this build.
\n\nNAVIGATION CORRECTIONS v24.6\nSee CHANGELOG_V24_6_NAVIGATION_CORRECTIONS_AR.txt. The Komoot-derived saved route data is unchanged.\n