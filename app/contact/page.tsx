import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact | App Review Site",
  description:
    "Contact App Review Site for general inquiries related to the directory and website content.",
};

export default function ContactPage() {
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
            Contact
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
            Contact
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600">
            For general questions about the website, directory content, or site
            structure, please contact us through the email address below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8 md:px-6">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="space-y-4 text-sm leading-7 text-gray-600 md:text-base">
            <p>
              Contact Email:
              <span className="ml-2 font-medium text-gray-900">
                contact@example.com
              </span>
            </p>

            <p>
              Please note that response times may vary depending on inquiry
              volume.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
