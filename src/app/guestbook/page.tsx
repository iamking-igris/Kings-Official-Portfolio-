import { GuestForm } from "@/components/GuestForm";
import { guestbook } from "@/data/guestbook";
export const metadata = { title: "Guestbook" };
export default function Guestbook() {
  return (
    <main className="wrap space" id="main">
      <section className="mail">
        <div className="page-head">
          <p className="hand">Before you go…</p>
          <h1>
            Sign my
            <br />
            <span className="accent">guestbook.</span>
          </h1>
          <p>
            What made you smile? Leave a short note and pick a sticker. I read
            each message before it goes on the wall.
          </p>
        </div>
        <GuestForm />
      </section>
      <section className="wall">
        <h2>The wall.</h2>
        <div className="quotes">
          <figure>
            <blockquote>
              Thanks for exploring my little corner of Lagos. Did you find the
              light switch?
            </blockquote>
            <figcaption>♛ Michael • Host</figcaption>
          </figure>
          {guestbook.map((note, i) => (
            <figure key={i}>
              <blockquote>{note.message}</blockquote>
              <figcaption>
                {note.sticker} {note.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
