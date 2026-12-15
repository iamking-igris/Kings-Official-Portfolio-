"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { colours, useWorld } from "./World";

export function Crown() {
  return (
    <svg
      viewBox="0 0 120 84"
      aria-hidden="true"
      fill="#ffce38"
      stroke="#191820"
      strokeWidth="5"
      strokeLinejoin="round"
    >
      <path d="M17 72 6 23 39 43 59 8 80 43 113 21 103 72Q59 65 17 72Z" />
      <path d="M18 62Q65 56 104 62" fill="none" strokeWidth="3" />
      <circle cx="7" cy="21" r="4" />
      <circle cx="59" cy="8" r="5" />
      <circle cx="113" cy="20" r="4" />
      <path d="m60 33 7 10-7 9-7-9Z" fill="#ff7558" strokeWidth="3" />
    </svg>
  );
}

// A single vector puppet is shared by the portrait, room, postcards and photo booth.
export function Puppet({
  color = "#3254ea",
  glasses = false,
  sleep = false,
  pose = "wave",
  crown = true,
}: {
  color?: string;
  glasses?: boolean;
  sleep?: boolean;
  pose?: "wave" | "sit" | "cheer";
  crown?: boolean;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 260"
      aria-hidden="true"
      className={"puppet " + pose}
      fill="#9c5635"
      stroke="#18151d"
      strokeWidth="4.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="feet" fill="#262431">
        <path d="M66 197Q61 209 69 237L96 238 108 211 119 236 152 234 152 193Z" />
        <g fill="#fffaf0">
          <path d="M70 227Q46 219 41 239Q39 251 60 251H98L96 230Z" />
          <path d="M125 228 153 225Q187 226 180 248L123 250Z" />
        </g>
        <path
          fill="none"
          strokeWidth="3"
          d="M44 242H96M125 241H179M65 226 60 232M76 228 71 233M151 227 155 233M160 227 165 232"
        />
      </g>
      <g className="arm">
        <path d="M50 167Q20 165 17 151L9 136Q8 127 17 132L24 139 21 123Q23 114 30 123L34 136 39 122Q47 117 48 129L46 144Q58 135 59 147L53 163Z" />
        <path
          d="M86 157Q76 192 56 196Q27 197 22 165L54 152 68 164Z"
          fill={color}
        />
        <path d="m24 174 32-14" fill="none" strokeWidth="3" />
      </g>
      <g className="secondArm">
        <ellipse cx="166" cy="203" rx="15" ry="13" />
        <path d="M131 149Q169 143 181 194L153 205 138 180Z" fill={color} />
      </g>
      <path
        d="M66 154Q45 127 89 126L137 128Q168 129 151 162L160 206Q111 217 58 205Z"
        fill={color}
      />
      <path
        d="M81 175 78 190M137 174 141 187M82 196Q91 173 106 182Q128 177 137 197"
        fill="none"
        strokeWidth="3"
      />
      <path
        d="M95 148 94 172M123 148 125 170"
        stroke="#fff9ee"
        strokeWidth="4"
      />
      <g className="head">
        <path d="M47 103C19 91 21 136 50 130Q67 158 114 155Q158 155 172 130C202 136 203 94 177 102L165 64 59 65Z" />
        <path
          fill="#241e28"
          d="M45 110Q29 97 34 81Q24 63 46 56Q44 36 66 39Q75 21 93 31Q110 16 126 31Q149 21 156 42Q178 38 177 57Q197 63 185 83Q193 101 170 110L166 88Q150 91 148 76Q134 91 118 78Q102 94 84 78Q75 91 58 87L53 111Z"
        />
        <path
          d="M62 60Q64 51 75 53M80 45Q86 37 95 42M154 54Q163 52 167 60"
          fill="none"
          stroke="#49404d"
          strokeWidth="5"
        />
        <path d="M67 99Q75 93 84 97M135 96Q146 93 151 99" fill="none" />
        {sleep ? (
          <path d="M67 112Q76 121 86 112M135 112Q144 121 153 112" fill="none" />
        ) : (
          <g fill="#19161d" stroke="none" className="blink">
            <ellipse cx="78" cy="113" rx="6" ry="10" />
            <ellipse cx="142" cy="113" rx="6" ry="10" />
            <circle cx="80" cy="110" r="2" fill="white" />
            <circle cx="144" cy="110" r="2" fill="white" />
          </g>
        )}
        <path d="m106 115-4 6 6 1" fill="none" strokeWidth="3" />
        <path d="M62 125H74M145 125H157" stroke="#e88665" strokeWidth="6" />
        {sleep ? (
          <ellipse cx="110" cy="136" rx="4" ry="5" />
        ) : (
          <path
            d="M98 132Q112 139 127 129Q114 154 98 132Z"
            fill="white"
            strokeWidth="3"
          />
        )}
        {glasses && (
          <g fill="none">
            <circle cx="78" cy="112" r="20" />
            <circle cx="143" cy="112" r="20" />
            <path d="M98 110Q110 103 123 110" />
          </g>
        )}
        {crown && (
          <g
            transform="translate(56 2) rotate(-9 47 34) scale(.82)"
            fill="#ffd036"
          >
            <path d="M15 62 4 14 39 33 58 4 75 35 109 14 99 62Q61 55 15 62Z" />
            <path d="M17 51Q49 46 97 51" fill="none" />
            <circle cx="57" cy="33" r="6" fill="#ff745b" />
          </g>
        )}
      </g>
    </svg>
  );
}
export function King({
  color,
  guide = false,
  celebrate = false,
}: {
  color?: string;
  guide?: boolean;
  celebrate?: boolean;
}) {
  const { idle, stamp, outfit, dress } = useWorld();
  const [party, setParty] = useState(false);
  const [open, setOpen] = useState(false);
  const guideRef = useRef<HTMLDivElement>(null);
  const danceTimer = useRef<number | undefined>(undefined);
  function dance() {
    setParty(true);
    stamp("dance");
    clearTimeout(danceTimer.current);
    danceTimer.current = window.setTimeout(() => setParty(false), 1900);
  }
  useEffect(() => () => clearTimeout(danceTimer.current), []);
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (
        !guideRef.current?.contains(e.target as Node) &&
        !face.current?.contains(e.target as Node)
      )
        setOpen(false);
    };
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        face.current?.focus();
      }
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  const [count, setCount] = useState(0);
  const [talk, setTalk] = useState(false);
  const face = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const target = face.current;
    const eyes = target?.querySelector<SVGGElement>(".blink");
    if (
      !target ||
      !eyes ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    function watch(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      const box = target!.getBoundingClientRect();
      if (!box.width || box.bottom < 0 || box.top > innerHeight) return;
      const dx = Math.tanh((e.clientX - box.x - box.width / 2) / 160) * 4;
      const dy = Math.tanh((e.clientY - box.y - box.height * 0.45) / 140) * 3;
      target!.style.setProperty("--lean", dx * 1.35 + "deg");
      target!.style.setProperty("--lift", dy + "px");
      eyes!.style.translate = dx + "px " + dy + "px";
    }
    window.addEventListener("pointermove", watch, { passive: true });
    return () => window.removeEventListener("pointermove", watch);
  }, [idle]);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const lines = [
    "Hey, I’m Little King!",
    "Try my photo booth!",
    "Try the little door.",
    "High five!",
  ];
  function greet() {
    if (count >= 3) stamp("friendly");
    setCount(count + 1);
    setTalk(true);
    if (guide) setOpen(!open);
    else dance();
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setTalk(false), 2300);
  }
  return (
    <>
      <button
        ref={face}
        type="button"
        className={
          "king" + (party ? " dancing" : "") + (idle ? " sleeping" : "")
        }
        aria-expanded={guide ? open : undefined}
        onClick={greet}
        aria-label="Say hi to Little King"
      >
        <Puppet
          color={outfit.hoodie === 0 && color ? color : colours[outfit.hoodie]}
          glasses={outfit.glasses}
          crown={outfit.crown}
          sleep={idle}
          pose={talk || celebrate || party ? "cheer" : "wave"}
        />
        <span aria-live="polite">
          {(!guide || !open) && (talk || idle) && (
            <span className="bubble">
              {idle ? "Zzz…" : lines[(count - 1) % lines.length]}
            </span>
          )}
        </span>
      </button>
      {guide && open && (
        <div
          className="king-menu bubble"
          ref={guideRef}
          role="group"
          aria-label="Little King’s shortcuts"
        >
          <div>
            <b className="hand">{party ? "Watch this!" : "I’m Little King!"}</b>
            <button
              onClick={() => {
                setOpen(false);
                face.current?.focus();
              }}
              aria-label="Close Little King menu"
            >
              ×
            </button>
          </div>
          <button onClick={dance}>Do a little dance</button>
          <button onClick={() => dress({ glasses: !outfit.glasses })}>
            {outfit.glasses ? "Take off glasses" : "Try on glasses"}
          </button>
          <Link href="/playground#booth">
            Pick my outfit <ArrowUpRight className="inline" size={16} />
          </Link>
          <Link href="/room">
            Show me around <ArrowUpRight className="inline" size={16} />
          </Link>
        </div>
      )}
    </>
  );
}
