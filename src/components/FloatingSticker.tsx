// Outer wrapper takes GSAP transforms (data-depth parallax); inner takes the CSS float so they never collide.
export default function FloatingSticker({ children, className = "", depth = 1 }: { children: React.ReactNode; className?: string; depth?: number }) {
  return (
    <div data-depth={depth} className={`absolute ${className}`} aria-hidden="true">
      <div className="float">{children}</div>
    </div>
  );
}
