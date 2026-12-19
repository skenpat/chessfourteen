import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { gallery } from "../data";

const filters = ["Semua", "Latihan", "Strategi", "Komunitas"] as const;
type Filter = (typeof filters)[number];

export default function Gallery() {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("Semua");
  const [activeId, setActiveId] = useState<number | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const filtered = useMemo(
    () => gallery.filter((item) => filter === "Semua" || item.category === filter),
    [filter],
  );
  const activeIndex = filtered.findIndex((item) => item.id === activeId);
  const active = activeIndex >= 0 ? filtered[activeIndex] : null;

  function movePhoto(direction: number) {
    if (activeIndex < 0) return;
    const nextIndex = (activeIndex + direction + filtered.length) % filtered.length;
    setActiveId(filtered[nextIndex].id);
  }

  useEffect(() => {
    if (activeId === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveId(null);
      if (event.key === "ArrowRight") movePhoto(1);
      if (event.key === "ArrowLeft") movePhoto(-1);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeId, activeIndex, filtered]);

  return (
    <section id="galeri" className="scroll-mt-20 bg-[#2f2e2f] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[32px] font-bold tracking-[-0.03em] text-white sm:text-[38px]">
              Galeri Klub
            </h2>
            <p className="mt-2.5 max-w-md text-[14px] leading-relaxed text-[#b4b4b4]">
              Ilustrasi suasana latihan, fokus membaca posisi, dan sportivitas di atas papan.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setFilter(item);
                  setActiveId(null);
                }}
                className={`rounded-full px-4 py-1.5 text-[12px] font-medium transition-all duration-200 ${
                  filter === item
                    ? "bg-white text-[#181818]"
                    : "border border-white/20 text-white/70 hover:border-white/50 hover:text-white"
                }`}
                aria-pressed={filter === item}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.button
                layout
                key={item.id}
                type="button"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setActiveId(item.id)}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#252525] text-left"
                aria-label={`Buka foto: ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-white/60">
                      {item.category}
                    </span>
                    <h3 className="mt-0.5 font-display text-[15px] font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-black">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="mt-4 text-[11px] text-white/35">
          Catatan: foto di atas merupakan ilustrasi suasana catur dari Pexels.
        </p>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setActiveId(null);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`Foto ${active.title}`}
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative flex max-h-[90svh] w-full max-w-4xl flex-col"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[12px] text-white/60">
                  {activeIndex + 1} / {filtered.length} - {active.category}
                </span>
                <button
                  ref={closeButton}
                  type="button"
                  onClick={() => setActiveId(null)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-black"
                  aria-label="Tutup galeri"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative overflow-hidden rounded-xl bg-black">
                <img
                  src={active.image}
                  alt={active.alt}
                  className="max-h-[68svh] w-full object-contain"
                />
                <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-3">
                  <button
                    type="button"
                    onClick={() => movePhoto(-1)}
                    className="pointer-events-auto grid h-10 w-10 place-items-center rounded-full bg-black/70 text-white hover:bg-white hover:text-black"
                    aria-label="Foto sebelumnya"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => movePhoto(1)}
                    className="pointer-events-auto grid h-10 w-10 place-items-center rounded-full bg-black/70 text-white hover:bg-white hover:text-black"
                    aria-label="Foto berikutnya"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                <h3 className="font-display font-semibold text-white">{active.title}</h3>
                <a
                  href={active.creditUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/50 underline-offset-4 hover:text-white hover:underline"
                >
                  Foto: {active.credit} / Pexels
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
