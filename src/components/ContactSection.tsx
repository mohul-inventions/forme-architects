import * as React from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { STUDIO_INFO } from "@/data/studioData";

export function ContactSection() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [typology, setTypology] = React.useState("Private Villa");
  const [city, setCity] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-label="Contact and Commissions"
      className="bg-[#F6F2EA] px-5 py-20 text-[#181715] md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Studio Information */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-sans-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-[#B85D3E]">
                Commissions & Inquiries
              </p>
              <h2 className="mt-3 font-serif-display text-4xl font-medium leading-[1.02] tracking-tight md:text-6xl">
                Let us shape your next <span className="italic">landmark</span>.
              </h2>
              <p className="mt-5 max-w-md font-sans-ui text-sm leading-relaxed text-[#181715]/75">
                We accept a select number of residential, hospitality, and cultural commissions each
                year across India. Share your site details to schedule a private consultation.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#181715]/12 pt-8 sm:grid-cols-2 lg:grid-cols-1">
              {STUDIO_INFO.studios.map((studio) => (
                <div key={studio.city}>
                  <h3 className="font-sans-ui text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B85D3E]">
                    {studio.city} Atelier
                  </h3>
                  <p className="mt-1.5 font-sans-ui text-sm leading-relaxed text-[#181715]/80">
                    {studio.address}
                  </p>
                </div>
              ))}
              <div>
                <h3 className="font-sans-ui text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B85D3E]">
                  Direct Correspondence
                </h3>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="mt-1.5 block font-sans-ui text-sm font-medium text-[#181715] underline decoration-[#B85D3E]/50 underline-offset-4 hover:decoration-[#B85D3E]"
                >
                  {STUDIO_INFO.email}
                </a>
                <p className="mt-1 font-sans-ui text-xs text-[#6F685F]">{STUDIO_INFO.phone}</p>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="rounded-2xl border border-[#181715]/12 bg-[#EAE3D5]/55 p-6 md:p-10 lg:col-span-7">
            {submitted ? (
              <div className="flex min-h-[380px] flex-col items-start justify-center gap-4">
                <CheckCircle2 className="h-10 w-10 text-[#B85D3E]" aria-hidden="true" />
                <h3 className="font-serif-display text-3xl font-medium tracking-tight">
                  Thank you, {name}.
                </h3>
                <p className="max-w-md font-sans-ui text-sm leading-relaxed text-[#181715]/75">
                  Your architectural brief for <span className="font-medium">{typology}</span>
                  {city ? ` in ${city}` : ""} has been received. A senior partner will respond
                  within two business days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setCity("");
                    setMessage("");
                  }}
                  className="mt-2 rounded-full border border-[#181715] px-5 py-2 font-sans-ui text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors hover:bg-[#181715] hover:text-[#F6F2EA]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-sans-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#181715]/70"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="mt-2 w-full border-b border-[#181715]/25 bg-transparent py-2.5 font-sans-ui text-sm text-[#181715] placeholder:text-[#181715]/35 focus:border-[#B85D3E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-sans-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#181715]/70"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@example.in"
                      className="mt-2 w-full border-b border-[#181715]/25 bg-transparent py-2.5 font-sans-ui text-sm text-[#181715] placeholder:text-[#181715]/35 focus:border-[#B85D3E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-typology"
                      className="block font-sans-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#181715]/70"
                    >
                      Project Typology
                    </label>
                    <select
                      id="contact-typology"
                      value={typology}
                      onChange={(e) => setTypology(e.target.value)}
                      className="mt-2 w-full border-b border-[#181715]/25 bg-transparent py-2.5 font-sans-ui text-sm text-[#181715] focus:border-[#B85D3E] focus:outline-none"
                    >
                      <option value="Private Villa">Private Villa</option>
                      <option value="Contemporary Apartment">Contemporary Apartment</option>
                      <option value="Commercial & Hospitality">Commercial & Hospitality</option>
                      <option value="Heritage Restoration">Heritage Restoration</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-city"
                      className="block font-sans-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#181715]/70"
                    >
                      Site Location / City
                    </label>
                    <input
                      id="contact-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Alibaug / Bengaluru / Mumbai"
                      className="mt-2 w-full border-b border-[#181715]/25 bg-transparent py-2.5 font-sans-ui text-sm text-[#181715] placeholder:text-[#181715]/35 focus:border-[#B85D3E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="block font-sans-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#181715]/70"
                  >
                    Project Brief & Timeline
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your site, approximate area, and vision..."
                    className="mt-2 w-full resize-none border-b border-[#181715]/25 bg-transparent py-2.5 font-sans-ui text-sm text-[#181715] placeholder:text-[#181715]/35 focus:border-[#B85D3E] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#181715] px-7 py-3.5 font-sans-ui text-[11px] font-semibold tracking-[0.18em] uppercase text-[#F6F2EA] transition-all duration-300 hover:bg-[#B85D3E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181715]"
                  >
                    Submit Architectural Brief
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
