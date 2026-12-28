import type { Metadata } from "next";

// Privacy policy for the Zigzum number path puzzle game (com.zigzum.app), used as its store privacy policy URL.
// Not linked from the NeevHR site (see the standalone layout). Facts checked against the game code and the built
// manifest on 28 Dec 2026: Google Mobile Ads (banner, interstitial, app open, rewarded) with the UMP consent form and
// an "Ad privacy options" item in Settings where required; no child-directed flag, so the app is 13+; one local
// daily reminder, off by default; no analytics, no accounts, no in-app purchases; progress and settings in
// SharedPreferences on the device; no "reset progress" button.
export const metadata: Metadata = {
  title: "Zigzum: Privacy Policy",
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

export default function ZigzumPrivacyPage() {
  return (
    <>
      <style>{css}</style>
      <main>
        <h1>Zigzum: Privacy Policy</h1>
        <p><em>Last updated: 28 Dec 2026</em></p>

        <p>
          This policy explains how the mobile game <strong>Zigzum</strong> (&ldquo;the app&rdquo;, app ID{" "}
          <code>com.zigzum.app</code>), published by <strong>NeevHR Technologies LLP</strong>, Ahmedabad, Gujarat,
          India (&ldquo;we&rdquo;, &ldquo;us&rdquo;), handles information. You can play without an account, and we never
          ask for your name, email, phone number or other contact details.
        </p>

        <h2>Summary</h2>
        <table>
          <thead>
            <tr><th>Data</th><th>Who collects it</th><th>Why</th></tr>
          </thead>
          <tbody>
            <tr><td>Completed levels, best times, stars, hints, daily puzzle results and streak, and theme, sound, vibration and reminder settings</td><td>Stays on your device only</td><td>To save your progress and settings</td></tr>
            <tr><td>Reminder notifications</td><td>Scheduled on your device only</td><td>To remind you about the daily puzzle, if you turn reminders on</td></tr>
            <tr><td>Advertising ID, device and ad interaction data, approximate location from IP address</td><td>Google AdMob</td><td>To show and measure ads and prevent fraud</td></tr>
          </tbody>
        </table>

        <h2>Information stored on your device</h2>
        <p>
          Your completed levels, best times and stars, the number of hints you have, your daily puzzle results and
          streak, and your theme, sound, vibration and reminder settings are saved only on your device. They are not
          sent to us. If your phone&rsquo;s own backup is on, Google or Apple may keep a copy of app data in your
          account. Uninstalling the app, or clearing its data in your device settings, deletes your progress from the
          device.
        </p>

        <h2>Notifications</h2>
        <p>
          The daily puzzle reminder is off until you turn it on. When you do, the app asks for permission to send
          notifications and schedules one reminder a day at the time you choose. Reminders are created and stored by
          your device; no server sends them and no information leaves your device to create them. You can turn them off
          at any time with &ldquo;Daily reminder&rdquo; in the app&rsquo;s Settings or in your device&rsquo;s
          notification settings.
        </p>

        <h2>Permissions</h2>
        <p>On Android, the app uses these permissions:</p>
        <ul>
          <li><strong>Internet and network state</strong>: to load ads.</li>
          <li><strong>Notifications</strong> (asked for only when you turn reminders on): to show the daily reminder.</li>
          <li><strong>Run at start-up</strong>: to restore the scheduled reminder after your device restarts.</li>
          <li><strong>Vibration</strong>: for notifications. Vibration during play can be turned off in Settings.</li>
          <li>
            <strong>Advertising ID and ad services, wake lock and foreground service</strong>: added by the Google Mobile Ads SDK so it
            can show ads and finish its background tasks.
          </li>
        </ul>
        <p>
          The app does not access your photos, camera, microphone, contacts, files or precise location.
        </p>

        <h2>Advertising (Google AdMob)</h2>
        <p>
          The app shows a banner ad at the bottom of the screen, a full-screen ad after some finished levels, an ad when
          you open or return to the app, and optional &ldquo;rewarded&rdquo; ads that you can choose to watch to get
          more hints. To show and measure ads, and to prevent fraud, Google may collect and process:
        </p>
        <ul>
          <li>your device&rsquo;s advertising ID and other device identifiers</li>
          <li>approximate location derived from your IP address</li>
          <li>information about ad interactions, app activity, and device and diagnostic data</li>
        </ul>
        <p>
          In regions where consent is required (such as the EEA, the UK and Switzerland), the app asks for your consent
          before it shows ads, and an &ldquo;Ad privacy options&rdquo; item appears in the app&rsquo;s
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
          <li>Data on your device is kept until you uninstall the app or clear its data.</li>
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
          The app is not directed at children under 13, and we do not knowingly collect personal information from them.
          If you are a parent or guardian and believe a child has used the app and data about them was collected, email
          us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and we will help.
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
          <li>turn the reminder off in the app&rsquo;s Settings or your device&rsquo;s notification settings;</li>
          <li>delete your progress by clearing the app&rsquo;s data or uninstalling it;</li>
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
