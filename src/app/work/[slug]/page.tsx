import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Exhibit } from "@/components/Exhibit";
import { Stamp } from "@/components/Stamp";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((item) => item.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.summary };
}
export default async function Case({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const p = projects[index],
    next = projects[(index + 1) % projects.length];
  return (
    <main className="wrap space" id="main">
      <div className="back">
        <Link className="under" href="/work">
          <ArrowLeft size={18} /> All work
        </Link>
      </div>
      <section className="case">
        <div>
          <p className="hand">{p.status}</p>
          <h1>{p.title}</h1>
          <p className="lead">{p.summary}</p>
          <p className="role">{p.role}</p>
          <div className="actions">
            {p.live && (
              <a
                className="btn blue"
                target="_blank"
                rel="noreferrer"
                href={p.live}
              >
                Visit site <ArrowUpRight />
              </a>
            )}
            {p.source && (
              <a
                className="btn paper"
                target="_blank"
                rel="noreferrer"
                href={p.source}
              >
                View code <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
        <div>
          <Exhibit project={p} />
          <small>Interactive sketch · {p.category}</small>
        </div>
      </section>
      <section className="story">
        <h2>{p.question}</h2>
        {[
          ["My part", p.decision],
          ["A tricky detail", p.challenge],
          ["Where it landed", p.result],
          ["Next up", p.next],
        ].map(
          ([label, copy]) =>
            copy && (
              <div key={label}>
                <h3>{label}</h3>
                <p>{copy}</p>
              </div>
            ),
        )}
        {p.contributions?.map((entry) => (
          <div key={entry.pr}>
            <h3>
              <a
                className="under"
                href={
                  "https://github.com/Bakareferanmi/dameeland/pull/" + entry.pr
                }
                target="_blank"
                rel="noreferrer"
              >
                View PR #{entry.pr}
                <ArrowUpRight size={18} />
              </a>
            </h3>
            <p>
              <strong>{entry.title}</strong>
              <br />
              {entry.body}
            </p>
          </div>
        ))}
        {p.notes && (
          <div>
            <h3>Build journal</h3>
            <ol>
              {p.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ol>
          </div>
        )}
        <div>
          <h3>Tools</h3>
          <p>{p.stack.join("  ·  ")}</p>
        </div>
      </section>
      <div className="line case-end">
        <Stamp slug={slug} />
        <Link className="under" href={"/work/" + next.slug}>
          Next · {next.title}
          <ArrowRight />
        </Link>
      </div>
    </main>
  );
}
