"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MagneticButton({ href, children }: { href: string; children: React.ReactNode }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 16 }), sy = useSpring(y, { stiffness: 200, damping: 16 });
  return (
    <motion.a href={href} style={{ x: sx, y: sy }}
      onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.3); y.set((e.clientY - r.top - r.height / 2) * 0.3); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
      className="hard inline-flex items-center rounded-full bg-flash px-8 py-4 font-display text-base font-semibold text-ink transition-colors hover:bg-mist">
      {children}
    </motion.a>
  );
}
