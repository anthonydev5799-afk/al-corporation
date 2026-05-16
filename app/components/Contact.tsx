"use client";

import { useState, FormEvent } from "react";

const services = [
  "Custom Furniture Design",
  "Office Solutions",
  "Home Interiors",
  "Material Sourcing",
  "Delivery & Installation",
  "After-Sales Support",
  "Other",
];

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitting(false);
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-cream border border-border rounded-xl px-4 py-3.5 text-sm text-charcoal placeholder-muted focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors";

  return (
    <section id="contact" className="py-28 lg:py-36 px-6 bg-cream">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
        {/* Left — info */}
        <div>
          <p className="text-gold text-xs font-medium tracking-[0.25em] uppercase mb-5">
            Get In Touch
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-semibold text-charcoal leading-tight mb-8">
            Let&apos;s Build Something
            <br />
            Exceptional Together
          </h2>
          <p className="text-muted text-base leading-relaxed mb-12">
            Tell us about your project and we&apos;ll get back to you within one
            business day with a personalised consultation.
          </p>

          <div className="flex flex-col gap-6">
            {[
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 2C7.24 2 5 4.24 5 7c0 4 5 11 5 11s5-7 5-11c0-2.76-2.24-5-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                label: "Visit Us",
                value: "Level 3, Wisma AL Corp, Jalan Ampang, 50450 Kuala Lumpur",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3 5a2 2 0 0 1 2-2h1.5a1 1 0 0 1 .95.68l1 3a1 1 0 0 1-.23 1.02l-1.2 1.2a9 9 0 0 0 4.08 4.08l1.2-1.2a1 1 0 0 1 1.02-.23l3 1a1 1 0 0 1 .68.95V15a2 2 0 0 1-2 2C7.16 17 3 12.84 3 8V5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ),
                label: "Call Us",
                value: "+60 3-2181 9000",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M2 7l8 5 8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ),
                label: "Email Us",
                value: "hello@alcorporation.com.my",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wide mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-sm text-charcoal leading-relaxed">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div className="bg-surface rounded-3xl p-8 lg:p-10 border border-border">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-6 py-12">
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M6 16l8 8L26 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-charcoal">
                Message Sent!
              </h3>
              <p className="text-muted text-sm max-w-xs leading-relaxed">
                Thank you for reaching out. Our team will contact you within one
                business day.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", email: "", phone: "", company: "", service: "", message: "" });
                }}
                className="px-6 py-2.5 border border-border rounded-full text-sm text-charcoal hover:border-gold transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-charcoal mb-2">
                Send Us a Message
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-muted uppercase tracking-wide">Full Name *</label>
                  <input
                    required
                    type="text"
                    name="name"
                    placeholder="Ahmad Razif"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-muted uppercase tracking-wide">Email *</label>
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="ahmad@company.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-muted uppercase tracking-wide">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+60 12-345 6789"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-muted uppercase tracking-wide">Company</label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Your Company Sdn Bhd"
                    value={form.company}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-muted uppercase tracking-wide">Service Interested In</label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select a service...</option>
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-muted uppercase tracking-wide">Message *</label>
                <textarea
                  required
                  name="message"
                  placeholder="Tell us about your project, timeline, and any specific requirements..."
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className={`${inputClass} resize-none`}
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-charcoal text-white text-sm font-semibold rounded-xl hover:bg-brown transition-colors disabled:opacity-60 tracking-wide mt-2"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>
              <p className="text-center text-xs text-muted">
                We typically respond within 1 business day.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
