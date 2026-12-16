import gsap from "gsap";

/** Six scenes on one master timeline: 0–2, 2–4, 4–6, 6–9, 9–12, 12–15 seconds. */
export function buildIntro(root: HTMLElement, onDone: () => void) {
  const q = gsap.utils.selector(root);
  const one = (s: string) => q(s)[0] as HTMLElement;
  const stage = one("[data-stage]"), lock = one("[data-lockup]");
  const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" }, onComplete: onDone });

  // Scene 1 — a dot gives way to the SANRU wordmark
  tl.fromTo(q("[data-dot]"), { scale: 0 }, { scale: 1, duration: 0.6, ease: "back.out(2)" }, 0.1)
    .to(q("[data-dot]"), { scale: 0, duration: 0.4, ease: "power2.in" }, 0.8)
    .set(lock, { opacity: 1 }, 0.8)
    .fromTo(q("[data-ch]"), { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.08, ease: "power4.out" }, 0.8)
    .to(lock, { opacity: 0, scale: 0.8, duration: 0.4, ease: "power2.in" }, 1.7);

  // Scene 2 — controlled collage
  tl.fromTo(q('[data-scene="2"]'),
    { scale: 0, opacity: 0, rotate: (i: number) => (i % 2 ? 40 : -40) },
    { scale: 1, opacity: 1, rotate: (_: number, el: HTMLElement) => Number(el.dataset.r), duration: 0.7, stagger: 0.12, ease: "back.out(1.6)" }, 2);

  // Scene 3 — kinetic typography
  tl.to(q('[data-scene="2"]'), { opacity: 0.2, scale: 0.92, duration: 0.8, stagger: 0.03 }, 4)
    .fromTo(q("[data-word] span"), { yPercent: 115, scaleY: 1.6 }, { yPercent: 0, scaleY: 1, duration: 0.8, stagger: { each: 0.035, from: "random" } }, 4)
    .to(q("[data-word]"), { x: (i: number) => (i - 1) * 6 + "vw", duration: 1.6, ease: "none" }, 4.2);

  // Scene 4 — camera, browser, poster, type and growth connect
  tl.to(q("[data-word]"), { opacity: 0.12, duration: 0.6 }, 6)
    .fromTo(q('[data-scene="4"]'), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, rotate: (_: number, el: HTMLElement) => Number(el.dataset.r), duration: 0.6, stagger: 0.35, ease: "back.out(1.6)" }, 6)
    .fromTo(q("[data-link]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.4, ease: "none" }, 6.2);

  // Scene 5 — everything converges, identity revealed
  tl.to(q("[data-scene]"), {
    x: (_: number, el: HTMLElement) => stage.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2),
    y: (_: number, el: HTMLElement) => stage.clientHeight / 2 - (el.offsetTop + el.offsetHeight / 2),
    scale: 0, opacity: 0, duration: 1.1, stagger: 0.04, ease: "power4.in",
  }, 9)
    .to(q("[data-word], [data-link]"), { opacity: 0, duration: 0.5 }, 9)
    .fromTo(lock, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 1.2, ease: "elastic.out(1,.6)", immediateRender: false }, 10.2);

  // Scene 6 — lockup lands in the navbar, curtain lifts, hero takes over
  const target = () => {
    const nav = document.querySelector("[data-nav-logo]") as HTMLElement, a = lock.getBoundingClientRect(), b = nav.getBoundingClientRect();
    return { s: b.width / a.width, x: b.left + b.width / 2 - (a.left + a.width / 2), y: b.top + b.height / 2 - (a.top + a.height / 2) };
  };
  tl.to(lock, { color: "#0B1F44", x: () => target().x, y: () => target().y, scale: () => target().s, duration: 1.6, ease: "power4.inOut" }, 12.2)
    .to(q("[data-curtain]"), { clipPath: "inset(0 0 100% 0)", duration: 1.4, ease: "power4.inOut" }, 12.6);

  return tl;
}
