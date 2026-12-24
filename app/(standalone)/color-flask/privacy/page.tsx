import type { Metadata } from "next";

// Privacy policy for the Color Flask: Sort Puzzle game (com.colorflex.app), used as its Google Play privacy policy
// URL. Not linked from the NeevHR site (see the standalone layout). Facts checked against the game code on
// 11 Dec 2026: Unity game with Google Mobile Ads (banner, interstitial, rewarded) and the UMP consent form, with a
// "Privacy" button in Settings where required; no notifications, no analytics or crash reporting (Unity engine
// analytics turned off), no accounts, no in-app purchases; level, coins, stars progress, unlocked themes, daily
// gift streak and sound, music and vibration settings in PlayerPrefs on the device; permissions INTERNET,
// ACCESS_NETWORK_STATE, VIBRATE, plus WAKE_LOCK, FOREGROUND_SERVICE and the advertising ID permissions added by the
// Google Mobile Ads SDK.
export const metadata: Metadata = {
  title: "Color Flask: Sort Puzzle: Privacy Policy",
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

export default function ColorFlaskPrivacyPage() {
  return (
    <>
      <style>{css}</style>
      <main>
        <h1>Color Flask: Sort Puzzle: Privacy Policy</h1>
        <p><em>Last updated: 24 Dec 2026</em></p>

        <p>
          This policy explains how the mobile game <strong>Color Flask: Sort Puzzle</strong> (&ldquo;the app&rdquo;,
          Android package <code>com.colorflex.app</code>), published by <strong>NeevHR Technologies LLP</strong>,
          Ahmedabad, Gujarat, India (&ldquo;we&rdquo;, &ldquo;us&rdquo;), handles information. You can play without an
          account, and we never ask for your name, email, phone number or other contact details.
        </p>

        <h2>Summary</h2>
        <table>
          <thead>
            <tr><th>Data</th><th>Who collects it</th><th>Why</th></tr>
          </thead>
          <tbody>
            <tr><td>Current level, coins, levels won, unlocked themes, daily gift streak, and sound, music and vibration settings</td><td>Stays on your device only</td><td>To save your progress and settings</td></tr>
            <tr><td>Advertising ID, device and ad interaction data, approximate location from IP address</td><td>Google AdMob</td><td>To show and measure ads and prevent fraud</td></tr>
          </tbody>
        </table>

        <h2>Information stored on your device</h2>
        <p>
          Your current level, your coins, how many levels you have won, the themes you have unlocked and chosen, your
          daily gift streak, whether you have seen the tutorial, and whether sound, music and vibration are on are saved
          only on your device. They are not sent to us. Uninstalling the app or clearing its data deletes your progress.
        </p>

        <h2>Permissions</h2>
        <p>The app uses these Android permissions:</p>
        <ul>
          <li><strong>Internet and network state</strong>: to load ads.</li>
          <li><strong>Vibration</strong>: for short vibrations during play, which you can turn off in Settings.</li>
          <li>
            <strong>Advertising ID, wake lock and foreground service</strong>: added by the Google Mobile Ads SDK so it
            can show ads and finish its background tasks.
          </li>
        </ul>
        <p>
          The app does not send notifications and does not access your photos, camera, microphone, contacts, files or
          precise location.
        </p>

        <h2>Advertising (Google AdMob)</h2>
        <p>
          The app shows a banner ad at the bottom of the screen, a full-screen ad between levels, and optional
          &ldquo;rewarded&rdquo; ads that you can choose to watch to double your coins after a level or from the daily
          gift, to get free coins, or to use an Undo, Hint or extra tube without spending coins. To show and measure
          ads, and to prevent fraud, Google may collect and process:
        </p>
        <ul>
          <li>device identifiers (in versions before 1.0.1, this can include your device&rsquo;s advertising ID)</li>
          <li>approximate location derived from your IP address</li>
          <li>information about ad interactions, app activity, and device and diagnostic data</li>
        </ul>
        <p>
          Because children may play, from version 1.0.1 the app marks every ad request as child-directed and asks only for
          ads rated &ldquo;G&rdquo; (suitable for general audiences). Ads requested this way are not personalised.
        </p>
        <p>
          In regions where consent is required (such as the EEA, the UK and Switzerland), the app asks for your consent
          before personalised ads are shown, and a &ldquo;Privacy&rdquo; button appears in the app&rsquo;s Settings so
          you can change your choice at any time. Anywhere, you can reset or delete your advertising ID, or opt out of ad
          personalisation, in your device settings. Learn more:{" "}
          <a href="https://policies.google.com/technologies/partner-sites">How Google uses information from apps that use its services</a>.
        </p>

        <h2>No analytics, accounts or purchases</h2>
        <p>
          The app does not use analytics or crash-reporting services, has no sign-in or online accounts, and has no
          in-app purchases. Coins are earned only by playing or by watching optional ads. There is no chat and no online
          play with other people.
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
          The app is a puzzle game for a general audience, which includes children aged 9 and over. It does not ask
          anyone for a name, email address, age or other contact details, and it has no accounts, chat or purchases. The
          only data sent from the device is what Google AdMob needs to show ads, as described above, and from version
          1.0.1 those ads are child-directed, not personalised and limited to a &ldquo;G&rdquo; rating.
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
          <li>change your ad consent from the &ldquo;Privacy&rdquo; button in the app&rsquo;s Settings, where shown;</li>
          <li>reset your advertising ID or opt out of ad personalisation in your device settings;</li>
          <li>delete your progress by clearing the app&rsquo;s data or by uninstalling it;</li>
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
