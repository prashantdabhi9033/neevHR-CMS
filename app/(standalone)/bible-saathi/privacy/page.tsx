import type { Metadata } from "next";

// Privacy policy for the Bible Saathi app (Android package com.biblesaathi.app, also built for iOS), used as its
// store privacy policy URL. Not linked from the NeevHR site (see the standalone layout). Facts checked against the
// app code on 11 Dec 2026: Google Mobile Ads (banner, occasional interstitial when a chapter is closed) with the UMP
// consent form and no in-app privacy options button; monthly "remove ads" subscription through Google Play / App
// Store billing; reading progress, plans, bookmarks, highlights, notes, prayer journal, settings and subscription
// status in shared preferences; downloaded translations, audio and study data in app storage; Bible text, audio,
// commentaries, cross references and interlinear fetched from bible.helloao.org and audio.bible.helloao.org;
// read-aloud through the device's text-to-speech engine; local reminder notifications scheduled on the device;
// an Android home screen widget fed from the device; word lexicon links open biblehub.com in the browser.
// Permissions: INTERNET, ACCESS_NETWORK_STATE, POST_NOTIFICATIONS, RECEIVE_BOOT_COMPLETED, SCHEDULE_EXACT_ALARM,
// WAKE_LOCK, FOREGROUND_SERVICE(_MEDIA_PLAYBACK), plus the advertising ID and billing permissions added by the SDKs.
// No location, analytics or accounts.
export const metadata: Metadata = {
  title: "Bible Saathi: Privacy Policy",
  robots: { index: false, follow: false },
};

const css = `
  body { font-family: -apple-system, Roboto, "Segoe UI", sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; color: #1B2240; line-height: 1.6; background: #fff; }
  h1 { font-size: 28px; line-height: 1.25; } h2 { font-size: 20px; margin-top: 32px; }
  a { color: #2B3B78; }
  table { border-collapse: collapse; width: 100%; font-size: 15px; }
  th, td { border: 1px solid #D9DEEF; padding: 8px 10px; text-align: left; vertical-align: top; }
  th { background: #F1F3FA; }
`;

const EMAIL = "hello@neevhr.com";

export default function BibleSaathiPrivacyPage() {
  return (
    <>
      <style>{css}</style>
      <main>
        <h1>Bible Saathi: Privacy Policy</h1>
        <p><em>Last updated: 11 Dec 2026</em></p>

        <p>
          This policy explains how the <strong>Bible Saathi</strong> app (&ldquo;the app&rdquo;, Android package{" "}
          <code>com.biblesaathi.app</code>, also available for iPhone), published by{" "}
          <strong>NeevHR Technologies LLP</strong>, Ahmedabad, Gujarat, India (&ldquo;we&rdquo;, &ldquo;us&rdquo;),
          handles information. You can use the app without an account, and we never ask for your name, email, phone
          number or other contact details.
        </p>

        <h2>Summary</h2>
        <table>
          <thead>
            <tr><th>Data</th><th>Who handles it</th><th>Why</th></tr>
          </thead>
          <tbody>
            <tr><td>Reading progress, streak, reading plan, bookmarks, highlights, notes, prayer journal, reminder choices, settings, downloaded translations and audio</td><td>Stays on your device only</td><td>To remember your reading, notes and settings</td></tr>
            <tr><td>Whether your &ldquo;remove ads&rdquo; subscription is active</td><td>Stored on your device; purchase handled by Google Play or the App Store</td><td>To hide ads for subscribers</td></tr>
            <tr><td>Advertising ID, device and ad interaction data, approximate location from IP address</td><td>Google AdMob (not for subscribers)</td><td>To show and measure ads and prevent fraud</td></tr>
            <tr><td>IP address and the book, chapter or translation requested</td><td>The Bible text and audio service listed below</td><td>To download translations, play audio and load study notes</td></tr>
          </tbody>
        </table>

        <h2>Information stored on your device</h2>
        <p>
          Your reading progress and streak, reading plan, bookmarks, highlights, notes, prayer journal entries, reminder
          choices, settings, the translations and audio you download, study notes you have opened, and whether your
          subscription is active are saved only on your device. They are not sent to us. Uninstalling the app, or
          clearing its data in your device settings, deletes them. The &ldquo;Back up&rdquo; option copies your
          bookmarks, highlights and notes to your device&rsquo;s clipboard only when you tap it; where you paste them is
          up to you.
        </p>

        <h2>Bible text, audio and study tools</h2>
        <p>
          The Bible in English, Hindi and Gujarati is built into the app and works offline. When you download another
          translation, play or download recorded audio, or open commentaries, cross references or the Hebrew and Greek
          words, the app requests them from the free public Free Use Bible API, which receives your IP address and the
          book, chapter or translation requested, as any website does:
        </p>
        <ul>
          <li><code>bible.helloao.org</code> (translations, commentaries, cross references and interlinear)</li>
          <li><code>audio.bible.helloao.org</code> (recorded Bible audio)</li>
        </ul>
        <p>
          We do not send them any other information about you. If you tap a Hebrew or Greek word to see its meaning, the
          lexicon page opens on <code>biblehub.com</code> in your browser, under that website&rsquo;s own policy.
        </p>

        <h2>Read aloud</h2>
        <p>
          For translations without recorded audio, the app reads the text with your device&rsquo;s own text-to-speech
          engine. The text is passed to that engine on your device; the engine (for example, Google&rsquo;s or
          Apple&rsquo;s) handles it under its own privacy policy.
        </p>

        <h2>Reminders and widget</h2>
        <p>
          If you turn on reminders (daily reading, morning and evening prayer, Sunday or feast days), they are scheduled
          on your device as local notifications. No push service or server is involved. The Android home screen widget
          shows the Verse of the Day, your streak and the next feast from data kept on your device.
        </p>

        <h2>Permissions</h2>
        <p>The app asks for or uses these permissions:</p>
        <ul>
          <li><strong>Internet and network state:</strong> to download translations and audio, load study notes and show ads.</li>
          <li><strong>Notifications, exact alarms and start after reboot:</strong> only to show the reminders you turn on, at the time you choose.</li>
          <li><strong>Foreground service for media playback and wake lock:</strong> to keep Bible audio playing with the screen off, with lock-screen controls.</li>
          <li><strong>Advertising ID and billing:</strong> added by the Google Mobile Ads SDK and the store billing library.</li>
        </ul>
        <p>
          The app does not access your location, photos, camera, microphone, contacts or files.
        </p>

        <h2>Advertising (Google AdMob)</h2>
        <p>
          Unless you subscribe to remove ads, the app shows a banner ad and, at most once every few chapters, a
          full-screen ad when you close a chapter, never while you are reading. To show and measure ads, and to prevent
          fraud, Google may collect and process:
        </p>
        <ul>
          <li>your device&rsquo;s advertising ID and other device identifiers</li>
          <li>approximate location derived from your IP address</li>
          <li>information about ad interactions, app activity, and device and diagnostic data</li>
        </ul>
        <p>
          In regions where consent is required (such as the EEA, the UK and Switzerland), the app asks for your consent
          before personalised ads are shown. To change your choice later, clear the app&rsquo;s data in your device
          settings and the consent form will appear again, or contact us. Anywhere, you can reset or delete your
          advertising ID, or opt out of ad personalisation, in your device settings. Learn more:{" "}
          <a href="https://policies.google.com/technologies/partner-sites">How Google uses information from apps that use its services</a>.
        </p>

        <h2>Subscription to remove ads</h2>
        <p>
          The optional monthly subscription is sold and billed by Google Play or the Apple App Store. Your payment
          details are handled by them and never reach us; the app only receives whether your subscription is active.
          Google and Apple handle purchase data under their own privacy policies.
        </p>

        <h2>No analytics or accounts</h2>
        <p>
          The app does not use analytics or crash-reporting services and has no sign-in or online accounts.
        </p>

        <h2>How long data is kept</h2>
        <ul>
          <li>Data on your device is kept until you delete it in the app, clear the app&rsquo;s data or uninstall the app.</li>
          <li>Advertising and purchase data is kept by Google or Apple under their own retention rules.</li>
        </ul>

        <h2>Data sharing, transfers and security</h2>
        <p>
          We do not sell your information and do not share it with anyone other than the services named above. These
          services may process data on servers outside India. Connections to them are encrypted. Advertising data is
          handled under <a href="https://policies.google.com/privacy">Google&rsquo;s privacy policy</a>.
        </p>

        <h2>Children</h2>
        <p>
          The app is not directed at children under 13, and we do not knowingly collect personal information from them.
          If you believe a child has used the app and data about them was collected, contact us and we will help.
        </p>

        <h2>Your rights and choices</h2>
        <p>
          Depending on where you live, including under India&rsquo;s Digital Personal Data Protection Act 2023 and the EU
          and UK GDPR, you may have the right to access, correct or delete personal data about you, to withdraw consent,
          and to raise a complaint. You can:
        </p>
        <ul>
          <li>change your ad consent by clearing the app&rsquo;s data, as described above;</li>
          <li>reset your advertising ID or opt out of ad personalisation in your device settings;</li>
          <li>turn reminders off in the app&rsquo;s settings or your device&rsquo;s notification settings;</li>
          <li>delete your notes, highlights, journal, progress and downloads by clearing the app&rsquo;s data or uninstalling it;</li>
          <li>manage or cancel your subscription in Google Play or your Apple ID settings;</li>
          <li>email us with any question or request about your data.</li>
        </ul>
        <p>We reply to requests within 30 days. You may also complain to your local data protection authority.</p>

        <h2>Changes</h2>
        <p>
          We may update this policy when the app changes. The latest version is always on this page, with the date it
          was last updated.
        </p>

        <h2>Contact and grievances</h2>
        <p>
          NeevHR Technologies LLP, Ahmedabad, Gujarat, India.
          <br />
          Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a> (questions, data requests and grievances)
        </p>
      </main>
    </>
  );
}
