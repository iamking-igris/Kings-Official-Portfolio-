"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useHouse } from "./House";
import { useWorld } from "./World";

const stops = [
  {
    label: "Laptop",
    x: 53,
    y: 54,
    href: "/work",
    hint: "See all six projects",
  },
  { label: "Lamp", x: 22, y: 43, href: "", hint: "Change the light" },
  { label: "Books", x: 15, y: 24, href: "/about", hint: "Read my story" },
  { label: "Phone", x: 65, y: 51, href: "/contact", hint: "Write me a note" },
  {
    label: "Controller",
    x: 32,
    y: 65,
    href: "/playground",
    hint: "Play a game",
  },
  {
    label: "Pinboard",
    x: 48,
    y: 23,
    href: "/work/fanecto",
    hint: "What I’m building",
  },
  { label: "Window", x: 78, y: 24, href: "", hint: "Watch Lagos change" },
  {
    label: "Notebook",
    x: 11,
    y: 60,
    href: "/guestbook",
    hint: "Sign the guestbook",
  },
];
function Window({ night }: { night: boolean }) {
  return (
    <g>
      <rect x="565" y="45" width="360" height="250" rx="6" fill="#fff9ed" />
      <rect
        x="577"
        y="57"
        width="336"
        height="224"
        fill={night ? "#303873" : "#9fdfff"}
      />
      <circle
        cx="836"
        cy="112"
        r="34"
        fill={night ? "#fcf1c4" : "#ffcc4d"}
        stroke="none"
      />
      {night && (
        <circle cx="821" cy="104" r="29" fill="#303873" stroke="none" />
      )}
      <g className="clouds" fill="#fffce8" stroke="none">
        {night ? (
          [600, 640, 708, 786, 880].map((x, i) => (
            <circle key={x} cx={x} cy={79 + (i % 3) * 28} r="3" />
          ))
        ) : (
          <path d="M632 109q0-13 17-14 18-39 46 0 25-7 27 14ZM761 153q5-18 22-12 13-26 31-1 12-4 20 13Z" />
        )}
      </g>
      <path
        fill={night ? "#252450" : "#6689b3"}
        stroke="none"
        d="M579 249v-64h29v26h19v-63h25v80h31v-42h31v65h67v-61h30v44h45v-79h22v55h16v-29h17v76Z"
      />
      <path
        d="M579 241h332v38H579"
        fill={night ? "#5369aa" : "#52b7d7"}
        stroke="none"
      />
      <g fill="none" stroke="#f9efd9" strokeWidth="3">
        <path d="M588 239h323M614 238l102-86 118 86m-188 0 70-71 84 71m-122 0 38-57 52 57m-58 0 6-117 10 117M615 257h46m108 6h31m34-9h25" />
      </g>
      <path d="M740 57h9v224h-9Z" fill="#faf5e5" />
      <rect x="551" y="286" width="388" height="17" fill="#eea96b" />
    </g>
  );
}
export function Room() {
  const { night, toggleNight, stamp } = useWorld();
  const { actors, panel, react, screen } = useHouse();
  const [hint, setHint] = useState("");
  const [sunset, setSunset] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const controls = (pins: boolean) =>
    stops.map((s, i) => {
      const text =
        s.label === "Window"
          ? sunset
            ? "Restore the view"
            : "Change the sky"
          : s.hint;
      const props = {
        className: pins ? "pin" : "key",
        style: pins ? { left: s.x + "%", top: s.y + "%" } : undefined,
        "aria-label": s.label + " · " + text,
        onFocus: () => setHint(text),
        onBlur: () => setHint(""),
        onMouseEnter: () => setHint(text),
        onMouseLeave: () => setHint(""),
      };
      const label = pins ? i + 1 : i + 1 + " · " + s.label;
      return s.href ? (
        <Link key={s.label} {...props} href={s.href}>
          {label}
        </Link>
      ) : (
        <button
          key={s.label}
          {...props}
          onClick={() => {
            if (s.label === "Lamp") {
              toggleNight();
              react("lamp", night ? "light" : "dark");
            } else {
              react("window", night !== sunset ? "sun" : "stars");
              setSunset(!sunset);
              stamp("window");
            }
            setHint("");
          }}
        >
          {label}
        </button>
      );
    });
  return (
    <>
      <div
        className="perspective"
        onPointerMove={(e) => {
          if (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            e.pointerType !== "mouse" ||
            !stage.current
          )
            return;
          const r = e.currentTarget.getBoundingClientRect();
          stage.current.style.transform =
            "rotateY(" +
            ((e.clientX - r.x) / r.width - 0.5) * 7 +
            "deg) rotateX(" +
            (0.5 - (e.clientY - r.y) / r.height) * 6 +
            "deg)";
        }}
        onPointerLeave={() => {
          if (stage.current) stage.current.style.transform = "";
        }}
      >
        <div ref={stage} className="room">
          <svg
            viewBox="0 0 1000 640"
            aria-label="Little King’s desk overlooking a bridge and the Lagos skyline"
            role="img"
            stroke="#211b32"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="5"
          >
            <path fill={night ? "#464364" : "#f4bd9c"} d="M-5-5H1005V520H-5Z" />
            <path fill={night ? "#666087" : "#ffd5ad"} d="M-5-5H1005V450H-5Z" />
            <path
              fill={night ? "#373556" : "#c38b6e"}
              d="M-5 465H1005V650H-5Z"
            />
            <path
              d="M0 510H1000M0 571H1000M0 627H1000M205 465 76 640M490 465 485 640M740 465 867 640"
              strokeOpacity=".35"
            />
            <Window night={night !== sunset} />
            <ellipse cx="508" cy="562" rx="360" ry="62" fill="#ffa33e" />
            <ellipse cx="508" cy="562" rx="320" ry="48" fill="#ffc85e" />
            <rect x="46" y="166" width="220" height="18" fill="#ae643e" />
            {[
              "#ff6945",
              "#ffd328",
              "#886add",
              "#4582de",
              "#66b499",
              "#fff6d2",
            ].map((fill, i) => (
              <g
                key={fill}
                transform={
                  "translate(" + (65 + i * 29) + " " + (69 + (i % 3) * 12) + ")"
                }
              >
                <rect width="28" height={96 - (i % 3) * 12} fill={fill} />
                <path d="M4 14H24m-20 9h20" />
              </g>
            ))}
            <rect
              x="298"
              y="49"
              width="218"
              height="164"
              rx="7"
              fill="#bb7048"
            />
            <path fill="#fff4b5" d="M315 80 481 63 491 147 328 165Z" />
            <text
              transform="translate(342 125) rotate(-6)"
              fontFamily="Caveat"
              fill="#171720"
              fontSize="37"
              stroke="none"
            >
              Fanecto!
            </text>
            <circle cx="347" cy="82" r="7" fill="tomato" />
            <path fill="#955438" d="M72 427H94V548H72ZM681 427H706V548H681Z" />
            <path fill="#d58346" d="M39 412H738V439H39Z" />
            <path fill="#f8b965" d="M39 412 94 350H671L738 412Z" />
            <path fill="#ff8e68" d="M74 398 110 365H183L152 398Z" />
            <path d="M116 374H150m-46 10h32" strokeWidth="3" />
            {night && (
              <path
                d="M187 260 148 392 392 376 262 238Z"
                fill="#fff35e"
                opacity=".32"
                stroke="none"
              />
            )}
            <path d="M181 364 138 292 192 246" fill="none" strokeWidth="12" />
            <path
              fill="#ffca34"
              d="M145 373q30-32 65 0ZM178 270Q181 191 248 227L271 245Z"
            />
            <path
              fill="#3d3c60"
              d="M300 383 280 251Q279 240 292 240H545Q555 240 553 254L534 383Z"
            />
            <path
              fill={night ? "#1e2341" : "#3663ea"}
              d="M308 366 294 255H539L524 366Z"
            />
            <text
              x="352"
              y="323"
              fontFamily="monospace"
              fontSize="36"
              fill="white"
              stroke="none"
            >
              {screen}
            </text>
            <path fill="#d8daed" d="M300 383H534L553 402H283Z" />
            <path fill="#5240be" d="M602 392 611 348H646L644 392Z" />
            <path d="M623 383h4" stroke="#ffefda" />
            <path
              fill="#fff9ed"
              d="M241 397Q245 362 268 376H310Q332 363 342 398Q343 428 311 399H269Q235 420 241 397Z"
            />
            <path d="M257 388H273M265 380V396M318 385H319M325 392H326" />
            <path fill="#ff8765" d="M850 496H954L939 579H867Z" />
            <path
              fill="#37ac7b"
              d="M900 496C804 494 786 413 820 419Q860 421 892 464Q826 321 885 348Q921 372 908 450Q941 347 971 374Q990 402 900 496Z"
            />
          </svg>
          {actors}
          {controls(true)}
        </div>
      </div>
      {panel}
      <p className="hint hand" aria-live="polite">
        {hint || "Pick a spot or use the key below."}
      </p>
      <div className="keys">{controls(false)}</div>
    </>
  );
}
