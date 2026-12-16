"use client";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import type { Cue, Line } from "@/lib/dialogue";
import { RotateCcw } from "lucide-react";
import {
  chooseMove,
  initialGame,
  kingTurn,
  result,
  updateGame,
} from "@/lib/noughts";
import { Puppet } from "./KingArtwork";
import { colours, useWorld } from "./World";

const ring =
  "M12 -25C-5 -35 -28 -21 -27 3C-26 33 9 38 24 15C33 -1 27 -18 12 -25Z";
const names = [
  "Top left",
  "Top middle",
  "Top right",
  "Middle left",
  "Centre",
  "Middle right",
  "Bottom left",
  "Bottom middle",
  "Bottom right",
];
const x = (cell: number) => 50 + (cell % 3) * 100;
const y = (cell: number) => 50 + Math.floor(cell / 3) * 100;

function Drawing({ cell, finish }: { cell: number; finish: () => void }) {
  const { outfit } = useWorld();
  const hoodie = colours[outfit.hoodie];
  const side = cell % 3 === 2 ? -1 : 1;
  const stroke = useRef<SVGPathElement>(null);
  const pencil = useRef<SVGGElement>(null);
  const body = useRef<SVGGElement>(null);
  const artist = useRef<SVGGElement>(null);
  const sleeve = useRef<SVGPathElement>(null);
  const outline = useRef<SVGPathElement>(null);
  useEffect(() => {
    const path = stroke.current!;
    const length = path.getTotalLength();
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const start = performance.now();
    function paint(now: number) {
      const elapsed = now - start;
      if (motion.matches || elapsed >= 1100) {
        finish();
        return;
      }
      // One point drives the wet ink, the graphite tip and his grip.
      const t = Math.max(0, Math.min(1, (elapsed - 145) / 790));
      const point = path.getPointAtLength(length * t);
      path.style.strokeDashoffset = String(1 - t);
      const bx = side * 83 + point.x * 0.26,
        by = point.y * 0.16;
      body.current!.setAttribute("transform", `translate(${bx} ${by})`);
      pencil.current!.setAttribute(
        "transform",
        `translate(${point.x} ${point.y}) scale(${side} 1)`,
      );
      const arm = `M${bx - 15 * side} ${by + 15} Q${bx - 31 * side} ${by + 32} ${point.x + 15 * side} ${point.y - 17}`;
      sleeve.current!.setAttribute("d", arm);
      outline.current!.setAttribute("d", arm);
      const hop = Math.min(1, elapsed / 145, (1100 - elapsed) / 125);
      artist.current!.setAttribute("opacity", String(hop));
      artist.current!.setAttribute(
        "transform",
        `translate(0 ${(hop - 1) * 18})`,
      );
      frame = requestAnimationFrame(paint);
    }
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [side, finish]);
  return (
    <g transform={`translate(${x(cell)} ${y(cell)})`} className="xo-drawing">
      <path
        ref={stroke}
        d={ring}
        className="xo-o"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset="1"
      />
      <g
        ref={artist}
        opacity="0"
        stroke="#191921"
        strokeWidth="2.5"
        strokeLinejoin="round"
      >
        <g ref={body}>
          <svg x="-43" y="-51" width="86" height="102" overflow="visible">
            <Puppet
              mood="focused"
              pose="sit"
              drawingArm={side === 1 ? "left" : "right"}
              color={hoodie}
              glasses={outfit.glasses}
              crown={outfit.crown}
            />
          </svg>
        </g>
        <path ref={outline} strokeWidth="16" />
        <path ref={sleeve} strokeWidth="11" stroke={hoodie} />
        <g ref={pencil}>
          <g transform="rotate(40)">
            <path
              d="M0 0L-6 -13V-60Q-6 -64 0 -64Q6 -64 6 -60V-13Z"
              fill="#ffd13e"
            />
            <path
              d="M-6 -51V-60Q-6 -64 0 -64Q6 -64 6 -60V-51Z"
              fill="#ff8378"
            />
            <path d="M0 0L-6 -13H6Z" fill="#ffdda9" />
            <path d="M0 0L-2 -5H2Z" fill="#191921" />
          </g>
          <path
            fill="#fff9ed"
            d="M13 -11Q4 -14 8 -21Q6 -26 13 -26C17 -31 30 -19 22 -14Q19 -9 13 -11Z"
          />
        </g>
      </g>
    </g>
  );
}

function commentary(
  winner: ReturnType<typeof result>["winner"],
  turns: number,
  drawing: boolean,
): [string, Cue] {
  if (winner === "X") return ["You win!", "loss"];
  if (winner === "O") return ["Little King wins!", "win"];
  if (winner === "draw") return ["It’s a draw!", "tie"];
  if (drawing) return ["Little King is drawing…", "drawO"];
  if (turns % 2) return ["Little King is thinking…", "think"];
  return [
    "Your turn",
    turns === 0
      ? "invite"
      : turns === 8
        ? "last"
        : turns >= 6
          ? "tight"
          : "move",
  ];
}

export function Noughts() {
  const [{ board, drawing, score }, dispatch] = useReducer(
    updateGame,
    initialGame,
  );
  const { outfit, stamp, speak } = useWorld();
  const { line, winner } = result(board);
  const pending = kingTurn(board);
  const finish = useCallback(() => dispatch({ type: "finish" }), []);

  const busy = drawing !== null;
  const cells = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (winner === "X") stamp("xo");
  }, [winner, stamp]);
  useEffect(() => {
    if (!pending || busy) return;
    const timer = setTimeout(() => {
      const cell = chooseMove(board);
      if (cell !== null) dispatch({ type: "sketch", cell });
    }, 460);
    return () => clearTimeout(timer);
  }, [board, busy, pending]);
  const turns = board.filter(Boolean).length;
  const [status, cue] = commentary(winner, turns, busy);
  const [[mood, lineOfChat], setReply] = useState<Line>([
    "happy",
    "You’re X. I’ll draw the Os!",
  ]);
  useEffect(() => {
    setReply(speak(cue));
  }, [cue, speak]);
  return (
    <section id="xo" className="xo" aria-labelledby="xo-heading">
      <div className="xo-intro">
        <h2 id="xo-heading">
          X and O<span>.</span>
        </h2>
        <p>Get three in a row to beat Little King.</p>
      </div>
      <div className="xo-host" data-result={winner}>
        <div className="xo-seat">
          {busy ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            >
              <path d="M15 73Q66 87 86 34M60 41Q79 38 87 29L91 55M15 60L34 66M21 48L33 55" />
            </svg>
          ) : (
            <Puppet
              mood={mood}
              pose={
                winner === "O" ? "cheer" : pending || winner ? "sit" : "wave"
              }
              color={colours[outfit.hoodie]}
              glasses={outfit.glasses}
              crown={outfit.crown}
            />
          )}
        </div>
        <div className="xo-comment">
          <span role="status">
            {status}
            {drawing !== null && (
              <span className="sr-only"> O in {names[drawing]}</span>
            )}
          </span>
          <p className="hand">{lineOfChat}</p>
        </div>
      </div>
      <div className="xo-page">
        <div className="xo-board">
          <svg
            aria-hidden="true"
            className="xo-paper"
            viewBox="0 0 300 300"
            fill="none"
            stroke="#191921"
            strokeWidth="4"
            strokeLinecap="round"
          >
            <path d="M98 8Q103 142 99 289M201 12Q197 178 203 292M11 102Q123 98 289 100M7 198Q179 204 291 199" />
            {line && (
              <line
                className="xo-win"
                pathLength="1"
                x1={x(line[0])}
                y1={y(line[0])}
                x2={x(line[2])}
                y2={y(line[2])}
              />
            )}
            {board.map(
              (mark, i) =>
                mark && (
                  <g key={i} transform={`translate(${x(i)} ${y(i)})`}>
                    {mark === "O" ? (
                      <path className="xo-o" d={ring} />
                    ) : (
                      <g className="xo-x">
                        <path pathLength="1" d="M-24 -25Q-6 -10 25 24" />
                        <path pathLength="1" d="M24 -27Q6 -4 -24 26" />
                      </g>
                    )}
                  </g>
                ),
            )}
            {drawing !== null && <Drawing cell={drawing} finish={finish} />}
          </svg>
          <div
            ref={cells}
            className="xo-cells"
            role="group"
            aria-label="X and O board"
          >
            {board.map((mark, i) => (
              <button
                type="button"
                key={i}
                aria-label={names[i] + ", " + (mark || "empty")}
                aria-disabled={Boolean(mark || pending || winner)}
                onClick={() => dispatch({ type: "play", cell: i })}
                onKeyDown={(event) => {
                  const target = {
                    ArrowRight: i % 3 === 2 ? i - 2 : i + 1,
                    ArrowLeft: i % 3 === 0 ? i + 2 : i - 1,
                    ArrowUp: (i + 6) % 9,
                    ArrowDown: (i + 3) % 9,
                  }[event.key];
                  if (target !== undefined) {
                    event.preventDefault();
                    cells.current?.querySelectorAll("button")[target]?.focus();
                  }
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="xo-scores" role="group" aria-label="Session scores">
        <span>
          <b className="xo-blue">X</b> You <strong>{score.X}</strong>
        </span>
        <span>
          Draws <strong>{score.draw}</strong>
        </span>
        <span>
          <b className="xo-red">O</b> Little King <strong>{score.O}</strong>
        </span>
      </div>
      <button
        className="btn dark xo-again"
        type="button"
        disabled={!turns}
        onClick={() => {
          dispatch({ type: "restart" });
          cells.current
            ?.querySelector("button")
            ?.focus({ preventScroll: true });
        }}
      >
        <RotateCcw size={17} />
        {winner ? "Rematch" : "Restart round"}
      </button>
    </section>
  );
}
