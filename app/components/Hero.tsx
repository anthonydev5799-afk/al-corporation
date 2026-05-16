export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-white px-6 text-center">
      {/* Gold accent line — top */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, #B8935A 40%, #B8935A 60%, transparent)" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto pt-28 pb-24">
        {/* Eyebrow */}
        <p className="text-gold text-xs font-medium tracking-[0.3em] uppercase mb-6">
          AL Corporation
        </p>

        {/* Headline — very large, Apple-style */}
        <h1 className="font-[family-name:var(--font-playfair)] text-charcoal text-6xl sm:text-7xl lg:text-[96px] font-semibold leading-[1.02] tracking-tight mb-6">
          Crafting Space
          <br />
          <span className="text-gold">that More Inspire.</span>
        </h1>

        {/* Short caption — Apple keeps this to 1–2 lines */}
        <p className="text-muted text-xl max-w-xl mx-auto leading-relaxed mb-10">
          Premium furniture for businesses and homes that demand the best.
        </p>

        {/* CTAs — Apple style: one filled, one text link */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href="#services"
            className="px-7 py-3.5 bg-gold text-charcoal text-sm font-semibold rounded-full hover:bg-gold-light transition-colors tracking-wide"
          >
            Explore Collections
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-charcoal text-sm font-medium hover:text-gold transition-colors"
          >
            Get a Free Quote
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-6 right-6 h-px bg-border" />
    </section>
  );
}
