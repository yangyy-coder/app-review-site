import Link from "next/link";

const cards = [
  {
    title: "Apps",
    description:
      "Manage app list, create new apps, and edit existing app content.",
    href: "/admin/apps",
  },
  {
    title: "Events",
    description:
      "View event logs, grouped stats, and recent tracked user actions.",
    href: "/admin/events",
  },
  {
    title: "Categories",
    description:
      "Create and manage app categories for better structure and filtering.",
    href: "/admin/categories",
  },
];
export default function AdminDashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="mt-2 text-sm text-gray-500">
          Manage your App Review project from one place.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <h2 className="text-xl font-semibold">{card.title}</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              {card.description}
            </p>

            <div className="mt-4 text-sm font-medium text-blue-600">
              Go to {card.title} →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
