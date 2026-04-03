"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function AdminAppsSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("q") || "");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();

    const keyword = value.trim();

    if (keyword) {
      router.push(`/admin/apps?q=${encodeURIComponent(keyword)}`);
    } else {
      router.push("/admin/apps");
    }
  }

  return (
    <form
      onSubmit={handleSearch}
      style={{
        display: "flex",
        gap: "10px",
        marginBottom: "16px",
        flexWrap: "wrap",
      }}
    >
      <input
        type="text"
        placeholder="Search by app name or slug..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{
          width: "100%",
          maxWidth: "320px",
          padding: "10px 14px",
          border: "1px solid #d1d5db",
          borderRadius: "8px",
          fontSize: "14px",
          outline: "none",
          color: "#111827",
          backgroundColor: "#ffffff",
        }}
      />

      <button
        type="submit"
        style={{
          backgroundColor: "#111827",
          color: "#ffffff",
          border: "none",
          padding: "10px 16px",
          borderRadius: "8px",
          fontSize: "14px",
          cursor: "pointer",
        }}
      >
        Search
      </button>
      <button
        type="button"
        onClick={() => {
          setValue("");
          router.push("/admin/apps");
        }}
        style={{
          backgroundColor: "#e5e7eb",
          color: "#111827",
          border: "none",
          padding: "10px 16px",
          borderRadius: "8px",
          fontSize: "14px",
          cursor: "pointer",
        }}
      >
        Clear
      </button>
    </form>
  );
}
