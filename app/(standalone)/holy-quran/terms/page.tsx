import type { Metadata } from "next";

// Terms of Service for the Holy Quran app (Android package com.kuranapp.quran_app, also built for iOS), used as
// its store terms URL. Not linked from the NeevHR site (see the standalone layout). Facts checked against the app
// code on 10 Dec 2026: free with ads, optional monthly auto-renewing "remove ads" subscription sold through Google
// Play / App Store, no accounts; Arabic text from Tanzil via api.alquran.cloud, translations by their translators,
// recitation streamed from cdn.islamic.network, Amiri Quran font under the SIL Open Font Licence.
export const metadata: Metadata = {
  title: "Holy Quran: Terms of Service",
  robots: { index: false, follow: false },
};

const css = `
  body { font-family: -apple-system, Roboto, "Segoe UI", sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; color: #1F2A24; line-height: 1.6; background: #fff; }
  h1 { font-size: 28px; line-height: 1.25; } h2 { font-size: 20px; margin-top: 32px; }
  a { color: #1F7A4D; }
`;

const EMAIL = "hello@neevhr.com";

export default function HolyQuranTermsPage() {
  return (
    <>
      <style>{css}</style>
      <main>
        <h1>Holy Quran: Terms of Service</h1>
        <p><em>Last updated: 10 Dec 2026</em></p>

        <p>
          These terms apply to the <strong>Holy Quran</strong> app (&ldquo;the app&rdquo;), published by{" "}
          <strong>NeevHR Technologies LLP</strong>, Ahmedabad, Gujarat, India (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By
          downloading or using the app you agree to these terms. If you do not agree, please do not use the app.
        </p>

        <h2>1. The app</h2>
        <p>
          The app lets you read the Quran in Arabic with translations, listen to verse-by-verse recitation, and keep
          bookmarks. You do not need an account. We may add, change or remove translations, reciters and features at any
          time.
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

        <h2>4. Quran text, translations and recitation</h2>
        <p>
          The Arabic text is the Uthmani script from the Tanzil project, provided through api.alquran.cloud.
          Translations are the work of their named translators and are provided for understanding; they are not the
          Quran itself, and different translators may express a verse differently. Recitations are by the named reciters
          and are streamed from cdn.islamic.network. These remain the work of their authors and providers; we display
          them and do not claim ownership of them. We take care to show them accurately, and if you find an error,
          please tell us so we can correct it. The Arabic font is Amiri Quran, used under the SIL Open Font Licence.
        </p>

        <h2>5. Ads</h2>
        <p>
          The app is free because it shows ads from Google AdMob, unless you subscribe to remove them. We do not control
          the content of every ad shown, and we try to keep ads away from your reading. How ad data is handled is
          explained in our <a href="/holy-quran/privacy">Privacy Policy</a>.
        </p>

        <h2>6. &ldquo;Remove ads&rdquo; subscription</h2>
        <ul>
          <li>The subscription removes ads while it is active. All reading and listening features are the same with or without it.</li>
          <li>It is sold and billed by Google Play or the Apple App Store, at the price shown in the app before you buy, which the store sets for your country.</li>
          <li>It renews automatically every month until you cancel. You can cancel at any time in Google Play (Payments &amp; subscriptions) or your Apple ID settings; ads return when the paid period ends.</li>
          <li>Refunds are handled by Google Play or Apple under their refund policies.</li>
        </ul>

        <h2>7. Content</h2>
        <p>
          The app&rsquo;s design, code, name and artwork belong to NeevHR Technologies LLP or its licensors. The Quran
          text, translations and recitations are covered by section 4.
        </p>

        <h2>8. Privacy</h2>
        <p>
          Our <a href="/holy-quran/privacy">Privacy Policy</a> explains what information the app and its service
          providers collect and how it is used. It forms part of these terms.
        </p>

        <h2>9. No warranty</h2>
        <p>
          The app is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. We work to keep it running well, but we
          do not promise that it, or the online translation and audio services it uses, will always be available, free of
          errors, or compatible with every device. This does not affect any rights you have under consumer law that
          cannot be excluded.
        </p>

        <h2>10. Limitation of liability</h2>
        <p>
          To the extent the law allows, we are not liable for any indirect or consequential loss, or for loss of
          bookmarks or settings, arising from your use of the app. Nothing in these terms limits liability that cannot
          be limited by law, including your statutory rights as a consumer in your country.
        </p>

        <h2>11. Ending use</h2>
        <p>
          You can stop using the app at any time by uninstalling it; uninstalling does not cancel a subscription, so
          cancel it in the store as well. We may stop offering the app, or end your licence if you break these terms.
        </p>

        <h2>12. Changes to these terms</h2>
        <p>
          We may update these terms when the app changes. The latest version is always on this page, with the date it
          was last updated. If you keep using the app after a change, the updated terms apply.
        </p>

        <h2>13. Governing law</h2>
        <p>
          These terms are governed by the laws of India, and the courts at Ahmedabad, Gujarat have jurisdiction. If you
          live in the EU, the UK or another country whose consumer laws give you the right to bring a claim locally, you
          keep that right.
        </p>

        <h2>14. App stores</h2>
        <p>
          If you downloaded the app from Google Play or the Apple App Store, that store&rsquo;s own terms also apply.
          Google and Apple are not responsible for the app or its support.
        </p>

        <h2>15. Contact</h2>
        <p>
          NeevHR Technologies LLP, Ahmedabad, Gujarat, India.
          <br />
          Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </main>
    </>
  );
}
