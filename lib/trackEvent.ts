type TrackEventParams = {
  event: string;
  category?: string;
  label?: string;
  value?: string | number;
  appSlug?: string;
  page?: string;
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export async function trackEvent({
  event,
  category,
  label,
  value,
  appSlug,
  page,
}: TrackEventParams) {
  if (typeof window === "undefined") return;

  const payload = {
    event,
    category,
    label,
    value,
  };

  // ✅ 1. 原有 GA / GTM
  console.log("trackEvent", payload);

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  // ✅ 2. 新增：写入数据库
  try {
    await fetch("/api/track", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        eventName: event, // ⚠️ 这里做映射
        appSlug,
        page: page || window.location.pathname,
        label,
        value,
      }),
      keepalive: true,
    });
  } catch (error) {
    console.error("trackEvent API error:", error);
  }
}
