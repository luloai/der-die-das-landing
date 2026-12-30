import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Privacy Policy - Artikel: Der, Die, Das",
  description:
    "Privacy Policy for Artikel: Der, Die, Das. Learn how we handle your data.",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-cream/90 backdrop-blur-xl border-b border-sage-100/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image
              src="/images/logo.svg"
              alt="Artikel logo"
              width={36}
              height={36}
              className="w-9 h-9 rounded-xl transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-extrabold text-navy-900 text-lg tracking-tight">
              Artikel
            </span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mb-3">
          Privacy Policy for Artikel: Der, Die, Das
        </h1>
        <p className="text-navy-900/50 text-sm mb-12">
          Last updated: 30.12.2026
        </p>

        <section className="mb-10">
          <p className="text-navy-900/80 leading-relaxed mb-4">
            Thank you for using <strong>Artikel: Der, Die, Das</strong>. This policy covers the iOS and Android versions of the app. This policy explains what information we collect, how we use it, and your rights regarding your data.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">1. Information We Collect</h2>
          <p className="text-navy-900/80 leading-relaxed mb-4">
            The app is designed to help you learn German articles in a simple and structured way. To provide this experience, <strong>we do not require you to create an account</strong> and we do not collect personal information such as your name, email address, or phone number.
          </p>
          <p className="text-navy-900/80 leading-relaxed mb-4">
            However, the services we use for ads, purchases and text recognition may collect the following information:
          </p>
          <ul className="list-disc list-inside mb-4 text-navy-900/80 leading-relaxed space-y-1 ml-4">
            <li><strong>Device identifiers</strong>: such as an app installation ID or, where available, an advertising ID.</li>
            <li><strong>Approximate location</strong>: estimated from your IP address.</li>
            <li><strong>Usage and advertising data</strong>: such as app launches, and the ads you see or tap.</li>
            <li><strong>Crash, performance and diagnostic data</strong></li>
            <li><strong>Purchase history</strong>: whether you have a Pro subscription.</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">2. How We Use Information</h2>
          <p className="text-navy-900/80 leading-relaxed mb-4">
            This information is used to:
          </p>
          <ul className="list-disc list-inside mb-4 text-navy-900/80 leading-relaxed space-y-1 ml-4">
            <li>Show ads in the free version, and measure how they perform</li>
            <li>Prevent fraud, and find and fix technical issues</li>
            <li>Unlock Pro and restore your purchases</li>
          </ul>
          <p className="text-navy-900/80 leading-relaxed mb-4">
            The free version shows ads from Google AdMob. To do this, Google and its advertising partners receive the device, location, usage and diagnostic data listed above, and may use it to personalize ads where you allow it. Pro has no ads.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">3. Third-Party Services</h2>
          <p className="text-navy-900/80 leading-relaxed mb-4">
            The app uses these services:
          </p>
          <ul className="list-disc list-inside mb-4 text-navy-900/80 leading-relaxed space-y-1 ml-4">
            <li><strong>Google AdMob</strong>: ads, measurement and fraud prevention. On Android, Google’s User Messaging Platform manages ad consent where required. See <a href="https://policies.google.com/technologies/partner-sites" className="underline" target="_blank" rel="noopener noreferrer">how Google uses data from apps</a> and the <a href="https://policies.google.com/privacy" className="underline" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</li>
            <li><strong>Google Play</strong> (Android): processes payments and manages subscriptions under the Google Privacy Policy linked above.</li>
            <li><strong>Google ML Kit</strong> (Android): scans documents and recognizes text on your device. Google receives installation identifiers and usage and performance metrics, not the images or recognized text, through these APIs. See the <a href="https://developers.google.com/ml-kit/terms" className="underline" target="_blank" rel="noopener noreferrer">ML Kit Terms</a>.</li>
            <li><strong>RevenueCat</strong>: uses an app user ID and purchase records to verify subscriptions and restore Pro access. See the <a href="https://www.revenuecat.com/privacy" className="underline" target="_blank" rel="noopener noreferrer">RevenueCat Privacy Policy</a>.</li>
            <li><strong>Apple</strong> (iOS): payments, and app statistics if you share them with developers in your device settings. See the <a href="https://www.apple.com/legal/privacy/" className="underline" target="_blank" rel="noopener noreferrer">Apple Privacy Policy</a>.</li>
          </ul>
          <p className="text-navy-900/80 leading-relaxed mb-4">
            These services handle data as described in their own privacy policies.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">4. Data Storage &amp; Security</h2>
          <p className="text-navy-900/80 leading-relaxed mb-4">
            Your favorites, lists, added words and learning progress are stored on your device. Text and photos you import are read on your device and are not sent to us. The data used for ads and purchases is handled by the services in section 3.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">5. Data Retention</h2>
          <ul className="list-disc list-inside mb-4 text-navy-900/80 leading-relaxed space-y-1 ml-4">
            <li>We do not keep your favorites, lists or learning progress on our servers.</li>
            <li>Uninstalling the app removes its local data. Depending on your Android settings, device backups may retain and restore app data. You can manage backups in your device settings.</li>
            <li>Google, RevenueCat and Apple keep the data they receive for as long as their own policies say.</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">6. International Users</h2>
          <p className="text-navy-900/80 leading-relaxed mb-4">
            Google, RevenueCat and Apple may process data outside your country, including in the United States. Where the law requires it, such as in the European Economic Area, the UK and Switzerland, the app asks for your consent before showing ads.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">7. Children&apos;s Privacy</h2>
          <p className="text-navy-900/80 leading-relaxed mb-4">
            This app is suitable for learners of all ages. We do not knowingly collect personal information from children under the age of 13. If you believe your child has provided personal information, please contact us and we will delete it.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">8. Your Rights</h2>
          <p className="text-navy-900/80 leading-relaxed mb-4">
            Depending on your location, you may have the right to:
          </p>
          <ul className="list-disc list-inside mb-4 text-navy-900/80 leading-relaxed space-y-1 ml-4">
            <li>Access the data collected about you</li>
            <li>Request correction or deletion of your data</li>
            <li>Change your ad consent in the app, in Settings where this option is available</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">9. Changes to This Policy</h2>
          <p className="text-navy-900/80 leading-relaxed mb-4">
            We may update this Privacy Policy from time to time. Any changes will be posted within the app or on our official website. Please review this policy periodically for updates.
          </p>
        </section>

        {/* Section 10 */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">
            10. Contact Us
          </h2>
          <p className="text-navy-900/80 leading-relaxed mb-3">
            If you have questions or concerns about this Privacy Policy, contact
            us at:
          </p>
          <p className="text-navy-900/80 leading-relaxed">
            <strong>Email:</strong>{" "}
            <a
              href="mailto:saradrada@luloai.com"
              className="text-sage-600 hover:text-sage-700 underline underline-offset-2"
            >
              saradrada@luloai.com
            </a>
            ,{" "}
            <a
              href="mailto:yesidlopez@luloai.com"
              className="text-sage-600 hover:text-sage-700 underline underline-offset-2"
            >
              yesidlopez@luloai.com
            </a>
          </p>
          <p className="text-navy-900/80 leading-relaxed">
            <strong>Developers:</strong> Sara Ortiz Drada, Yesid L&oacute;pez
          </p>
        </section>
      </main>

      {/* Minimal footer */}
      <footer className="border-t border-sage-100/80 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-navy-900/40">
            &copy; {new Date().getFullYear()} Lulo. All rights reserved.
          </p>
          <Link
            href="/"
            className="text-sm text-sage-600 hover:text-sage-700 font-medium transition-colors"
          >
            &larr; Back to home
          </Link>
        </div>
      </footer>
    </div>
  );
}
