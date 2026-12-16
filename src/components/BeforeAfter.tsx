"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

export default function BeforeAfter({
  before,
  after,
  beforeLabel = "Öncesi",
  afterLabel = "Sonrası",
  beforeAlt,
  afterAlt,
}: {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const move = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(3, Math.min(97, p)));
  }, []);

  useEffect(() => {
    const up = () => (dragging.current = false);
    const mv = (e: MouseEvent) => dragging.current && move(e.clientX);
    const tv = (e: TouchEvent) => dragging.current && move(e.touches[0].clientX);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchend", up);
    window.addEventListener("mousemove", mv);
    window.addEventListener("touchmove", tv, { passive: true });
    return () => {
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchend", up);
      window.removeEventListener("mousemove", mv);
      window.removeEventListener("touchmove", tv);
    };
  }, [move]);

  return (
    <div
      ref={ref}
      className="group relative aspect-16/10 w-full select-none overflow-hidden rounded-2xl border-4 border-white bg-navy-900 shadow-2xl"
      onMouseDown={(e) => {
        dragging.current = true;
        move(e.clientX);
      }}
      onTouchStart={(e) => {
        dragging.current = true;
        move(e.touches[0].clientX);
      }}
    >
      <Image src={after} alt={afterAlt} fill sizes="(max-width:1024px) 100vw, 60vw" className="object-cover" />
      <span className="absolute bottom-4 right-4 z-10 rounded-lg bg-brand-500 px-3 py-1.5 text-[11.5px] font-extrabold uppercase tracking-wide text-white shadow-md">
        {afterLabel}
      </span>

      <div
        className="absolute inset-y-0 left-0 z-20 overflow-hidden"
        style={{ width: `${pos}%` }}
      >
        <div className="relative h-full" style={{ width: ref.current?.offsetWidth ?? "100%" }}>
          <Image src={before} alt={beforeAlt} fill sizes="(max-width:1024px) 100vw, 60vw" className="object-cover" />
        </div>
        <span className="absolute bottom-4 left-4 rounded-lg bg-navy-900/90 px-3 py-1.5 text-[11.5px] font-extrabold uppercase tracking-wide text-white shadow-md">
          {beforeLabel}
        </span>
      </div>

      <div
        className="absolute inset-y-0 z-30 w-1 -translate-x-1/2 cursor-ew-resize bg-brand-500"
        style={{ left: `${pos}%` }}
      >
        <button
          type="button"
          aria-label="Karşılaştırma çubuğu"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(3, p - 4));
            if (e.key === "ArrowRight") setPos((p) => Math.min(97, p + 4));
          }}
          className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white bg-brand-500 text-white shadow-lg transition group-hover:scale-105"
        >
          <MoveHorizontal className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
