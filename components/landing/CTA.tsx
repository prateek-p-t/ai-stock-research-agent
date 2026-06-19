import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-24 text-center">
      <h2 className="text-5xl font-bold mb-8">
        Start Researching Smarter
      </h2>

      <Link
        href="/register"
        className="bg-blue-600 px-8 py-4 rounded-xl"
      >
        Get Started
      </Link>
    </section>
  );
}