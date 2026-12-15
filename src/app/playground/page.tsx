import { Playground } from "@/components/Playground";
export const metadata = { title: "Playground" };
export default function Page() {
  return (
    <main className="wrap space" id="main">
      <div className="page-head">
        <p className="hand">A little detour</p>
        <h1>
          Play
          <wbr />
          <span className="accent">ground.</span>
        </h1>
        <p>
          Beat my little memory game, make a mascot sticker or see what you’ve
          collected on your way here.
        </p>
      </div>
      <Playground />
    </main>
  );
}
