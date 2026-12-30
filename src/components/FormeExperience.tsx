import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECTS,
  MANIFESTO_LINES,
  STUDIO_METRICS,
  STUDIO_INFO,
  type ProjectItem,
} from "@/data/studioData";
import {
  T,
  LOADER_END,
  clamp01,
  span,
  easeOut3,
  easeInOut3,
  isReducedMotion,
  swooshAt,
  inkLife,
  INK_FRAG,
  LOADER_FRAG,
  makeGl,
  uploadTex,
  paintTextMask,
  drawMetaballs,
  type BlobPoint,
} from "@/lib/webgl";
import { Navbar } from "@/components/Navbar";
import { ServicesSection } from "@/components/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ContactSection } from "@/components/ContactSection";
import { ProjectModal } from "@/components/ProjectModal";

export function FormeExperience() {
  const [selectedProject, setSelectedProject] = React.useState<ProjectItem | null>(null);

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const heroRef = React.useRef<HTMLElement | null>(null);
  const loaderRef = React.useRef<HTMLDivElement | null>(null);
  const loaderCanvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const inkRef = React.useRef<HTMLCanvasElement | null>(null);
  const nameRef = React.useRef<HTMLSpanElement | null>(null);
  const scriptRef = React.useRef<HTMLSpanElement | null>(null);
  const heroImgRef = React.useRef<HTMLDivElement | null>(null);
  const heroImgElRef = React.useRef<HTMLImageElement | null>(null);
  const reelRef = React.useRef<HTMLElement | null>(null);
  const reelCardRef = React.useRef<HTMLDivElement | null>(null);
  const reelImgRef = React.useRef<HTMLImageElement | null>(null);
  const aboutRef = React.useRef<HTMLElement | null>(null);
  const edgeRef = React.useRef<SVGPathElement | null>(null);
  const worksRef = React.useRef<HTMLElement | null>(null);
  const worksCanvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const footRef = React.useRef<HTMLElement | null>(null);
  const footCanvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const signRef = React.useRef<HTMLHeadingElement | null>(null);

  React.useEffect(() => {
    const root = rootRef.current;
    const hero = heroRef.current;
    if (!root || !hero) return;

    const still = isReducedMotion();
    let alive = true;

    let t0 = -1;
    const now = () => performance.now() / 1000;
    const clock = () => (t0 < 0 ? 0 : still ? 99 : now() - t0);

    const pics = [heroImgElRef.current, reelImgRef.current].filter(Boolean) as HTMLImageElement[];
    const ready = Promise.all(
      pics.map((im) =>
        im.complete
          ? Promise.resolve()
          : new Promise<void>((r) => {
              im.onload = () => r();
              im.onerror = () => r();
            })
      )
    );
    Promise.race([ready, new Promise((r) => setTimeout(r, 3500))]).then(() => {
      if (alive) t0 = now();
    });

    // Loader
    const loaderEl = loaderRef.current;
    const lc = loaderCanvasRef.current;
    const lg = !still && lc ? makeGl(lc, LOADER_FRAG) : null;
    if ((still || !lg) && loaderEl) loaderEl.style.display = "none";

    // Liquid ink renderers
    const inkGl = inkRef.current ? makeGl(inkRef.current, INK_FRAG) : null;
    const worksGl = worksCanvasRef.current ? makeGl(worksCanvasRef.current, INK_FRAG) : null;
    const footGl = footCanvasRef.current ? makeGl(footCanvasRef.current, INK_FRAG) : null;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const sizeCanvas = (c: HTMLCanvasElement | null, box: HTMLElement | null) => {
      if (!c || !box) return { w: 1, h: 1 };
      const r = box.getBoundingClientRect();
      const w = Math.max(1, Math.round(r.width));
      const h = Math.max(1, Math.round(r.height));
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      return { w, h };
    };

    const paintHeroMask = () => {
      if (!inkGl || !inkRef.current) return;
      const c = document.createElement("canvas");
      c.width = inkRef.current.width;
      c.height = inkRef.current.height;
      const x = c.getContext("2d");
      if (!x) return;
      const o = hero.getBoundingClientRect();
      for (const el of [nameRef.current, scriptRef.current]) {
        if (el) paintTextMask(x, el, o, dpr);
      }
      uploadTex(inkGl, c);
    };

    const paintSignMask = () => {
      if (!footGl || !footCanvasRef.current || !footRef.current || !signRef.current) return;
      const c = document.createElement("canvas");
      c.width = footCanvasRef.current.width;
      c.height = footCanvasRef.current.height;
      const x = c.getContext("2d");
      if (!x) return;
      paintTextMask(x, signRef.current, footRef.current.getBoundingClientRect(), dpr);
      uploadTex(footGl, c);
    };

    const paintTiles = () => {
      const sec = worksRef.current;
      const cv = worksCanvasRef.current;
      if (!worksGl || !sec || !cv) return;
      const c = document.createElement("canvas");
      c.width = cv.width;
      c.height = cv.height;
      const x = c.getContext("2d");
      if (!x) return;
      const o = sec.getBoundingClientRect();
      x.scale(dpr, dpr);
      x.fillStyle = "#F6F2EA";
      x.fillRect(0, 0, c.width, c.height);

      const cards = Array.from(sec.querySelectorAll("[data-project-card]")) as HTMLElement[];
      cards.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const proj = PROJECTS[i];
        if (!proj) return;
        x.fillStyle = proj.tileColor;
        x.fillRect(r.left - o.left, r.top - o.top, r.width + 1, r.height + 1);
        x.save();
        x.beginPath();
        x.rect(r.left - o.left, r.top - o.top, r.width, r.height);
        x.clip();
        x.fillStyle = "rgba(24, 23, 21, 0.16)";
        x.font = `italic 500 ${Math.round(r.width * 0.19)}px 'Cormorant Garamond', Georgia, serif`;
        x.textBaseline = "middle";
        x.fillText(proj.title, r.left - o.left + r.width * 0.04, r.top - o.top + r.height * 0.25);
        x.restore();
      });
      uploadTex(worksGl, c);
    };

    let heroBox = { w: 1, h: 1 };
    let nameBox = { top: 1, h: 1 };
    let worksBox = { w: 1, h: 1 };
    let footBox = { w: 1, h: 1 };

    const layout = () => {
      heroBox = sizeCanvas(inkRef.current, hero);
      if (nameRef.current) {
        const nr = nameRef.current.getBoundingClientRect();
        nameBox = { top: nr.top - hero.getBoundingClientRect().top, h: Math.max(1, nr.height) };
      }
      sizeCanvas(lc, hero);
      worksBox = sizeCanvas(worksCanvasRef.current, worksRef.current);
      footBox = sizeCanvas(footCanvasRef.current, footRef.current);
      paintHeroMask();
      paintSignMask();
      paintTiles();
    };
    layout();

    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts && fonts.ready) fonts.ready.then(() => alive && layout());
    const ro = new ResizeObserver(() => layout());
    ro.observe(root);

    let px = -1e4;
    let py = -1e4;
    let lastPx = -1e4;
    let lastPy = -1e4;
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const heroTrail: BlobPoint[] = [];
    const footTrail: BlobPoint[] = [];
    const pushTrail = (trail: BlobPoint[], x: number, y: number, r: number, hold: number, born = now()) => {
      trail.push({ x, y, r, born, hold });
      if (trail.length > 50) trail.shift();
    };

    const chain = Array.from({ length: 9 }, () => ({ x: 0, y: 0 }));
    let chainInit = false;

    const inView = (el: Element | null) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.bottom > -60 && r.top < window.innerHeight + 60;
    };

    let raf = 0;
    let wander = 0;
    let swooshU = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const t = clock();
      const tn = now();
      const vh = window.innerHeight;

      // 1. Intro Loader
      if (lg && loaderEl) {
        if (t < LOADER_END + 0.05) {
          const g = lg.gl;
          g.viewport(0, 0, g.canvas.width, g.canvas.height);
          g.uniform2f(lg.u("uRes"), g.canvas.width, g.canvas.height);
          g.uniform1f(lg.u("uDpr"), dpr);
          g.uniform1f(lg.u("uT"), t);
          g.drawArrays(g.TRIANGLES, 0, 3);
          loaderEl.style.opacity = String(1 - easeOut3(span(t, T.loaderOut)));
        } else if (loaderEl.style.display !== "none") {
          loaderEl.style.display = "none";
        }
      }

      // 2. Hero Script Reveal & Centerpiece Float
      const sk = scriptRef.current;
      if (sk) {
        sk.style.setProperty(
          "--w",
          (still ? 100 : easeInOut3(span(t, T.scriptWrite)) * 100).toFixed(1) + "%"
        );
      }

      const hi = heroImgRef.current;
      if (hi) {
        const k = still ? 1 : easeOut3(span(t, T.imageIn));
        const bob = still ? 0 : Math.sin(tn * 1.1) * 6;
        hi.style.opacity = k.toFixed(3);
        hi.style.transform = `translate3d(0, ${((1 - k) * 32 + bob).toFixed(1)}px, 0)`;
      }

      // 3. Hero Liquid Ink Trail
      if (inkGl && inView(hero)) {
        const hr = hero.getBoundingClientRect();
        const blobs: { x: number; y: number; r: number }[] = [];
        const unit = nameBox.h / 180;

        if (!still && t >= T.heroIn) {
          const dropK = easeOut3(span(t, [T.heroIn, T.heroIn + 0.5]));
          for (let j = 0; j < 14; j++) {
            const u = j / 13;
            const wob = Math.sin(tn * 1.6 - u * 4) * 5 * (1 - u);
            blobs.push({
              x: heroBox.w * (0.24 + 0.13 * u) + wob,
              y:
                nameBox.top +
                nameBox.h * (0.04 - 0.36 * u + 0.1 * u * u) +
                Math.sin(tn * 2.0 - u * 3) * 3 * u,
              r: Math.max(12, 36 * (1 - u)) * unit * dropK,
            });
          }

          if (t < T.swoosh[1] + 0.05) {
            const u = easeInOut3(span(t, T.swoosh));
            const step = 36 * unit;
            while (swooshU < u) {
              const p = swooshAt(swooshU);
              const hx = p[0] * heroBox.w;
              const hy = nameBox.top + p[1] * nameBox.h;
              const last = heroTrail[heroTrail.length - 1];
              if (!last || Math.hypot(last.x - hx, last.y - hy) >= step) {
                pushTrail(
                  heroTrail,
                  hx,
                  hy,
                  28 * unit * (0.88 + 0.18 * Math.sin(swooshU * 9)),
                  1.15,
                  tn - (t - T.swoosh[0]) + swooshU * 1.5
                );
              }
              swooshU += 0.004;
            }
          }
        }

        const lx = px - hr.left;
        const ly = py - hr.top;
        if (!still && t > T.heroIn + 0.4 && lx > 0 && ly > 0 && lx < heroBox.w && ly < heroBox.h) {
          const d = Math.hypot(px - lastPx, py - lastPy);
          if (d > 14) {
            const speed = Math.min(1, d / 60);
            const steps = lastPx < -1e3 ? 1 : Math.min(6, Math.ceil(d / 22));
            for (let s2 = 1; s2 <= steps; s2++) {
              const f = s2 / steps;
              pushTrail(
                heroTrail,
                lastPx < -1e3 ? lx : lx - (px - lastPx) * (1 - f),
                lastPx < -1e3 ? ly : ly - (py - lastPy) * (1 - f),
                (18 + 11 * speed) * unit,
                0.36
              );
            }
            lastPx = px;
            lastPy = py;
          }
        }

        for (let i = heroTrail.length - 1; i >= 0; i--) {
          const b = heroTrail[i];
          const k = inkLife(tn - b.born, b.hold);
          if (k <= 0) {
            heroTrail.splice(i, 1);
            continue;
          }
          blobs.push({ x: b.x, y: b.y + (1 - k) * 16 * unit, r: b.r * Math.sqrt(k) });
        }

        drawMetaballs(inkGl, dpr, blobs.slice(-64), 0, [0.094, 0.09, 0.082], tn);
      }

      // 4. Showreel Scroll-to-Full-Bleed
      const reel = reelRef.current;
      const card = reelCardRef.current;
      if (reel && card) {
        const r = reel.getBoundingClientRect();
        const k = still ? 1 : easeInOut3(clamp01(-r.top / (vh * 0.7)));
        const ix = (1 - k) * 11;
        const iy = (1 - k) * 30;
        card.style.clipPath = `inset(${iy.toFixed(2)}% ${ix.toFixed(2)}% 0% ${ix.toFixed(2)}%)`;
        const im = reelImgRef.current;
        if (im) {
          im.style.transform = `translate(-50%,-50%) scale(${(
            1.14 -
            k * 0.1 +
            (still ? 0 : Math.sin(tn * 0.45) * 0.015)
          ).toFixed(4)})`;
        }
      }

      // 5. Curved About Edge & Manifesto Line Rise
      const about = aboutRef.current;
      if (about) {
        const r = about.getBoundingClientRect();
        const k = clamp01((vh - r.top) / (vh * 0.9));
        const edge = edgeRef.current;
        if (edge) {
          const bulge = (1 - k) * 100;
          edge.setAttribute(
            "d",
            `M0,${bulge.toFixed(1)} C25,${(bulge * 0.15).toFixed(1)} 75,${(bulge * 0.15).toFixed(
              1
            )} 100,${bulge.toFixed(1)} L100,101 L0,101 Z`
          );
        }
        const lines = Array.from(about.querySelectorAll("[data-line]")) as HTMLElement[];
        lines.forEach((el, i) => {
          const p = still
            ? 1
            : easeOut3(clamp01((vh * 0.92 - el.getBoundingClientRect().top) / (vh * 0.25) - i * 0.05));
          el.style.transform = `translateY(${((1 - p) * 105).toFixed(1)}%)`;
        });
      }

      // 6. Portfolio Liquid Reveal Blob
      const sec = worksRef.current;
      if (worksGl && sec && inView(sec)) {
        const r = sec.getBoundingClientRect();
        const inside = px > r.left && px < r.right && py > r.top && py < r.bottom;
        if (!still) wander += 0.004;
        const tw = still ? 0 : tn;
        const tx = inside ? px - r.left : worksBox.w * (0.5 + 0.35 * Math.sin(wander * 2.1));
        const ty = inside
          ? py - r.top
          : clamp01((vh * 0.5 - r.top) / Math.max(1, worksBox.h)) * worksBox.h +
            Math.sin(wander * 3.1) * worksBox.h * 0.08;
        if (!chainInit) {
          chain.forEach((c) => {
            c.x = tx;
            c.y = ty;
          });
          chainInit = true;
        }
        chain.forEach((c, i) => {
          const lead = i === 0 ? { x: tx, y: ty } : chain[i - 1];
          const k = still ? 1 : i === 0 ? 0.065 : 0.2;
          c.x += (lead.x - c.x) * k;
          c.y += (lead.y - c.y) * k;
        });
        const base = Math.min(worksBox.w, 1400) * 0.145;
        const blobs = chain.map((c, i) => ({
          x: c.x,
          y: c.y,
          r: base * (1 - i * 0.08) * (1 + 0.11 * Math.sin(tw * 2.2 + i * 1.7)),
        }));
        const head = chain[0];
        for (let j = 0; j < 2; j++) {
          const a2 = tw * (0.9 + j * 0.5) + j * 2.4;
          blobs.push({
            x: head.x + Math.cos(a2) * base * 0.72,
            y: head.y + Math.sin(a2) * base * 0.58,
            r: base * (0.4 - j * 0.08),
          });
        }
        drawMetaballs(worksGl, dpr, blobs, 1, [0, 0, 0], tn);
      }

      // 7. Footer Liquid Ink Trail
      const foot = footRef.current;
      if (footGl && foot && inView(foot)) {
        const r = foot.getBoundingClientRect();
        const lx = px - r.left;
        const ly = py - r.top;
        if (!still && lx > 0 && ly > 0 && lx < footBox.w && ly < footBox.h) {
          const d = Math.hypot(px - lastPx, py - lastPy);
          if (d > 14) {
            const steps = lastPx < -1e3 ? 1 : Math.min(6, Math.ceil(d / 24));
            for (let s2 = 1; s2 <= steps; s2++) {
              const f = s2 / steps;
              pushTrail(
                footTrail,
                lastPx < -1e3 ? lx : lx - (px - lastPx) * (1 - f),
                lastPx < -1e3 ? ly : ly - (py - lastPy) * (1 - f),
                24 + Math.min(1, d / 60) * 15,
                0.55
              );
            }
            lastPx = px;
            lastPy = py;
          }
        }

        const blobs: { x: number; y: number; r: number }[] = [];
        const tw = still ? 0 : tn;
        const enter = still
          ? 1
          : clamp01((vh - r.top) / Math.max(1, Math.min(footBox.h, vh * 0.6)));
        const sx = Math.min(
          footBox.w * 0.8,
          Math.max(footBox.w * 0.2, chainInit ? chain[0].x : footBox.w * 0.5)
        );
        const poolY = footBox.h * 0.36;
        const p1 = clamp01(enter / 0.45);
        const p2 = easeOut3(clamp01((enter - 0.3) / 0.7));

        if (p1 > 0 && p2 < 0.85) {
          const len = p1 * poolY;
          const sr = 14 + 12 * (1 - p2 / 0.85);
          for (let y = -20; y < len; y += sr * 1.2) {
            blobs.push({ x: sx + Math.sin(y * 0.02 + tw * 2) * 4, y, r: sr });
          }
        }
        if (p2 > 0) {
          const spread = 30 + p2 * footBox.w * 0.5;
          const n = Math.min(40, Math.max(2, Math.ceil((2 * spread) / 34)));
          for (let j = 0; j <= n; j++) {
            const u = j / n;
            const bx = sx - spread + u * 2 * spread + Math.sin(tw * 0.3) * 40;
            const taper = Math.sin(Math.PI * u);
            blobs.push({
              x: bx,
              y: poolY + Math.sin(bx * 0.008 + tw * 0.8) * 12 + (u - 0.5) * 30,
              r: (24 + 16 * taper) * (0.7 + 0.3 * p2),
            });
          }
        }

        const room = 64 - blobs.length;
        for (let i = footTrail.length - 1; i >= 0; i--) {
          const b = footTrail[i];
          const k = inkLife(tn - b.born, b.hold);
          if (k <= 0) {
            footTrail.splice(i, 1);
            continue;
          }
          if (footTrail.length - i <= room) {
            blobs.push({ x: b.x, y: b.y + (1 - k) * 20, r: b.r * Math.sqrt(k) });
          }
        }

        drawMetaballs(footGl, dpr, blobs.slice(0, 64), 0, [0.965, 0.949, 0.918], tn);
      }
    };

    raf = requestAnimationFrame(frame);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      for (const g of [lg, inkGl, worksGl, footGl]) {
        if (g && g.tex) g.gl.deleteTexture(g.tex);
      }
    };
  }, []);

  return (
    <div ref={rootRef} id="top" className="relative w-full overflow-x-clip bg-[#F6F2EA] text-[#181715]">
      <Navbar />

      {/* HERO SECTION */}
      <header
        ref={heroRef}
        className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#F6F2EA] px-5 pb-10 pt-24 md:px-10 md:pb-12 md:pt-28"
      >
        {/* WebGL Intro Loader */}
        <div
          ref={loaderRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50"
        >
          <canvas ref={loaderCanvasRef} className="block h-full w-full" />
        </div>

        {/* WebGL Hero Liquid Ink Canvas */}
        <canvas
          ref={inkRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 block h-full w-full"
        />

        {/* Editorial Headline & Handwriting Reveal */}
        <div className="relative z-0 mx-auto w-full max-w-[1440px]">
          <p className="relative z-20 font-sans-ui text-[10px] font-semibold tracking-[0.24em] uppercase text-[#B85D3E]">
            Architecture · Interiors · Spatial Craft
          </p>
          <h1
            className="mt-3 flex flex-wrap items-baseline gap-x-4 md:gap-x-6"
            aria-label="FORME Architects"
          >
            <span
              ref={nameRef}
              aria-hidden="true"
              className="font-serif-display text-[clamp(64px,13.5vw,210px)] font-semibold leading-[0.86] tracking-[-0.04em] text-[#181715]"
            >
              FORME
            </span>
            <span
              ref={scriptRef}
              aria-hidden="true"
              className="forme-script-reveal font-serif-display text-[clamp(54px,11.5vw,180px)] font-normal italic leading-[0.84] tracking-[-0.02em] text-[#181715]"
            >
              Architects
            </span>
          </h1>
        </div>

        {/* Lower Hero: Tagline + Floating Arch Architectural Image + Scroll Cue */}
        <div className="relative z-20 mx-auto mt-8 grid w-full max-w-[1440px] grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif-display text-2xl font-medium italic leading-snug text-[#181715] md:text-3xl">
              “{STUDIO_INFO.tagline}”
            </p>
            <p className="mt-3 max-w-sm font-sans-ui text-xs leading-relaxed tracking-wide text-[#181715]/70">
              Luxury residential villas, contemporary apartments, and cultural spaces shaped by
              Indian stone, daylight, and enduring proportion.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#181715] px-6 py-3 font-sans-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F6F2EA] transition-colors duration-300 hover:bg-[#B85D3E]"
              >
                Explore Works
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#studio"
                className="font-sans-ui text-[10px] font-semibold tracking-[0.18em] uppercase text-[#181715]/75 underline decoration-[#181715]/30 underline-offset-4 transition-colors hover:text-[#181715]"
              >
                Our Philosophy
              </a>
            </div>
          </div>

          <div className="flex justify-center md:col-span-4">
            <div
              ref={heroImgRef}
              style={{ opacity: 0 }}
              className="arch-mask relative aspect-[3/4] w-[210px] overflow-hidden border border-[#181715]/10 shadow-2xl sm:w-[240px] md:w-[270px]"
            >
              <img
                ref={heroImgElRef}
                src="/images/project-chettinad.jpg"
                alt="Sunlit heritage courtyard pavilion with lime plaster and terracotta floor tiles"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="hidden flex-col items-end justify-end md:col-span-3 md:flex">
            <div className="flex flex-col items-center gap-2 font-sans-ui text-[9px] font-semibold tracking-[0.22em] uppercase text-[#181715]/70">
              <svg width="32" height="58" viewBox="0 0 32 58" aria-hidden="true">
                <line
                  x1="16"
                  y1="0"
                  x2="16"
                  y2="38"
                  stroke="#181715"
                  strokeWidth="1.5"
                  strokeDasharray="2 5"
                  strokeLinecap="round"
                />
                <circle cx="16" cy="48" r="6" fill="#B85D3E" />
              </svg>
              <span>Scroll</span>
            </div>
          </div>
        </div>
      </header>

      {/* SHOWREEL / FULL-BLEED SCROLL TRANSITION */}
      <section ref={reelRef} aria-label="Architectural Monograph" className="relative h-[200svh]">
        <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
          <div
            ref={reelCardRef}
            className="relative h-full w-full overflow-hidden bg-[#181715] will-change-[clip-path]"
          >
            <img
              ref={reelImgRef}
              src="/images/showreel-monolith.jpg"
              alt="Cantilevered concrete and terracotta sandstone luxury residence overlooking misty hills at dusk"
              className="absolute left-1/2 top-1/2 h-[120%] w-[120%] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#181715]/75 via-[#181715]/15 to-transparent" />
            <div className="absolute bottom-8 left-5 right-5 flex flex-col gap-2 text-[#F6F2EA] md:bottom-12 md:left-10 md:right-10">
              <small className="font-sans-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-[#EAE3D5]/80">
                Monograph 2026
              </small>
              <b className="font-serif-display text-3xl font-medium tracking-tight md:text-6xl">
                Architecture of quiet permanence.
              </b>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / STUDIO MANIFESTO WITH CURVED EDGE */}
      <section
        ref={aboutRef}
        aria-label="About Forme Architects"
        className="relative z-10 -mt-[14svh] px-5 pb-20 pt-[calc(14svh+48px)] md:px-10 md:pb-28 md:pt-[calc(14svh+90px)]"
      >
        <svg
          className="pointer-events-none absolute left-0 top-0 block h-[14svh] w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            ref={edgeRef}
            d="M0,100 C25,15 75,15 100,100 L100,101 L0,101 Z"
            fill="#F6F2EA"
          />
        </svg>

        <div id="studio" className="relative mx-auto max-w-[1440px] scroll-mt-24 bg-[#F6F2EA]">
          <p className="mb-5 font-sans-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-[#B85D3E]">
            The Practice
          </p>
          <p className="font-serif-display text-[clamp(30px,4.8vw,74px)] font-medium leading-[1.02] tracking-[-0.02em] text-[#181715]">
            {MANIFESTO_LINES.map((line, i) => (
              <span key={i} className="manifesto-line-wrap">
                <i
                  data-line=""
                  className={`manifesto-line-inner not-italic ${i === 0 ? "md:pl-[28%]" : ""}`}
                >
                  {line}
                </i>
              </span>
            ))}
          </p>

          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-[#181715]/12 pt-10 md:grid-cols-4">
            {STUDIO_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-serif-display text-4xl font-medium tracking-tight text-[#181715] md:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-1 font-sans-ui text-[10px] font-semibold tracking-[0.16em] uppercase text-[#6F685F]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <ServicesSection />

      {/* PORTFOLIO SHOWCASE WITH WEBGL LIQUID REVEAL */}
      <section
        ref={worksRef}
        id="projects"
        aria-label="Selected Architectural Works"
        className="relative isolate border-t border-[#181715]/12 bg-[#F6F2EA] px-5 py-20 md:px-10 md:py-28"
      >
        <canvas
          ref={worksCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 block h-full w-full"
        />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-sans-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-[#B85D3E]">
                Selected Works
              </p>
              <h2 className="mt-2 font-serif-display text-4xl font-medium tracking-tight text-[#181715] md:text-6xl">
                Built across <span className="italic">India</span>.
              </h2>
            </div>
            <p className="max-w-xs font-sans-ui text-xs leading-relaxed text-[#181715]/70">
              Move across the gallery to reveal material palettes, or select any commission for the
              complete architectural dossier.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((proj) => (
              <li key={proj.id} data-project-card="" className="group relative flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  aria-label={`View ${proj.title}, ${proj.typology} in ${proj.location}`}
                  className="flex w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181715]"
                >
                  <div className="arch-mask relative aspect-[4/5] w-full overflow-hidden border border-[#181715]/10 bg-[#EAE3D5]">
                    <img
                      src={proj.image}
                      alt={`${proj.title} — ${proj.location}`}
                      loading="lazy"
                      className="organic-reveal-img h-full w-full object-cover"
                    />
                    <div className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F2EA]/90 text-[#181715] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <h3 className="font-serif-display text-2xl font-medium tracking-tight text-[#181715] transition-colors group-hover:text-[#B85D3E]">
                      {proj.title}
                    </h3>
                    <span className="font-sans-ui text-[10px] font-semibold tracking-[0.14em] uppercase text-[#6F685F]">
                      {proj.year}
                    </span>
                  </div>
                  <p className="mt-0.5 font-sans-ui text-xs text-[#181715]/70">
                    {proj.location} · {proj.typology}
                  </p>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CREATIVE PROCESS SECTION */}
      <ProcessSection />

      {/* CONTACT SECTION */}
      <ContactSection />

      {/* PREMIUM FOOTER WITH WEBGL LIQUID INK */}
      <footer
        ref={footRef}
        className="relative isolate flex min-h-[clamp(360px,56svh,580px)] flex-col justify-end overflow-hidden bg-[#181715] px-5 pb-10 pt-20 text-[#F6F2EA] md:px-10 md:pb-12"
      >
        <canvas
          ref={footCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 block h-full w-full"
        />

        <div className="relative z-0 mx-auto w-full max-w-[1440px]">
          <p className="mb-3 text-center font-sans-ui text-[10px] font-semibold tracking-[0.24em] uppercase text-[#B85D3E]">
            Forme Architects
          </p>
          <h2
            ref={signRef}
            className="text-center font-serif-display text-[clamp(44px,9.5vw,152px)] font-medium leading-[0.88] tracking-[-0.03em] text-[#F6F2EA]"
          >
            Begin a <span className="italic">Dialogue</span>
          </h2>
        </div>

        <div className="relative z-20 mx-auto mt-16 grid w-full max-w-[1440px] grid-cols-1 items-center gap-4 border-t border-[#F6F2EA]/15 pt-6 font-sans-ui text-[11px] font-medium tracking-[0.14em] uppercase text-[#F6F2EA]/80 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <a
            href={`mailto:${STUDIO_INFO.email}`}
            className="justify-self-start text-[#F6F2EA] underline decoration-[#B85D3E]/60 underline-offset-4 transition-colors hover:text-[#B85D3E]"
          >
            {STUDIO_INFO.email}
          </a>
          <span className="whitespace-nowrap md:justify-self-center">
            Mumbai · Chennai · Bengaluru · Goa
          </span>
          <span className="whitespace-nowrap md:justify-self-end">© 2026 FORME ARCHITECTS</span>
        </div>
      </footer>

      {/* PROJECT CASE STUDY MODAL */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
