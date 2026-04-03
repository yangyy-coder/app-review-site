import Link from "next/link";

type AppCardItem = {
  id: number;
  name: string;
  slug: string;
  icon: string | null;
  shortDescription: string | null;
  developer: string | null;
  downloads: string | null;
  rating: number | null;
  platform: string;
  category: {
    name: string;
  } | null;
};

type Props = {
  app: AppCardItem;
};

export default function FeaturedAppCard({ app }: Props) {
  return (
    <Link
      href={`/app/${app.slug}`}
      className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative border-b border-gray-100 bg-gradient-to-br from-blue-50 to-white p-5">
        <div className="absolute right-4 top-4 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-gray-500 shadow-sm">
          {app.platform || "android"}
        </div>

        <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl bg-white shadow-sm">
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

        <h3 className="mt-4 line-clamp-2 text-lg font-bold text-gray-900 group-hover:text-blue-600">
          {app.name}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {app.category?.name || "General"}
        </p>
      </div>

      <div className="p-5">
        <div className="mb-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-yellow-50 px-2.5 py-1 font-medium text-yellow-700">
            ⭐ {app.rating?.toFixed(1) || "0.0"}
          </span>

          {app.downloads && (
            <span className="rounded-full bg-gray-100 px-2.5 py-1 font-medium text-gray-600">
              {app.downloads} downloads
            </span>
          )}

          {app.developer && (
            <span className="rounded-full bg-gray-100 px-2.5 py-1 font-medium text-gray-600">
              {app.developer}
            </span>
          )}
        </div>

        <p className="line-clamp-3 min-h-[72px] text-sm leading-6 text-gray-600">
          {app.shortDescription ||
            "Discover features, ratings, platform info, and official download options."}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm font-semibold text-blue-600 group-hover:text-blue-700">
            View Details
          </span>

          <span className="rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition group-hover:bg-blue-700">
            Open
          </span>
        </div>
      </div>
    </Link>
  );
}
