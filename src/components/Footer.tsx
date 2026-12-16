// Contact details are placeholders until real ones are supplied.
export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink px-[4vw] pb-10 pt-24 text-mist">
      <p className="font-display text-[clamp(1.75rem,3.9vw,3.5rem)] font-medium leading-none tracking-[-.03em] text-sky">LET’S MAKE SOMETHING MATTER.</p>
      <div className="mt-14 whitespace-nowrap font-display text-[clamp(5rem,26vw,26rem)] font-bold leading-[.8] tracking-[-.065em]" aria-label="SANRU">SANRU<span className="text-flash">®</span></div>
      <div className="mt-14 flex flex-col justify-between gap-3 text-lg md:flex-row">
        <span>[Email address]</span><span>[Instagram] · [LinkedIn] · [Behance]</span>
      </div>
    </footer>
  );
}
