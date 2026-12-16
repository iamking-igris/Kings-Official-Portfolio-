import { PageKing } from "@/components/PageKing";
import { Notebook } from "@/components/Notebook";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SunSticker } from "@/components/home/Hero";
export const metadata = { title: "About Michael" };
export default function About() {
  return (
    <main className="wrap space" id="main">
      <section className="bio">
        <div className="page-head">
          <p className="hand">Behind the keyboard</p>
          <h1>
            Michael
            <br />
            <span className="accent">Anyanwu.</span>
          </h1>
          <p>
            Most people call me King. I’m a software developer in Lagos with
            roots in Imo. My week is a mix of physics revision, building student
            tools and making websites for clients.
          </p>
          <div className="actions">
            <Link className="btn blue" href="/contact">
              Say hello <ArrowUpRight />
            </Link>
            <Link className="under" href="/room">
              Visit my room
            </Link>
          </div>
          <PageKing />
        </div>
        <figure>
          <Image
            priority
            src="/michael.jpg"
            width={912}
            height={1136}
            sizes="(max-width:800px) 80vw, 32vw"
            alt="Michael with his phone in the mirror"
          />
          <span className="sun">
            <SunSticker />
          </span>
          <figcaption className="hand">The other King.</figcaption>
        </figure>
      </section>
      <Notebook />
      <section className="story">
        <div>
          <h3>My toolbox</h3>
          <p>
            TypeScript and React for the screens. Python, FastAPI and PostgreSQL
            behind them. I still enjoy seeing how far I can get with plain HTML
            and CSS.
          </p>
        </div>
      </section>
      <Link className="btn paper" href="/work">
        See what I’ve made <ArrowUpRight />
      </Link>
    </main>
  );
}
