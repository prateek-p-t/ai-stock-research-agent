"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function login() {
    const response = await fetch(
      "/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const data =
      await response.json();

    if (data.success) {
      alert("Login Successful");
      window.location.href =
        "/dashboard";
    } else {
      alert(data.error);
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
          className="bg-blue-500 px-4 py-2 rounded w-full"
        >
          Login
        </button>
      </div>
    </main>
  );
}