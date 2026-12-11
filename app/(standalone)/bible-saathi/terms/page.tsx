import type { Metadata } from "next";

// Terms of Service for the Bible Saathi app (Android package com.biblesaathi.app, also built for iOS), used as its
// store terms URL. Not linked from the NeevHR site (see the standalone layout). Facts checked against the app code
// on 11 Dec 2026: free with ads, optional monthly auto-renewing "remove ads" subscription sold through Google Play /
// App Store, no accounts; bundled Berean Standard Bible (public domain) and Indian Revised Version Hindi and
// Gujarati (CC BY-SA 4.0, Bridge Connectivity Solutions); other translations, recorded audio, commentaries, cross
// references (OpenBible.info) and the Berean interlinear from the Free Use Bible API (bible.helloao.org), each under
// its own licence; church calendar dates calculated in the app; prayers and topics as Bible references.
export const metadata: Metadata = {
  title: "Bible Saathi: Terms of Service",
  robots: { index: false, follow: false },
};

const css = `
  body { font-family: -apple-system, Roboto, "Segoe UI", sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; color: #1B2240; line-height: 1.6; background: #fff; }
  h1 { font-size: 28px; line-height: 1.25; } h2 { font-size: 20px; margin-top: 32px; }
  a { color: #2B3B78; }
`;

const EMAIL = "hello@neevhr.com";

export default function BibleSaathiTermsPage() {
  return (
    <>
      <style>{css}</style>
      <main>
        <h1>Bible Saathi: Terms of Service</h1>
        <p><em>Last updated: 11 Dec 2026</em></p>

        <p>
          These terms apply to the <strong>Bible Saathi</strong> app (&ldquo;the app&rdquo;), published by{" "}
          <strong>NeevHR Technologies LLP</strong>, Ahmedabad, Gujarat, India (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By
          downloading or using the app you agree to these terms. If you do not agree, please do not use the app.
        </p>

        <h2>1. The app</h2>
        <p>
          The app lets you read the Bible in many translations, listen to it, study it with commentaries, cross
          references and the original Hebrew and Greek words, follow reading plans, pray, and keep bookmarks, highlights
          and notes. You do not need an account. We may add, change or remove translations, audio, study tools and
          features at any time.
        </p>

        <h2>2. Who can use it</h2>
        <p>
          The app is meant for a general audience. If you are under the age of majority where you live, use the app, and
          buy a subscription, only with the permission of a parent or guardian.
        </p>

        <h2>3. Licence to use the app</h2>
        <p>
          We give you a personal, non-exclusive, non-transferable, revocable licence to download and use the app on
          devices you own or control, for your own non-commercial use. You may not:
        </p>
        <ul>
          <li>copy, modify, sell, rent or redistribute the app or any part of it;</li>
          <li>reverse engineer or decompile the app, except where the law allows it;</li>
          <li>interfere with the app&rsquo;s ads or subscription checks, or use the app to break any law.</li>
        </ul>

        <h2>4. Bible text, audio and study material</h2>
        <p>
          The Berean Standard Bible is in the public domain. The Indian Revised Version in Hindi, Gujarati and other
          Indian languages is &copy; Bridge Connectivity Solutions and is used under the Creative Commons
          Attribution-ShareAlike 4.0 licence. Other translations, the recorded Bible audio, the commentaries, the cross
          references (from OpenBible.info) and the Hebrew and Greek interlinear are provided through the Free Use Bible
          API at bible.helloao.org, each under the licence its publisher gives. They remain the work of their translators,
          narrators, authors and publishers; we display them and do not claim ownership of them.
        </p>
        <p>
          Translations and commentaries are provided to help you read and understand the Bible, and different
          translations may express a verse differently. Commentaries are the views of their authors, not ours. Church
          calendar dates are calculated in the app and may differ from the dates kept by your local church. We take care
          to show everything accurately; if you find an error, please tell us so we can correct it.
        </p>

        <h2>5. Your notes</h2>
        <p>
          Your notes, highlights, bookmarks and prayer journal stay on your device and belong to you. We cannot see or
          recover them, so use the app&rsquo;s &ldquo;Back up&rdquo; option if you want a copy.
        </p>

        <h2>6. Ads</h2>
        <p>
          The app is free because it shows ads from Google AdMob, unless you subscribe to remove them. We do not control
          the content of every ad shown, and we try to keep ads away from your reading. How ad data is handled is
          explained in our <a href="/bible-saathi/privacy">Privacy Policy</a>.
        </p>

        <h2>7. &ldquo;Remove ads&rdquo; subscription</h2>
        <ul>
          <li>The subscription removes ads while it is active. All reading, listening, study and prayer features are the same with or without it.</li>
          <li>It is sold and billed by Google Play or the Apple App Store, at the price shown in the app before you buy, which the store sets for your country.</li>
          <li>It renews automatically every month until you cancel. You can cancel at any time in Google Play (Payments &amp; subscriptions) or your Apple ID settings; ads return when the paid period ends.</li>
          <li>Refunds are handled by Google Play or Apple under their refund policies.</li>
        </ul>

        <h2>8. Content</h2>
        <p>
          The app&rsquo;s design, code, name and artwork belong to NeevHR Technologies LLP or its licensors. The Bible
          text, audio and study material are covered by section 4.
        </p>

        <h2>9. Privacy</h2>
        <p>
          Our <a href="/bible-saathi/privacy">Privacy Policy</a> explains what information the app and its service
          providers collect and how it is used. It forms part of these terms.
        </p>

        <h2>10. No warranty</h2>
        <p>
          The app is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. We work to keep it running well, but we
          do not promise that it, or the online Bible, audio and study services it uses, will always be available, free of
          errors, or compatible with every device. This does not affect any rights you have under consumer law that
          cannot be excluded.
        </p>

        <h2>11. Limitation of liability</h2>
        <p>
          To the extent the law allows, we are not liable for any indirect or consequential loss, or for loss of notes,
          highlights, bookmarks, progress or settings, arising from your use of the app. Nothing in these terms limits
          liability that cannot be limited by law, including your statutory rights as a consumer in your country.
        </p>

        <h2>12. Ending use</h2>
        <p>
          You can stop using the app at any time by uninstalling it; uninstalling does not cancel a subscription, so
          cancel it in the store as well. We may stop offering the app, or end your licence if you break these terms.
        </p>

        <h2>13. Changes to these terms</h2>
        <p>
          We may update these terms when the app changes. The latest version is always on this page, with the date it
          was last updated. If you keep using the app after a change, the updated terms apply.
        </p>

        <h2>14. Governing law</h2>
        <p>
          These terms are governed by the laws of India, and the courts at Ahmedabad, Gujarat have jurisdiction. If you
          live in the EU, the UK or another country whose consumer laws give you the right to bring a claim locally, you
          keep that right.
        </p>

        <h2>15. App stores</h2>
        <p>
          If you downloaded the app from Google Play or the Apple App Store, that store&rsquo;s own terms also apply.
          Google and Apple are not responsible for the app or its support. If you use the app on an Apple device,
          Apple&rsquo;s{" "}
          <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Licensed Application End User Licence Agreement</a>{" "}
          also applies, and these terms add to it.
        </p>

        <h2>16. Contact</h2>
        <p>
          NeevHR Technologies LLP, Ahmedabad, Gujarat, India.
          <br />
          Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </main>
    </>
  );
}
