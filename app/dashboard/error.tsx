"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">
        Dashboard Error
      </h1>

      <p className="mb-4">
        {error.message}
      </p>

      <button
        className="bg-blue-500 px-4 py-2 rounded"
        onClick={() => reset()}
      >
        Retry
      </button>
    </div>
  );
}