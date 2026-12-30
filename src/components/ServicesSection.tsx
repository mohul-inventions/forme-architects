import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/studioData";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-label="Architectural Disciplines"
      className="border-t border-[#181715]/12 bg-[#F6F2EA] px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-sans-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-[#B85D3E]">
              Disciplines
            </p>
            <h2 className="mt-3 font-serif-display text-4xl font-medium leading-[1.02] tracking-tight text-[#181715] md:text-6xl">
              Architecture as a quiet
              <span className="italic"> dialogue</span> with place.
            </h2>
          </div>
          <p className="max-w-md font-sans-ui text-sm leading-relaxed text-[#181715]/75">
            From coastal residences in Alibaug to cultural galleries in Bengaluru, our practice
            integrates structure, interiority, and landscape into one continuous gesture.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.number}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#181715]/12 bg-[#EAE3D5]/45 p-7 transition-all duration-500 hover:border-[#B85D3E]/50 hover:bg-[#EAE3D5]/80 md:p-9"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif-display text-2xl italic text-[#B85D3E]">
                    {service.number}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-[#181715]/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B85D3E]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-6 font-serif-display text-3xl font-medium tracking-tight text-[#181715]">
                  {service.title}
                </h3>
                <p className="mt-1 font-sans-ui text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6F685F]">
                  {service.subtitle}
                </p>
                <p className="mt-4 font-sans-ui text-sm leading-relaxed text-[#181715]/80">
                  {service.description}
                </p>
              </div>

              <ul className="mt-8 flex flex-wrap gap-2 border-t border-[#181715]/10 pt-5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[#181715]/15 bg-[#F6F2EA] px-3 py-1 font-sans-ui text-[10px] font-medium tracking-[0.12em] uppercase text-[#181715]/75"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
