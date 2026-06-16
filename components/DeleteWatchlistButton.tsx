"use client";

import { useRouter } from "next/navigation";

export default function DeleteWatchlistButton({
  id,
}: {
  id: string;
}) {
  const router = useRouter();

  async function deleteItem() {
    const confirmed = confirm(
      "Remove this stock from watchlist?"
    );

    if (!confirmed) return;

    const response = await fetch(
      `/api/watchlist/${id}`,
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
      onClick={deleteItem}
      className="text-red-500"
    >
      Delete
    </button>
  );
}