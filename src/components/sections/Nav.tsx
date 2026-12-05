import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ease } from "../../lib/motion";

const links = [
  { href: "#about", label: "Foreword" },
  { href: "#journey", label: "Chapters" },
  { href: "#work", label: "Case files" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  return (
    <nav className="sticky top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-[clamp(20px,5vw,64px)] py-4 text-sm font-medium">
        <a href="#top" className="font-display text-[22px] font-extrabold">B.R.V.</a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="underline-grow pb-1">{l.label}</a>
          ))}
          <a href="#hello" className="rounded-full bg-ink px-[18px] py-[11px] text-paper transition-colors hover:bg-accent">
            Write to me
          </a>
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-ink md:hidden"
        >
          <span className="relative block h-3 w-5" aria-hidden="true">
            <motion.span className="absolute left-0 top-0 block h-[2px] w-5 bg-ink" animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }} />
            <motion.span className="absolute bottom-0 left-0 block h-[2px] w-5 bg-ink" animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }} />
          </span>
        </button>
      </div>
      <motion.div className="h-[3px] origin-left bg-accent" style={{ scaleX: progress }} />
      <AnimatePresence>
        {open && (
          <motion.div
            className="overflow-hidden md:hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <div className="flex flex-col px-5 pb-7 pt-3 font-display text-[40px] leading-[1.35]">
              {[...links, { href: "#hello", label: "Write to me →" }].map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={l.href === "#hello" ? "italic text-accent" : ""}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.5, ease }}
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
