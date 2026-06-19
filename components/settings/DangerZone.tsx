"use client";

import { signOut } from "next-auth/react";
import { useState } from "react";

export default function DangerZone() {

  const [loading, setLoading] =
    useState(false);

  async function resetSettings() {

    setLoading(true);

    const response = await fetch(
      "/api/settings/reset",
      {
        method: "PUT",
      }
    );

    if (response.ok) {

      alert(
        "Settings reset successfully"
      );

      location.reload();

    }

    setLoading(false);
  }

  async function deleteAccount() {

    const confirmed = confirm(
      "Delete account permanently?"
    );

    if (!confirmed) return;

    setLoading(true);

    const response = await fetch(
      "/api/delete-account",
      {
        method: "DELETE",
      }
    );

    const data = await response.json();

    if (!response.ok) {

      alert(
        data.error ||
          "Failed to delete account"
      );

      setLoading(false);

      return;
    }

    alert(
      "Account deleted successfully"
    );

    signOut({
      callbackUrl: "/",
    });

  }

  return (
    <div className="border border-red-900 bg-red-950/20 rounded-3xl p-8">

      <h2 className="text-3xl font-bold text-red-500 mb-8">
        Danger Zone
      </h2>

      <div className="space-y-5">

        <button
          disabled={loading}
          onClick={resetSettings}
          className="bg-zinc-800 px-6 py-3 rounded-xl"
        >
          Reset Preferences
        </button>

        <button
          disabled={loading}
          onClick={deleteAccount}
          className="bg-red-600 px-6 py-3 rounded-xl"
        >
          Delete Account
        </button>

      </div>

    </div>
  );
}