"use client";
import { useState } from "react";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  CalendarCheck,
  Building2,
  ShieldCheck,
  PaintRoller,
} from "lucide-react";
import { Project } from "@/data/projects";
import { Puppet } from "./King";
import { PageKing } from "./PageKing";
import { useWorld } from "./World";
import { type Cue, type Line } from "@/lib/dialogue";

type Demo = { react: (cue: Cue) => void };

const journey = [
  {
    title: "Find a home",
    line: "Studio near campus",
    meta: "Self-contained · 1 bath",
    icon: MapPin,
    action: "View inspection",
  },
  {
    title: "Meet your inspector",
    line: "Property visit",
    meta: "Access confirmed",
    icon: CalendarCheck,
    action: "Open report",
  },
  {
    title: "Read the report",
    line: "Inspection complete",
    meta: "Water, power & access checked",
    icon: ShieldCheck,
    action: "Start again",
  },
];
function Fanecto({ react }: Demo) {
  const [index, setIndex] = useState(0);
  const step = journey[index];
  const Icon = step.icon;
  return (
    <div className="fan-demo">
      <div className="demo-top">
        <strong>
          <Building2 size={18} />
          Fanecto
        </strong>
        <small>Interactive demo</small>
      </div>
      <div className="building">
        <svg
          viewBox="0 0 500 196"
          aria-hidden="true"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M0 145V71h42v44h33V82h42v84h246V88h42V58h40v52h55v86H0Z"
            fill="#bfdad4"
          />
          <circle cx="390" cy="53" r="38" fill="#ffcf60" />
          <path d="M-5 169Q162 139 509 167V200H-5" fill="#71bc96" />
          <path d="M42 164v-39m392 54v-64" stroke="#123a40" strokeWidth="6" />
          <path
            d="M14 125Q48 45 67 126Q48 165 14 125M396 125Q430 2 474 120Q449 166 396 125"
            fill="#008c73"
          />
          <g className="townhouse" strokeLinejoin="round">
            <path d="M117 59 178 34H332L377 62V180H117Z" fill="#174447" />
            <path d="M120 48H283V180H120Z" fill="#fff8e0" />
            <path d="M283 48 368 69V180H283Z" fill="#c4dbcd" />
            <path d="M110 44H284L382 67V75L284 56H110Z" fill="#093f46" />
            {[0, 1].map((row) => (
              <g key={row} transform={"translate(0 " + row * 62 + ")"}>
                {[0, 1, 2].map((col) => (
                  <g key={col} transform={"translate(" + col * 48 + " 0)"}>
                    <path
                      d="M135 65H174V102H135Z"
                      fill={index === 2 ? "#ffca53" : "#37737a"}
                    />
                    <path d="m135 99 30-34h9v9l-23 28Z" fill="#ffffff33" />
                    <path
                      d="M154 65V102M135 85H174"
                      stroke="#fff"
                      strokeWidth="2"
                    />
                  </g>
                ))}
                <path d="M302 75 350 86V112L302 106Z" fill="#32646d" />
                <path d="M326 81V109" stroke="#e0ecde" strokeWidth="3" />
              </g>
            ))}
            <path d="M110 105H284L382 117V127L284 115H110Z" fill="#007866" />
            <path d="M183 123H219V181H183Z" fill="#f38459" />
            <circle cx="211" cy="151" r="2.5" fill="#fff" />
            <path d="M97 181H388" stroke="#275453" strokeWidth="6" />
          </g>
        </svg>
        <div key={index} className="fan-pin">
          <Icon />
        </div>
      </div>
      <div className="tour-panel">
        <div aria-live="polite" key={step.title}>
          <small>
            {index + 1}/3 · {step.title}
          </small>
          <strong>{step.line}</strong>
          <span>
            {index === 2 && <Check size={14} />}
            {step.meta}
          </span>
        </div>
        <button
          onClick={() => {
            setIndex((index + 1) % journey.length);
            react(
              index === 0 ? "inspected" : index === 1 ? "report" : "fanTour",
            );
          }}
        >
          {step.action}
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
function Richmirabel({ react }: Demo) {
  const [choice, set] = useState("");
  return (
    <div className="quiz">
      <div className="line">
        <strong>Physics • Quick quiz</strong>
        <BookOpen />
      </div>
      <p>12 metres in 3 seconds. Average speed?</p>
      <div className="choices">
        {["3", "4", "9"].map((n) => (
          <button
            key={n}
            aria-pressed={choice === n}
            onClick={() => {
              set(n);
              react(n === "4" ? "correct" : "retry");
            }}
          >
            {n} m/s
          </button>
        ))}
      </div>
      <small role="status">
        {!choice
          ? "Pick an answer"
          : choice === "4"
            ? "Correct! 12 ÷ 3 = 4 m/s"
            : "Try distance ÷ time."}
      </small>
    </div>
  );
}
function Dameen({ react }: Demo) {
  const { outfit } = useWorld();
  const [liked, setLiked] = useState(false);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <div className="chat">
      <div className="line">
        <Puppet outfit={outfit} />
        <div>
          <b>Little King</b>
          <p>Who found the secret room?</p>
        </div>
      </div>
      <div className="line">
        <button
          aria-label="Like demo comment"
          aria-pressed={liked}
          onClick={() => {
            setLiked(!liked);
            react(liked ? "dameTour" : "liked");
          }}
        >
          <Heart size={21} fill={liked ? "currentColor" : "none"} />
          {liked ? 1 : 0}
        </button>
        <button aria-expanded={open} onClick={() => setOpen(!open)}>
          Reply
        </button>
      </div>
      {open && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            setMessage(String(data.get("reply")).trim());
            setOpen(false);
            react("replied");
          }}
        >
          <input
            name="reply"
            required
            aria-label="Demo reply"
            placeholder="Local demo only"
            maxLength={40}
          />
          <button>Try</button>
        </form>
      )}
      {message && !open && <p className="reply">You · {message}</p>}
    </div>
  );
}
function Clothes({ ties, react }: Demo & { ties: boolean }) {
  const [page, setPage] = useState(0);
  function turn(delta: number) {
    setPage((page + delta) % 3);
    react(ties ? "tieLook" : "jacketLook");
  }
  const tones = ties
    ? ["#821c3b", "#22316a", "#1a5543"]
    : ["#46372b", "#e06036", "#34637b"];
  return (
    <div className={"collection" + (ties ? " ties" : "")}>
      <button aria-label="Previous look" onClick={() => turn(2)}>
        <ChevronLeft />
      </button>
      <div>
        <svg
          key={page}
          viewBox="0 0 210 200"
          fill={tones[page]}
          stroke="#1f1621"
          strokeWidth="3"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {ties ? (
            <g transform="rotate(15 110 100)">
              <path d="M87 10H129L118 42H98ZM98 42H118L140 156 107 188 74 156Z" />
              {[0, 1, 2, 3, 4].map((i) => (
                <path
                  key={i}
                  stroke="#ffdca2"
                  strokeWidth="5"
                  d={
                    "M" +
                    (94 - i * 4) +
                    " " +
                    (75 + i * 21) +
                    " l" +
                    (24 + i * 7) +
                    " -17"
                  }
                />
              ))}
            </g>
          ) : (
            <g>
              <path d="M85 18Q105 28 125 18L166 37 196 131 171 141 142 83 151 182H59L68 83 39 141 14 131 44 37Z" />
              <path
                d="m85 18-18 16 15 7-10 7 33 48 32-48-10-7 15-7-17-16-20 78Z"
                fill="#fff3dd"
              />
              <path d="M105 97v84m-36-50h24m26 0h22" stroke="#ffe4b5" />
              <circle cx="113" cy="112" r="3" fill="#ffe4b5" />
            </g>
          )}
        </svg>
        <span>
          {ties ? "TEFFACH" : "ATELIER LAGOS"} &nbsp; 0{page + 1}
        </span>
      </div>
      <button aria-label="Next look" onClick={() => turn(1)}>
        <ChevronRight />
      </button>
    </div>
  );
}
function Modeals({ react }: Demo) {
  const [paint, setPaint] = useState(58);
  return (
    <div className="paint">
      <div style={{ width: paint + "%" }} />
      <b>Modeals</b>
      <label>
        <PaintRoller /> Paint the wall{" "}
        <input
          type="range"
          aria-label="Paint the wall"
          min="0"
          max="100"
          value={paint}
          onChange={(e) => {
            const value = +e.target.value;
            setPaint(value);
            if (value === 100 || value === 0) react("painted");
          }}
        />
      </label>
    </div>
  );
}
export function Exhibit({
  project: p,
  guided = false,
}: {
  project: Project;
  guided?: boolean;
}) {
  const { speak } = useWorld();
  const [reaction, setReaction] = useState<Line>();
  function react(cue: Cue) {
    if (guided) setReaction(speak(cue));
  }
  return (
    <>
      <div
        className={"exhibit " + p.slug}
        style={{ background: p.color }}
        role="group"
        aria-label={p.title + " interactive illustration"}
      >
        {p.slug === "fanecto" ? (
          <Fanecto react={react} />
        ) : p.slug === "richmirabel" ? (
          <Richmirabel react={react} />
        ) : p.slug === "dameen" ? (
          <Dameen react={react} />
        ) : p.slug === "modeals" ? (
          <Modeals react={react} />
        ) : (
          <Clothes react={react} ties={p.slug === "teffach"} />
        )}
      </div>
      {guided && (
        <PageKing
          reaction={reaction}
          clearReaction={() => setReaction(undefined)}
        />
      )}
    </>
  );
}
