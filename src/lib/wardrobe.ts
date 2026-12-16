// Keep existing indices stable for visitors with a saved hoodie.
export const hoodies = [
  ["Blue", "#3051eb", "blueLook"],
  ["Plum", "#ad3c84", "plumLook"],
  ["Orange", "#fb7348", "orangeLook"],
  ["Green", "#148666", "greenLook"],
  ["Gold", "#ffc527", "goldLook"],
  ["Lilac", "#b698fa", "lilacLook"],
  ["Midnight", "#39394f", "midnightLook"],
  ["Cherry", "#db354c", "cherryLook"],
] as const;
export const hats = ["crown", "cap", "beanie", "headphones"] as const;
export const neckwear = ["bow", "scarf"] as const;

export type Outfit = {
  hoodie: number;
  head: (typeof hats)[number] | "none";
  neck: (typeof neckwear)[number] | "none";
  glasses: boolean;
  star: boolean;
  trainers: boolean;
};
export const classic: Outfit = {
  hoodie: 0,
  head: "crown",
  neck: "none",
  glasses: false,
  star: false,
  trainers: false,
};

export function readOutfit(saved: unknown, bonus: boolean): Outfit {
  if (!saved || typeof saved !== "object") return classic;
  const look = saved as Record<string, unknown>;
  const id = look.hoodie;
  return {
    hoodie:
      typeof id === "number" &&
      Number.isInteger(id) &&
      hoodies[id] &&
      (id !== 4 || bonus)
        ? id
        : 0,
    head:
      hats.find((item) => item === look.head) ??
      (look.head === "none" || look.crown === false ? "none" : "crown"),
    neck: neckwear.find((item) => item === look.neck) ?? "none",
    glasses: look.glasses === true,
    star: look.star === true,
    trainers: look.trainers === true,
  };
}

export function surprise(outfit: Outfit, bonus: boolean): Outfit {
  const pick = <T>(items: readonly T[]) =>
    items[Math.floor(Math.random() * items.length)];
  const available = hoodies
    .map((_, i) => i)
    .filter((i) => i !== outfit.hoodie && (bonus || i !== 4));
  return {
    hoodie: pick(available),
    head: pick(hats.filter((h) => h !== outfit.head)),
    neck: pick([...neckwear, "none"] as const),
    glasses: Math.random() < 0.5,
    star: Math.random() < 0.5,
    trainers: Math.random() < 0.5,
  };
}
