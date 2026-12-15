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
            Most people call me King. I live in Lagos, I’m from Imo, and
            somewhere between school and studying physics I started making
            websites for people.
          </p>
          <div className="actions">
            <Link className="btn blue" href="/contact">
              Say hello <ArrowUpRight />
            </Link>
            <Link className="under" href="/room">
              Visit my room
            </Link>
          </div>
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
      <section className="story">
        <h2>My favourite part is when someone tries it.</h2>
        <div>
          <h3>Client work</h3>
          <p>
            For TEFFACH, the tricky part was getting ties and socks to look at
            home in the same showroom. I spent a surprising amount of time
            thinking about product photos.
          </p>
        </div>
        <div>
          <h3>Building for school</h3>
          <p>
            A teacher’s notes became the starting point for Richmirabel. When
            I’m working on the physics section, I’m also one of the people who
            could use it.
          </p>
        </div>
        <div>
          <h3>Working with others</h3>
          <p>
            On Dameen, I’ve worked on the tiny details people notice in everyday
            conversations. On Fanecto, I’m figuring out how students and
            landlords can coordinate an inspection.
          </p>
        </div>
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
