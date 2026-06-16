"use client";

import { useRouter } from "next/navigation";

export default function DeleteReportButton({
  id,
}: {
  id: string;
}) {
  const router = useRouter();

  async function deleteReport() {
    const confirmed = confirm(
      "Delete this report?"
    );

    if (!confirmed) return;

    const response = await fetch(
      `/api/reports/${id}`,
      {
        method: "DELETE",
      }
    );

    if (response.ok) {
      router.refresh();
    }
  }

  return (
    <button
      onClick={deleteReport}
      className="text-red-500"
    >
      Delete
    </button>
  );
}