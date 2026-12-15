"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  DoorOpen,
  Menu,
  Moon,
  Sun,
  X,
  House,
  FolderOpen,
  Smile,
  Gamepad2,
} from "lucide-react";
import { navItems } from "@/data/site";
import { CommandPalette } from "./CommandPalette";
import { King } from "./King";
import { useWorld } from "./World";

export function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="clock">Lagos, NG {time && " · " + time}</span>;
}
export function SiteHeader() {
  const path = usePathname();
  const [small, setSmall] = useState(false);
  const { night, toggleNight } = useWorld();
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    menu.current?.close();
  }, [path]);
  useEffect(() => {
    const scroll = () => setSmall(window.scrollY > 64);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  const toggle = (
    <button
      className="round"
      aria-label={night ? "Switch to day" : "Switch to night"}
      onClick={toggleNight}
    >
      {night ? <Sun size={21} /> : <Moon size={21} />}
    </button>
  );
  const icons = [House, FolderOpen, Smile, Gamepad2];
  const links = navItems.map((item, i) => {
    const Icon = icons[i];
    return (
      <Link
        onClick={() => menu.current?.close()}
        aria-current={
          path === item.href || path.startsWith(item.href + "/")
            ? "page"
            : undefined
        }
        href={item.href}
        key={item.href}
      >
        <span>0{i + 1}</span>
        {item.label}
        {Icon && <Icon aria-hidden size={17} />}
      </Link>
    );
  });
  return (
    <header className={"topbar" + (small ? " compact" : "")}>
      <div className="bar">
        <Link className="identity" aria-label="Michael Anyanwu home" href="/">
          <Image
            src="/favicon-256.png"
            width={50}
            height={50}
            alt="MA"
            priority
          />
        </Link>
        <nav aria-label="Main">{links.slice(0, 4)}</nav>
        <div className="controls">
          <Link className="door round" aria-label="Enter my room" href="/room">
            <DoorOpen size={22} />
            <span>Come in!</span>
          </Link>
          {toggle}
          <CommandPalette />
          <Link href="/contact" className="btn dark">
            Say hello <ArrowUpRight size={18} />
          </Link>
          <button
            className="round menu-open"
            aria-label="Open menu"
            onClick={() => menu.current?.showModal()}
          >
            <Menu />
          </button>
        </div>
      </div>
      <dialog ref={menu} className="mobilemenu" aria-label="Navigation">
        <div className="line">
          <span className="hand">Where to?</span>
          <button
            className="round"
            aria-label="Close menu"
            onClick={() => menu.current?.close()}
          >
            <X />
          </button>
        </div>
        <nav>{links}</nav>
        <div className="line">
          <Clock />
          <King />
        </div>
      </dialog>
    </header>
  );
}
