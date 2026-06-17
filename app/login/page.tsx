"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function login() {
    try {
      setLoading(true);

      const result = await signIn(
        "credentials",
        {
          email,
          password,
          redirect: false,
        }
      );

      if (result?.error) {
        alert("Invalid credentials");
        return;
      }

      window.location.href =
        "/dashboard";
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="border p-8 rounded-lg w-96">
        <h1 className="text-3xl font-bold mb-6">
          Login
        </h1>

        <input
          className="border p-2 w-full mb-3 text-black"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          className="border p-2 w-full mb-3 text-black"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={login}
          disabled={loading}
          className="bg-blue-500 px-4 py-2 rounded w-full"
        >
          {loading
            ? "Logging in..."
            : "Login"}
        </button>
      </div>
    </main>
  );
}