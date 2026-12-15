"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname } from "next/navigation";

type State = {
  night: boolean;
  toggleNight: () => void;
  stamps: string[];
  stamp: (id: string) => void;
  idle: boolean;
};
const Context = createContext<State | null>(null);
export function useWorld() {
  const world = useContext(Context);
  if (!world) throw Error("Missing World provider");
  return world;
}
export function World({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [night, setNight] = useState(false);
  const [idle, setIdle] = useState(false);
  const [stamps, setStamps] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const stamp = useCallback(
    (id: string) => setStamps((old) => (old.includes(id) ? old : [...old, id])),
    [],
  );
  useEffect(() => {
    setNight(document.documentElement.dataset.night === "true");
    try {
      const saved = JSON.parse(localStorage.getItem("ma-passport") || "[]");
      if (Array.isArray(saved))
        setStamps(saved.filter((s) => typeof s === "string"));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.night = String(night);
    try {
      localStorage.setItem("ma-night", String(night));
      localStorage.setItem("ma-passport", JSON.stringify(stamps));
    } catch {}
  }, [night, stamps, ready]);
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
    <Context.Provider value={{ night, toggleNight, stamps, stamp, idle }}>
      {children}
    </Context.Provider>
  );
}
