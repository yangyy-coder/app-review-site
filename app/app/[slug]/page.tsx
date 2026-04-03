import type { Metadata } from "next";
import Link from "next/link";
import ScrollToDownloadButton from "@/components/app/ScrollToDownloadButton";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AppListRow from "@/components/app/AppListRow";
import PillLink from "@/components/ui/PillLink";
import AdBlock from "@/components/ads/AdBlock";
import AdsenseUnit from "@/components/ads/AdsenseUnit";
import TrackedExternalLink from "@/components/app/TrackedExternalLink";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};
type MetadataProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: MetadataProps): Promise<Metadata> {
  const { slug } = await params;

  const app = await prisma.app.findUnique({
    where: { slug },
    include: {
      category: true,
    },
  });

  if (!app) {
    return {
      title: "App Not Found | App Review Site",
      description: "The requested app page could not be found.",
    };
  }

  return {
    title: `${app.name} | App Review Site`,
    description:
      app.shortDescription ||
      app.description ||
      `Explore details, ratings, category information, and download options for ${app.name}.`,
  };
}
export default async function AppDetailPage({ params }: Props) {
  const { slug } = await params;

  const app = await prisma.app.findUnique({
    where: {
      slug,
    },
    include: {
      category: true,
    },
  });

  if (!app) {
    notFound();
  }

  const relatedApps = await prisma.app.findMany({
    where: {
      status: { in: ["published", "draft"] },
      id: {
        not: app.id,
      },
      ...(app.categoryId
        ? {
            categoryId: app.categoryId,
          }
        : {}),
    },
    orderBy: [{ rating: "desc" }, { updatedAt: "desc" }],
    take: 6,
    include: {
      category: true,
    },
  });
  const normalizedPlatform = (app.platform || "").toLowerCase();

  const primaryCtaLabel =
    normalizedPlatform === "android"
      ? "Download for Android"
      : normalizedPlatform === "ios"
        ? "Download for iPhone"
        : "Free Download Now";

  const secondaryCtaLabel =
    normalizedPlatform === "android" || normalizedPlatform === "ios"
      ? "View Download Options"
      : "View Official Links";
  const recommendedDownloadKey =
    normalizedPlatform === "android"
      ? "google-play"
      : normalizedPlatform === "ios"
        ? "app-store"
        : "official-site";
  const downloadButtons = [
    app.googlePlayUrl
      ? {
          key: "google-play",
          label: "Download on Google Play",
          href: app.googlePlayUrl,
          className:
            "flex w-full items-center justify-center rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700",
          priority:
            normalizedPlatform === "android"
              ? 1
              : normalizedPlatform === "ios"
                ? 3
                : 2,
          isRecommended: recommendedDownloadKey === "google-play",
        }
      : null,

    app.appStoreUrl
      ? {
          key: "app-store",
          label: "Download on App Store",
          href: app.appStoreUrl,
          className:
            "flex w-full items-center justify-center rounded-2xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-black",
          priority:
            normalizedPlatform === "ios"
              ? 1
              : normalizedPlatform === "android"
                ? 3
                : 3,
          isRecommended: recommendedDownloadKey === "app-store",
        }
      : null,

    app.officialUrl
      ? {
          key: "official-site",
          label: "Visit Official Website",
          href: app.officialUrl,
          className:
            "flex w-full items-center justify-center rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50",
          priority:
            normalizedPlatform === "android" || normalizedPlatform === "ios"
              ? 2
              : 1,
          isRecommended: recommendedDownloadKey === "official-site",
        }
      : null,
  ]
    .filter(Boolean)
    .sort((a, b) => a!.priority - b!.priority);
  return (
    <main className="min-h-screen bg-[#f6f7fb] text-[#111827]">
      {/* Header */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
          <div className="max-w-5xl">
            <div className="flex flex-wrap items-center gap-3">
              <PillLink href="/">← Back to Home</PillLink>

              {app.category && (
                <PillLink
                  href={`/category/${app.category.slug}`}
                  className="bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-700"
                >
                  {app.category.name}
                </PillLink>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-gray-100 shadow-sm">
                {app.icon ? (
                  <img
                    src={app.icon}
                    alt={app.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="text-xs text-gray-400">No Icon</div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                  {app.type || "app"}
                </p>

                <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
                  {app.name}
                </h1>

                <p className="mt-3 text-sm font-medium text-gray-500 md:text-base">
                  Free Download · Safe Access · Official Store Link
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <ScrollToDownloadButton
                    label={primaryCtaLabel}
                    variant="primary"
                    eventLabel="primary_download_cta"
                  />

                  <ScrollToDownloadButton
                    label={secondaryCtaLabel}
                    variant="secondary"
                    eventLabel="secondary_download_cta"
                  />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                    Safe Access
                  </span>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    Official Links
                  </span>
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                    No Signup Needed
                  </span>
                </div>
                <p className="mt-5 max-w-3xl text-base leading-7 text-gray-600">
                  {app.shortDescription ||
                    app.description ||
                    "Explore app details, ratings, platform information, and helpful download links."}
                </p>

                <div className="mt-6 flex flex-wrap gap-3 text-sm">
                  <span className="rounded-full border border-gray-200 bg-white px-3 py-2 font-medium text-gray-700">
                    ⭐ {app.rating?.toFixed(1) || "0.0"}
                  </span>

                  {app.platform && (
                    <span className="rounded-full border border-gray-200 bg-white px-3 py-2 font-medium capitalize text-gray-700">
                      {app.platform}
                    </span>
                  )}

                  {app.downloads && (
                    <span className="rounded-full border border-gray-200 bg-white px-3 py-2 font-medium text-gray-700">
                      {app.downloads} downloads
                    </span>
                  )}

                  {app.developer && (
                    <span className="rounded-full border border-gray-200 bg-white px-3 py-2 font-medium text-gray-700">
                      By {app.developer}
                    </span>
                  )}

                  {app.version && (
                    <span className="rounded-full border border-gray-200 bg-white px-3 py-2 font-medium text-gray-700">
                      Version {app.version}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="mb-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                Quick Access
              </p>

              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                Explore {app.name} download options, platform info, and related
                apps
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
                Review available download links, browse app details, and
                continue exploring similar apps in the same category.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {app.googlePlayUrl && (
                <a
                  href={app.googlePlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Google Play
                </a>
              )}

              {app.appStoreUrl && (
                <a
                  href={app.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-2xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-black"
                >
                  App Store
                </a>
              )}

              {app.category && (
                <Link
                  href={`/category/${app.category.slug}`}
                  className="inline-flex items-center justify-center rounded-2xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
                >
                  More {app.category.name}
                </Link>
              )}
            </div>
          </div>
        </div>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* Left */}
          <div className="space-y-8">
            {/* About */}
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-2xl font-bold text-gray-900">
                About {app.name}
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
                {app.description ||
                  `${app.name} is listed in our directory to help users discover app details, category information, ratings, and useful download-related links in one place.`}
              </p>

              <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
                This page is designed to give users a cleaner overview of the
                app before moving to download options or exploring similar apps
                in the same category. It also makes it easier to compare apps
                and continue browsing related listings across the site.
              </p>
            </div>

            {/* Information */}
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-2xl font-bold text-gray-900">
                App Information
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Category
                  </p>
                  <p className="mt-2 text-sm font-semibold text-gray-900">
                    {app.category?.name || "General"}
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Developer
                  </p>
                  <p className="mt-2 text-sm font-semibold text-gray-900">
                    {app.developer || "Unknown"}
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Platform
                  </p>
                  <p className="mt-2 text-sm font-semibold capitalize text-gray-900">
                    {app.platform || "android"}
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Status
                  </p>
                  <p className="mt-2 text-sm font-semibold capitalize text-gray-900">
                    {app.status}
                  </p>
                </div>
              </div>
            </div>
            {/* Secondary Action Block */}
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                    Continue with {app.name}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    Choose the next step that fits your platform
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
                    Access platform links, review app details, or continue
                    exploring more apps in the same category.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      Trusted Access
                    </span>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      More Options
                    </span>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                      Easy Navigation
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {app.googlePlayUrl && (
                    <a
                      href={app.googlePlayUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Google Play
                    </a>
                  )}

                  {app.appStoreUrl && (
                    <a
                      href={app.appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-2xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-black"
                    >
                      App Store
                    </a>
                  )}

                  {app.category && (
                    <Link
                      href={`/category/${app.category.slug}`}
                      className="inline-flex items-center justify-center rounded-2xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
                    >
                      More {app.category.name}
                    </Link>
                  )}
                </div>
              </div>
            </div>
            {/* Primary Ad */}
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                    Recommended Access
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    Continue exploring download-related options
                  </h2>
                </div>

                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500">
                  Sponsored
                </span>
              </div>

              <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
                Browse relevant resources, app-related destinations, or
                additional access options that may help you continue.
              </p>

              {/* Primary Ad - main revenue unit */}
              <div className="mt-6">
                <AdsenseUnit
                  slot="1234567890"
                  format="auto"
                  position="primary"
                />
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-gray-50 p-4 text-center">
                  <p className="text-xs uppercase tracking-wide text-gray-400">
                    Placement
                  </p>
                  <p className="mt-2 text-sm font-semibold text-gray-900">
                    In-Content
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-4 text-center">
                  <p className="text-xs uppercase tracking-wide text-gray-400">
                    Format
                  </p>
                  <p className="mt-2 text-sm font-semibold text-gray-900">
                    Responsive
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-4 text-center">
                  <p className="text-xs uppercase tracking-wide text-gray-400">
                    Goal
                  </p>
                  <p className="mt-2 text-sm font-semibold text-gray-900">
                    Higher CTR
                  </p>
                </div>
              </div>
            </div>
            {/* Light Ad Support Block */}
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                    Helpful Resources
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    Explore more options before continuing
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
                    Discover related resources, useful app destinations, and
                    more browsing options while reviewing {app.name}.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/search"
                    className="inline-flex items-center justify-center rounded-2xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
                  >
                    Search More Apps
                  </Link>

                  {app.category && (
                    <Link
                      href={`/category/${app.category.slug}`}
                      className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Explore {app.category.name}
                    </Link>
                  )}
                </div>
              </div>

              {/* Secondary Ad - lighter support unit */}
              <div className="mt-6">
                <AdsenseUnit
                  slot="1234567890"
                  format="auto"
                  position="secondary"
                />
              </div>
            </div>
            {/* FAQ */}
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-2xl font-bold text-gray-900">
                {app.name} FAQ
              </h2>

              <div className="mt-8 space-y-6">
                <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                  <h3 className="text-lg font-semibold text-gray-900">
                    What is {app.name}?
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-gray-600 md:text-base">
                    {app.name} is listed in this directory so users can review
                    app details, category information, and related download
                    options in a cleaner format.
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Where can I find download options for {app.name}?
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-gray-600 md:text-base">
                    Download-related links and official platform options are
                    provided in the download section on this page when
                    available.
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Can I browse similar apps after viewing this page?
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-gray-600 md:text-base">
                    Yes. This page includes related apps so users can continue
                    exploring similar listings within the same directory.
                  </p>
                </div>
              </div>
            </div>

            {/* Related Apps */}
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Related Apps
                  </h2>
                  <p className="mt-1 text-sm text-gray-600">
                    Explore similar apps and related listings
                  </p>
                </div>
              </div>

              {relatedApps.length > 0 ? (
                <div className="grid gap-4">
                  {relatedApps.map((relatedApp, index) => (
                    <AppListRow
                      key={relatedApp.id}
                      app={relatedApp}
                      index={index}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl bg-gray-50 p-4 text-sm text-gray-500">
                  No related apps available yet.
                </div>
              )}
            </div>
          </div>

          {/* Right sidebar */}
          <aside className="space-y-6">
            {/* Download box */}
            <div
              id="download-options"
              className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {app.name}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Choose your preferred platform and continue with the
                    official link.
                  </p>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  Safe Access
                </span>
              </div>

              <div className="mt-6 rounded-2xl bg-gray-50 p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Quick Note
                </p>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Platform availability may vary. Use the official store or
                  website link below when available.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-green-50 px-3 py-1 text-[11px] font-semibold text-green-700">
                  Verified Access
                </span>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700">
                  Store Links
                </span>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-[11px] font-semibold text-gray-700">
                  Easy to Continue
                </span>
              </div>
              <div className="mt-6 space-y-3">
                {downloadButtons.length > 0 ? (
                  downloadButtons.map((button) => (
                    <div key={button!.key}>
                      {button!.isRecommended && (
                        <div className="mb-2 inline-flex rounded-full bg-green-50 px-3 py-1 text-[11px] font-semibold text-green-700">
                          Recommended
                        </div>
                      )}

                      <TrackedExternalLink
                        href={button!.href}
                        className={button!.className}
                        eventLabel={button!.key}
                      >
                        {button!.label}
                      </TrackedExternalLink>
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl bg-gray-50 p-4 text-sm text-gray-500">
                    No download links available yet.
                  </div>
                )}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-gray-200 bg-white p-3 text-center">
                  <p className="text-xs uppercase tracking-wide text-gray-400">
                    Platform
                  </p>
                  <p className="mt-1 text-sm font-semibold capitalize text-gray-900">
                    {app.platform || "android"}
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-3 text-center">
                  <p className="text-xs uppercase tracking-wide text-gray-400">
                    Rating
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-900">
                    {app.rating?.toFixed(1) || "0.0"}
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Quick facts */}
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">Quick Facts</h2>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-3">
                <span className="text-gray-500">Name</span>
                <span className="text-right font-medium text-gray-900">
                  {app.name}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-3">
                <span className="text-gray-500">Category</span>
                <span className="text-right font-medium text-gray-900">
                  {app.category?.name || "General"}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-3">
                <span className="text-gray-500">Platform</span>
                <span className="text-right font-medium capitalize text-gray-900">
                  {app.platform || "android"}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-3">
                <span className="text-gray-500">Rating</span>
                <span className="text-right font-medium text-gray-900">
                  {app.rating?.toFixed(1) || "0.0"}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <span className="text-gray-500">Developer</span>
                <span className="text-right font-medium text-gray-900">
                  {app.developer || "Unknown"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Ad */}
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm lg:sticky lg:top-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                Sponsored Area
              </p>
              <h2 className="mt-2 text-lg font-bold text-gray-900">
                Recommended for you
              </h2>
            </div>

            <span className="rounded-full bg-gray-100 px-3 py-1 text-[11px] font-medium text-gray-500">
              Ad
            </span>
          </div>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            Explore additional app-related resources and useful destinations
            while browsing this page.
          </p>

          {/* Sidebar Ad - sticky desktop support unit */}
          <div className="mt-5">
            <AdsenseUnit slot="1234567890" format="auto" position="sidebar" />
          </div>

          <div className="mt-5 space-y-3">
            <div className="rounded-2xl bg-gray-50 p-3">
              <p className="text-xs uppercase tracking-wide text-gray-400">
                Visibility
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-900">
                High on desktop
              </p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-3">
              <p className="text-xs uppercase tracking-wide text-gray-400">
                Position
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-900">
                Right sidebar
              </p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-3">
              <p className="text-xs uppercase tracking-wide text-gray-400">
                Purpose
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-900">
                Better RPM support
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-12 md:px-6">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <div className="max-w-5xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              Keep Exploring
            </p>

            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              Discover more apps, categories, and popular searches
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-600 md:text-base">
              Continue browsing more app pages, explore related categories, or
              search for other tools and downloads across the directory.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <PillLink href="/" className="bg-gray-50 hover:bg-white">
                Back to Home
              </PillLink>

              <PillLink href="/search" className="bg-gray-50 hover:bg-white">
                Search More Apps
              </PillLink>

              {app.category && (
                <PillLink
                  href={`/category/${app.category.slug}`}
                  className="bg-gray-50 hover:bg-white"
                >
                  More in {app.category.name}
                </PillLink>
              )}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl bg-gray-50 p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  Popular Searches
                </h3>

                <div className="mt-4 flex flex-wrap gap-3">
                  {[
                    "whatsapp",
                    "telegram",
                    "zangi",
                    "gmail",
                    "google meet",
                    "temu",
                    "duolingo",
                    "zelle",
                  ].map((keyword) => (
                    <PillLink
                      key={keyword}
                      href={`/search?q=${encodeURIComponent(keyword)}`}
                      className="capitalize"
                    >
                      {keyword}
                    </PillLink>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-gray-50 p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  Explore More Paths
                </h3>

                <div className="mt-4 flex flex-wrap gap-3">
                  <PillLink href="/search?q=free+download">
                    free download
                  </PillLink>
                  <PillLink href="/search?q=official+app">
                    official app
                  </PillLink>
                  <PillLink href="/search?q=android+apps">
                    android apps
                  </PillLink>
                  <PillLink href="/search?q=ios+apps">ios apps</PillLink>
                  <PillLink href="/search?q=chat+apps">chat apps</PillLink>
                  <PillLink href="/search?q=shopping+apps">
                    shopping apps
                  </PillLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
