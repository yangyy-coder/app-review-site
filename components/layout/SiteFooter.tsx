import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-base font-bold text-gray-900">
              App Review Site
            </h3>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              Explore apps, games, and useful tools through category pages,
              search results, and detailed app listings.
            </p>
          </div>

          <div>
            <h3 className="text-base font-bold text-gray-900">Browse</h3>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <Link href="/" className="text-gray-600 hover:text-blue-600">
                Home
              </Link>
              <Link
                href="/search"
                className="text-gray-600 hover:text-blue-600"
              >
                Search
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-blue-600">
                About
              </Link>
              <Link
                href="/contact"
                className="text-gray-600 hover:text-blue-600"
              >
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold text-gray-900">Legal</h3>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <Link
                href="/privacy-policy"
                className="text-gray-600 hover:text-blue-600"
              >
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-600 hover:text-blue-600">
                Terms of Use
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-100 pt-6 text-sm text-gray-500">
          © 2026 App Review Site. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
