export default function Testimonials() {
  const reviews = [
    "Saved me hours researching stocks.",
    "AI reports are incredibly useful.",
    "Beautiful and fast dashboard."
  ];

  return (
    <section className="py-32 px-8">

      <h2 className="text-5xl font-bold text-center mb-16">
        Loved By Investors
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {reviews.map((review) => (
          <div
            key={review}
            className="border border-zinc-800 rounded-2xl p-8"
          >
            <p className="text-zinc-400 text-lg">
              "{review}"
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}