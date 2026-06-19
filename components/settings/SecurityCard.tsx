"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";

export default function SecurityCard() {
  const [currentPassword, setCurrentPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function changePassword() {
    if (
      !currentPassword ||
      !newPassword ||
      !confirmPassword
    ) {
      alert("Fill all fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/settings/password",
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            currentPassword,
            newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.error ||
            "Failed to change password"
        );

        return;
      }

      alert("Password updated");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error(error);

      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">

      <h2 className="text-2xl font-bold mb-8">
        Security
      </h2>

      <div className="space-y-6">

        <div>
          <label>
            Current Password
          </label>

          <input
            type="password"
            value={currentPassword}
            onChange={(e) =>
              setCurrentPassword(
                e.target.value
              )
            }
            className="w-full mt-2 p-3 rounded-xl bg-zinc-900 border border-zinc-700"
          />
        </div>

        <div>
          <label>
            New Password
          </label>

          <input
            type="password"
            value={newPassword}
            onChange={(e) =>
              setNewPassword(
                e.target.value
              )
            }
            className="w-full mt-2 p-3 rounded-xl bg-zinc-900 border border-zinc-700"
          />
        </div>

        <div>
          <label>
            Confirm Password
          </label>

          <input
            type="password"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(
                e.target.value
              )
            }
            className="w-full mt-2 p-3 rounded-xl bg-zinc-900 border border-zinc-700"
          />
        </div>

        <div className="flex gap-4">

          <button
            disabled={loading}
            onClick={changePassword}
            className="bg-red-600 px-6 py-3 rounded-xl"
          >
            {loading
              ? "Updating..."
              : "Change Password"}
          </button>

          <button
            onClick={() =>
              signOut({
                callbackUrl: "/login",
              })
            }
            className="bg-zinc-800 px-6 py-3 rounded-xl"
          >
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}