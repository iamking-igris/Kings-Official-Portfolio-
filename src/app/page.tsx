import Link from "next/link";
import { ArrowUpRight, DoorOpen } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { Gallery } from "@/components/home/SelectedWork";
import { testimonials } from "@/data/testimonials";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <section className="wrap section" id="work">
        <p className="hand">Fresh off my desk</p>
        <div className="line section-title">
          <h2>
            Selected work<span className="accent">.</span>
          </h2>
          <Link className="under" href="/work">
            All six projects <ArrowUpRight size={20} />
          </Link>
        </div>
        <Gallery featured />
      </section>
      <aside className="wrap invitation">
        <DoorOpen size={76} strokeWidth={1.4} />
        <div>
          <p className="hand">Psst… the door’s open.</p>
          <h2>Want a look around?</h2>
        </div>
        <Link className="btn dark" href="/room">
          Enter my room <ArrowUpRight />
        </Link>
      </aside>
      <section className="wrap section">
        <h2>
          Notes from people
          <br />
          I’ve built with.
        </h2>
        <div className="quotes">
          {testimonials.map((t) => (
            <figure key={t.id}>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                {t.name} · {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
