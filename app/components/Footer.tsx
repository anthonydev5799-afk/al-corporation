import Logo from "./Logo";

const footerLinks = {
  Services: [
    "Custom Furniture",
    "Office Solutions",
    "Home Interiors",
    "Material Sourcing",
    "Installation",
    "After-Sales",
  ],
  Company: ["About Us", "Our Process", "Portfolio", "Careers", "News"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      {/* Top CTA band */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-3xl font-semibold mb-2">
              Ready to Transform Your Space?
            </h3>
            <p className="text-white/50 text-sm">
              Talk to our design consultants — free, no obligation.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 px-8 py-4 bg-gold text-charcoal text-sm font-semibold rounded-full hover:bg-gold-light transition-colors"
          >
            Start a Project
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
        {/* Brand column */}
        <div className="col-span-2 lg:col-span-2 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <Logo size={36} />
            <span className="font-semibold text-sm tracking-widest uppercase text-white">
              AL Corporation
            </span>
          </div>
          <p className="text-white/50 text-sm leading-relaxed max-w-xs">
            Malaysia&apos;s premier furniture partner for SMEs and modern homes.
            Precision-crafted. Thoughtfully designed. Built to last.
          </p>
          <div className="flex flex-col gap-1.5 mt-1">
            <a href="tel:+6088888888" className="text-white/60 hover:text-gold transition-colors text-sm">
              +608-888-8888
            </a>
            <a href="mailto:xxx@gmail.com" className="text-white/60 hover:text-gold transition-colors text-sm">
              xxx@gmail.com
            </a>
          </div>
          <div className="flex gap-3 mt-1">
            {["facebook", "instagram", "linkedin"].map((platform) => (
              <a
                key={platform}
                href="#"
                aria-label={platform}
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:border-gold hover:text-gold transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  {platform === "facebook" && (
                    <path d="M9 5.5V4a.5.5 0 0 1 .5-.5H11V2h-1.5A2.5 2.5 0 0 0 7 4.5v1H5.5V7H7v7h2V7h1.5l.5-1.5H9z" />
                  )}
                  {platform === "instagram" && (
                    <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm0 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm4.5-5.5a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0zM8 2C5.9 2 5.6 2 4.8 2.1c-.8.1-1.3.2-1.8.4a3.6 3.6 0 0 0-1.3.9c-.4.4-.7.8-.9 1.3-.2.5-.3 1-.4 1.8C2 7.2 2 7.4 2 9.5s0 2.3.1 3.1c.1.8.2 1.3.4 1.8.2.5.5.9.9 1.3.4.4.8.7 1.3.9.5.2 1 .3 1.8.4.8.1 1 .1 3.1.1s2.3 0 3.1-.1c.8-.1 1.3-.2 1.8-.4a3.6 3.6 0 0 0 1.3-.9c.4-.4.7-.8.9-1.3.2-.5.3-1 .4-1.8.1-.8.1-1 .1-3.1s0-2.3-.1-3.1c-.1-.8-.2-1.3-.4-1.8a3.6 3.6 0 0 0-.9-1.3c-.4-.4-.8-.7-1.3-.9-.5-.2-1-.3-1.8-.4C10.3 2 10.1 2 8 2zm0 1c2 0 2.3 0 3 .1.7.1 1.1.2 1.4.3.3.1.6.3.9.5.2.2.4.5.5.9.1.3.2.7.3 1.4 0 .7.1 1 .1 3s0 2.3-.1 3c-.1.7-.2 1.1-.3 1.4-.1.3-.3.6-.5.9-.2.2-.5.4-.9.5-.3.1-.7.2-1.4.3-.7 0-1 .1-3 .1s-2.3 0-3-.1c-.7-.1-1.1-.2-1.4-.3a2.6 2.6 0 0 1-.9-.5 2.6 2.6 0 0 1-.5-.9c-.1-.3-.2-.7-.3-1.4C3 11.8 3 11.5 3 9.5s0-2.3.1-3c.1-.7.2-1.1.3-1.4.1-.3.3-.6.5-.9.2-.2.5-.4.9-.5.3-.1.7-.2 1.4-.3.7 0 1-.1 3-.1z" />
                  )}
                  {platform === "linkedin" && (
                    <path d="M3.5 5.5h2v7h-2v-7zm1-3a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zm3 3h2v1c.3-.6 1-1.2 2-1.2 1.8 0 2.5 1.1 2.5 3v4.2h-2V9c0-1-.3-1.5-1-1.5s-1.5.5-1.5 1.5v3.5h-2v-7z" />
                  )}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([group, links]) => (
          <div key={group} className="flex flex-col gap-4">
            <h4 className="text-white text-xs font-semibold tracking-[0.2em] uppercase">{group}</h4>
            <ul className="flex flex-col gap-2.5">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/45 text-sm hover:text-gold transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>© {new Date().getFullYear()} AL Corporation Sdn Bhd. All rights reserved.</p>
          <div className="flex gap-2 items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
            <span>Kuala Lumpur, Malaysia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
