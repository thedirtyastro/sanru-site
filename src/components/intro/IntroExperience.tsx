"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { introItems, kinetic, type Item } from "@/lib/content";
import { buildIntro } from "@/lib/introTimeline";

const glyph = (it: Item) =>
  it.kind === "growth" ? [40, 65, 95].map((h) => <i key={h} style={{ height: `${h}%` }} />) : it.label;

// Single controller for the opening. Skip, replay, reduced motion and early scroll all act on one timeline.
export default function IntroExperience() {
  const root = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current!, html = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { html.dataset.intro = "done"; setDone(true); return; }
    html.dataset.intro = "playing"; setDone(false);
    const mm = gsap.matchMedia();
    mm.add({ mobile: "(max-width: 767px)", desktop: "(min-width: 768px)" }, (ctx) => {
      let tl: gsap.core.Timeline;
      try {
        tl = buildIntro(el, () => { html.dataset.intro = "done"; setDone(true); window.dispatchEvent(new Event("sanru:intro-done")); });
      } catch (e) {
        console.error("SANRU intro failed, skipping", e);
        html.dataset.intro = "done"; setDone(true); window.dispatchEvent(new Event("sanru:intro-done")); return;
      }
      tl.timeScale(ctx.conditions?.mobile ? 15 / 9 : 1).play();
      tlRef.current = tl;
      const rush = () => tl.timeScale(6); // early scroll fast-forwards instead of fighting the timeline
      addEventListener("wheel", rush, { passive: true }); addEventListener("touchmove", rush, { passive: true });
      return () => { removeEventListener("wheel", rush); removeEventListener("touchmove", rush); tl.kill(); };
    });
    return () => mm.revert();
  }, [run]);

  return (
    <>
      <div ref={root} className="intro fixed inset-0 z-50" hidden={done} role="presentation">
        <div data-curtain className="absolute inset-0 bg-ink" style={{ clipPath: "inset(0 0 0 0)" }} />
        <div data-stage className="absolute inset-0 overflow-hidden">
          {introItems.map((it) => (
            <div key={it.id} data-scene={it.scene} data-r={it.r} className={`item item-${it.kind}`}
              style={{ left: `${it.x}%`, top: `${it.y}%`, width: `${it.w}vmin`, background: `var(--color-${it.tone})` }}>
              {glyph(it)}
            </div>
          ))}
          <div className="pointer-events-none absolute inset-0 grid place-content-center font-display font-bold leading-[.85] tracking-[-.05em] text-mist text-[clamp(4rem,19vw,16rem)]">
            {kinetic.map((w) => (
              <div key={w} data-word className="overflow-hidden whitespace-nowrap pb-[.05em]" aria-hidden>
                {[...w].map((c, i) => <span key={i} className="inline-block">{c}</span>)}
              </div>
            ))}
          </div>
          <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <path data-link pathLength={1} strokeDasharray={1} fill="none" stroke="var(--color-sky)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" d="M20 32 L70 28 L80 62 L30 68 L20 32" />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div data-lockup className="font-display font-bold leading-none tracking-[-.06em] text-mist opacity-0" style={{ fontSize: "clamp(4rem,15vw,13rem)" }} aria-label="SANRU">
              {[..."SANRU"].map((c, i) => <span key={i} className="inline-block overflow-hidden pb-[.06em] align-bottom"><span data-ch className="inline-block">{c}</span></span>)}
              <span className="inline-block overflow-hidden align-top text-[.35em]"><span data-ch className="inline-block">®</span></span>
            </div>
            <span data-dot className="absolute size-5 rounded-full bg-flash" />
          </div>
        </div>
        <button onClick={() => tlRef.current?.progress(1, false)} className="absolute bottom-6 right-6 rounded-full border border-mist/40 px-5 py-2 font-body text-sm text-mist transition hover:bg-mist hover:text-ink">
          Skip intro
        </button>
      </div>
      {done && (
        <button onClick={() => { window.scrollTo(0, 0); setRun((n) => n + 1); }} className="fixed bottom-5 left-5 z-40 rounded-full bg-ink px-4 py-2 font-body text-sm text-mist motion-reduce:hidden">
          Replay intro
        </button>
      )}
    </>
  );
}
