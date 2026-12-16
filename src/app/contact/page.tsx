import { PageKing } from "@/components/PageKing";
import { ContactForm } from "@/components/ContactForm";
import { ArrowUpRight, Mail, MessageCircle, AtSign } from "lucide-react";
import { socials } from "@/data/socials";
export const metadata = { title: "Contact" };
const channels = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    detail: "+234 814 764 8714",
    icon: MessageCircle,
  },
  { id: "x", label: "X", detail: "@michaelanyanwu_", icon: AtSign },
  { id: "email", label: "Email", detail: "michaelkm555@gmail.com", icon: Mail },
];
export default function Contact() {
  return (
    <main className="wrap space mail" id="main">
      <section className="page-head">
        <p className="hand">Postmarked in Lagos</p>
        <h1>
          Write me
          <br />a <span className="accent">note.</span>
        </h1>
        <p>
          Have a project in mind? Tell me what you’re working on, or just drop
          by to say hello.
        </p>
        <div className="channels">
          {channels.map(({ id, label, detail, icon: Icon }) => (
            <a key={id} href={socials.find((s) => s.id === id)?.href}>
              <Icon aria-hidden size={22} />
              <span>
                <small>{label}</small>
                {detail}
              </span>
              <ArrowUpRight aria-hidden size={18} />
            </a>
          ))}
        </div>
        <div className="socials">
          {socials
            .filter((s) => !channels.some((c) => c.id === s.id))
            .map((s) => (
              <a className="under" key={s.id} href={s.href}>
                {s.label}
                <ArrowUpRight size={16} />
              </a>
            ))}
        </div>
        <PageKing />
      </section>
      <div className="postcard">
        <ContactForm />
      </div>
    </main>
  );
}
