import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link href="/" className="text-lg font-bold text-gray-900">
          App Review Site
        </Link>

        <div className="hidden flex-1 justify-center md:flex">
          <form
            action="/search"
            className="flex w-full max-w-xl items-center gap-2"
          >
            <input
              type="text"
              name="q"
              placeholder="Search apps..."
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500"
            />
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Search
            </button>
          </form>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-blue-600"
          >
            Home
          </Link>
          <Link
            href="/search"
            className="text-sm font-medium text-gray-600 hover:text-blue-600"
          >
            Search
          </Link>
        </nav>
      </div>
    </header>
  );
}
