const reviews = [
  {
    name: "Ahmad Razif",
    role: "Director",
    company: "Razif Holdings Sdn Bhd",
    rating: 5,
    quote:
      "AL Corporation transformed our entire office space in under three weeks. The attention to detail is extraordinary — every desk, cabinet, and partition was delivered on spec and on time. Our team productivity has visibly improved.",
    initials: "AR",
  },
  {
    name: "Sarah Lim",
    role: "Founder & CEO",
    company: "Lim Interior Studio",
    rating: 5,
    quote:
      "As an interior designer, I've worked with many furniture suppliers. AL Corporation stands alone in terms of precision and communication. They understand both aesthetics and structural requirements. My go-to partner for all bespoke pieces.",
    initials: "SL",
  },
  {
    name: "Priya Nadarajan",
    role: "Operations Manager",
    company: "TechSpace KL",
    rating: 5,
    quote:
      "We outfitted 60 workstations for our new office. The ergonomic chairs and standing desks AL Corp supplied are excellent quality. The after-sales team is responsive and professional. Highly recommended for growing SMEs.",
    initials: "PN",
  },
  {
    name: "Tan Wei Jian",
    role: "Homeowner",
    company: "Mont Kiara, KL",
    rating: 5,
    quote:
      "I wanted a fully custom wardrobe system and dining set. AL Corporation delivered beyond my expectations — the wood finish, the hardware quality, and the installation crew were all exceptional. My home feels like a showroom now.",
    initials: "TW",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill={i < count ? "#B8935A" : "none"}
          stroke={i < count ? "#B8935A" : "#DDD6CC"}
        >
          <path
            d="M7 1l1.545 3.13 3.455.502-2.5 2.435.59 3.433L7 8.902l-3.09 1.598.59-3.433L2 4.632l3.455-.502L7 1z"
            strokeWidth="0.8"
          />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-28 lg:py-36 px-6 bg-cream-dark">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <p className="text-gold text-xs font-medium tracking-[0.25em] uppercase mb-4">
              Client Testimonials
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-semibold text-charcoal leading-tight">
              Words From Those
              <br />
              We&apos;ve Served
            </h2>
          </div>
          <div className="flex items-center gap-3 text-muted text-sm">
            <span className="font-[family-name:var(--font-playfair)] text-4xl font-semibold text-charcoal">4.9</span>
            <div>
              <StarRating count={5} />
              <span className="text-xs mt-1 block">Average across 200+ reviews</span>
            </div>
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="bg-surface rounded-2xl p-8 flex flex-col gap-6 border border-border hover:border-gold/30 hover:shadow-lg transition-all duration-300"
            >
              {/* Top row */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-charcoal flex items-center justify-center text-gold font-semibold text-sm font-[family-name:var(--font-playfair)]">
                    {review.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal text-sm">{review.name}</p>
                    <p className="text-muted text-xs mt-0.5">
                      {review.role} · {review.company}
                    </p>
                  </div>
                </div>
                <StarRating count={review.rating} />
              </div>

              {/* Quote */}
              <blockquote className="text-muted text-sm leading-relaxed border-l-2 border-gold pl-4">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
