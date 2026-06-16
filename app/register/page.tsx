"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  async function register() {
    const response = await fetch(
      "/api/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      }
    );

    const data =
      await response.json();

    if (data.id) {
      alert(
        "Registration Successful"
      );

      window.location.href =
        "/login";
    } else {
      alert(data.error);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="border p-8 rounded-lg w-96">
        <h1 className="text-3xl font-bold mb-6">
          Register
        </h1>

        <input
          className="border p-2 w-full mb-3 text-black"
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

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
            setPassword(
              e.target.value
            )
          }
        />

        <button
          onClick={register}
          className="bg-green-500 px-4 py-2 rounded w-full"
        >
          Register
        </button>
      </div>
    </main>
  );
}