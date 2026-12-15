"use client";
import { useState } from "react";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  ShieldCheck,
  PaintRoller,
} from "lucide-react";
import { Project } from "@/data/projects";
import { Puppet } from "./King";

function Fanecto() {
  const [index, set] = useState(0);
  return (
    <>
      <svg
        className="city"
        viewBox="0 0 500 320"
        aria-hidden="true"
        stroke="#172243"
        strokeWidth="3"
        strokeLinejoin="round"
      >
        <circle cx="382" cy="74" r="44" fill="#ffdb56" stroke="none" />
        <path fill="#fefefa" d="M40 67q-1-20 22-18 22-42 47 1 30-3 28 17Z" />
        <path
          fill="#86b6ef"
          stroke="none"
          d="M0 230V106h45v40h40V90h34v130H0M330 220v-92h50V90h40v52h30V80h50v150"
        />
        <path fill="#82ca9d" d="M-10 218Q160 177 510 215V330H-10Z" />
        <g className="house">
          <path fill="#fffcf1" d="M111 148 202 71H331L386 146V245H111Z" />
          <path fill="#ffb474" d="M201 80 295 155V245H111V151Z" />
          <path
            fill="#2b54d8"
            d="M96 148 200 57H333L396 148H292L200 76 110 157Z"
          />
          <path fill="#264aae" d="M169 245V177Q201 141 233 177V245Z" />
          <path
            fill="#ffe278"
            d="M313 172h53v39h-53ZM131 173h24v34h-24Zm117 0h24v34h-24Z"
          />
          <path d="M339 172v39m-26-20h53M142 173v34m118-34v34M105 245h290" />
          <circle cx="217" cy="207" r="3" fill="white" />
        </g>
        <path d="M51 236v-86m400 86v-93" strokeWidth="8" />
        <path
          fill="#38946b"
          d="M25 165Q40 45 72 129Q105 189 51 190Q23 186 25 165M420 157Q449 54 477 135Q503 197 449 192Q410 191 420 157"
        />
      </svg>
      <button className="sample-switch" onClick={() => set((index + 1) % 3)}>
        {index === 0 ? <MapPin /> : index === 1 ? <ShieldCheck /> : <Check />}
        {["Find a home", "Book an inspection", "Read the report"][index]}
        <ChevronRight />
      </button>
    </>
  );
}
function Richmirabel() {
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
          <button key={n} aria-pressed={choice === n} onClick={() => set(n)}>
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
function Dameen() {
  const [liked, setLiked] = useState(false);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <div className="chat">
      <div className="line">
        <Puppet color="#9c70ed" />
        <div>
          <b>Little King</b>
          <p>Who found the secret room?</p>
        </div>
      </div>
      <div className="line">
        <button
          aria-label="Like demo comment"
          aria-pressed={liked}
          onClick={() => setLiked(!liked)}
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
function Clothes({ ties }: { ties: boolean }) {
  const [page, setPage] = useState(0);
  const tones = ties
    ? ["#821c3b", "#22316a", "#1a5543"]
    : ["#46372b", "#e06036", "#34637b"];
  return (
    <div className={"collection" + (ties ? " ties" : "")}>
      <button
        aria-label="Previous look"
        onClick={() => setPage((page + 2) % 3)}
      >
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
      <button aria-label="Next look" onClick={() => setPage((page + 1) % 3)}>
        <ChevronRight />
      </button>
    </div>
  );
}
function Modeals() {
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
          onChange={(e) => setPaint(+e.target.value)}
        />
      </label>
    </div>
  );
}
export function Exhibit({ project: p }: { project: Project }) {
  return (
    <div
      className={"exhibit " + p.slug}
      style={{ background: p.color }}
      role="group"
      aria-label={p.title + " interactive illustration"}
    >
      {p.slug === "fanecto" ? (
        <Fanecto />
      ) : p.slug === "richmirabel" ? (
        <Richmirabel />
      ) : p.slug === "dameen" ? (
        <Dameen />
      ) : p.slug === "modeals" ? (
        <Modeals />
      ) : (
        <Clothes ties={p.slug === "teffach"} />
      )}
    </div>
  );
}
