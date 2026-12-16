"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Crown,
  Download,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Plus,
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
import {
  hoodies,
  hats,
  neckwear,
  classic,
  surprise,
  type Outfit,
} from "@/lib/wardrobe";
import type { Cue, Line } from "@/lib/dialogue";
import { useWorld } from "./World";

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
  const { outfit, dress, stamp, speak } = useWorld();
  const portrait = useRef<HTMLDivElement>(null);
  const [[mood, reply], setReply] = useState<Line>([
    "happy",
    "What should I wear today?",
  ]);
  function change(update: Partial<Outfit>, cue: Cue) {
    dress(update);
    setReply(speak(cue));
  }
  function download() {
    const svg = portrait.current?.querySelector(".puppet");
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
    setReply(speak("sticker"));
  }
  const items = [
    ...hats.map((id) => ({
      name: {
        crown: "Crown",
        cap: "Cap",
        beanie: "Beanie",
        headphones: "Headphones",
      }[id],
      checked: outfit.head === id,
      toggle: (on: boolean) =>
        change(
          { head: on ? id : "none" },
          on ? (id === "crown" ? "royal" : id) : "noHat",
        ),
    })),
    ...neckwear.map((id) => ({
      name: id === "bow" ? "Bow tie" : "Scarf",
      checked: outfit.neck === id,
      toggle: (on: boolean) =>
        change({ neck: on ? id : "none" }, on ? id : "simplify"),
    })),
    ...(["glasses", "star", "trainers"] as const).map((id) => ({
      name: { glasses: "Glasses", star: "Star pin", trainers: "Trainers" }[id],
      checked: outfit[id],
      toggle: (on: boolean) =>
        change({ [id]: on }, on ? id : id === "glasses" ? "bare" : "simplify"),
    })),
  ];
  return (
    <section id="booth" className="play-card booth">
      <h2>Photo booth.</h2>
      <p>Your outfit follows Little King around the site.</p>
      <div className="look-preview" ref={portrait}>
        <Puppet
          outfit={outfit}
          mood={mood}
          pose={mood === "excited" ? "cheer" : mood === "cool" ? "sit" : "wave"}
        />
        <p className="hand" role="status" aria-atomic="true">
          {reply}
        </p>
      </div>
      <div className="wardrobe">
        <div className="style-row">
          <h3>Hoodie</h3>
          <span>{hoodies[outfit.hoodie][0]}</span>
        </div>
        <div className="swatches" role="group" aria-label="Hoodie colour">
          {hoodies.map(([name, colour, cue], i) =>
            i === 4 && !bonus ? null : (
              <button
                type="button"
                key={name}
                style={{ background: colour }}
                title={name}
                aria-label={name + " hoodie"}
                aria-pressed={outfit.hoodie === i}
                onClick={() => change({ hoodie: i }, cue)}
              >
                {outfit.hoodie === i && <Check size={19} strokeWidth={3} />}
              </button>
            ),
          )}
        </div>
        <div className="style-row">
          <h3>Accessories</h3>
          <button
            type="button"
            className="reset-look"
            onClick={() => change(classic, "resetLook")}
          >
            <RotateCcw size={14} />
            Reset look
          </button>
        </div>
        <div
          className="style-items"
          role="group"
          aria-label="Little King’s accessories"
        >
          {items.map(({ name, checked, toggle }) => (
            <label key={name}>
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => toggle(e.target.checked)}
              />
              {checked ? (
                <Check size={14} strokeWidth={3} aria-hidden />
              ) : (
                <Plus size={14} aria-hidden />
              )}
              {name}
            </label>
          ))}
        </div>
      </div>
      <div className="booth-actions">
        <button
          type="button"
          className="btn paper"
          onClick={() => change(surprise(outfit, bonus), "shuffleLook")}
        >
          <Shuffle size={17} />
          Surprise me
        </button>
        <button type="button" onClick={download} className="btn dark">
          <Download size={18} />
          Save sticker
        </button>
      </div>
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
