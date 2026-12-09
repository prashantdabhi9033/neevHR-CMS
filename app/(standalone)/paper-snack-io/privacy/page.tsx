import type { Metadata } from "next";

// Privacy policy for the Paper Snack.io game (com.papersneakio.app), used as its Google Play privacy policy URL.
// Not linked from the NeevHR site (see the standalone layout). Facts checked against the game code on
// 09 Dec 2026: Google Mobile Ads with the UMP consent form, Google Analytics for Firebase game events, optional
// Google Play Games sign-in (name, leaderboards, achievements), best score / name / sound setting in the
// WebView's local storage on the device, permissions INTERNET, ACCESS_NETWORK_STATE and VIBRATE.
export const metadata: Metadata = {
  title: "Paper Snack.io: Privacy Policy",
  robots: { index: false, follow: false },
};

const css = `
  body { font-family: -apple-system, Roboto, "Segoe UI", sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; color: #2B2420; line-height: 1.6; background: #fff; }
  h1 { font-size: 28px; line-height: 1.25; } h2 { font-size: 20px; margin-top: 32px; }
  a { color: #D0342C; }
  table { border-collapse: collapse; width: 100%; font-size: 15px; }
  th, td { border: 1px solid #E7DCC3; padding: 8px 10px; text-align: left; vertical-align: top; }
  th { background: #FFF7E6; }
`;

const EMAIL = "hello@neevhr.com";

export default function PaperSnackPrivacyPage() {
  return (
    <>
      <style>{css}</style>
      <main>
        <h1>Paper Snack.io: Privacy Policy</h1>
        <p><em>Last updated: 09 Dec 2026</em></p>

        <p>
          This policy explains how the mobile game <strong>Paper Snack.io: Food Land Grab</strong> (&ldquo;the app&rdquo;,
          Android package <code>com.papersneakio.app</code>), published by <strong>NeevHR Technologies LLP</strong>,
          Ahmedabad, Gujarat, India (&ldquo;we&rdquo;, &ldquo;us&rdquo;), handles information. You can play without an
          account, and we never ask for your email, phone number or other contact details.
        </p>

        <h2>Summary</h2>
        <table>
          <thead>
            <tr><th>Data</th><th>Who collects it</th><th>Why</th></tr>
          </thead>
          <tbody>
            <tr><td>Best score, the player name you type, sound setting</td><td>Stays on your device only</td><td>To remember your best score and settings</td></tr>
            <tr><td>Advertising ID, device and ad interaction data, approximate location from IP address</td><td>Google AdMob</td><td>To show and measure ads and prevent fraud</td></tr>
            <tr><td>App instance ID, device information, game events</td><td>Google Analytics for Firebase</td><td>To understand how the game is played and improve it</td></tr>
            <tr><td>Play Games display name, player ID, scores and achievements (only if you sign in)</td><td>Google Play Games Services</td><td>To fill in your name and show leaderboards and achievements</td></tr>
          </tbody>
        </table>

        <h2>Information stored on your device</h2>
        <p>
          Your best score, the name you type (or your Play Games name) and whether sound is muted are saved only on your
          device. They are not sent to us. Uninstalling the app, or clearing its data in your device settings, deletes them.
        </p>

        <h2>Permissions</h2>
        <p>
          The app uses internet access to load ads, send analytics and talk to Google Play Games, and the vibration
          permission for short game vibrations. It does not access your photos, camera, microphone, contacts, files or
          precise location, and it does not send notifications.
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
          before personalised ads are shown, and a &ldquo;Privacy options&rdquo; link appears on the app&rsquo;s start
          screen so you can change your choice at any time. Anywhere, you can reset or delete your advertising ID, or opt
          out of ad personalisation, in your device settings. Learn more:{" "}
          <a href="https://policies.google.com/technologies/partner-sites">How Google uses information from apps that use its services</a>.
        </p>

        <h2>Analytics (Google Analytics for Firebase)</h2>
        <p>
          We use Google Analytics for Firebase to understand how the game is played: games started and ended, area
          captured, knock-outs, the food character chosen, sound on or off, sign-ins, and ads shown or watched. This uses
          an app instance ID and device information. It does not include your contact details, and we do not use it to
          identify you. Learn more: <a href="https://firebase.google.com/support/privacy">Firebase privacy information</a>.
        </p>

        <h2>Google Play Games (optional)</h2>
        <p>
          If you are signed in to Google Play Games, the app reads your Play Games display name to fill in your player
          name, and sends your scores and achievements to Google to show leaderboards and achievements. Other Play Games
          players may see your name and scores on leaderboards, depending on your Play Games settings. Signing in is
          optional; the game works fully without it. You can manage or delete your Play Games profile in the Google Play
          Games app or your Google Account. Learn more:{" "}
          <a href="https://policies.google.com/privacy">Google&rsquo;s privacy policy</a>.
        </p>

        <h2>Other players</h2>
        <p>
          The other players in a game are computer-controlled. There is no chat, and nothing you do in a game is shared
          with other people, apart from Play Games leaderboards described above.
        </p>

        <h2>How long data is kept</h2>
        <ul>
          <li>Data on your device is kept until you uninstall the app or clear its data.</li>
          <li>Analytics data is kept by Google for the retention period set in our Firebase project, and then deleted automatically.</li>
          <li>Advertising and Play Games data is kept by Google under Google&rsquo;s own retention rules (see Google&rsquo;s privacy policy).</li>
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
          <li>change your ad consent from &ldquo;Privacy options&rdquo; on the app&rsquo;s start screen, where shown;</li>
          <li>reset your advertising ID or opt out of ad personalisation in your device settings;</li>
          <li>delete your best score and settings by uninstalling the app or clearing its data;</li>
          <li>sign out of, or delete, your Play Games profile in the Google Play Games app;</li>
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
