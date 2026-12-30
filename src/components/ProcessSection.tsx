import * as React from "react";
import { PROCESS_STAGES } from "@/data/studioData";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <section
      id="process"
      aria-label="Creative Process"
      className="bg-[#181715] px-5 py-20 text-[#F6F2EA] md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Lead */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="font-sans-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-[#B85D3E]">
                Creative Process
              </p>
              <h2 className="mt-3 font-serif-display text-4xl font-medium leading-[1.02] tracking-tight md:text-6xl">
                How raw earth becomes <span className="italic text-[#EAE3D5]">shelter</span>.
              </h2>
              <p className="mt-5 max-w-md font-sans-ui text-sm leading-relaxed text-[#F6F2EA]/70">
                Every commission unfolds through four deliberate chapters—honoring local climate,
                handcrafted Indian stone, and timeless spatial proportion.
              </p>

              {/* Progress Indicator */}
              <div className="mt-10 hidden items-center gap-3 lg:flex">
                {PROCESS_STAGES.map((stage, i) => (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Select process stage ${stage.step}: ${stage.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeIndex === i ? "w-10 bg-[#B85D3E]" : "w-4 bg-[#F6F2EA]/25 hover:bg-[#F6F2EA]/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Stages */}
          <div className="flex flex-col divide-y divide-[#F6F2EA]/12 lg:col-span-7">
            {PROCESS_STAGES.map((stage, i) => {
              const active = activeIndex === i;
              return (
                <div
                  key={stage.step}
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  tabIndex={0}
                  className={`group cursor-pointer py-8 transition-all duration-500 first:pt-0 focus:outline-none ${
                    active ? "opacity-100" : "opacity-65 hover:opacity-95"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-serif-display text-2xl italic transition-colors duration-300 md:text-3xl ${
                          active ? "text-[#B85D3E]" : "text-[#F6F2EA]/45"
                        }`}
                      >
                        {stage.step}
                      </span>
                      <div>
                        <h3 className="font-serif-display text-2xl font-medium tracking-tight md:text-4xl">
                          {stage.title}
                        </h3>
                        <p className="mt-1 font-sans-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#B85D3E]">
                          {stage.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 pl-10 font-sans-ui text-sm leading-relaxed text-[#F6F2EA]/75 md:pl-12">
                    {stage.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
