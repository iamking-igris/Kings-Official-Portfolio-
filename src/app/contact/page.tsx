import { ContactForm } from "@/components/ContactForm";
import { ArrowUpRight } from "lucide-react";
import { socials } from "@/data/socials";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (
    <main className="wrap space mail" id="main">
      <section className="page-head">
        <p className="hand">Postmarked in Lagos</p>
        <h1>
          Write me
          <br />a <span className="accent">note.</span>
        </h1>
        <p>A project idea, a question, or just a hello? I’d love to hear it.</p>
        <div className="socials">
          {socials
            .filter((s) =>
              ["email", "github", "linkedin", "instagram"].includes(s.id),
            )
            .map((s) => (
              <a className="under" key={s.id} href={s.href}>
                {s.id === "email" ? s.href.slice(7) : s.label}{" "}
                <ArrowUpRight size={17} />
              </a>
            ))}
        </div>
      </section>
      <div className="postcard">
        <ContactForm />
      </div>
    </main>
  );
}
