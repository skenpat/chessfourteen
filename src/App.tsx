import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  ChevronRight,
  Copy,
  Globe,
  Menu,
  ScanSearch,
  Swords,
  Trophy,
  Users,
  X,
} from "lucide-react";
import ChessPuzzle from "./components/ChessPuzzle";
import Gallery from "./components/Gallery";
import { ClubMark, InstagramIcon, Sparkle } from "./components/ChessGraphics";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, programs } from "./data";

// --- KONFIGURASI LINK ---
const CHESS_COM_URL = "https://www.chess.com/club/chess-fourteen";

const navItems = [
  { label: "Tentang", href: "#tentang", id: "tentang" },
  { label: "Kegiatan", href: "#kegiatan", id: "kegiatan" },
  { label: "Galeri", href: "#galeri", id: "galeri" },
  { label: "Gabung", href: "#gabung", id: "gabung" },
];

const clubCards = programs.slice(0, 3);
const cardIcons = {
  spar: Swords,
  analysis: ScanSearch,
  tournament: Trophy,
  learn: Users,
};

// --- KOMPONEN LINK REUSABLE ---
function InstagramLink({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function ChessComLink({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <a href={CHESS_COM_URL} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

// --- NAVBAR ---
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled && !menuOpen
            ? "border-b border-white/[0.08] bg-[#2f2e2f]/95 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[70px] max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 lg:gap-10">
            <a
              href="#beranda"
              onClick={() => setMenuOpen(false)}
              className="group flex items-center gap-2.5 text-white"
              aria-label="FOURTEEN CHESS CLUB, kembali ke atas"
            >
              <ClubMark className="h-7 w-7 sm:h-8 sm:w-8 text-white transition-transform duration-300 group-hover:scale-105" />
              <span className="font-display text-[13px] font-bold tracking-[0.02em] text-white sm:text-[14px]">
                FOURTEEN
              </span>
            </a>

            <nav className="hidden items-center gap-6 lg:gap-8 md:flex" aria-label="Navigasi utama">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="text-[13px] font-medium text-white/80 transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ChessComLink className="hidden items-center gap-1.5 rounded-full bg-[#81b64c] px-4 py-2 text-[12px] font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6da33e] sm:inline-flex">
              <Globe className="h-3.5 w-3.5" /> Chess.com
            </ChessComLink>
            
            <InstagramLink className="hidden rounded-full border border-white/60 px-4 py-2 text-[12px] font-medium text-white transition-all duration-200 hover:bg-white/10 lg:inline-flex">
              DM Instagram
            </InstagramLink>
            
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-black md:hidden"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-[#282829] px-6 pb-10 pt-24 text-white md:hidden"
          >
            <nav className="flex flex-col divide-y divide-white/10" aria-label="Navigasi mobile">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-4 font-display text-2xl font-semibold text-white/90 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-auto space-y-3">
              <ChessComLink className="flex w-full items-center justify-center gap-2 rounded-full bg-[#81b64c] py-3.5 text-sm font-bold text-white">
                <Globe className="h-4 w-4" /> Join di Chess.com
              </ChessComLink>
              <InstagramLink className="flex w-full items-center justify-center rounded-full border border-white/20 py-3.5 text-sm font-semibold text-white">
                DM Instagram
              </InstagramLink>
              <p className="text-center text-xs text-white/45 pt-2">
                SMKN 4 Banjarmasin • SkenpatChess_14
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// --- HERO ---
function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="beranda"
      className="ref-hero-checker relative overflow-hidden pb-16 pt-28 text-white sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#2f2e2f] via-[#2f2e2f]/80 to-transparent" />

      <div className="relative mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        {/* Kolom Kiri */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <h1 className="font-display text-[36px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[46px] lg:text-[54px]">
            FOURTEEN CHESS CLUB
            <span className="mt-2 block text-[22px] font-semibold leading-[1.2] text-white/90 sm:text-[30px] lg:text-[36px]">
              64 squares. <span className="italic text-white/95">Endless possibilities.</span>
            </span>
          </h1>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/70 sm:text-[16px]">
            Ekstrakurikuler Catur Resmi SMKN 4 Banjarmasin. Asah strategimu, dari pemula hingga master.
          </p>

          {/* Kartu CTA Dual-Action (Responsive Flex) */}
          <div className="mt-8 max-w-[480px] rounded-2xl bg-gradient-to-br from-[#f0f0f0] to-[#e8e8e8] p-6 text-[#181818] shadow-[0_24px_60px_rgba(0,0,0,0.3)] sm:p-8">
            <p className="text-[15px] font-semibold text-[#1a1a1a] sm:text-[16px] mb-5">
              Open join! Terbuka untuk semua level.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <ChessComLink className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#81b64c] px-6 py-3.5 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#6da33e] hover:shadow-lg">
                <Globe className="h-4 w-4" /> Join di Chess.com
              </ChessComLink>
              
              <InstagramLink className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0a0a0a] px-6 py-3.5 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-black hover:shadow-lg">
                <InstagramIcon className="h-4 w-4" /> DM Instagram
              </InstagramLink>
            </div>
          </div>
        </motion.div>

        {/* Kolom Kanan - Visual */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex h-[300px] w-full max-w-[400px] items-center justify-center sm:h-[380px] sm:max-w-[460px] lg:h-[450px] lg:max-w-none"
        >
          <motion.img
            src="/images/poster-2026.jpeg"
            alt="Poster Catur 2026"
            animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-full object-contain drop-shadow-2xl lg:scale-110"
          />

          <Sparkle className="pointer-events-none absolute right-[10%] top-[8%] h-8 w-8 text-white sm:h-12 sm:w-12" />
          <Sparkle className="pointer-events-none absolute left-[24%] top-[12%] h-4 w-4 text-white/90 sm:h-5 sm:w-5" />
          <Sparkle className="pointer-events-none absolute bottom-[22%] right-[6%] h-10 w-10 text-white sm:h-16 sm:w-16" />
          <Sparkle className="pointer-events-none absolute bottom-[12%] left-[14%] h-5 w-5 text-white/90 sm:h-7 sm:w-7" />
        </motion.div>
      </div>
    </section>
  );
}

// --- ALTERNATING FEATURES ---
function AlternatingFeatures() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="kegiatan" className="scroll-mt-16 bg-[#2f2e2f] py-16 text-white sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1120px] space-y-16 px-4 sm:px-6 lg:space-y-28 lg:px-10">
        {/* Baris 1 */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <h2 className="font-display text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[36px]">
              Latihan Rutin &amp; Sparring
            </h2>
            <p className="mt-4 max-w-[420px] text-[14px] leading-[1.7] text-[#bdbdbd] sm:text-[15px]">
              Terbuka untuk semua siswa SMKN 4 Banjarmasin. Asah strategi, fokus, dan sportivitas melalui sesi bermain rutin serta evaluasi langsung.
            </p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="flex justify-center md:justify-end"
          >
            <img
              src="/images/ref-isometric-board-clean.png"
              alt="Ilustrasi papan catur isometrik"
              className="w-full max-w-[360px] sm:max-w-[440px] object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.28)]"
            />
          </motion.div>
        </div>

        {/* Baris 2 */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="order-2 flex justify-center md:order-1 md:justify-start"
          >
            <img
              src="/images/ref-floating-squares.png"
              alt="Ilustrasi bidak catur melayang"
              className="ref-radial-mask w-full max-w-[380px] sm:max-w-[460px] object-contain"
            />
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="order-1 md:order-2"
          >
            <h2 className="font-display text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[36px]">
              Analisis Pertandingan
            </h2>
            <p className="mt-4 max-w-[420px] text-[14px] leading-[1.7] text-[#bdbdbd] sm:text-[15px]">
              Buka potensi terbaikmu lewat pembahasan ulang pertandingan, puzzle taktik, dan pengenalan pola langkah agar setiap keputusan semakin tajam.
            </p>
            <a
              href="#latihan"
              className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
            >
              Coba mini puzzle catur <ChevronRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* Baris 3 */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <h2 className="font-display text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[36px]">
              Persiapan Turnamen
            </h2>
            <p className="mt-4 max-w-[420px] text-[14px] leading-[1.7] text-[#bdbdbd] sm:text-[15px]">
              Simulasi pertandingan untuk melatih manajemen waktu, konsentrasi penuh di bawah tekanan, serta sikap sportif menghadapi classmeet maupun kompetisi.
            </p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="flex justify-center md:justify-end"
          >
            <img
              src="/images/ref-trophy-confetti.png"
              alt="Ilustrasi piala dan konfeti"
              className="ref-radial-mask w-full max-w-[380px] sm:max-w-[460px] object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// --- ABOUT & PROGRAMS ---
function AboutAndPrograms() {
  const [openCard, setOpenCard] = useState<string | null>(null);

  return (
    <section id="tentang" className="scroll-mt-20 border-t border-white/[0.06] bg-[#2c2b2c] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
              Tentang Kami
            </span>
            <h2 className="mt-2 font-display text-[28px] font-bold leading-[1.15] tracking-[-0.03em] sm:text-[36px]">
              Terbuka untuk seluruh siswa SMKN 4 Banjarmasin.
            </h2>
            <p className="mt-4 max-w-xl text-[14px] leading-[1.7] text-[#b6b6b6] sm:text-[15px]">
              FOURTEEN CHESS CLUB adalah wadah ekstrakurikuler catur resmi. Baik kamu yang baru belajar menggerakkan bidak maupun yang sudah terbiasa bertanding, klub ini hadir untuk mengasah strategi bersama.
            </p>
          </div>

          {/* Responsive Grid Stats: 2 kolom di mobile, 4 di tablet+ */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { value: "64", label: "Petak strategi" },
              { value: "All Level", label: "Pemula & mahir" },
              { value: "3", label: "Program inti" },
              { value: "100%", label: "Sportivitas" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-[#353435] p-4 transition-colors hover:border-white/25"
              >
                <p className="font-display text-2xl font-bold tracking-[-0.03em] text-white">
                  {item.value}
                </p>
                <p className="mt-1 text-[12px] text-[#a8a8a8]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:gap-6 md:grid-cols-3">
          {clubCards.map((card) => {
            const Icon = cardIcons[card.icon];
            const isOpen = openCard === card.id;
            return (
              <article
                key={card.id}
                className={`flex flex-col rounded-2xl border p-5 sm:p-6 transition-all duration-300 ${
                  isOpen
                    ? "border-white/40 bg-[#3c3b3c]"
                    : "border-white/10 bg-[#343334] hover:border-white/25 hover:bg-[#383738]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-medium text-white/65">
                    {card.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[18px] sm:text-[19px] font-bold tracking-[-0.02em] text-white">
                  {card.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.65] text-[#b4b4b4]">
                  {card.short}
                </p>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-4 space-y-2 overflow-hidden border-t border-white/10 pt-4 text-[12.5px] text-white/80"
                    >
                      {card.points.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 shrink-0 mt-0.5 text-white/70" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setOpenCard(isOpen ? null : card.id)}
                  className="mt-5 inline-flex items-center justify-between border-t border-white/10 pt-4 text-[12px] font-semibold text-white/85 transition-colors hover:text-white"
                  aria-expanded={isOpen}
                >
                  <span>{isOpen ? "Tutup detail" : "Detail kegiatan"}</span>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-90" : ""}`}
                  />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// --- JOIN BANNER & FOOTER ---
function JoinBannerAndFooter() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(INSTAGRAM_HANDLE);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = INSTAGRAM_HANDLE;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  }

  return (
    <div id="gabung" className="scroll-mt-16 bg-[#282829] text-white">
      <section className="px-4 pb-16 pt-20 text-center sm:px-6 sm:pb-24 sm:pt-28">
        <div className="mx-auto max-w-[600px]">
          <InstagramIcon className="mx-auto h-10 w-10 text-white" />
          <h2 className="mt-5 font-display text-[32px] font-bold leading-tight tracking-[-0.03em] text-white sm:text-[46px]">
            Siap untuk langkah pertama?
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#bdbdbd] sm:text-[15px]">
            Bergabunglah dengan komunitas kami di Chess.com atau hubungi via Instagram untuk info pendaftaran.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <ChessComLink className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#81b64c] px-7 py-3.5 text-[14px] font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:bg-[#6da33e]">
              <Globe className="h-4 w-4" /> Join Chess.com Club
            </ChessComLink>
            
            <InstagramLink className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-[14px] font-bold text-white transition-all duration-200 hover:-translate-y-1 hover:bg-white/10">
              <InstagramIcon className="h-4 w-4" /> DM Instagram
            </InstagramLink>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="mt-6 inline-flex items-center gap-1.5 text-[12px] text-white/50 transition-colors hover:text-white"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? `${INSTAGRAM_HANDLE} disalin!` : "Salin username Instagram"}</span>
          </button>
        </div>
      </section>

      <footer className="relative overflow-hidden pt-4 text-center">
        <div className="relative z-10 mx-auto max-w-[600px] px-6 pb-6">
          <div className="flex flex-wrap items-center justify-center gap-6 text-white/80">
            <ChessComLink className="transition-colors hover:text-[#81b64c]" title="Chess.com Club">
              <span className="sr-only">Chess.com Club</span>
              <Globe className="h-5 w-5" />
            </ChessComLink>
            <InstagramLink className="transition-colors hover:text-white" title="Instagram">
              <span className="sr-only">Instagram</span>
              <InstagramIcon className="h-5 w-5" />
            </InstagramLink>
            <a href="#tentang" className="text-[12px] font-medium transition-colors hover:text-white">Tentang</a>
            <a href="#kegiatan" className="text-[12px] font-medium transition-colors hover:text-white">Kegiatan</a>
          </div>

          <p className="mt-6 text-[12px] text-[#9f9f9f]">
            © {new Date().getFullYear()} FOURTEEN CHESS CLUB - SMKN 4 Banjarmasin
          </p>

          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-md border border-white/15 bg-[#464648] px-4 py-1.5 text-[11px] font-medium text-white/90 transition-colors hover:bg-[#555557]"
            >
              {copied ? "Disalin!" : "SkenpatChess_14"}
            </button>
          </div>
        </div>

        <div className="pointer-events-none relative -mt-10 w-full overflow-hidden select-none sm:-mt-14 md:-mt-20">
          <img
            src="/images/ref-footer-floor.png"
            alt="Lantai papan catur perspektif"
            className="ref-footer-mask block h-[140px] w-full object-cover object-bottom sm:h-[340px] lg:h-[280px]"
          />
        </div>
      </footer>
    </div>
  );
}

// --- APP UTAMA ---
export default function App() {
  return (
    <div className="min-h-screen bg-[#2f2e2f] font-sans text-white antialiased selection:bg-[#81b64c] selection:text-white">
      <a
        href="#main-content"
        className="fixed left-4 top-3 z-[200] -translate-y-20 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-transform focus:translate-y-0"
      >
        Lewati ke konten
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <AlternatingFeatures />
        <AboutAndPrograms />
        <ChessPuzzle />
        <Gallery />
      </main>
      <JoinBannerAndFooter />
    </div>
  );
}