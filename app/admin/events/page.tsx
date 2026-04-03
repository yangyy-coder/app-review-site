import { prisma } from "@/lib/prisma";

export default async function AdminEventsPage() {
  const last24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const [totalEvents, recent24hEvents, eventGroups, appGroups, events] =
    await Promise.all([
      prisma.eventLog.count(),
      prisma.eventLog.count({
        where: {
          createdAt: {
            gte: last24Hours,
          },
        },
      }),
      prisma.eventLog.groupBy({
        by: ["eventName"],
        _count: {
          eventName: true,
        },
        orderBy: {
          _count: {
            eventName: "desc",
          },
        },
        take: 10,
      }),
      prisma.eventLog.groupBy({
        by: ["appSlug"],
        _count: {
          appSlug: true,
        },
        orderBy: {
          _count: {
            appSlug: "desc",
          },
        },
        take: 10,
      }),
      prisma.eventLog.findMany({
        orderBy: {
          createdAt: "desc",
        },
        take: 50,
      }),
    ]);
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Event Logs</h1>

      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-500">Total Events</div>
          <div className="mt-2 text-3xl font-bold">{totalEvents}</div>
        </div>

        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-500">Last 24 Hours</div>
          <div className="mt-2 text-3xl font-bold">{recent24hEvents}</div>
        </div>
      </div>

      <div className="mb-6 rounded-2xl border bg-white p-4 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Top 10 Event Names</h2>
        <div className="mb-6 rounded-2xl border bg-white p-4 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">Top 10 App Slugs</h2>

          {appGroups.length === 0 ? (
            <div className="text-sm text-gray-500">
              No app grouped data yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border px-3 py-2 text-left">App Slug</th>
                    <th className="border px-3 py-2 text-left">Count</th>
                  </tr>
                </thead>
                <tbody>
                  {appGroups.map((group, index) => (
                    <tr
                      key={`${group.appSlug ?? "unknown"}-${index}`}
                      className="odd:bg-white even:bg-gray-50"
                    >
                      <td className="border px-3 py-2">
                        {group.appSlug || "-"}
                      </td>
                      <td className="border px-3 py-2">
                        {group._count.appSlug}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {eventGroups.length === 0 ? (
          <div className="text-sm text-gray-500">
            No grouped event data yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-3 py-2 text-left">Event Name</th>
                  <th className="border px-3 py-2 text-left">Count</th>
                </tr>
              </thead>
              <tbody>
                {eventGroups.map((group) => (
                  <tr
                    key={group.eventName}
                    className="odd:bg-white even:bg-gray-50"
                  >
                    <td className="border px-3 py-2">{group.eventName}</td>
                    <td className="border px-3 py-2">
                      {group._count.eventName}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="overflow-x-auto rounded-xl border">
        <table className="min-w-full border-collapse text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-3 py-2 text-left">ID</th>
              <th className="border px-3 py-2 text-left">Event</th>
              <th className="border px-3 py-2 text-left">App Slug</th>
              <th className="border px-3 py-2 text-left">Page</th>
              <th className="border px-3 py-2 text-left">Label</th>
              <th className="border px-3 py-2 text-left">Value</th>
              <th className="border px-3 py-2 text-left">IP</th>
              <th className="border px-3 py-2 text-left">User Agent</th>
              <th className="border px-3 py-2 text-left">Created At</th>
            </tr>
          </thead>

          <tbody>
            {events.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="border px-3 py-6 text-center text-gray-500"
                >
                  No event logs yet.
                </td>
              </tr>
            ) : (
              events.map((event) => (
                <tr key={event.id} className="odd:bg-white even:bg-gray-50">
                  <td className="border px-3 py-2">{event.id}</td>
                  <td className="border px-3 py-2">{event.eventName}</td>
                  <td className="border px-3 py-2">{event.appSlug || "-"}</td>
                  <td className="border px-3 py-2">{event.page || "-"}</td>
                  <td className="border px-3 py-2">{event.label || "-"}</td>
                  <td className="border px-3 py-2">
                    {event.value ? String(event.value) : "-"}
                  </td>
                  <td className="border px-3 py-2">{event.ip || "-"}</td>
                  <td className="border px-3 py-2 max-w-[280px] truncate">
                    {event.userAgent || "-"}
                  </td>
                  <td className="border px-3 py-2">
                    {new Date(event.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
