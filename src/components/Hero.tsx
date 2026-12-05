"use client";

import { useEffect, useRef } from "react";
import { site, waLink } from "@/data/site";
import { cn } from "@/lib/cn";
import { shell } from "@/lib/layout";
import { Magnetic } from "@/components/motion/Magnetic";
import { PhotoColumns, TypedWord } from "@/components/motion/PhotoColumns";

type Frame = { src: string; alt: string };

export function Hero({ frames }: { frames: Frame[] }) {
  const copy = site.hero;
  const heroRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const grid = gridRef.current;
    const shade = shadeRef.current;
    const copyBlock = copyRef.current;
    if (!hero || !grid || !shade || !copyBlock) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let queued = false;

    const apply = () => {
      queued = false;
      if (motion.matches) {
        grid.style.width = "";
        grid.style.right = "";
        grid.style.opacity = "";
        shade.style.opacity = "";
        copyBlock.style.opacity = "";
        copyBlock.style.transform = "";
        copyBlock.style.pointerEvents = "";
        return;
      }

      const range = Math.max(hero.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-hero.getBoundingClientRect().top, 0), range);
      const progress = scrolled / range;
      const eased = 1 - (1 - progress) ** 3;
      const desktop = window.innerWidth >= 640;

      if (desktop) {
        const start = window.innerWidth >= 1024 ? 46 : 54;
        const gutter = window.innerWidth >= 1024 ? 32 : 16;
        grid.style.width = `${start + (100 - start) * eased}%`;
        grid.style.right = `${gutter * (1 - eased)}px`;
        grid.style.opacity = "1";
      } else {
        grid.style.width = "";
        grid.style.right = "";
        grid.style.opacity = (0.55 + 0.45 * eased).toFixed(3);
      }

      shade.style.opacity = (1 - eased * 0.75).toFixed(3);
      const fade = Math.max(0, 1 - progress * 2.2);
      copyBlock.style.opacity = fade.toFixed(3);
      copyBlock.style.transform = `translate3d(0, ${(-progress * 120).toFixed(1)}px, 0)`;
      copyBlock.style.pointerEvents = fade < 0.05 ? "none" : "";
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      frame = window.requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    motion.addEventListener("change", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      motion.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <section ref={heroRef} data-hero className="hero-zoom relative bg-black text-white" aria-labelledby="hero-title">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={gridRef} className="hero-zoom-grid">
          <PhotoColumns frames={frames} />
        </div>
        <div ref={shadeRef} className="hero-zoom-shade" />

        <div className="pointer-events-none absolute inset-0 z-10">
          <div className={cn(shell, "flex h-full flex-col justify-end pb-14 pt-28 sm:justify-center sm:pb-16 sm:pt-28")}>
            <div ref={copyRef} className="pointer-events-auto max-w-xl will-change-transform">
          <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/25 px-3.5 py-2 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-white/80 sm:text-[0.68rem] sm:tracking-[0.18em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c5d0b8]" aria-hidden="true" />
            <span className="truncate">{copy.eyebrow}</span>
          </p>
          <h1 id="hero-title" className="mt-6">
            <span className="block text-[clamp(1.7rem,3.2vw,2.85rem)] font-normal leading-tight tracking-[-0.02em] text-white">
              {copy.lead}
            </span>
            <TypedWord
              words={copy.words}
              className="mt-1 block whitespace-nowrap text-[clamp(3.1rem,6.6vw,6.15rem)] font-normal leading-none tracking-[-0.035em] text-[#c5d0b8]"
            />
          </h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">{copy.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Magnetic>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="interactive"
                className="btn press w-full rounded-full bg-white text-black hover:bg-[#c5d0b8] sm:w-auto"
                aria-label={`${copy.primaryCta} (${site.ui.opensInNewTab})`}
              >
                {copy.primaryCta}
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={copy.secondaryHref}
                data-cursor="interactive"
                className="btn press w-full rounded-full border-white/80 bg-transparent text-white hover:border-white hover:bg-white/10 sm:w-auto"
              >
                {copy.secondaryCta}
              </a>
            </Magnetic>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              {site.portfolio.links.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="interactive"
                  aria-label={`${item.title} (${site.ui.opensInNewTab})`}
                  className="text-link text-[0.72rem] font-medium uppercase tracking-[0.16em] text-white/85"
                >
                  {item.title}
                </a>
              ))}
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
