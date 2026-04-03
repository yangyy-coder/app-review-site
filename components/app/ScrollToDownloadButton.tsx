"use client";

import { trackEvent } from "@/lib/trackEvent";

type Props = {
  label: string;
  variant?: "primary" | "secondary";
  eventLabel?: string;
};

export default function ScrollToDownloadButton({
  label,
  variant = "primary",
  eventLabel,
}: Props) {
  function handleClick() {
    trackEvent({
      event: "detail_cta_click",
      category: "detail_header",
      label: eventLabel || label,
    });

    const el = document.getElementById("download-options");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });

      el.classList.remove("ring-2", "ring-blue-500", "ring-offset-2");
      void el.offsetWidth;
      el.classList.add("ring-2", "ring-blue-500", "ring-offset-2");

      setTimeout(() => {
        el.classList.remove("ring-2", "ring-blue-500", "ring-offset-2");
      }, 1600);
    }
  }

  const baseClass =
    "inline-flex min-h-[48px] items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold transition";

  const variantClass =
    variant === "primary"
      ? "bg-blue-600 text-white hover:bg-blue-700"
      : "border border-gray-300 bg-white text-gray-800 hover:bg-gray-50";

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${baseClass} ${variantClass}`}
    >
      {label}
    </button>
  );
}
