"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { colours, useWorld } from "./World";
import { Puppet } from "./KingArtwork";

export { Crown, Puppet } from "./KingArtwork";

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
          <Link href="/playground#xo">
            Play X and O <ArrowUpRight className="inline" size={16} />
          </Link>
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
