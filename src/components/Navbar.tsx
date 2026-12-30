import * as React from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <nav
        aria-label="Primary Navigation"
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#F6F2EA]/88 backdrop-blur-md border-b border-[#181715]/10 py-3.5"
            : "bg-transparent py-5 md:py-7"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
          {/* Geometric Monogram + Brand */}
          <a
            href="#top"
            className="group flex items-center gap-3 text-[#181715] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181715]"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-500 group-hover:rotate-90"
            >
              <rect x="2" y="2" width="24" height="24" stroke="currentColor" strokeWidth="1.25" />
              <path d="M9 26V14C9 11.2386 11.2386 9 14 9C16.7614 9 19 11.2386 19 14V26" stroke="currentColor" strokeWidth="1.25" />
              <circle cx="14" cy="14" r="2" fill="#B85D3E" />
            </svg>
            <span className="font-sans-ui text-[11px] font-semibold tracking-[0.22em] uppercase">
              Forme Architects
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="relative font-sans-ui text-[11px] font-medium tracking-[0.16em] uppercase text-[#181715]/80 transition-colors hover:text-[#181715] after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#B85D3E] after:transition-all after:duration-300 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181715]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#181715] px-4 py-2 font-sans-ui text-[10px] font-semibold tracking-[0.16em] uppercase text-[#181715] transition-all duration-300 hover:bg-[#181715] hover:text-[#F6F2EA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181715]"
            >
              Inquire
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex items-center justify-center rounded-full border border-[#181715]/25 p-2 text-[#181715] transition-colors hover:bg-[#181715] hover:text-[#F6F2EA] md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#181715] px-6 py-8 text-[#F6F2EA] md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="font-sans-ui text-[11px] font-semibold tracking-[0.22em] uppercase text-[#F6F2EA]/80">
              Forme Architects
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="rounded-full border border-[#F6F2EA]/25 p-2 text-[#F6F2EA]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map((link, idx) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline gap-4 font-serif-display text-4xl font-medium tracking-tight text-[#F6F2EA] transition-colors hover:text-[#B85D3E]"
                >
                  <span className="font-sans-ui text-xs tracking-[0.16em] text-[#B85D3E]">
                    0{idx + 1}
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="border-t border-[#F6F2EA]/15 pt-6 font-sans-ui text-xs tracking-[0.12em] text-[#F6F2EA]/70">
            <p className="uppercase">Spaces that speak. Designs that last.</p>
            <a
              href="mailto:studio@formearchitects.in"
              className="mt-2 inline-block text-[#F6F2EA] underline decoration-[#B85D3E] underline-offset-4"
            >
              studio@formearchitects.in
            </a>
          </div>
        </div>
      )}
    </>
  );
}
