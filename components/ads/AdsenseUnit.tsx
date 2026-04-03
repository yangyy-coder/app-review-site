"use client";

import { useEffect } from "react";

type AdsensePosition = "primary" | "secondary" | "sidebar";

type AdsenseUnitProps = {
  slot: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  className?: string;
  style?: React.CSSProperties;
  position?: AdsensePosition;
};

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export default function AdsenseUnit({
  slot,
  format = "auto",
  className = "",
  style = { display: "block" },
  position = "primary",
}: AdsenseUnitProps) {
  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (e) {
      console.error("AdSense error:", e);
    }
  }, []);

  const positionClassMap: Record<AdsensePosition, string> = {
    primary: "min-h-[220px]",
    secondary: "min-h-[140px]",
    sidebar: "min-h-[250px]",
  };

  return (
    <div className={`w-full ${positionClassMap[position]} ${className}`}>
      <ins
        className="adsbygoogle"
        style={style}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
