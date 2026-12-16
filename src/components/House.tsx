"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import {
  Crown,
  Keyboard,
  PawPrint,
  MessagesSquare,
  Smile,
  Pause,
  Play,
} from "lucide-react";
import { colours, useWorld } from "./World";
import { Puppet } from "./KingArtwork";
import { floor, useRoomWalk } from "./useRoomWalk";
import { Pixel } from "./Pixel";
import { dialogue, lagosGreeting, type Cue, type Line } from "@/lib/dialogue";

const topics = {
  michael: ["Who’s Michael?", "/about", "Meet Michael"],
  fanecto: ["What’s Fanecto?", "/work/fanecto", "Explore Fanecto"],
  richmirabel: [
    "What’s Richmirabel?",
    "/work/richmirabel",
    "Explore Richmirabel",
  ],
  dameen: ["What about Dameen?", "/work/dameen", "Explore Dameen"],
  crown: ["Why the crown?", "/playground#booth", "Pick my outfit"],
} as const;
type Topic = keyof typeof topics;
type Beat =
  | "questions"
  | Topic
  | "home"
  | "pet"
  | "theft"
  | "keys"
  | "deploy"
  | "joke"
  | "stroll"
  | "thought"
  | "lamp"
  | "window"
  | "talk";
type Scene = { beat: Beat; line: Line };

export function useHouse() {
  const { outfit, idle, speak, stamps, stamp } = useWorld();
  const [{ beat, line }, setScene] = useState<Scene>({
    beat: "home",
    line: ["happy", "I’m Little King. This is Pixel’s house. I pay the rent."],
  });
  const [mood, text] = line;
  const [paused, setPaused] = useState(false);
  const { actor, attend, walking, reduced, setAttending } = useRoomWalk(
    idle,
    paused,
  );
  const ambient = useRef(true);
  const typing = beat === "keys" || beat === "deploy";
  const stolen = beat === "theft" && outfit.crown;
  useEffect(() => {
    setScene({ beat: "home", line: speak(lagosGreeting()) });
  }, [speak]);
  useEffect(() => {
    if (paused || reduced || !ambient.current) return;
    // A single ambient scene. A visitor's own conversation always takes priority.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const thought = setTimeout(() => {
      if (!document.hidden && ambient.current)
        setScene((old) =>
          old.beat === "home"
            ? {
                beat: "thought",
                line: ["thinking", "It’s very quiet. Where did Pixel go?"],
              }
            : old,
        );
    }, 18000);
    const keyboard = setTimeout(() => {
      if (!document.hidden && ambient.current)
        setScene((old) =>
          old.beat === "thought"
            ? { beat: "keys", line: ["shocked", "Pixel! That’s my keyboard!"] }
            : old,
        );
    }, 22200);
    return () => {
      clearTimeout(thought);
      clearTimeout(keyboard);
    };
  }, [paused, reduced]);

  useEffect(() => {
    if (beat === "keys") attend(floor.desk);
  }, [beat, attend]);

  function react(beat: Beat, cue: Cue) {
    ambient.current = false;
    if (beat !== "keys")
      attend(
        beat === "lamp" || beat === "window"
          ? floor[beat]
          : beat === "theft" || beat === "pet"
            ? floor.cat
            : beat === "deploy"
              ? floor.desk
              : undefined,
      );
    setScene({ beat, line: speak(cue) });
  }
  function greet() {
    if (beat === "joke") {
      attend();
      const index = dialogue.jokes.findIndex(
        ([, question]) => text === question,
      );
      setScene({ beat: "talk", line: dialogue.punchlines[index] });
    } else if (beat === "keys") react("deploy", "deploy");
    else if (stolen) react("talk", "returned");
    else if (beat === "home" && stamps.includes("xo")) react("talk", "rival");
    else react("talk", "room");
  }
  function pet() {
    stamp("pixel");
    react("pet", "pet");
  }
  const next =
    beat === "joke"
      ? "Go on…"
      : beat === "keys"
        ? "What did he type?"
        : stolen
          ? "Get the crown back"
          : "Talk to Little King";
  const actors = (
    <>
      <button
        type="button"
        className="room-floor"
        aria-label="Call Little King to a spot on the floor"
        onClick={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          const x =
            event.detail === 0
              ? (actor.current?.offsetLeft ?? 0) < box.width * 0.3
                ? 54
                : 20
              : Math.max(
                  12,
                  Math.min(88, ((event.clientX - box.left) * 100) / box.width),
                );
          // Give Pixel space on the rug.
          const spot = x > 56 && x < 87 ? (x < 73 ? 56 : 88) : x;
          const height =
            event.detail === 0
              ? 5
              : Math.min(
                  11,
                  Math.max(2, ((box.bottom - event.clientY) * 16) / box.height),
                );
          ambient.current = false;
          attend([spot, height]);
          if (
            !typing &&
            !stolen &&
            beat !== "joke" &&
            beat !== "questions" &&
            !(beat in topics)
          )
            setScene({ beat: "stroll", line: speak("stroll") });
        }}
      />
      <button
        type="button"
        ref={actor}
        className="room-king"
        data-walking={walking}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setAttending(true);
        }}
        onPointerLeave={() => setAttending(false)}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) setAttending(true);
        }}
        onBlur={() => setAttending(false)}
        aria-label="Talk to Little King in his room"
        onClick={greet}
      >
        <Puppet
          color={colours[outfit.hoodie]}
          glasses={outfit.glasses}
          crown={outfit.crown && !stolen}
          sleep={idle}
          mood={walking ? "focused" : mood}
          pose={
            walking
              ? "sit"
              : ["laughing", "excited", "shocked"].includes(mood)
                ? "cheer"
                : beat === "home" || mood === "happy"
                  ? "wave"
                  : "sit"
          }
        />
      </button>
      <button
        type="button"
        className="room-cat"
        aria-label={
          stolen
            ? "Take back the crown from Pixel"
            : beat === "keys"
              ? "See what Pixel typed"
              : "Pet Pixel"
        }
        data-desk={typing}
        onClick={stolen || beat === "keys" ? greet : pet}
      >
        <Pixel purr={beat === "pet"} crowned={stolen} />
      </button>
    </>
  );
  const topic = beat in topics ? topics[beat as Topic] : null;
  const panel = (
    <>
      <div className="walk-controls">
        <span>Tap the floor to call Little King.</span>
        {!reduced && (
          <button
            type="button"
            onClick={() => {
              ambient.current = false;
              setPaused(!paused);
            }}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
            {paused ? "Resume walking" : "Pause walking"}
          </button>
        )}
      </div>
      <div className="room-talk">
        <div className="room-speech" aria-live="polite" aria-atomic="true">
          <strong>
            {beat === "thought" ? "Little King thinks…" : "Little King"}
          </strong>
          <p className="hand">{text}</p>
          {topic && (
            <Link className="under" href={topic[1]}>
              {topic[2]} ↗
            </Link>
          )}
        </div>
        <div className="talk-choices">
          {beat === "questions" || topic ? (
            <>
              <button onClick={greet}>Back to the room</button>
              {(Object.keys(topics) as Topic[]).map((key) => (
                <button key={key} onClick={() => react(key, key)}>
                  {topics[key][0]}
                </button>
              ))}
            </>
          ) : (
            <>
              <button onClick={greet}>
                <MessagesSquare />
                {next}
              </button>
              <button onClick={() => react("joke", "jokes")}>
                <Smile />
                Tell me a joke
              </button>
              <button onClick={() => react("questions", "questions")}>
                Ask a question
              </button>
              <button onClick={pet}>
                <PawPrint />
                {beat === "pet" ? "Pet him again" : "Pet the cat"}
              </button>
              {outfit.crown && !stolen && (
                <button onClick={() => react("theft", "theft")}>
                  <Crown />
                  Crown Pixel
                </button>
              )}
              {!typing && (
                <button onClick={() => react("keys", "keys")}>
                  <Keyboard />
                  Let Pixel code
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
  return {
    actors,
    panel,
    react,
    screen: beat === "deploy" ? "meow();" : beat === "keys" ? "..." : "<MA />",
  };
}
