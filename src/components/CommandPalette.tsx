"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search, X } from "lucide-react";
import { navItems } from "@/data/site";
import { projects } from "@/data/projects";
import { useWorld } from "./World";

export function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const { toggleNight } = useWorld();
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  function open() {
    setQuery("");
    setCurrent(0);
    dialog.current?.showModal();
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else if (!document.querySelector("dialog[open]")) open();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const items = [
    ...navItems.map((n) => ({
      label: n.label,
      run: () => router.push(n.href),
    })),
    ...projects.map((p) => ({
      label: p.title,
      run: () => router.push("/work/" + p.slug),
    })),
    {
      label: "X and O with Little King · Tic-tac-toe",
      run: () => router.push("/playground#xo"),
    },
    { label: "Switch day / night", run: toggleNight },
    {
      label: "Surprise me",
      run: () =>
        router.push(
          "/work/" + projects[Math.floor(Math.random() * projects.length)].slug,
        ),
    },
    {
      label: "GitHub",
      run: () =>
        window.open(
          "https://github.com/iamking-igris",
          "_blank",
          "noopener,noreferrer",
        ),
    },
  ].filter((x) => x.label.toLowerCase().includes(query.trim().toLowerCase()));
  function choose(i: number) {
    if (items[i]) {
      dialog.current?.close();
      items[i].run();
    }
  }
  return (
    <>
      <button
        className="round search"
        title="Search (Ctrl / ⌘ K)"
        aria-label="Search pages and projects"
        onClick={open}
      >
        <Search size={19} />
      </button>
      <dialog
        className="palette"
        ref={dialog}
        aria-label="Quick navigation"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className="line">
            <Search />
            <input
              autoFocus
              placeholder="Where to?"
              aria-label="Search"
              value={query}
              onChange={(e) => {
                setCurrent(0);
                setQuery(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") choose(current);
                if (
                  items.length &&
                  (e.key === "ArrowDown" || e.key === "ArrowUp")
                ) {
                  e.preventDefault();
                  const index =
                    (current +
                      (e.key === "ArrowDown" ? 1 : -1) +
                      items.length) %
                    items.length;
                  setCurrent(index);
                  list.current?.children[index]?.scrollIntoView({
                    block: "nearest",
                  });
                }
              }}
            />
            <button
              aria-label="Close search"
              className="round"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <div ref={list} className="results">
            {items.map((x, i) => (
              <button
                className={current === i ? "highlight" : ""}
                key={x.label}
                onClick={() => choose(i)}
              >
                {x.label}
                <ArrowUpRight size={18} />
              </button>
            ))}
            {!items.length && <p>No match. Try “Work” or “Room”.</p>}
          </div>
        </div>
      </dialog>
    </>
  );
}
