import { skills } from "../../data/profile";

export function Marquee() {
  const items = skills.flatMap((s) => s.items);
  const loop = [...items, ...items];
  return (
    <div className="-mx-10 -rotate-[1.6deg] overflow-hidden bg-ink py-5 text-paper" aria-label="Tech stack">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0" aria-hidden={half === 1}>
            {loop.map((t, i) => (
              <span key={`${t}-${i}`} className="whitespace-pre font-display text-[clamp(26px,3.4vw,40px)] italic">
                {t}  <span className="text-accent">✦</span>  
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
