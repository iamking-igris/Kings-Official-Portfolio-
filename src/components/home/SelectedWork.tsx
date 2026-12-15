"use client";
import Link from "next/link";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { projects } from "@/data/projects";
import { Exhibit } from "../Exhibit";
export function Gallery({ featured = false }: { featured?: boolean }) {
  const [list, setList] = useState(false);
  return (
    <>
      {!featured && (
        <div className="switcher" role="group" aria-label="Gallery view">
          <button aria-pressed={!list} onClick={() => setList(false)}>
            <LayoutGrid size={18} />
            Explore
          </button>
          <button aria-pressed={list} onClick={() => setList(true)}>
            <List size={19} />
            Quick view
          </button>
        </div>
      )}
      <div className={list ? "directory" : "gallery"}>
        {(featured ? projects.slice(0, 2) : projects).map((p, i) => (
          <article key={p.slug}>
            {!list && <Exhibit project={p} />}
            <Link className="project-link" href={"/work/" + p.slug}>
              <span className="number" style={{ background: p.color }}>
                0{i + 1}
              </span>
              <div>
                <div className="kind">
                  {p.category} <span>·</span> {p.status}
                </div>
                <h3>{p.title}</h3>
                {!list && <p>{p.summary}</p>}
              </div>
              <ArrowUpRight className="go" />
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
