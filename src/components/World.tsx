"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { createVoice } from "@/lib/dialogue";
import { usePathname } from "next/navigation";

import { classic, readOutfit, type Outfit } from "@/lib/wardrobe";
import { projects } from "@/data/projects";
type State = {
  outfit: Outfit;
  dress: (choice: Partial<Outfit>) => void;
  night: boolean;
  toggleNight: () => void;
  stamps: string[];
  stamp: (id: string) => void;
  idle: boolean;
  speak: ReturnType<typeof createVoice>;
  returning: boolean;
};
const Context = createContext<State | null>(null);
export function useWorld() {
  const world = useContext(Context);
  if (!world) throw Error("Missing World provider");
  return world;
}
export function World({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [speak] = useState(() => createVoice());
  const [returning, setReturning] = useState(false);
  const [night, setNight] = useState(false);
  const [idle, setIdle] = useState(false);
  const [stamps, setStamps] = useState<string[]>([]);
  const [outfit, setOutfit] = useState<Outfit>(classic);
  function dress(change: Partial<Outfit>) {
    setOutfit((o) => ({ ...o, ...change }));
  }
  const [ready, setReady] = useState(false);
  const stamp = useCallback(
    (id: string) => setStamps((old) => (old.includes(id) ? old : [...old, id])),
    [],
  );
  useEffect(() => {
    setNight(document.documentElement.dataset.night === "true");
    try {
      const saved = JSON.parse(localStorage.getItem("ma-passport") || "[]");
      const badges: string[] = Array.isArray(saved)
        ? saved.filter((s) => typeof s === "string")
        : [];
      setReturning(badges.includes("hello"));
      setStamps(badges);
      const look = JSON.parse(localStorage.getItem("ma-outfit") || "null");
      setOutfit(
        readOutfit(
          look,
          projects.every((p) => badges.includes(p.slug)),
        ),
      );
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.night = String(night);
    try {
      localStorage.setItem("ma-outfit", JSON.stringify(outfit));
      localStorage.setItem("ma-night", String(night));
      localStorage.setItem("ma-passport", JSON.stringify(stamps));
    } catch {}
  }, [night, stamps, ready, outfit]);
  useEffect(() => {
    if (path === "/room") stamp("room");
    if (path === "/") stamp("hello");
  }, [path, stamp]);
  useEffect(() => {
    let timer: number;
    const reset = () => {
      setIdle(false);
      clearTimeout(timer);
      timer = window.setTimeout(() => setIdle(true), 60000);
    };
    const events = ["pointermove", "pointerdown", "keydown", "scroll", "focus"];
    reset();
    events.forEach((e) => window.addEventListener(e, reset, { passive: true }));
    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, reset));
    };
  }, []);
  function toggleNight() {
    if (!night) stamp("night");
    setNight(!night);
  }
  return (
    <Context.Provider
      value={{
        outfit,
        dress,
        night,
        toggleNight,
        stamps,
        stamp,
        idle,
        speak,
        returning,
      }}
    >
      {children}
    </Context.Provider>
  );
}
