import type { Metadata } from "next";

// Privacy policy for the Knot Quest rope puzzle game (com.knotquest.app), used as its Google Play privacy policy URL.
// Not linked from the NeevHR site (see the standalone layout). Facts checked against the game code on
// 10 Dec 2026: Google Mobile Ads (banner, interstitial, rewarded) with the UMP consent form and an "Ad privacy
// options" item in Settings where required; local (on-device) reminder notifications, no push server; no
// analytics, no accounts, no in-app purchases; levels, stars, hints, daily streak and settings in
// SharedPreferences on the device; permissions INTERNET, ACCESS_NETWORK_STATE, POST_NOTIFICATIONS,
// RECEIVE_BOOT_COMPLETED, VIBRATE, plus WAKE_LOCK, FOREGROUND_SERVICE and the advertising ID permissions added by
// the Google Mobile Ads SDK.
export const metadata: Metadata = {
  title: "Knot Quest: Privacy Policy",
  robots: { index: false, follow: false },
};

const css = `
  body { font-family: -apple-system, Roboto, "Segoe UI", sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; color: #22243A; line-height: 1.6; background: #fff; }
  h1 { font-size: 28px; line-height: 1.25; } h2 { font-size: 20px; margin-top: 32px; }
  a { color: #4B3FD0; }
  table { border-collapse: collapse; width: 100%; font-size: 15px; }
  th, td { border: 1px solid #DCDDF2; padding: 8px 10px; text-align: left; vertical-align: top; }
  th { background: #F3F3FC; }
`;

const EMAIL = "hello@neevhr.com";

export default function KnotQuestPrivacyPage() {
  return (
    <>
      <style>{css}</style>
      <main>
        <h1>Knot Quest: Privacy Policy</h1>
        <p><em>Last updated: 25 Dec 2026</em></p>

        <p>
          This policy explains how the mobile game <strong>Knot Quest</strong> (&ldquo;the app&rdquo;, Android package{" "}
          <code>com.knotquest.app</code>), published by <strong>NeevHR Technologies LLP</strong>, Ahmedabad, Gujarat,
          India (&ldquo;we&rdquo;, &ldquo;us&rdquo;), handles information. You can play without an account, and we never
          ask for your name, email, phone number or other contact details.
        </p>

        <h2>Summary</h2>
        <table>
          <thead>
            <tr><th>Data</th><th>Who collects it</th><th>Why</th></tr>
          </thead>
          <tbody>
            <tr><td>Completed levels, stars, hints, Daily Challenge streak, and sound, vibration and reminder settings</td><td>Stays on your device only</td><td>To save your progress and settings</td></tr>
            <tr><td>Reminder notifications</td><td>Scheduled on your device only</td><td>To remind you about the Daily Challenge, if you allow notifications</td></tr>
            <tr><td>Advertising ID, device and ad interaction data, approximate location from IP address</td><td>Google AdMob</td><td>To show and measure ads and prevent fraud</td></tr>
          </tbody>
        </table>

        <h2>Information stored on your device</h2>
        <p>
          Your completed levels and stars, the number of hints you have, your Daily Challenge streak and the days you
          played it, and whether sound, vibration and reminders are on are saved only on your device. They are not sent
          to us. Uninstalling the app, clearing its data, or using &ldquo;Reset progress&rdquo; in Settings deletes your
          progress.
        </p>

        <h2>Notifications</h2>
        <p>
          The first time you open the app, it asks whether you want reminders. If you agree and allow notifications,
          the app schedules a few reminders on your device: one in the evening when a new Daily Challenge is ready, and
          occasional &ldquo;come back&rdquo; reminders if you have not played for some days. They are created and stored
          by your device; no server sends them and no information leaves your device to create them. You can turn
          them off at any time with &ldquo;Reminders&rdquo; in the app&rsquo;s Settings or in your device&rsquo;s
          notification settings.
        </p>

        <h2>Permissions</h2>
        <p>The app uses these Android permissions:</p>
        <ul>
          <li><strong>Internet and network state</strong>: to load ads.</li>
          <li><strong>Notifications</strong> (Android 13 and later asks you first): to show reminders.</li>
          <li><strong>Run at start-up</strong>: to restore scheduled reminders after your device restarts.</li>
          <li><strong>Vibration</strong>: for short vibrations during play, which you can turn off in Settings.</li>
          <li>
            <strong>Advertising ID, wake lock and foreground service</strong>: added by the Google Mobile Ads SDK so it
            can show ads and finish its background tasks.
          </li>
        </ul>
        <p>
          The app does not access your photos, camera, microphone, contacts, files or precise location.
        </p>

        <h2>Advertising (Google AdMob)</h2>
        <p>
          The app shows a banner ad under the game board, a full-screen ad after some finished levels, and optional
          &ldquo;rewarded&rdquo; ads that you can choose to watch to get a hint or 30 extra seconds. To show and measure
          ads, and to prevent fraud, Google may collect and process:
        </p>
        <ul>
          <li>device identifiers (in versions before 1.1.1, this can include your device&rsquo;s advertising ID)</li>
          <li>approximate location derived from your IP address</li>
          <li>information about ad interactions, app activity, and device and diagnostic data</li>
        </ul>
        <p>
          Because children may play, from version 1.1.1 the app marks every ad request as child-directed and asks only for
          ads rated &ldquo;G&rdquo; (suitable for general audiences). Ads requested this way are not personalised.
        </p>
        <p>
          In regions where consent is required (such as the EEA, the UK and Switzerland), the app asks for your consent
          before personalised ads are shown, and an &ldquo;Ad privacy options&rdquo; item appears in the app&rsquo;s
          Settings so you can change your choice at any time. Anywhere, you can reset or delete your advertising ID, or
          opt out of ad personalisation, in your device settings. Learn more:{" "}
          <a href="https://policies.google.com/technologies/partner-sites">How Google uses information from apps that use its services</a>.
        </p>

        <h2>No analytics, accounts or purchases</h2>
        <p>
          The app does not use analytics or crash-reporting services, has no sign-in or online accounts, and has no
          in-app purchases. There is no chat and no online play with other people.
        </p>

        <h2>How long data is kept</h2>
        <ul>
          <li>Data on your device is kept until you uninstall the app, clear its data or reset progress.</li>
          <li>Advertising data is kept by Google under Google&rsquo;s own retention rules (see Google&rsquo;s privacy policy).</li>
        </ul>

        <h2>Data sharing, transfers and security</h2>
        <p>
          We do not sell your information and do not share it with anyone other than Google AdMob as described above,
          which processes it for us and for its own stated purposes. Google may process this data on servers outside
          India. Data sent to Google is encrypted in transit and handled under{" "}
          <a href="https://policies.google.com/privacy">Google&rsquo;s privacy policy</a>.
        </p>

        <h2>Children</h2>
        <p>
          The app is a puzzle game for a general audience, which includes children aged 9 and over. It does not ask
          anyone for a name, email address, age or other contact details, and it has no accounts, chat or purchases. The
          only data sent from the device is what Google AdMob needs to show ads, as described above, and from version
          1.1.1 those ads are child-directed, not personalised and limited to a &ldquo;G&rdquo; rating.
        </p>
        <p>
          If you are a parent or guardian and have a question, or want us to help with data about your child, email us at{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>

        <h2>Your rights and choices</h2>
        <p>
          Depending on where you live, including under India&rsquo;s Digital Personal Data Protection Act 2023 and the EU
          and UK GDPR, you may have the right to access, correct or delete personal data about you, to withdraw consent,
          and to raise a complaint. You can:
        </p>
        <ul>
          <li>change your ad consent from &ldquo;Ad privacy options&rdquo; in the app&rsquo;s Settings, where shown;</li>
          <li>reset your advertising ID or opt out of ad personalisation in your device settings;</li>
          <li>turn reminders off in the app&rsquo;s Settings or your device&rsquo;s notification settings;</li>
          <li>delete your progress with &ldquo;Reset progress&rdquo;, by clearing the app&rsquo;s data, or by uninstalling it;</li>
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
