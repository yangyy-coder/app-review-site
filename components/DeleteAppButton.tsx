"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type DeleteAppButtonProps = {
  id: number;
  name: string; // ✅ 加上
};

export default function DeleteAppButton({ id, name }: DeleteAppButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    const ok = window.confirm(`Are you sure you want to delete "${name}"?`);
    if (!ok) return;

    try {
      setLoading(true);

      const res = await fetch(`/api/apps/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed to delete app.");
        setLoading(false);
        return;
      }

      router.refresh();
    } catch (error) {
      alert("Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      style={{
        backgroundColor: loading ? "#9ca3af" : "#dc2626",
        color: "#ffffff",
        border: "none",
        padding: "8px 12px",
        borderRadius: "8px",
        cursor: loading ? "not-allowed" : "pointer",
        fontSize: "14px",
      }}
    >
      {loading ? "Deleting..." : "Delete"}
    </button>
  );
}
