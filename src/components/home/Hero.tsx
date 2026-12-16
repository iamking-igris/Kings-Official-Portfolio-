"use client";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import { useRef, useState } from "react";
import { King, Crown } from "../King";
import { useWorld } from "../World";
import { Clock } from "../SiteHeader";

export function SunSticker() {
  return (
    <svg
      viewBox="0 0 110 110"
      fill="#ffce38"
      stroke="#191820"
      strokeWidth="3"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m55 3 9 17 16-12 1 20 20-4-10 18 17 8-17 11 13 15-21 1 2 20-18-9-8 19-11-17-16 12-2-20-20 3 10-17-17-8 16-12L7 33l20-1-1-20 18 9Z" />
      <g transform="rotate(14 55 55)">
        <ellipse cx="43" cy="46" rx="2.7" ry="7" fill="#191820" />
        <ellipse cx="65" cy="46" rx="2.7" ry="7" fill="#191820" />
        <path
          d="M33 59Q55 90 78 59"
          fill="none"
          strokeLinecap="round"
          strokeWidth="4"
        />
      </g>
    </svg>
  );
}
export function Hero() {
  const { stamp } = useWorld();
  const [pos, setPos] = useState({ x: 67, y: 0 });
  const [crowned, setCrowned] = useState(true);
  const moving = useRef(false);
  const card = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [flight, setFlight] = useState(false);
  function place(on: boolean) {
    setCrowned(on);
    setPos(on ? { x: 65, y: 0 } : { x: 20, y: 14 });
    stamp("crown");
  }
  return (
    <>
      <section className="wrap hero">
        <div className="welcome">
          <div className="line location">
            <span className="dot" />
            <Clock />
          </div>
          <h1>
            Hey, I’m
            <br />
            <span>
              Michael<em>.</em>
              <svg aria-hidden="true" viewBox="0 0 510 35" fill="none">
                <path
                  d="M6 25Q200 -4 496 11Q384 10 240 28"
                  stroke="#ff7351"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h1>
          <p>
            Most people call me <strong>King.</strong> I make software for
            students and small businesses. Sometimes I build things just to see
            if I can.
          </p>
          <div className="actions">
            <Link className="btn blue" href="/work">
              Explore my work <ArrowDownRight size={21} />
            </Link>
            <Link className="btn paper" href="/about">
              Meet me <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>
        <div className="scene" ref={card}>
          <div className="photo">
            <Image
              priority
              src="/michael-portrait.jpg"
              alt="Michael Anyanwu taking a mirror selfie"
              width={800}
              height={800}
              sizes="(max-width:850px) 60vw, 32vw"
            />
            <div className="caption hand">
              <MapPin size={19} /> Lagos, Nigeria
            </div>
          </div>
          <span className="sun">
            <SunSticker />
          </span>
          <svg
            aria-hidden="true"
            className="rays"
            viewBox="0 0 90 80"
            stroke="currentColor"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
          >
            <path d="m10 7 28 34M5 55l23 7M60 4l3 28" />
          </svg>
          <button
            type="button"
            className={"crown" + (crowned ? " placed" : "")}
            style={{ left: pos.x + "%", top: pos.y + "%" }}
            title="Drag my crown or tap to move it"
            aria-label="Move the crown"
            onPointerDown={(e) => {
              moving.current = false;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (
                !e.currentTarget.hasPointerCapture(e.pointerId) ||
                !card.current
              )
                return;
              const box = card.current.getBoundingClientRect();
              moving.current = true;
              setPos({
                x: Math.max(
                  10,
                  Math.min(90, (100 * (e.clientX - box.x)) / box.width),
                ),
                y: Math.max(
                  0,
                  Math.min(88, (100 * (e.clientY - box.y)) / box.height),
                ),
              });
            }}
            onPointerUp={() => {
              if (moving.current) place(pos.x > 40 && pos.x < 80 && pos.y < 28);
            }}
            onPointerCancel={() => place(crowned)}
            onClick={(e) => {
              if (!moving.current || !e.detail) place(!crowned);
              moving.current = false;
            }}
          >
            <Crown />
          </button>
          <div className="hero-king">
            <King guide />
          </div>
          <button
            className={"plane" + (flight ? " flying" : "")}
            aria-label="Fly the paper plane"
            onClick={() => {
              setFlight(true);
              stamp("plane");
            }}
            onAnimationEnd={() => setFlight(false)}
          >
            <svg
              viewBox="0 0 158 103"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.7"
              strokeLinejoin="round"
            >
              <path
                strokeDasharray="6 6"
                d="M3 97C85 81 42 38 35 63S76 99 108 44"
              />
              <path
                fill="var(--paper)"
                d="m76 29 76-23-22 68-18-21-16 9 1-20Z"
              />
              <path d="m96 62 56-56-55 36m15 11-5-4" />
            </svg>
          </button>
        </div>
      </section>
      <div
        className="tape"
        role="group"
        data-paused={paused}
        aria-label="Full stack development, product design and creative coding"
      >
        <div>
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} aria-hidden="true">
              Full-stack development <b>✳</b> Product design <b>✳</b> Creative
              coding <b>✳</b> Made in Lagos <b>✳</b>{" "}
            </span>
          ))}
        </div>
        <button
          aria-label={paused ? "Play moving banner" : "Pause moving banner"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
    </>
  );
}
