import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | App Review Site",
  description:
    "Read the Privacy Policy for App Review Site, including information about site usage, analytics, and general data handling practices.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#f6f7fb] text-[#111827]">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-14">
          <Link
            href="/"
            className="inline-flex rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700 transition hover:bg-gray-200"
          >
            ← Back to Home
          </Link>

          <p className="mt-5 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
            Privacy Policy
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8 md:px-6">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="space-y-5 text-sm leading-7 text-gray-600 md:text-base">
            <p>
              This website may collect limited technical information such as
              browser type, device type, referring pages, and general usage
              patterns for analytics, security, and site improvement purposes.
            </p>

            <p>
              We do not request payment information directly through this site.
              Users may choose to visit third-party services, official app
              stores, or external websites through links provided on listings.
            </p>

            <p>
              Third-party services such as analytics providers or advertising
              partners may use cookies or similar technologies to support site
              performance, measurement, and ad delivery.
            </p>

            <p>
              By continuing to use this website, users acknowledge that certain
              technical data may be processed for functionality, analytics, and
              content delivery purposes.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
