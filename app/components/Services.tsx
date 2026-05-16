const services = [
  {
    dark: false,
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="3" y="21" width="30" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 21V14a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v7" stroke="currentColor" strokeWidth="1.5" />
        <path d="M13 9V6h10v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "[Service 1]",
    description:
      "Precision-crafted pieces built to your exact specifications. From concept sketches to finished product, we bring your vision to life.",
  },
  {
    dark: true,
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="2" y="10" width="32" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="6" y="16" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="17" y="16" width="11" height="9" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 15h32" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 10V5M27 10V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "[Service 2]",
    description:
      "Ergonomic and professional workspaces for SMEs and corporations. Boost productivity with furniture designed for the modern office.",
  },
  {
    dark: false,
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M4 30V16l14-11 14 11v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 30V22h10v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M4 30h28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "[Service 3]",
    description:
      "Complete residential furniture solutions that balance warmth, aesthetics, and function for every room in your home.",
  },
];

export default function Services() {
  return (
    <div id="services">
      {services.map((service, i) => (
        <section
          key={i}
          className={`py-32 lg:py-44 px-6 text-center ${
            service.dark ? "bg-charcoal" : "bg-white"
          }`}
        >
          <div className="max-w-2xl mx-auto flex flex-col items-center gap-7">
            {/* Icon */}
            <div
              className={`w-16 h-16 flex items-center justify-center rounded-2xl ${
                service.dark
                  ? "bg-gold/15 text-gold"
                  : "bg-gold/10 text-gold"
              }`}
            >
              {service.icon}
            </div>

            {/* Title */}
            <h2
              className={`font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight ${
                service.dark ? "text-white" : "text-charcoal"
              }`}
            >
              {service.title}
            </h2>

            {/* Description */}
            <p
              className={`text-lg leading-relaxed max-w-lg ${
                service.dark ? "text-white/55" : "text-muted"
              }`}
            >
              {service.description}
            </p>

            {/* Text link — Apple style */}
            <a
              href="#contact"
              className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
                service.dark
                  ? "text-gold hover:text-gold-light"
                  : "text-charcoal hover:text-gold"
              }`}
            >
              Learn more
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </section>
      ))}
    </div>
  );
}
