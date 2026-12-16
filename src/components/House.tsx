"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Crown, Keyboard, PawPrint, MessagesSquare, Smile } from "lucide-react";
import { colours, useWorld } from "./World";
import { Puppet } from "./KingArtwork";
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
  useEffect(() => {
    setScene({ beat: "home", line: speak(lagosGreeting()) });
    // A single ambient scene. A visitor's own conversation always takes priority.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const thought = setTimeout(() => {
      if (!document.hidden)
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
      if (!document.hidden)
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
  }, [speak]);

  function react(beat: Beat, cue: Cue) {
    setScene({ beat, line: speak(cue) });
  }
  const typing = beat === "keys" || beat === "deploy";
  const stolen = beat === "theft" && outfit.crown;
  function greet() {
    if (beat === "joke") {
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
  const place =
    beat === "lamp"
      ? "lamp"
      : beat === "window"
        ? "window"
        : typing
          ? "desk"
          : beat === "pet" || stolen
            ? "cat"
            : "rug";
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
        className="room-king"
        data-place={place}
        aria-label="Talk to Little King in his room"
        onClick={greet}
      >
        <Puppet
          color={colours[outfit.hoodie]}
          glasses={outfit.glasses}
          crown={outfit.crown && !stolen}
          sleep={idle}
          mood={mood}
          pose={
            ["laughing", "excited", "shocked"].includes(mood)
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
  );
  return {
    actors,
    panel,
    react,
    screen: beat === "deploy" ? "meow();" : beat === "keys" ? "..." : "<MA />",
  };
}
