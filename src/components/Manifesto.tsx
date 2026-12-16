"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
const h = "font-display font-bold leading-[.9] tracking-[-.05em] text-[clamp(3rem,9.2vw,9.5rem)]";
const Words = ({ text }: { text: string }) => (
  <>{text.split(" ").map((w, i) => (
    <span key={i} className="mr-[.22em] inline-block overflow-hidden pb-[.08em] align-top"><span data-w className="inline-block">{w}</span></span>
  ))}</>
);

// Pinned on desktop: statement one lifts away word by word, statement two rises in. Stacked and static on mobile.
export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(ref);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ref.current, start: "top top", end: "+=160%", scrub: 1, pin: true } })
        .to(q("[data-a] [data-w]"), { yPercent: -115, rotate: (i: number) => (i % 2 ? 5 : -5), stagger: 0.08, duration: 1 }, 0.4)
        .fromTo(q("[data-b] [data-w]"), { yPercent: 115, rotate: (i: number) => (i % 2 ? -5 : 5) }, { yPercent: 0, rotate: 0, stagger: 0.08, duration: 1 }, 1);
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} id="manifesto" className="relative flex flex-col gap-10 bg-ink px-[4vw] py-28 text-mist md:block md:h-svh md:py-0">
      <h2 data-a className={`${h} md:absolute md:inset-0 md:flex md:items-center md:px-[4vw]`}><span><Words text="THE WORLD DOESN’T NEED MORE NOISE." /></span></h2>
      <p data-b className={`${h} text-sky md:absolute md:inset-0 md:flex md:items-center md:px-[4vw]`}><span><Words text="IDEAS THAT MATTER." /></span></p>
    </section>
  );
}
