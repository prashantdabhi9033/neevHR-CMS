import type { Metadata } from "next";

// Terms of Service for the Cubix Pop block puzzle game (com.popgrid.app), used as its Google Play terms URL.
// Not linked from the NeevHR site (see the standalone layout). Facts checked against the game code on
// 10 Dec 2026: free to play, no in-app purchases, no accounts, single player and offline play, ads from Google
// AdMob (including an optional rewarded ad that revives a game once), game and best score stored only on the device.
export const metadata: Metadata = {
  title: "Cubix Pop: Terms of Service",
  robots: { index: false, follow: false },
};

const css = `
  body { font-family: -apple-system, Roboto, "Segoe UI", sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; color: #1D1B2C; line-height: 1.6; background: #fff; }
  h1 { font-size: 28px; line-height: 1.25; } h2 { font-size: 20px; margin-top: 32px; }
  a { color: #3B5BDB; }
`;

const EMAIL = "hello@neevhr.com";

export default function CubixPopTermsPage() {
  return (
    <>
      <style>{css}</style>
      <main>
        <h1>Cubix Pop: Terms of Service</h1>
        <p><em>Last updated: 10 Dec 2026</em></p>

        <p>
          These terms apply to the mobile game <strong>Cubix Pop: Block Puzzle</strong> (&ldquo;the app&rdquo;),
          published by <strong>NeevHR Technologies LLP</strong>, Ahmedabad, Gujarat, India (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;). By downloading or using the app you agree to these terms. If you do not agree, please do not
          use the app.
        </p>

        <h2>1. The app</h2>
        <p>
          Cubix Pop is a free single-player block puzzle game that can be played offline. You do not need an account to
          play, and there is no chat or online play with other people. We may add, change or remove features and game
          rules at any time.
        </p>

        <h2>2. Who can use it</h2>
        <p>
          The app is meant for a general audience and is not directed at children under 13. If you are under the age of
          majority where you live, use the app with the permission of a parent or guardian.
        </p>

        <h2>3. Licence to use the app</h2>
        <p>
          We give you a personal, non-exclusive, non-transferable, revocable licence to download and use the app on
          devices you own or control, for your own non-commercial entertainment. You may not:
        </p>
        <ul>
          <li>copy, modify, sell, rent or redistribute the app or any part of it;</li>
          <li>reverse engineer or decompile the app, except where the law allows it;</li>
          <li>extract the app&rsquo;s artwork, sounds, music or other content for use elsewhere;</li>
          <li>interfere with the app&rsquo;s ads or use the app to break any law.</li>
        </ul>

        <h2>4. Scores and saved games</h2>
        <p>
          Scores and other game results have no real-world value and cannot be bought, sold or exchanged for money. Your
          best score and game in progress are stored only on your device, so uninstalling the app or clearing its data
          removes them, and we cannot restore them.
        </p>

        <h2>5. Ads</h2>
        <p>
          The app is free because it shows ads from Google AdMob. One ad is optional: when no block fits, you can choose
          to watch a &ldquo;rewarded&rdquo; ad to revive the game once. A revive is given only when the ad is watched to
          the end, and depends on an ad being available. We do not control the content of every ad shown. How ad data is
          handled is explained in our <a href="/cubix-pop/privacy">Privacy Policy</a>.
        </p>

        <h2>6. Content</h2>
        <p>
          The app&rsquo;s design, code, name, artwork, sounds and other content belong to NeevHR Technologies LLP or its
          licensors.
        </p>

        <h2>7. Privacy</h2>
        <p>
          Our <a href="/cubix-pop/privacy">Privacy Policy</a> explains what information the app and its service
          providers collect and how it is used. It forms part of these terms.
        </p>

        <h2>8. No warranty</h2>
        <p>
          The app is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. We work to keep it running well, but we
          do not promise that it will always be available, free of errors, or compatible with every device. This does
          not affect any rights you have under consumer law that cannot be excluded.
        </p>

        <h2>9. Limitation of liability</h2>
        <p>
          To the extent the law allows, we are not liable for any indirect or consequential loss, or for loss of scores,
          saved games or data, arising from your use of the app. Nothing in these terms limits liability that cannot be
          limited by law, including your statutory rights as a consumer in your country.
        </p>

        <h2>10. Ending use</h2>
        <p>
          You can stop using the app at any time by uninstalling it. We may stop offering the app, or end your licence if
          you break these terms.
        </p>

        <h2>11. Changes to these terms</h2>
        <p>
          We may update these terms when the app changes. The latest version is always on this page, with the date it
          was last updated. If you keep using the app after a change, the updated terms apply.
        </p>

        <h2>12. Governing law</h2>
        <p>
          These terms are governed by the laws of India, and the courts at Ahmedabad, Gujarat have jurisdiction. If you
          live in the EU, the UK or another country whose consumer laws give you the right to bring a claim locally, you
          keep that right.
        </p>

        <h2>13. Google Play</h2>
        <p>
          If you downloaded the app from Google Play, Google Play&rsquo;s own terms also apply. Google is not responsible
          for the app or its support.
        </p>

        <h2>14. Contact</h2>
        <p>
          NeevHR Technologies LLP, Ahmedabad, Gujarat, India.
          <br />
          Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </main>
    </>
  );
}
