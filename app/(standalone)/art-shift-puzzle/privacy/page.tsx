import type { Metadata } from "next";

// Privacy policy for the Art Shift Puzzle game (app.artshiftpuzzle.com), used as its Google Play privacy policy
// URL. Not linked from the NeevHR site (see the standalone layout). Facts checked against the game code on
// 09 Dec 2026: Google Mobile Ads with the UMP consent form, Firebase Analytics game events, progress in
// shared_preferences on the device, INTERNET plus notification permissions for local play reminders.
export const metadata: Metadata = {
  title: "Art Shift Puzzle: Privacy Policy",
  robots: { index: false, follow: false },
};

const css = `
  body { font-family: -apple-system, Roboto, "Segoe UI", sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; color: #3B2F2A; line-height: 1.6; background: #fff; }
  h1 { font-size: 28px; line-height: 1.25; } h2 { font-size: 20px; margin-top: 32px; }
  a { color: #C8701E; }
  table { border-collapse: collapse; width: 100%; font-size: 15px; }
  th, td { border: 1px solid #E5DDD5; padding: 8px 10px; text-align: left; vertical-align: top; }
  th { background: #FBF6F1; }
`;

const EMAIL = "hello@neevhr.com";

export default function ArtShiftPuzzlePrivacyPage() {
  return (
    <>
      <style>{css}</style>
      <main>
        <h1>Art Shift Puzzle: Privacy Policy</h1>
        <p><em>Last updated: 09 Dec 2026</em></p>

        <p>
          This policy explains how the mobile game <strong>Art Shift Puzzle: Photo Swap</strong> (&ldquo;the app&rdquo;),
          published by <strong>NeevHR Technologies LLP</strong>, Ahmedabad, Gujarat, India (&ldquo;we&rdquo;, &ldquo;us&rdquo;),
          handles information. The app has no accounts, and we never ask for your name, email, phone number or any other
          personal details.
        </p>

        <h2>Summary</h2>
        <table>
          <thead>
            <tr><th>Data</th><th>Who collects it</th><th>Why</th></tr>
          </thead>
          <tbody>
            <tr><td>Game progress and settings</td><td>Stays on your device only</td><td>To save your levels, stars, coins, hints and settings</td></tr>
            <tr><td>Advertising ID, device and ad interaction data, approximate location from IP address</td><td>Google AdMob</td><td>To show and measure ads and prevent fraud</td></tr>
            <tr><td>App instance ID, device information, game events</td><td>Google Analytics for Firebase</td><td>To understand how the game is played and improve it</td></tr>
          </tbody>
        </table>

        <h2>Information stored on your device</h2>
        <p>
          Your game progress (completed levels, stars, coins, hints, daily puzzle streak and settings) is saved only on
          your device. It is not sent to us. Uninstalling the app, or clearing its data in your device settings, deletes it.
        </p>

        <h2>Permissions</h2>
        <p>
          The app uses internet access to load ads and send analytics. If you allow notifications, it can show
          occasional play reminders; these are scheduled on your device, contain no personal data, and can be turned
          off in the app&rsquo;s settings or your device settings. It does not access your photos, camera, microphone,
          contacts, files or precise location.
        </p>

        <h2>Advertising (Google AdMob)</h2>
        <p>The app shows ads from Google AdMob. To show and measure ads, and to prevent fraud, Google may collect and process:</p>
        <ul>
          <li>your device&rsquo;s advertising ID and other device identifiers</li>
          <li>approximate location derived from your IP address</li>
          <li>information about ad interactions, app activity, and device and diagnostic data</li>
        </ul>
        <p>
          In regions where consent is required (such as the EEA, the UK and Switzerland), the app asks for your consent
          before personalised ads are shown. In those regions a &ldquo;Privacy options&rdquo; item appears in the
          app&rsquo;s settings so you can change your choice at any time. Anywhere, you can reset or delete your
          advertising ID, or opt out of ad personalisation, in your device settings. Learn more:{" "}
          <a href="https://policies.google.com/technologies/partner-sites">How Google uses information from apps that use its services</a>.
        </p>

        <h2>Analytics (Google Analytics for Firebase)</h2>
        <p>
          We use Google Analytics for Firebase to understand how the game is played: puzzles started, completed or
          quit, hints and reshuffles used, ads shown and rewards earned. This uses an app instance ID and device
          information. It does not include your name or contact details, and we do not use it to identify you.
          Learn more: <a href="https://firebase.google.com/support/privacy">Firebase privacy information</a>.
        </p>

        <h2>Photos</h2>
        <p>
          The puzzle photos are bundled with the app and come from Unsplash photographers under the Unsplash License,
          credited in the game.
        </p>

        <h2>How long data is kept</h2>
        <ul>
          <li>Data on your device is kept until you uninstall the app or clear its data.</li>
          <li>Analytics data is kept by Google for the retention period set in our Firebase project, and then deleted automatically.</li>
          <li>Advertising data is kept by Google under Google&rsquo;s own retention rules (see Google&rsquo;s privacy policy).</li>
        </ul>

        <h2>Data sharing, transfers and security</h2>
        <p>
          We do not sell your information and do not share it with anyone other than the Google services named above,
          which process it for us and for their own stated purposes. Google may process this data on servers outside
          India. Data sent to Google is encrypted in transit and handled under{" "}
          <a href="https://policies.google.com/privacy">Google&rsquo;s privacy policy</a>.
        </p>

        <h2>Children</h2>
        <p>
          The app is not directed at children under 13, and we do not knowingly collect personal information from them.
          If you believe a child has used the app and data about them was collected, contact us and we will help delete it.
        </p>

        <h2>Your rights and choices</h2>
        <p>
          Depending on where you live, including under India&rsquo;s Digital Personal Data Protection Act 2023 and the EU
          and UK GDPR, you may have the right to access, correct or delete personal data about you, to withdraw consent,
          and to raise a complaint. You can:
        </p>
        <ul>
          <li>change your ad consent from &ldquo;Privacy options&rdquo; in the app&rsquo;s settings, where shown;</li>
          <li>reset your advertising ID or opt out of ad personalisation in your device settings;</li>
          <li>delete your game progress by uninstalling the app or clearing its data;</li>
          <li>email us to ask about, or request deletion of, analytics data linked to your device.</li>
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
