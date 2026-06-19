export default function Features() {
  const features = [
    {
      title: "📈 Stock Search",
      description:
        "Search companies and view important stock information instantly.",
    },
    {
      title: "🤖 AI Reports",
      description:
        "Generate AI-powered research reports in seconds.",
    },
    {
      title: "⭐ Watchlists",
      description:
        "Track your favorite stocks and companies.",
    },
    {
      title: "⚡ Fast Dashboard",
      description:
        "Beautiful and responsive user experience.",
    },
  ];

  return (
    <section className="py-32 px-8">
      <h2 className="text-5xl font-bold text-center mb-16">
        Features
      </h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="border border-zinc-800 rounded-2xl p-8 bg-zinc-950"
          >
            <h3 className="text-2xl font-bold mb-4">
              {feature.title}
            </h3>

            <p className="text-zinc-400">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}