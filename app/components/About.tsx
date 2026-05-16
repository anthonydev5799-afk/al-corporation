const pillars = [
  { label: "Precision Engineering", desc: "Every joint, cut, and finish is held to exacting tolerances." },
  { label: "Sustainable Materials", desc: "We source responsibly — FSC-certified wood and eco-friendly finishes." },
  { label: "Artisan Craftsmanship", desc: "Decades of hands-on expertise in every piece we make." },
  { label: "Innovation-Driven", desc: "Blending traditional craft with modern manufacturing technology." },
];

export default function About() {
  return (
    <section id="about" className="py-28 lg:py-36 px-6 bg-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        {/* Text side */}
        <div>
          <p className="text-gold text-xs font-medium tracking-[0.25em] uppercase mb-5">
            About AL Corporation
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-semibold text-white leading-tight mb-8">
            Built on a Legacy of
            <br />
            <span className="text-gold">Excellence</span>
          </h2>
          <p className="text-white/60 text-base leading-relaxed mb-6">
            Founded over a decade ago, AL Corporation has grown from a small
            workshop into Malaysia&apos;s trusted furniture partner for SMEs and
            discerning homeowners. We believe that great spaces start with great
            furniture — and great furniture starts with the right partner.
          </p>
          <p className="text-white/60 text-base leading-relaxed mb-12">
            Our team of designers, engineers, and craftsmen work together under
            one roof to ensure every piece meets our uncompromising standard of
            quality — from the first sketch to the final polish.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-7 py-3.5 bg-gold text-charcoal text-sm font-semibold rounded-full hover:bg-gold-light transition-colors"
          >
            Work With Us
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </a>
        </div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10">
          {pillars.map((p, i) => (
            <div key={i} className="bg-charcoal p-8 flex flex-col gap-3">
              <div className="w-8 h-px bg-gold mb-2" />
              <h4 className="text-white font-semibold text-base">{p.label}</h4>
              <p className="text-white/50 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
