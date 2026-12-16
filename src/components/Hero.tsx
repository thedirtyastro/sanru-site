"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import FloatingSticker from "./FloatingSticker";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);
const lines = ["WE MAKE", "IDEAS", "MATTER."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const q = gsap.utils.selector(ref);
    const inner = q("[data-line] > span");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    // Entrance waits for the intro handoff (or runs now if the intro already finished)
    gsap.set(inner, { yPercent: 110 });
    const enter = () => gsap.to(inner, { yPercent: 0, duration: 1.1, stagger: 0.12, ease: "power4.out" });
    if (document.documentElement.dataset.intro === "done") enter();
    else addEventListener("sanru:intro-done", enter, { once: true });

    const mm = gsap.matchMedia();
    // Desktop: pinned, scroll-controlled composition
    mm.add("(min-width: 768px)", () => {
      gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top top", end: "+=110%", scrub: 1, pin: true } })
        .to(q("[data-line]"), { xPercent: (i: number) => [-9, 12, -5][i], ease: "none" }, 0)
        .to(q("[data-depth]"), { yPercent: (_: number, el: HTMLElement) => -60 * Number(el.dataset.depth), ease: "none" }, 0)
        .to(q("[data-ring]"), { rotate: 200, scale: 1.25, ease: "none" }, 0);
    });
    // Mobile: natural scroll, light parallax only
    mm.add("(max-width: 767px)", () => {
      gsap.to(q("[data-depth]"), { yPercent: (_: number, el: HTMLElement) => -30 * Number(el.dataset.depth), ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
    });
    return () => { removeEventListener("sanru:intro-done", enter); mm.revert(); };
  }, { scope: ref });

  return (
    <section ref={ref} id="top" className="relative h-svh overflow-hidden bg-sky text-ink">
      <h1 className="px-[4vw] pt-[17vh] font-display text-[clamp(4.2rem,17vw,17rem)] font-bold leading-[.84] tracking-[-.055em]">
        <span data-line className="block overflow-hidden pb-[.06em]"><span className="block">WE MAKE</span></span>
        <span data-line className="block overflow-hidden pb-[.06em]"><span className="block text-mist [text-shadow:.04em_.04em_0_var(--color-ink)]">IDEAS</span></span>
        <span data-line className="block overflow-hidden pb-[.06em]"><span className="block">MATTER.</span></span>
      </h1>

      <p className="absolute bottom-[8vh] left-[4vw] max-w-[22ch] font-serif text-[clamp(1.25rem,2.2vw,2rem)] italic leading-tight">
        Creative, branding, digital, marketing and production.
      </p>
      <div className="absolute bottom-[7vh] right-[4vw]"><MagneticButton href="#contact">Start a project</MagneticButton></div>

      <FloatingSticker depth={0.6} className="right-[7vw] top-[16vh] w-[min(26vw,15rem)]">
        <div data-ring className="hard relative aspect-square rounded-full bg-flash">
          <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 text-ink" fill="currentColor">
            <defs><path id="ring" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" /></defs>
            <text fontFamily="var(--font-space)" fontWeight="700" fontSize="19"><textPath href="#ring" textLength="484" lengthAdjust="spacing">MAKE IDEAS MATTER • SANRU® • </textPath></text>
          </svg>
          <svg viewBox="0 0 100 100" className="absolute inset-[32%] size-[36%] text-ink" fill="none" aria-hidden="true"><path d="M50 8v84M8 50h84M20 20l60 60M80 20L20 80" stroke="currentColor" strokeWidth="11" strokeLinecap="round" /></svg>
        </div>
      </FloatingSticker>
      <FloatingSticker depth={1.1} className="right-[26vw] top-[56vh] hidden w-[17vw] min-w-[210px] md:block">
        <div className="hard -rotate-3 bg-mist">
          <div className="flex items-center gap-1.5 border-b-[3px] border-ink bg-flash px-2.5 py-2">
            {[0, 1, 2].map((i) => <i key={i} className="size-2.5 rounded-full border-2 border-ink bg-mist" />)}
            <span className="ml-2 text-xs font-semibold">ideas.exe</span>
          </div>
          <div className="p-4"><p className="font-display text-xl font-bold leading-none">Make it matter</p><div className="mt-3 h-3 border-2 border-ink"><div className="h-full w-4/5 bg-azure" /></div></div>
        </div>
      </FloatingSticker>
      <FloatingSticker depth={0.9} className="right-[10vw] top-[44vh] hidden md:block">
        <div className="aspect-[4/5] w-[14vw] min-w-[160px] rotate-6 border-[10px] border-mist bg-ice p-2 text-sm shadow-[8px_8px_0_var(--color-ink)] outline outline-[3px] outline-ink">Campaign photograph</div>
      </FloatingSticker>
      <FloatingSticker depth={1.4} className="right-[19vw] top-[40vh] hidden md:block">
        <svg viewBox="0 0 60 80" className="w-[4.5vw] min-w-[48px] drop-shadow-[4px_4px_0_var(--color-ink)]" aria-hidden="true"><path d="M6 4V60L22 46L32 72L42 68L32 42H54Z" fill="var(--color-flash)" stroke="var(--color-ink)" strokeWidth="5" strokeLinejoin="round" /></svg>
      </FloatingSticker>
      <FloatingSticker depth={0.8} className="bottom-[19vh] right-[6vw] hidden md:block">
        <div className="hard -rotate-6 rounded-full bg-azure px-7 py-4 font-display text-2xl font-bold text-mist">Made with care</div>
      </FloatingSticker>
    </section>
  );
}
