"use client";

import { useEffect, useState } from "react";

type Summary = {
  name: string;
  email: string;
  createdAt: string;
  reportsCount: number;
  watchlistCount: number;
  plan: string;
};

export default function AccountSummary() {

  const [data, setData] =
    useState<Summary | null>(null);

  useEffect(() => {

    async function load() {

      const response =
        await fetch(
          "/api/account-summary"
        );

      const result =
        await response.json();

      setData(result);

    }

    load();

  }, []);

  if (!data) {
    return (
      <div className="sticky top-8 space-y-6">

        <div className="border border-zinc-800 rounded-3xl p-8">

          <div className="space-y-4 animate-pulse">

            <div className="h-8 rounded bg-zinc-800"></div>

            <div className="h-24 rounded bg-zinc-900"></div>

            <div className="h-24 rounded bg-zinc-900"></div>

          </div>

        </div>

        <div className="border border-zinc-800 rounded-3xl p-8">

          <div className="space-y-4 animate-pulse">

            <div className="h-8 rounded bg-zinc-800"></div>

            <div className="h-20 rounded bg-zinc-900"></div>

            <div className="h-20 rounded bg-zinc-900"></div>

          </div>

        </div>

      </div>
    );
  }

  return (
    <div className="sticky top-8 space-y-6">

      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">

        <h2 className="text-2xl font-bold mb-8">
          Account
        </h2>

        <div className="space-y-6">

          <div>
            <p className="text-zinc-400">
              Name
            </p>

            <p className="font-bold">
              {data.name}
            </p>
          </div>

          <div>
            <p className="text-zinc-400">
              Email
            </p>

            <p className="font-bold text-sm">
              {data.email}
            </p>
          </div>

          <div>
            <p className="text-zinc-400">
              Plan
            </p>

            <p className="font-bold text-green-500">
              {data.plan}
            </p>
          </div>

        </div>

      </div>

      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">

        <h2 className="text-xl font-bold mb-8">
          Statistics
        </h2>

        <div className="space-y-5">

          <div className="flex justify-between">
            <span className="text-zinc-400">
              Reports
            </span>

            <span className="font-bold">
              {data.reportsCount}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-zinc-400">
              Watchlist
            </span>

            <span className="font-bold">
              {data.watchlistCount}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-zinc-400">
              Member Since
            </span>

            <span className="font-bold">
              {
                new Date(
                  data.createdAt
                ).toLocaleDateString()
              }
            </span>
          </div>

        </div>

      </div>

      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8">

        <h2 className="text-2xl font-bold">
          AI Stock Research Agent
        </h2>

        <p className="mt-4 text-sm text-zinc-100">
          Version 1.0
        </p>

        <div className="mt-8">

          <div className="text-4xl font-bold">
            🚀
          </div>

        </div>

      </div>

    </div>
  );
}