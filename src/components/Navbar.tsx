export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b-[3px] border-ink bg-sky/85 px-[4vw] py-4 backdrop-blur-md">
      <a href="#top" data-nav-logo aria-label="SANRU home" className="font-display font-bold leading-none tracking-[-.06em] text-ink" style={{ fontSize: "1.9rem" }}>
        SANRU<span className="align-top text-[.35em]">®</span>
      </a>
      <nav aria-label="Primary" className="flex gap-7 font-body text-sm font-semibold text-ink">
        <a href="#work" className="hidden hover:text-azure md:block">Work</a>
        <a href="#services" className="hidden hover:text-azure md:block">Services</a>
        <a href="#contact" className="hover:text-azure">Contact</a>
      </nav>
    </header>
  );
}
