import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronRight, Lightbulb, RotateCcw } from "lucide-react";
import { Chess, type Square } from "chess.js";
import { puzzles } from "../data";

const glyphs = {
  w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
  b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" },
};

type Status = "idle" | "solved" | "wrong" | "info";

function readSolved(): number[] {
  try {
    const value = window.localStorage.getItem("fourteen-chess-puzzles");
    const parsed: unknown = value ? JSON.parse(value) : [];
    return Array.isArray(parsed)
      ? [
          ...new Set(
            parsed.filter(
              (item): item is number =>
                typeof item === "number" &&
                Number.isInteger(item) &&
                item >= 0 &&
                item < puzzles.length,
            ),
          ),
        ]
      : [];
  } catch {
    return [];
  }
}

export default function ChessPuzzle() {
  const reduceMotion = useReducedMotion();
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [game, setGame] = useState(() => new Chess(puzzles[0].fen));
  const [selected, setSelected] = useState<Square | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState(
    "Giliran putih. Pilih bidak, lalu temukan skakmat dalam satu langkah.",
  );
  const [hintOpen, setHintOpen] = useState(false);
  const [solved, setSolved] = useState<number[]>(readSolved);

  const current = puzzles[puzzleIndex];
  const legalTargets = useMemo(() => {
    if (!selected || status === "wrong" || status === "solved") return new Set<string>();
    return new Set(game.moves({ square: selected, verbose: true }).map((move) => move.to));
  }, [game, selected, status]);

  useEffect(() => {
    try {
      window.localStorage.setItem("fourteen-chess-puzzles", JSON.stringify(solved));
    } catch {
      // tetap jalan tanpa localStorage
    }
  }, [solved]);

  function loadPuzzle(index: number) {
    setPuzzleIndex(index);
    setGame(new Chess(puzzles[index].fen));
    setSelected(null);
    setLastMove(null);
    setStatus("idle");
    setMessage("Giliran putih. Pilih bidak, lalu temukan skakmat dalam satu langkah.");
    setHintOpen(false);
  }

  function handleSquare(square: Square) {
    if (status === "solved") return;
    if (status === "wrong") {
      setMessage("Posisi sudah berubah. Tekan ‘Coba lagi’ untuk reset.");
      return;
    }

    const piece = game.get(square);

    if (selected && legalTargets.has(square)) {
      const next = new Chess(game.fen());
      const move = next.move({ from: selected, to: square, promotion: "q" });
      setGame(next);
      setLastMove({ from: selected, to: square });
      setSelected(null);

      if (next.isCheckmate()) {
        setStatus("solved");
        setMessage(`Skakmat! ${move.san} menutup semua jalan keluar raja hitam.`);
        setSolved((items) => (items.includes(puzzleIndex) ? items : [...items, puzzleIndex]));
      } else {
        setStatus("wrong");
        setMessage(`${move.san} belum menghasilkan skakmat. Coba ulangi posisi ini.`);
      }
      return;
    }

    if (piece?.color === "w") {
      setSelected(square);
      setStatus("info");
      const moves = game.moves({ square, verbose: true });
      setMessage(
        moves.length
          ? `Bidak di ${square} dipilih (${moves.length} langkah legal).`
          : `Bidak di ${square} tidak memiliki langkah legal.`,
      );
      return;
    }

    setSelected(null);
    setStatus("info");
    setMessage("Pilih salah satu bidak putih terlebih dahulu.");
  }

  return (
    <section id="latihan" className="scroll-mt-20 bg-[#2f2e2f] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <div className="rounded-2xl border border-white/10 bg-[#353536] p-6 sm:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_420px] lg:gap-14">
            <div>
              <span className="inline-block rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-white/70">
                Mini Puzzle Interaktif
              </span>
              <h2 className="mt-4 font-display text-[30px] font-bold tracking-[-0.03em] text-white sm:text-[36px]">
                Uji Taktik Satu Langkah
              </h2>
              <p className="mt-3 max-w-md text-[14px] leading-[1.7] text-[#b8b8b8]">
                Pilih salah satu tantangan skakmat di bawah ini. Seluruh langkah divalidasi langsung dengan aturan catur sesungguhnya.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-2.5">
                {puzzles.map((puzzle, index) => (
                  <button
                    key={puzzle.title}
                    type="button"
                    onClick={() => loadPuzzle(index)}
                    className={`rounded-xl border p-3 text-left transition-all duration-200 ${
                      puzzleIndex === index
                        ? "border-white bg-white text-[#141414]"
                        : "border-white/12 bg-[#2c2c2d] text-white/80 hover:border-white/35"
                    }`}
                    aria-pressed={puzzleIndex === index}
                  >
                    <div className="flex items-center justify-between text-[10px] opacity-60">
                      <span>0{index + 1}</span>
                      {solved.includes(index) && <Check className="h-3.5 w-3.5" />}
                    </div>
                    <p className="mt-1.5 font-display text-[12px] font-semibold leading-snug">
                      {puzzle.title}
                    </p>
                  </button>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#2a2a2b] px-4 py-3 text-[13px]" aria-live="polite">
                <p className={status === "solved" ? "font-semibold text-white" : "text-[#c4c4c4]"}>
                  {message}
                </p>
                <span className="shrink-0 text-[11px] text-white/45">
                  Selesai: {solved.length}/{puzzles.length}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setHintOpen((open) => !open)}
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-white/75 underline decoration-white/30 underline-offset-4 hover:text-white"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  {hintOpen ? "Tutup petunjuk" : "Lihat petunjuk"}
                </button>
                <button
                  type="button"
                  onClick={() => loadPuzzle(puzzleIndex)}
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-white/75 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Coba lagi
                </button>
                {status === "solved" && (
                  <button
                    type="button"
                    onClick={() => loadPuzzle((puzzleIndex + 1) % puzzles.length)}
                    className="ml-auto inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-[12px] font-semibold text-[#141414] hover:bg-white/90"
                  >
                    Lanjut <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <AnimatePresence>
                {hintOpen && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-3 overflow-hidden border-l-2 border-white/35 pl-3 text-[12px] text-[#b4b4b4]"
                  >
                    {current.hint}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="mx-auto w-full max-w-[420px]">
              <motion.div
                key={puzzleIndex}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-8 overflow-hidden rounded-xl border-2 border-[#1e1e1e] shadow-2xl"
                role="group"
                aria-label={`Papan puzzle ${current.title}`}
              >
                {game
                  .board()
                  .flat()
                  .map((piece, index) => {
                    const square = (piece?.square ??
                      `${"abcdefgh"[index % 8]}${8 - Math.floor(index / 8)}`) as Square;
                    const row = Math.floor(index / 8);
                    const column = index % 8;
                    const isLight = (row + column) % 2 === 0;
                    const isSelected = selected === square;
                    const isTarget = legalTargets.has(square);
                    const isLastMove = lastMove?.from === square || lastMove?.to === square;

                    return (
                      <button
                        key={square}
                        type="button"
                        onClick={() => handleSquare(square)}
                        className={`relative aspect-square transition-colors ${
                          isLight ? "bg-[#e8e8e6]" : "bg-[#4f4f50]"
                        } ${isSelected ? "z-10 ring-inset ring-4 ring-white" : ""} ${
                          isLastMove ? "bg-opacity-90 ring-inset ring-2 ring-white/60" : ""
                        }`}
                        aria-label={`${square}${
                          piece ? `, ${piece.color === "w" ? "putih" : "hitam"} ${piece.type}` : ", kosong"
                        }`}
                      >
                        {piece && (
                          <span
                            aria-hidden="true"
                            className={`relative z-10 block select-none font-chess text-[clamp(1.6rem,4.5vw,2.7rem)] leading-none ${
                              piece.color === "w"
                                ? "text-white [text-shadow:0_1px_0_#111,1px_0_0_#111,-1px_0_0_#111,0_-1px_0_#111]"
                                : "text-[#141414]"
                            }`}
                          >
                            {glyphs[piece.color][piece.type]}
                          </span>
                        )}
                        {isTarget &&
                          (piece ? (
                            <span className="absolute inset-1 z-20 rounded-full border-[3px] border-white/80" />
                          ) : (
                            <span className="absolute left-1/2 top-1/2 z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/45" />
                          ))}
                        {column === 0 && (
                          <span
                            className={`absolute left-0.5 top-0.5 text-[7px] ${
                              isLight ? "text-black/45" : "text-white/55"
                            }`}
                          >
                            {8 - row}
                          </span>
                        )}
                        {row === 7 && (
                          <span
                            className={`absolute bottom-0.5 right-0.5 text-[7px] uppercase ${
                              isLight ? "text-black/45" : "text-white/55"
                            }`}
                          >
                            {square[0]}
                          </span>
                        )}
                      </button>
                    );
                  })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
