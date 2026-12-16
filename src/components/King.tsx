"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { pageCue, type Cue, type Line } from "@/lib/dialogue";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { useWorld } from "./World";
import { Puppet } from "./KingArtwork";

export { Crown, Puppet } from "./KingArtwork";

export function King({
  guide = false,
  celebrate = false,
}: {
  guide?: boolean;
  celebrate?: boolean;
}) {
  const { idle, stamp, outfit, dress, speak, returning, stamps } = useWorld();
  const path = usePathname();
  const [line, setLine] = useState<Line>([
    "happy",
    "Welcome! I’m Little King.",
  ]);
  const [thought, setThought] = useState<Line | null>(null);
  const [duck, setDuck] = useState(false);
  const tally = useRef({ at: 0, hits: 0, total: 0 });
  const peekTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(peekTimer.current), []);
  function respond(cue: Cue) {
    if (cue !== "duck") setDuck(false);
    setThought(null);
    setLine(speak(cue));
  }
  const greetings = useRef(0);
  function nextGreeting(): Cue {
    const step = greetings.current++;
    if (step === 0) return "welcome";
    if (step === 1) return "introduce";
    if (step === 2 && stamps.includes("xo")) return "rival";
    if (step === 2 && returning) return "welcomeBack";
    if (step > 2 && step % 5 === 0) return "thought";
    return "hello";
  }
  // The first unprompted bubble should welcome visitors, too.
  useEffect(() => {
    if (!guide || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const start = window.setTimeout(() => {
      const box = face.current?.getBoundingClientRect();
      if (
        !box ||
        box.top < 140 ||
        box.bottom > innerHeight ||
        tally.current.total ||
        document.hidden ||
        document.querySelector("dialog[open]")
      )
        return;
      // A visible welcome counts as the first line, so tapping continues the introduction.
      greetings.current = 1;
      setThought(speak("welcome"));
    }, 3200);
    const end = window.setTimeout(() => setThought(null), 7900);
    return () => {
      clearTimeout(start);
      clearTimeout(end);
    };
  }, [guide, speak]);
  const [party, setParty] = useState(false);
  const [open, setOpen] = useState(false);
  const guideRef = useRef<HTMLDivElement>(null);
  const danceTimer = useRef<number | undefined>(undefined);
  function dance() {
    respond("dance");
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
  const [talk, setTalk] = useState(false);
  const face = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const target = face.current;
    const eyes = target?.querySelector<SVGGElement>(".expression");
    if (!target || !eyes || idle) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function watch(e: PointerEvent) {
      if (e.pointerType !== "mouse" || reducedMotion.matches) return;
      const box = target!.getBoundingClientRect();
      if (!box.width || box.bottom < 0 || box.top > innerHeight) return;
      const dx = Math.tanh((e.clientX - box.x - box.width / 2) / 160) * 4;
      const dy = Math.tanh((e.clientY - box.y - box.height * 0.45) / 140) * 3;
      target!.style.setProperty("--lean", dx * 1.35 + "deg");
      target!.style.setProperty("--lift", dy + "px");
      eyes!.style.translate = dx + "px " + dy * 0.8 + "px";
      eyes!.style.setProperty("--focus-x", dx * 0.3 + "px");
    }
    window.addEventListener("pointermove", watch, { passive: true });
    function resetPose() {
      target!.style.removeProperty("--lean");
      target!.style.removeProperty("--lift");
      eyes!.style.removeProperty("translate");
      eyes!.style.removeProperty("--focus-x");
    }
    reducedMotion.addEventListener("change", resetPose);
    return () => {
      window.removeEventListener("pointermove", watch);
      reducedMotion.removeEventListener("change", resetPose);
      resetPose();
    };
  }, [idle]);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function greet() {
    const now = Date.now();
    const taps = tally.current;
    taps.hits = now - taps.at < 4300 ? taps.hits + 1 : 1;
    taps.at = now;
    if (++taps.total === 4) stamp("friendly");
    let cue: Cue = "hello";
    if (path === "/" && greetings.current < 2) cue = nextGreeting();
    else if (taps.hits >= 6) {
      cue = "duck";
      taps.hits = 0;
      setDuck(true);
      setParty(false);
      clearTimeout(peekTimer.current);
      peekTimer.current = window.setTimeout(() => setDuck(false), 1700);
    } else if (taps.hits >= 4) cue = "many";
    else if (taps.hits > 1) cue = "again";
    else if (celebrate) cue = path === "/guestbook" ? "guest" : "contact";
    else if (!guide) cue = pageCue(path);
    else cue = nextGreeting();
    respond(cue);
    if (guide) setOpen(true);
    else {
      setTalk(true);
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setTalk(false), 4100);
    }
  }
  const mood = thought?.[0] ?? (talk || open ? line[0] : undefined);
  return (
    <>
      <button
        ref={face}
        type="button"
        className={
          "king" +
          (duck ? " peeking" : "") +
          (party ? " dancing" : "") +
          (idle ? " sleeping" : "")
        }
        aria-expanded={guide ? open : undefined}
        onClick={greet}
        aria-label="Say hi to Little King"
      >
        <Puppet
          outfit={outfit}
          sleep={idle}
          mood={mood}
          pose={
            party || open || celebrate || mood === "excited"
              ? "cheer"
              : mood && mood !== "happy"
                ? "sit"
                : "wave"
          }
        />
        <span aria-live="polite">
          {!open && (talk || idle || thought) && (
            <span className={thought ? "bubble thought" : "bubble"}>
              {idle ? "Zzz…" : (thought?.[1] ?? line[1])}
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
            <b className="hand" aria-live="polite">
              {line[1]}
            </b>
            <button
              aria-label="Say something else"
              onClick={() => respond(nextGreeting())}
            >
              <RefreshCw size={16} />
            </button>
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
          <button
            onClick={() => {
              respond(outfit.glasses ? "bare" : "glasses");
              dress({ glasses: !outfit.glasses });
            }}
          >
            {outfit.glasses ? "Take off glasses" : "Try on glasses"}
          </button>
          <Link href="/playground#xo">
            Play X and O <ArrowUpRight className="inline" size={16} />
          </Link>
          <Link href="/playground#booth">
            Pick my outfit <ArrowUpRight className="inline" size={16} />
          </Link>
          <Link href="/room">
            Visit Pixel & me <ArrowUpRight className="inline" size={16} />
          </Link>
        </div>
      )}
    </>
  );
}
