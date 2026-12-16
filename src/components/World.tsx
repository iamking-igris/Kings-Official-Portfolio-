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

export const colours = ["#3051eb", "#ad3c84", "#fb7348", "#148666", "#ffc527"];
type Outfit = { hoodie: number; glasses: boolean; crown: boolean };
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
  const [outfit, setOutfit] = useState<Outfit>({
    hoodie: 0,
    glasses: false,
    crown: true,
  });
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
      const look = JSON.parse(localStorage.getItem("ma-outfit") || "null");
      if (look && Number.isInteger(look.hoodie) && colours[look.hoodie])
        setOutfit({
          hoodie: look.hoodie,
          glasses: look.glasses === true,
          crown: look.crown !== false,
        });
      const saved = JSON.parse(localStorage.getItem("ma-passport") || "[]");
      setReturning(Array.isArray(saved) && saved.includes("hello"));
      if (Array.isArray(saved))
        setStamps(saved.filter((s) => typeof s === "string"));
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
