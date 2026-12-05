import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { cardPalette, sortedProjects, type Project } from "../../data/projects";
import { ease, useMediaQuery } from "../../lib/motion";
import { Reveal } from "../Reveal";

const PAGE = 6;
type View = "stack" | "index";

function StackCard({ p, i, total, progress, sticky }: { p: Project; i: number; total: number; progress: MotionValue<number>; sticky: boolean }) {
  const colors = cardPalette[i % cardPalette.length];
  const target = 1 - (total - 1 - i) * 0.03;
  const scale = useTransform(progress, [i / total, 1], [1, sticky ? Math.max(target, 0.88) : 1]);
  const brightness = useTransform(progress, [i / total, 1], [1, sticky && i < total - 1 ? 0.8 : 1]);
  const filter = useTransform(brightness, (b) => `brightness(${b})`);
  const top = 88 + Math.min(i, 6) * 22;

  return (
    <motion.article
      id={`case-${p.id}`}
      className="group mb-[clamp(28px,4vw,48px)] flex origin-top flex-wrap gap-[clamp(24px,4vw,52px)] rounded-[clamp(18px,2.4vw,30px)] border border-ink/20 p-[clamp(22px,4vw,48px)] shadow-[0_-14px_34px_rgba(22,20,15,0.14)] md:sticky"
      style={{ top, background: colors.bg, color: colors.fg, scale, filter, scrollMarginTop: 96 }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease }}
    >
      <div className="min-w-0 flex-[1_1_400px]">
        <div className="mb-[18px] flex flex-wrap items-baseline gap-4">
          <span className="font-display text-[28px] italic">No. {String(i + 1).padStart(2, "0")}</span>
          <span className="text-xs font-semibold uppercase tracking-[0.16em] opacity-80">{p.kind} · {p.year}</span>
        </div>
        <h3 className="mb-5 font-display text-[clamp(42px,6vw,72px)] font-extrabold leading-[0.95] tracking-[-0.04em]">{p.name}</h3>
        {p.paragraphs.map((t) => (
          <p key={t.slice(0, 24)} className="mb-3.5 text-base leading-[1.7] opacity-90">{t}</p>
        ))}
        {p.lists && (
          <div className="flex flex-wrap gap-7">
            {p.lists.map((l) => (
              <div key={l.title} className="my-1 flex-[1_1_220px]">
                <div className="mb-2 font-display text-xl italic">{l.title}</div>
                <ul>
                  {l.items.map((it) => (
                    <li key={it} className="flex gap-2.5 border-b py-1.5 text-[15px] leading-[1.55]" style={{ borderColor: "rgba(127,127,127,0.35)" }}>
                      <span aria-hidden="true">✦</span><span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        <div className="my-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="rounded-full border border-current px-3 py-[5px] text-xs font-medium">{t}</span>
          ))}
        </div>
        {p.url && (
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="underline-grow pb-1 text-[15px] font-semibold">
            Visit the live project →
          </a>
        )}
      </div>
      <div className="min-w-0 flex-[1_1_420px] self-center">
        <img
          src={p.image}
          alt={`${p.name} screenshot`}
          loading="lazy"
          className="block aspect-[16/10] w-full rounded-[14px] object-cover shadow-[0_24px_50px_rgba(0,0,0,0.28)] transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.02]"
          style={{ rotate: `${i % 2 ? 1.4 : -1.4}deg` }}
        />
      </div>
    </motion.article>
  );
}

function StackView({ items }: { items: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const sticky = useMediaQuery("(min-width: 768px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref}>
      {items.map((p, i) => (
        <StackCard key={p.id} p={p} i={i} total={items.length} progress={scrollYProgress} sticky={sticky} />
      ))}
    </div>
  );
}

function IndexView({ items, onOpen }: { items: Project[]; onOpen: (id: string) => void }) {
  return (
    <motion.ul initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} className="border-t border-ink/25">
      {items.map((p, i) => (
        <li key={p.id}>
          <button
            type="button"
            onClick={() => onOpen(p.id)}
            className="group relative flex w-full flex-wrap items-center gap-[clamp(12px,3vw,32px)] border-b border-ink/25 px-2 py-[26px] text-left transition-all duration-300 hover:bg-tan hover:pl-5"
          >
            <span className="w-11 font-display text-xl italic text-accent">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex-[1_1_220px] font-display text-[clamp(28px,4vw,48px)] font-semibold leading-none tracking-[-0.03em]">{p.name}</span>
            <span className="flex-[0_1_260px] text-[15px] text-muted">{p.tagline}</span>
            <span className="w-[120px] text-[13px] font-semibold uppercase tracking-[0.12em]">{p.kind}</span>
            <span className="w-[52px] font-display text-lg">{p.year}</span>
            <img
              src={p.image}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute right-[16%] top-1/2 z-10 hidden aspect-[16/10] w-[220px] -translate-y-1/2 translate-x-5 rotate-[4deg] scale-90 rounded-[10px] object-cover opacity-0 shadow-[0_20px_40px_rgba(22,20,15,0.3)] transition-all duration-300 group-hover:translate-x-0 group-hover:-rotate-3 group-hover:scale-100 group-hover:opacity-100 md:block"
            />
          </button>
        </li>
      ))}
    </motion.ul>
  );
}

export function CaseFiles() {
  const [category, setCategory] = useState("All");
  const [view, setView] = useState<View>("stack");
  const [limit, setLimit] = useState(PAGE);
  const [focus, setFocus] = useState<string | null>(null);

  const categories = useMemo(() => ["All", ...Array.from(new Set(sortedProjects.map((p) => p.category)))], []);
  const list = useMemo(() => sortedProjects.filter((p) => category === "All" || p.category === category), [category]);
  const shown = list.slice(0, limit);

  useEffect(() => {
    if (!focus || view !== "stack") return;
    const id = requestAnimationFrame(() => {
      document.getElementById(`case-${focus}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      setFocus(null);
    });
    return () => cancelAnimationFrame(id);
  }, [focus, view]);

  const openFromIndex = (id: string) => {
    const pos = list.findIndex((p) => p.id === id);
    setLimit((l) => Math.max(l, Math.ceil((pos + 1) / PAGE) * PAGE));
    setView("stack");
    setFocus(id);
  };

  const pill = (active: boolean) =>
    active ? "bg-ink text-paper" : "bg-transparent text-ink hover:bg-ink/5";

  return (
    <section id="work" className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)] pt-[clamp(88px,11vw,144px)]">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-accent">Have a look at my projects</p>
          <Reveal>
            <h2 className="font-display text-[clamp(52px,9vw,120px)] font-extrabold leading-[0.9] tracking-[-0.045em]">Case files</h2>
          </Reveal>
        </div>
        <motion.div key={list.length} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-[clamp(52px,9vw,120px)] italic leading-[0.9] text-accent">
          {String(list.length).padStart(2, "0")}
        </motion.div>
      </div>

      <div className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-center justify-between gap-4 border-b border-t-2 border-b-ink/25 border-t-ink py-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => { setCategory(c); setLimit(PAGE); }}
              className={`min-h-[44px] rounded-full border border-ink px-[18px] text-sm font-medium transition-colors ${pill(category === c)}`}
            >
              {c} <span className="opacity-60">{c === "All" ? sortedProjects.length : sortedProjects.filter((p) => p.category === c).length}</span>
            </button>
          ))}
        </div>
        <div className="flex rounded-full border border-ink p-[3px]" role="group" aria-label="Layout">
          {(["stack", "index"] as View[]).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`min-h-[40px] rounded-full px-[18px] text-sm font-semibold capitalize transition-colors ${pill(view === v)}`}>
              {v}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === "index" ? (
          <IndexView key="index" items={list} onOpen={openFromIndex} />
        ) : (
          <motion.div key={`stack-${category}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <StackView items={shown} />
            {list.length > limit && (
              <div className="mb-8 text-center">
                <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="min-h-[52px] rounded-full border border-ink px-7 text-[15px] font-semibold transition-colors hover:bg-ink hover:text-paper">
                  Show {Math.min(PAGE, list.length - limit)} more case files
                </button>
              </div>
            )}
            <div className="rounded-[30px] border-2 border-dashed border-ink/50 p-[clamp(28px,4vw,44px)] text-center font-display text-[clamp(22px,3vw,32px)] italic">
              Case file no. {String(sortedProjects.length + 1).padStart(2, "0")} goes to print soon.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
