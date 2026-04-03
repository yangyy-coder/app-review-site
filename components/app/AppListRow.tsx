import Link from "next/link";

type AppListItem = {
  id: number;
  name: string;
  slug: string;
  icon: string | null;
  shortDescription: string | null;
  developer: string | null;
  downloads: string | null;
  rating: number | null;
  platform: string;
  status: string;
  category: {
    name: string;
  } | null;
};

type Props = {
  app: AppListItem;
  index?: number;
};

export default function AppListRow({ app, index }: Props) {
  return (
    <Link
      href={`/app/${app.slug}`}
      className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition duration-200 hover:border-blue-200 hover:shadow-sm"
    >
      <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-600 md:flex">
        {(index ?? 0) + 1}
      </div>

      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gray-100">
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
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600">
            {app.name}
          </h3>

          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
            {app.category?.name || "General"}
          </span>

          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
            {app.platform || "android"}
          </span>

          {app.status && (
            <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium capitalize text-green-700">
              {app.status}
            </span>
          )}
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600">
          {app.shortDescription ||
            "Discover app features, screenshots, ratings, and official download links."}
        </p>

        <div className="mt-3 flex flex-wrap gap-2 text-xs">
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
              By {app.developer}
            </span>
          )}
        </div>
      </div>

      <div className="shrink-0">
        <span className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-blue-700">
          Open
        </span>
      </div>
    </Link>
  );
}
