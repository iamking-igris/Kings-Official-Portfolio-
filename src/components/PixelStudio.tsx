"use client";
import { useRef, useState } from "react";
import { Download, Undo2, Trash2, Eraser } from "lucide-react";
import { useWorld } from "./World";

const palette = [
  "#191820",
  "#fff9ed",
  "#244fe6",
  "#ff7351",
  "#ffd333",
  "#10a77a",
  "#b390ff",
];
const initial = [
  "............",
  ".....11.....",
  "1...1331...1",
  "11.133331.11",
  "131333333131",
  "133334433331",
  "133334433331",
  "133333333331",
  ".1111111111.",
  ".1444444441.",
  ".1111111111.",
  "............",
]
  .join("")
  .split("")
  .map((v) => (v === "." ? "" : palette[v === "1" ? 0 : v === "4" ? 3 : 4]));
const size = 12;
export function PixelStudio() {
  const { stamp } = useWorld();
  const [pixels, setPixels] = useState(initial);
  const [ink, setInk] = useState(palette[2]);
  const [history, setHistory] = useState<string[][]>([]);
  const [cursor, setCursor] = useState(0);
  const drawing = useRef(false);
  const surface = useRef<HTMLDivElement>(null);
  function remember() {
    setHistory((old) => [...old.slice(-29), pixels]);
  }
  function paint(i: number) {
    setPixels((old) =>
      old[i] === ink ? old : old.map((c, n) => (i === n ? ink : c)),
    );
  }
  function draw(x: number, y: number) {
    const b = surface.current!.getBoundingClientRect();
    const col = Math.floor((size * (x - b.left)) / b.width),
      row = Math.floor((size * (y - b.top)) / b.height);
    if (col >= 0 && col < size && row >= 0 && row < size)
      paint(row * size + col);
  }
  function save() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size * 64;
    const context = canvas.getContext("2d");
    if (!context) return;
    pixels.forEach((v, i) => {
      if (v) {
        context.fillStyle = v;
        context.fillRect((i % size) * 64, Math.floor(i / size) * 64, 64, 64);
      }
    });
    const a = document.createElement("a");
    a.download = "my-pixel-icon.png";
    a.href = canvas.toDataURL();
    a.click();
    stamp("artist");
  }
  return (
    <section id="studio" className="studio">
      <div>
        <p className="hand">A tiny canvas</p>
        <h2>Pixel studio.</h2>
        <p>
          Remix the crown or start fresh. Drag to draw, or use the arrow keys
          and Space. Save your icon as a transparent PNG.
        </p>
        <div className="ink">
          {[...palette, ""].map((color, i) => (
            <button
              key={i}
              aria-label={
                [
                  "Ink",
                  "Paper",
                  "Cobalt",
                  "Coral",
                  "Gold",
                  "Mint",
                  "Lilac",
                  "Eraser",
                ][i]
              }
              aria-pressed={color === ink}
              style={{ background: color || "white" }}
              onClick={() => setInk(color)}
            >
              {!color && <Eraser size={18} />}
            </button>
          ))}
        </div>
        <div className="tools">
          <button
            disabled={!history.length}
            onClick={() => {
              setPixels(history[history.length - 1]);
              setHistory(history.slice(0, -1));
            }}
          >
            <Undo2 size={17} />
            Undo
          </button>
          <button
            onClick={() => {
              remember();
              setPixels(initial.map(() => ""));
            }}
          >
            <Trash2 size={17} />
            Clear
          </button>
          <button
            onClick={() => {
              remember();
              setPixels(initial);
            }}
          >
            Reset crown
          </button>
        </div>
        <button
          className="btn dark"
          onClick={save}
          disabled={!pixels.some(Boolean)}
        >
          Save icon <Download size={18} />
        </button>
      </div>
      <div
        className="pixel-grid"
        role="group"
        aria-label="Pixel canvas"
        ref={surface}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          remember();
          drawing.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          draw(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (drawing.current && e.isPrimary) draw(e.clientX, e.clientY);
        }}
        onLostPointerCapture={() => {
          drawing.current = false;
        }}
      >
        {pixels.map((c, i) => (
          <button
            key={i}
            tabIndex={i === cursor ? 0 : -1}
            aria-label={
              "Row " +
              (1 + Math.floor(i / size)) +
              ", column " +
              ((i % size) + 1)
            }
            style={{ backgroundColor: c || "transparent" }}
            onClick={(e) => {
              if (e.detail === 0) {
                remember();
                paint(i);
              }
            }}
            onKeyDown={(e) => {
              const delta = (
                {
                  ArrowUp: -size,
                  ArrowDown: size,
                  ArrowRight: 1,
                  ArrowLeft: -1,
                } as Record<string, number>
              )[e.key];
              if (!delta) return;
              e.preventDefault();
              const next = Math.min(pixels.length - 1, Math.max(0, i + delta));
              setCursor(next);
              surface.current?.querySelectorAll("button")[next].focus();
            }}
          />
        ))}
      </div>
    </section>
  );
}
