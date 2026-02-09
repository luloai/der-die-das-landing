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
          Last updated: 26.09.2025
        </p>

        <p className="text-navy-900/80 leading-relaxed mb-10">
          Thank you for using <strong>Artikel: Der, Die, Das</strong>. Your
          privacy is very important to us. This policy explains what information
          we collect, how we use it, and your rights regarding your data.
        </p>

        {/* Section 1 */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">
            1. Information We Collect
          </h2>
          <p className="text-navy-900/80 leading-relaxed mb-4">
            The app is designed to help you learn German articles in a simple and
            structured way. To provide this experience,{" "}
            <strong>we do not require you to create an account</strong> and we do
            not collect personal information such as your name, email address, or
            phone number.
          </p>
          <p className="text-navy-900/80 leading-relaxed mb-3">
            However, we may collect the following non-personal information:
          </p>
          <ul className="list-disc list-inside text-navy-900/80 leading-relaxed space-y-2 ml-2">
            <li>
              <strong>App usage data</strong>: such as number of sessions, time
              spent in the app, or features used (e.g. categories, favorites,
              search).
            </li>
            <li>
              <strong>Device information</strong>: such as device type, operating
              system version, and language settings.
            </li>
            <li>
              <strong>Crash and performance data</strong>: to help us improve
              stability and performance.
            </li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">
            2. How We Use Information
          </h2>
          <p className="text-navy-900/80 leading-relaxed mb-3">
            We use the collected information to:
          </p>
          <ul className="list-disc list-inside text-navy-900/80 leading-relaxed space-y-2 ml-2">
            <li>Improve the learning experience and app performance</li>
            <li>Identify and fix technical issues</li>
            <li>
              Understand how the app is used so we can make it better
            </li>
          </ul>
          <p className="text-navy-900/80 leading-relaxed mt-4">
            We do not sell or share your data with third parties for advertising
            purposes.
          </p>
        </section>

        {/* Section 3 */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">
            3. Third-Party Services
          </h2>
          <p className="text-navy-900/80 leading-relaxed mb-3">
            To support the app, we may use trusted third-party services such as:
          </p>
          <ul className="list-disc list-inside text-navy-900/80 leading-relaxed space-y-2 ml-2">
            <li>
              <strong>Analytics providers</strong> (e.g. Apple App Store
              analytics)
            </li>
            <li>
              <strong>Crash reporting tools</strong> (to help fix bugs and
              improve stability)
            </li>
          </ul>
          <p className="text-navy-900/80 leading-relaxed mt-4">
            These providers may collect anonymized, non-personal data as
            described in their own privacy policies.
          </p>
        </section>

        {/* Section 4 */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">
            4. Data Storage &amp; Security
          </h2>
          <p className="text-navy-900/80 leading-relaxed">
            All collected data is either stored locally on your device.
          </p>
        </section>

        {/* Section 5 */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">
            5. Data Retention
          </h2>
          <ul className="list-disc list-inside text-navy-900/80 leading-relaxed space-y-2 ml-2">
            <li>
              All app-related data (such as favorites or learning progress) is
              stored <strong>only on your device</strong>.
            </li>
            <li>
              You can delete this data anytime directly via your device.
            </li>
            <li>Nothing is stored or backed up online.</li>
          </ul>
        </section>

        {/* Section 6 */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">
            6. International Users
          </h2>
          <p className="text-navy-900/80 leading-relaxed">
            Because no personal data leaves your device,{" "}
            <strong>
              international data transfer laws (such as GDPR or CCPA) do not
              apply
            </strong>
            . Your data remains solely within your local jurisdiction.
          </p>
        </section>

        {/* Section 7 */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">
            7. Children&apos;s Privacy
          </h2>
          <p className="text-navy-900/80 leading-relaxed">
            This app is suitable for learners of all ages. We do not knowingly
            collect personal information from children under the age of 13. If
            you believe your child has provided personal information, please
            contact us and we will delete it.
          </p>
        </section>

        {/* Section 8 */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">
            8. Your Rights
          </h2>
          <p className="text-navy-900/80 leading-relaxed mb-3">
            Depending on your location, you may have the right to:
          </p>
          <ul className="list-disc list-inside text-navy-900/80 leading-relaxed space-y-2 ml-2">
            <li>Access the data collected about you</li>
            <li>Request correction or deletion of your data</li>
            <li>
              Opt out of analytics collection (you can do this by adjusting your
              device settings)
            </li>
          </ul>
        </section>

        {/* Section 9 */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-navy-900 mb-4">
            9. Changes to This Policy
          </h2>
          <p className="text-navy-900/80 leading-relaxed">
            We may update this Privacy Policy from time to time. Any changes will
            be posted within the app or on our official website. Please review
            this policy periodically for updates.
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
