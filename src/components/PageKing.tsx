"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Shuffle } from "lucide-react";
import { usePathname } from "next/navigation";
import { projects, type Project } from "@/data/projects";
import { dialogue, pageCue, type Line } from "@/lib/dialogue";
import { Puppet } from "./KingArtwork";
import { colours, useWorld } from "./World";

export function PageKing({
  reaction,
  clearReaction,
}: {
  reaction?: Line;
  clearReaction?: () => void;
}) {
  const { outfit, speak, stamps } = useWorld();
  const topic = pageCue(usePathname());
  const [line, setLine] = useState<Line>(dialogue[topic][0]);
  const [pick, setPick] = useState<Project>();
  const [mood, text] = reaction ?? line;

  useEffect(() => {
    setLine(speak(topic));
  }, [speak, topic]);

  function another() {
    clearReaction?.();
    setPick(undefined);
    setLine(speak(topic));
  }
  function chooseProject() {
    const rest = projects.filter((p) => p !== pick);
    const unvisited = rest.filter((p) => !stamps.includes(p.slug));
    const pool = unvisited.length ? unvisited : rest;
    const project = pool[Math.floor(Math.random() * pool.length)];
    setPick(project);
    setLine(speak(pageCue("/work/" + project.slug)));
  }
  return (
    <aside className="page-king" aria-label="Little King">
      <button
        type="button"
        className="aside-king"
        onClick={another}
        aria-label="Talk to Little King about this page"
      >
        <Puppet
          color={colours[outfit.hoodie]}
          glasses={outfit.glasses}
          crown={outfit.crown}
          mood={mood}
          pose={
            mood === "excited" || mood === "laughing"
              ? "cheer"
              : mood === "focused" || mood === "thinking"
                ? "sit"
                : "wave"
          }
        />
      </button>
      <div className="ink-note">
        <button
          className="new-line"
          type="button"
          onClick={another}
          aria-label="Another line from Little King"
        >
          <span className="hand" aria-live="polite" aria-atomic="true">
            {text}
          </span>
          <Shuffle size={17} aria-hidden />
        </button>
        {topic === "gallery" && (
          <div className="king-pick">
            <button type="button" onClick={chooseProject}>
              {pick ? "Pick another" : "Pick a project for me"}
            </button>
            {pick && (
              <Link href={"/work/" + pick.slug}>
                {pick.title} <ArrowUpRight size={15} aria-hidden />
              </Link>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
