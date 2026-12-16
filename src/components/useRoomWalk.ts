"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Foot positions in percentages of the drawing, independent of screen size.
export type Spot = readonly [x: number, height: number];
export const floor = {
  books: [14, 6],
  lamp: [24, 10],
  rug: [43, 4],
  desk: [49, 10],
  cat: [55, 5],
  window: [88, 4],
} as const satisfies Record<string, Spot>;

export function useRoomWalk(idle: boolean, paused: boolean) {
  const actor = useRef<HTMLButtonElement>(null);
  const position = useRef<Spot>(floor.rug);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(false);
  const [attending, setAttending] = useState(false);
  const [walking, setWalking] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const restUntil = useRef(0);
  const directed = useRef(false);

  const stop = useCallback(() => {
    clearInterval(timer.current);
    directed.current = false;
    setWalking(false);
  }, []);
  const walk = useCallback(
    ([x, y]: Spot, manual = false) => {
      const el = actor.current;
      if (!el) return;
      stop();
      const [from, base] = position.current;
      const distance = Math.hypot(x - from, (y - base) * 0.64);
      const instant =
        paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const frames = instant ? 0 : Math.round(distance * 0.6);
      let frame = 0;
      function step(t: number) {
        const left = from + (x - from) * t;
        const bottom = base + (y - base) * t;
        position.current = [left, bottom];
        el!.style.left = left + "%";
        el!.style.bottom = bottom + "%";
      }
      if (frames < 2) {
        step(1);
        return;
      }
      directed.current = manual;
      el.dataset.direction = x < from ? "left" : "right";
      setWalking(true);
      // Short held frames match the ink animation. Only the actor moves.
      timer.current = window.setInterval(() => {
        frame++;
        step(frame / frames);
        if (frame >= frames) stop();
      }, 60);
    },
    [stop, paused],
  );

  useEffect(() => {
    const el = actor.current!;
    const observer = new IntersectionObserver((entries) =>
      setVisible(entries[0].isIntersecting),
    );
    observer.observe(el);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
      clearInterval(timer.current);
    };
  }, []);

  const still = idle || paused || reduced || !visible;
  useEffect(() => {
    if (still || attending) {
      // The pointer may still be over the spot the visitor just chose.
      if (still || !directed.current) stop();
      return;
    }
    let next: number;
    function wander() {
      if (!document.hidden && Date.now() >= restUntil.current) {
        const choices = Object.values(floor).filter(
          ([x]) => Math.abs(x - position.current[0]) >= 19,
        );
        walk(choices[Math.floor(Math.random() * choices.length)]);
      }
      next = window.setTimeout(wander, 4700 + Math.random() * 3100);
    }
    next = window.setTimeout(wander, 2800);
    return () => clearTimeout(next);
  }, [still, attending, stop, walk]);

  const attend = useCallback(
    (to?: Spot) => {
      restUntil.current = Date.now() + 9500;
      if (to) walk(to, true);
      else stop();
    },
    [walk, stop],
  );

  return { actor, attend, walking, reduced, setAttending };
}
