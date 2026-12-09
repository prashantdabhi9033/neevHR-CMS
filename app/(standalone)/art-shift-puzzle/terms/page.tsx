import type { Metadata } from "next";

// Terms of Service for the Art Shift Puzzle game (app.artshiftpuzzle.com), used as its Google Play terms URL.
// Not linked from the NeevHR site (see the standalone layout). Facts checked against the game code on
// 09 Dec 2026: free to play, no in-app purchases, no accounts, ads from Google AdMob (including rewarded ads
// that give coins or hints), progress stored only on the device, puzzle photos from Unsplash.
export const metadata: Metadata = {
  title: "Art Shift Puzzle: Terms of Service",
  robots: { index: false, follow: false },
};

const css = `
  body { font-family: -apple-system, Roboto, "Segoe UI", sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; color: #3B2F2A; line-height: 1.6; background: #fff; }
  h1 { font-size: 28px; line-height: 1.25; } h2 { font-size: 20px; margin-top: 32px; }
  a { color: #C8701E; }
`;

const EMAIL = "hello@neevhr.com";

export default function ArtShiftPuzzleTermsPage() {
  return (
    <>
      <style>{css}</style>
      <main>
        <h1>Art Shift Puzzle: Terms of Service</h1>
        <p><em>Last updated: 09 Dec 2026</em></p>

        <p>
          These terms apply to the mobile game <strong>Art Shift Puzzle: Photo Swap</strong> (&ldquo;the app&rdquo;),
          published by <strong>NeevHR Technologies LLP</strong>, Ahmedabad, Gujarat, India (&ldquo;we&rdquo;, &ldquo;us&rdquo;).
          By downloading or using the app you agree to these terms. If you do not agree, please do not use the app.
        </p>

        <h2>1. The app</h2>
        <p>
          Art Shift Puzzle is a free photo puzzle game. You do not need an account to play. We may add, change or remove
          levels, photos and features at any time.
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
          <li>extract the puzzle photos or other content from the app for use elsewhere;</li>
          <li>interfere with the app&rsquo;s ads, cheat with tools that modify the app, or use it to break any law.</li>
        </ul>

        <h2>4. Coins, hints and rewards</h2>
        <p>
          Coins, hints, stars and streaks in the app are game items with no real-world value. They cannot be bought,
          sold, exchanged for money or transferred. They are stored only on your device, so uninstalling the app or
          clearing its data removes them, and we cannot restore them.
        </p>

        <h2>5. Ads</h2>
        <p>
          The app is free because it shows ads from Google AdMob. Some ads are optional &ldquo;rewarded&rdquo; ads that
          give you coins or hints when you watch them to the end. We do not control the content of every ad shown. How
          ad data is handled is explained in our{" "}
          <a href="/art-shift-puzzle/privacy">Privacy Policy</a>.
        </p>

        <h2>6. Photos and content</h2>
        <p>
          The puzzle photos come from photographers on Unsplash, used under the{" "}
          <a href="https://unsplash.com/license">Unsplash License</a> and credited in the game. The app&rsquo;s design,
          code, name and other content belong to NeevHR Technologies LLP or its licensors.
        </p>

        <h2>7. Privacy</h2>
        <p>
          Our <a href="/art-shift-puzzle/privacy">Privacy Policy</a> explains what information the app and its
          service providers collect and how it is used. It forms part of these terms.
        </p>

        <h2>8. No warranty</h2>
        <p>
          The app is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. We work to keep it running well, but
          we do not promise that it will always be available, free of errors, or compatible with every device. This
          does not affect any rights you have under consumer law that cannot be excluded.
        </p>

        <h2>9. Limitation of liability</h2>
        <p>
          To the extent the law allows, we are not liable for any indirect or consequential loss, or for loss of game
          progress or data, arising from your use of the app. Nothing in these terms limits liability that cannot be
          limited by law, including your statutory rights as a consumer in your country.
        </p>

        <h2>10. Ending use</h2>
        <p>
          You can stop using the app at any time by uninstalling it. We may stop offering the app, or end your licence
          if you break these terms.
        </p>

        <h2>11. Changes to these terms</h2>
        <p>
          We may update these terms when the app changes. The latest version is always on this page, with the date it
          was last updated. If you keep using the app after a change, the updated terms apply.
        </p>

        <h2>12. Governing law</h2>
        <p>
          These terms are governed by the laws of India, and the courts at Ahmedabad, Gujarat have jurisdiction. If you
          live in the EU, the UK or another country whose consumer laws give you the right to bring a claim locally,
          you keep that right.
        </p>

        <h2>13. Google Play</h2>
        <p>
          If you downloaded the app from Google Play, Google Play&rsquo;s own terms also apply. Google is not
          responsible for the app or its support.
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
