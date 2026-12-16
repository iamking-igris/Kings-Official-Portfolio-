"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCheck,
  BookMarked,
  House,
  Shirt,
} from "lucide-react";

const pages = [
  {
    label: "At school",
    icon: BookMarked,
    project: "Richmirabel",
    slug: "richmirabel",
    title: "Would I study with this?",
    text: "A teacher handed me physics notes. Turning them into practice questions gave me two jobs. I had to build the exam screen and then sit down and try it as a student.",
    lesson:
      "If I need a tutorial to start a test, the start screen needs another pass.",
    doodle: "d = v × t",
    paper: "#ffdf7a",
  },
  {
    label: "In a chat",
    icon: CheckCheck,
    project: "Dameen",
    slug: "dameen",
    title: "How much can two ticks say?",
    text: "I worked on read receipts and chat scrolling for Dameen. The part I care about most is the moment a new message arrives while you’re still reading something further up.",
    lesson:
      "Keep the place someone chose. Give them a shortcut back to the latest message.",
    doodle: "sent → seen",
    paper: "#dac9ff",
  },
  {
    label: "With a client",
    icon: Shirt,
    project: "TEFFACH",
    slug: "teffach",
    title: "I spent a lot of time looking at ties.",
    text: "A collection of ties and socks sounds easy to put online until every photo has a different background and crop. Getting those details right made the pieces feel like they belonged together.",
    lesson: "Lay the photos side by side before choosing a layout.",
    doodle: "crop + repeat",
    paper: "#ffc5b5",
  },
  {
    label: "Right now",
    icon: House,
    project: "Fanecto",
    slug: "fanecto",
    title: "Who gets the house key?",
    text: "I’m working on how a student can arrange a visit without the landlord putting a home’s precise location on a public listing. That one question touches the map, the booking and the API.",
    lesson:
      "Decide who needs to know what, and when, before drawing the screen.",
    doodle: "area → visit",
    paper: "#baf0cd",
  },
];
export function Notebook() {
  const [page, choose] = useState(0);
  const item = pages[page];
  const Icon = item.icon;
  return (
    <section className="notebook">
      <p className="hand accent">A few pages from my notebook</p>
      <h2>
        Things I’ve learned
        <br />
        by building.
      </h2>
      <div
        className="notebook-tabs"
        role="group"
        aria-label="Choose a notebook page"
      >
        {pages.map((p, i) => (
          <button
            key={p.slug}
            aria-pressed={page === i}
            onClick={() => choose(i)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <article key={item.slug} style={{ backgroundColor: item.paper }}>
          <div className="scribble" aria-hidden>
            <Icon strokeWidth={1.5} />
            <span className="hand">{item.doodle}</span>
          </div>
          <div>
            <b>0{page + 1} / 04</b>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <p className="takeaway">{item.lesson}</p>
            <Link className="under" href={"/work/" + item.slug}>
              Explore {item.project} <ArrowUpRight size={18} />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
