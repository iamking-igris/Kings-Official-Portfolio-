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
          Draw a pixel icon, dress Little King or beat the memory game.
          Everything you make here stays on your device.
        </p>
      </div>
      <Playground />
    </main>
  );
}
