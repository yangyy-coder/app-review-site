"use client";

import { trackEvent } from "@/lib/trackEvent";

type Props = {
  href: string;
  className: string;
  children: React.ReactNode;
  eventLabel: string;
};

export default function TrackedExternalLink({
  href,
  className,
  children,
  eventLabel,
}: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() =>
        trackEvent({
          event: "download_option_click",
          category: "detail_download_box",
          label: eventLabel,
        })
      }
    >
      {children}
    </a>
  );
}
