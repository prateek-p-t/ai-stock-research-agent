"use client";

import { useState } from "react";

export default function AppearanceCard() {

  const [theme, setTheme] =
    useState("dark");

  const [accent, setAccent] =
    useState("blue");

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">

      <h2 className="text-2xl font-bold mb-8">
        Appearance
      </h2>

      <div className="space-y-8">

        <div>

          <label>Theme</label>

          <select
            value={theme}
            onChange={(e) =>
              setTheme(e.target.value)
            }
            className="w-full mt-2 p-3 rounded-xl bg-zinc-900 border border-zinc-700"
          >
            <option value="dark">
              Dark
            </option>

            <option value="light">
              Light
            </option>

            <option value="system">
              System
            </option>

          </select>

        </div>

        <div>

          <label>Accent Color</label>

          <select
            value={accent}
            onChange={(e) =>
              setAccent(e.target.value)
            }
            className="w-full mt-2 p-3 rounded-xl bg-zinc-900 border border-zinc-700"
          >
            <option>Blue</option>
            <option>Purple</option>
            <option>Emerald</option>
            <option>Rose</option>

          </select>

        </div>

      </div>

    </div>
  );
}