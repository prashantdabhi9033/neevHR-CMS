import type { Metadata } from "next";

// Privacy policy for the Holy Quran app (Android package com.kuranapp.quran_app, also built for iOS), used as its
// store privacy policy URL. Not linked from the NeevHR site (see the standalone layout). Facts checked against the
// app code on 10 Dec 2026: Google Mobile Ads (banner, occasional interstitial) with the UMP consent form and no
// in-app privacy options button; monthly "remove ads" subscription through Google Play / App Store billing;
// bookmarks, last read, reading settings, language and subscription status in shared preferences, downloaded
// translations in app storage; translations fetched from api.alquran.cloud and cdn.jsdelivr.net, recitation
// streamed from cdn.islamic.network; permissions INTERNET and ACCESS_NETWORK_STATE plus the advertising ID
// permissions added by the Google Mobile Ads SDK. No analytics, no accounts.
export const metadata: Metadata = {
  title: "Holy Quran: Privacy Policy",
  robots: { index: false, follow: false },
};

const css = `
  body { font-family: -apple-system, Roboto, "Segoe UI", sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; color: #1F2A24; line-height: 1.6; background: #fff; }
  h1 { font-size: 28px; line-height: 1.25; } h2 { font-size: 20px; margin-top: 32px; }
  a { color: #1F7A4D; }
  table { border-collapse: collapse; width: 100%; font-size: 15px; }
  th, td { border: 1px solid #D7E8DD; padding: 8px 10px; text-align: left; vertical-align: top; }
  th { background: #F0F8F3; }
`;

const EMAIL = "hello@neevhr.com";

export default function HolyQuranPrivacyPage() {
  return (
    <>
      <style>{css}</style>
      <main>
        <h1>Holy Quran: Privacy Policy</h1>
        <p><em>Last updated: 10 Dec 2026</em></p>

        <p>
          This policy explains how the <strong>Holy Quran</strong> app (&ldquo;the app&rdquo;, Android package{" "}
          <code>com.kuranapp.quran_app</code>, also available for iPhone), published by{" "}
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
            <tr><td>Bookmarks, last verse read, translation, reciter, font sizes, app language, downloaded translations</td><td>Stays on your device only</td><td>To remember your reading and settings</td></tr>
            <tr><td>Whether your &ldquo;remove ads&rdquo; subscription is active</td><td>Stored on your device; purchase handled by Google Play or the App Store</td><td>To hide ads for subscribers</td></tr>
            <tr><td>Advertising ID, device and ad interaction data, approximate location from IP address</td><td>Google AdMob (not for subscribers)</td><td>To show and measure ads and prevent fraud</td></tr>
            <tr><td>IP address and the verse or translation requested</td><td>Quran text and audio servers listed below</td><td>To download translations and stream recitation</td></tr>
          </tbody>
        </table>

        <h2>Information stored on your device</h2>
        <p>
          Your bookmarks, the last verse you read, your chosen translation and reciter, font sizes, app language,
          translations you download, and whether your subscription is active are saved only on your device. They are not
          sent to us. Uninstalling the app, or clearing its data in your device settings, deletes them.
        </p>

        <h2>Quran text, translations and recitation</h2>
        <p>
          The Arabic text and several translations are built into the app and work offline. When you download another
          translation or play a recitation, the app requests it from these free public services, which receive your IP
          address and the chapter, verse or translation requested, as any website does:
        </p>
        <ul>
          <li><code>api.alquran.cloud</code> and <code>cdn.jsdelivr.net</code> (translations)</li>
          <li><code>cdn.islamic.network</code> (verse-by-verse recitation audio)</li>
        </ul>
        <p>We do not send them any other information about you.</p>

        <h2>Permissions</h2>
        <p>
          The app uses internet and network-state access to download translations, stream recitation and load ads, and
          the advertising ID permissions that the Google Mobile Ads SDK needs. It does not access your photos, camera,
          microphone, contacts, files or location, and it does not send notifications.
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
          <li>Data on your device is kept until you uninstall the app or clear its data.</li>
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
          <li>delete your bookmarks, settings and downloads by clearing the app&rsquo;s data or uninstalling it;</li>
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
