import { PageKing } from "@/components/PageKing";
import "./noughts.css";
import { Playground } from "@/components/Playground";
export const metadata = { title: "Playground" };
export default function Page() {
  return (
    <main className="wrap space" id="main">
      <div className="guided-intro">
        <div className="page-head">
          <p className="hand">A little detour</p>
          <h1>
            Play
            <wbr />
            <span className="accent">ground.</span>
          </h1>
          <p>
            Play X and O with Little King, find matching pairs, draw a pixel
            icon or pick his outfit.
          </p>
        </div>
        <PageKing />
      </div>
      <Playground />
    </main>
  );
}
