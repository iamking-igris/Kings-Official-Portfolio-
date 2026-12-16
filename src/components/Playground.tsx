"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Crown,
  Download,
  RefreshCw,
  Check,
  Star,
  Heart,
  Sun,
  Gamepad2,
  Send,
} from "lucide-react";
import { projects } from "@/data/projects";
import { Puppet } from "./King";
import { Noughts } from "./Noughts";
import { PixelStudio } from "./PixelStudio";
import { colours, useWorld } from "./World";

const icons = [Crown, Star, Heart, Sun, Gamepad2, Send];
const names = ["Crown", "Star", "Heart", "Sun", "Controller", "Plane"];
function shuffle() {
  const next = Array.from({ length: 12 }, (_, i) => i % 6);
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}
function Memory() {
  const { stamp } = useWorld();
  const [deck, setDeck] = useState<number[]>([]);
  const [picks, setPicks] = useState<number[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const won = found.length === 6;
  function start() {
    setPicks([]);
    setFound([]);
    setMoves(0);
    setDeck(shuffle());
  }
  useEffect(() => {
    if (picks.length === 2) {
      const timer = setTimeout(() => setPicks([]), 850);
      return () => clearTimeout(timer);
    }
  }, [picks]);
  function flip(i: number) {
    if (picks.includes(i) || found.includes(deck[i]) || picks.length === 2)
      return;
    if (!picks.length) {
      setPicks([i]);
      return;
    }
    setMoves((m) => m + 1);
    if (deck[picks[0]] === deck[i]) {
      setFound([...found, deck[i]]);
      setPicks([]);
      if (found.length === 5) stamp("game");
    } else setPicks([...picks, i]);
  }
  return (
    <section id="match" className="play-card">
      <h2>Find the pairs.</h2>
      <p aria-live="polite">
        {won
          ? "All six in " + moves + " moves! Stamp collected."
          : deck.length
            ? found.length + " / 6 pairs · " + moves + " moves"
            : "Flip two cards at a time. Match all six pairs."}
      </p>
      <div className="memory">
        {Array.from({ length: 12 }, (_, i) => {
          const known = picks.includes(i) || found.includes(deck[i]);
          const Icon = icons[deck[i]] || Star;
          return (
            <button
              key={i}
              disabled={!deck.length}
              aria-disabled={known}
              aria-label={
                "Card " + (i + 1) + (known ? " " + names[deck[i]] : "")
              }
              onClick={() => flip(i)}
              className={known ? "revealed" : ""}
            >
              {known ? <Icon /> : "?"}
            </button>
          );
        })}
      </div>
      <button className="btn dark" onClick={start}>
        {deck.length ? (
          <>
            <RefreshCw size={17} />
            Play again
          </>
        ) : (
          "Start game"
        )}
      </button>
    </section>
  );
}
function Booth({ bonus }: { bonus: boolean }) {
  const {
    outfit: { hoodie, glasses: shades, crown: hat },
    dress,
  } = useWorld();
  const portrait = useRef<HTMLDivElement>(null);
  const { stamp } = useWorld();
  function download() {
    const svg = portrait.current?.querySelector("svg");
    if (!svg) return;
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("width", "660");
    clone.setAttribute("height", "780");
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(clone)], {
        type: "image/svg+xml",
      }),
    );
    const anchor = document.createElement("a");
    anchor.download = "little-king.svg";
    anchor.href = url;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    stamp("booth");
  }
  return (
    <section id="booth" className="play-card booth">
      <h2>Photo booth.</h2>
      <p>Your outfit follows Little King around the site.</p>
      <div ref={portrait}>
        <Puppet color={colours[hoodie]} glasses={shades} crown={hat} />
      </div>
      <div className="swatches">
        {colours.slice(0, bonus ? 5 : 4).map((c, i) => (
          <button
            style={{ background: c }}
            key={c}
            aria-label={
              ["Blue", "Plum", "Orange", "Green", "Gold"][i] + " hoodie"
            }
            aria-pressed={hoodie === i}
            onClick={() => dress({ hoodie: i })}
          >
            {hoodie === i && <Check />}
          </button>
        ))}
      </div>
      <div className="options">
        <label>
          <input
            type="checkbox"
            checked={shades}
            onChange={(e) => dress({ glasses: e.target.checked })}
          />{" "}
          Glasses
        </label>
        <label>
          <input
            type="checkbox"
            checked={hat}
            onChange={(e) => dress({ crown: e.target.checked })}
          />{" "}
          Crown
        </label>
      </div>
      <button onClick={download} className="btn dark">
        <Download size={18} />
        Save sticker
      </button>
    </section>
  );
}
const badges = [
  ["hello", "First visit"],
  ["room", "Curious visitor"],
  ["pixel", "Pixel’s friend"],
  ["night", "Night owl"],
  ["dance", "Dance partner"],
  ["artist", "Pixel artist"],
  ["game", "Match master"],
  ["xo", "Beat Little King"],
  ["booth", "Sticker maker"],
  ["friendly", "Mascot whisperer"],
  ["plane", "Pilot"],
  ["crown", "Crown stylist"],
  ["window", "Sky watcher"],
];
export function Playground() {
  const { stamps } = useWorld();
  const count = projects.filter((p) => stamps.includes(p.slug)).length;
  const done = count === projects.length;
  return (
    <>
      <nav className="games-nav" aria-label="Playground stations">
        <a href="#xo">X and O</a>
        <a href="#match">Memory</a>
        <a href="#booth">Photo booth</a>
        <a href="#studio">Pixel studio</a>
        <a href="#passport">Passport · {count}/6</a>
      </nav>
      <Noughts />
      <div className="play-grid">
        <Memory />
        <Booth bonus={done} />
      </div>
      <PixelStudio />
      <section id="passport" className="passport">
        <p className="hand">Souvenirs from around the site</p>
        <h2>Your passport.</h2>
        <p>
          {done
            ? "All six crowns! You’ve unlocked the golden hoodie in the photo booth."
            : "Find the crown on each project page to unlock a secret hoodie."}
        </p>
        <div className="stamps">
          {projects.map((p) => (
            <Link
              key={p.slug}
              className={stamps.includes(p.slug) ? "earned" : ""}
              href={"/work/" + p.slug}
            >
              <Crown
                size={35}
                fill={stamps.includes(p.slug) ? "#ffd32c" : "none"}
              />
              {p.title}
              <small>
                {stamps.includes(p.slug) ? (
                  "Collected"
                ) : (
                  <>
                    Visit <ArrowRight size={14} className="inline" />
                  </>
                )}
              </small>
            </Link>
          ))}
        </div>
        <h3>Achievements</h3>
        <div className="badges">
          {badges.map(([id, title]) => (
            <span key={id}>
              {stamps.includes(id) ? "★ " + title : "☆  Mystery"}
            </span>
          ))}
        </div>
        <small>
          Progress stays in this browser when local storage is available.
        </small>
      </section>
    </>
  );
}
