"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useMotionValue } from "motion/react";
import { KPIS } from "@/lib/constants";

function format(n: number) {
  return n >= 1000 ? n.toLocaleString("pt-BR") : String(n);
}

function Counter({
  to,
  prefix = "",
  suffix = "",
}: {
  to: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const value = useMotionValue(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, {
      duration: 1.4,
      ease: [0, 0, 0.2, 1],
      onUpdate: (v) => {
        if (ref.current) {
          ref.current.textContent = `${prefix}${format(Math.round(v))}${suffix}`;
        }
      },
    });
    return () => controls.stop();
  }, [inView, to, prefix, suffix, value]);

  return (
    <div ref={ref} className="serif text-2xl sm:text-3xl font-semibold text-neutral-900 stat-num">
      {`${prefix}0${suffix}`}
    </div>
  );
}

export function KPIStrip() {
  return (
    <section className="mx-4 sm:mx-auto sm:max-w-[1180px] sm:px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--neutral-200)] border border-neutral-200 rounded-sm overflow-hidden">
      {KPIS.map((k) => (
        <div key={k.label} className="bg-[var(--neutral-0)] px-4 sm:px-6 py-5 sm:py-7">
          <Counter to={k.count} prefix={k.prefix ?? ""} suffix={k.suffix ?? ""} />
          <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-neutral-500">{k.label}</div>
        </div>
      ))}
    </section>
  );
}
