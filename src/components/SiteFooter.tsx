"use client";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Send } from "lucide-react";
import { socials } from "@/data/socials";
import { King } from "./King";
import { Clock } from "./SiteHeader";
import { usePathname } from "next/navigation";
export function SiteFooter() {
  const contact = usePathname() === "/contact";
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="footbody">
          <div>
            <span className="hand">
              {contact ? "One more thing…" : "You made it all the way down!"}
            </span>
            <h2>{contact ? "Leave a little mark." : "Let’s talk."}</h2>
            <Link
              className="btn yellow"
              href={contact ? "/guestbook" : "/contact"}
            >
              {contact ? "Sign my guestbook" : "Write a postcard"}
              <Send size={19} />
            </Link>
          </div>
          <King color="#ff835d" />
        </div>
        <div className="footline">
          <Clock />
          <nav aria-label="Social and other links">
            {socials
              .filter((s) =>
                ["github", "linkedin", "instagram", "x"].includes(s.id),
              )
              .map((s) => (
                <a href={s.href} key={s.id} target="_blank" rel="noreferrer">
                  {s.label} <ArrowUpRight size={15} className="inline" />
                </a>
              ))}
            <Link href="/guestbook">Guestbook</Link>
            <Link href="/room">My room</Link>
          </nav>
          <button
            className="round"
            aria-label="Back to top"
            onClick={() => {
              document
                .querySelector<HTMLElement>(".identity")
                ?.focus({ preventScroll: true });
              window.scrollTo(0, 0);
            }}
          >
            <ArrowUp />
          </button>
        </div>
        <small>
          © {new Date().getFullYear()} Michael Anyanwu · Made in Lagos with
          plenty of curiosity.
        </small>
      </div>
    </footer>
  );
}
