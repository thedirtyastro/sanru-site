"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Identity = () => (
  <div className="relative h-[120px] w-[200px]">
    <div className="hard absolute left-0 top-0 size-[120px] rounded-full bg-sky" />
    <div className="hard absolute left-[80px] top-[20px] grid size-[100px] place-items-center bg-flash font-serif text-[64px] italic text-ink">Aa</div>
  </div>
);
const Digital = () => (
  <div className="hard relative h-[120px] w-[220px] bg-ice">
    <div className="h-6 border-b-[3px] border-ink bg-azure" />
    <div className="absolute bottom-3 right-8 h-[38px] w-[30px] bg-azure [clip-path:polygon(0_0,100%_62%,56%_66%,36%_100%)]" />
  </div>
);
const Growth = () => (
  <div className="flex h-[120px] items-end gap-3">
    {[["h-[42px]", "bg-sky"], ["h-[78px]", "bg-flash"], ["h-[120px]", "bg-azure"]].map(([h, c]) => <div key={c} data-bar className={`w-11 origin-bottom border-[3px] border-ink ${h} ${c}`} />)}
  </div>
);
const Photo = () => <div className="flex h-[115px] w-[170px] -rotate-4 items-end border-8 border-mist bg-ice p-2 text-[13px] shadow-[6px_6px_0_var(--color-ink)] outline outline-[3px] outline-ink">Set photograph</div>;
const Interactive = () => (
  <div className="hard relative size-[120px] rounded-full bg-azure">
    <div className="absolute left-11 top-9 h-12 w-11 bg-mist [clip-path:polygon(0_0,100%_50%,0_100%)]" />
    <div className="spin-slow absolute -inset-3 rounded-full border-2 border-dashed border-ink" />
  </div>
);

const services = [
  { t: "Brand & Identity", C: Identity, m: "md:mr-0" },
  { t: "Digital Experiences", C: Digital, m: "md:mr-[7vw]" },
  { t: "Marketing & Growth", C: Growth, m: "md:mr-[14vw]" },
  { t: "Photography & Production", C: Photo, m: "md:mr-[4vw]" },
  { t: "Interactive Media", C: Interactive, m: "md:mr-[10vw]" },
];

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
        const st = { trigger: row, start: "top 80%", once: true };
        gsap.from(row.querySelector("[data-comp]"), { scale: 0.5, rotate: -14, opacity: 0, duration: 0.9, ease: "back.out(1.7)", scrollTrigger: st });
        const bars = row.querySelectorAll("[data-bar]");
        if (bars.length) gsap.from(bars, { scaleY: 0, duration: 0.8, stagger: 0.15, ease: "power3.out", scrollTrigger: st });
      });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} id="services" className="bg-mist pb-20 pt-28">
      <h2 className="mb-12 px-[4vw] font-display text-3xl font-medium">What we do</h2>
      {services.map(({ t, C, m }) => (
        <div key={t} data-row className="flex min-h-[124px] flex-col gap-6 border-t-2 border-ink px-[4vw] py-7 md:flex-row md:items-center md:justify-between">
          <h3 className="font-display text-[clamp(2.4rem,4.7vw,4.25rem)] font-bold leading-none tracking-[-.04em]">{t}</h3>
          <div data-comp className={m}><C /></div>
        </div>
      ))}
      <div className="border-t-2 border-ink" />
    </section>
  );
}
