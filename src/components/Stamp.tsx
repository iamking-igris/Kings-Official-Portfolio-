"use client";
import { Crown } from "lucide-react";
import { useWorld } from "./World";
import Link from "next/link";
export function Stamp({ slug }: { slug: string }) {
  const { stamps, stamp } = useWorld();
  return stamps.includes(slug) ? (
    <Link className="under" href="/playground#passport">
      <Crown /> Stamped! See passport
    </Link>
  ) : (
    <button className="btn yellow" onClick={() => stamp(slug)}>
      <Crown size={20} /> Collect this crown
    </button>
  );
}
