import { PageKing } from "@/components/PageKing";
import { GuestForm } from "@/components/GuestForm";
import { GuestWall } from "@/components/GuestWall";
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
          <PageKing />
        </div>
        <GuestForm />
      </section>
      <GuestWall />
    </main>
  );
}
