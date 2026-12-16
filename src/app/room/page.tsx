import { Room } from "@/components/Room";
export const metadata = { title: "Little King’s room" };
export default function RoomPage() {
  return (
    <main id="main" className="wrap space">
      <div className="page-head">
        <p className="hand">You found the little door!</p>
        <h1>
          Little King’s <span className="accent">room.</span>
        </h1>
        <p>Tap Little King to talk, pet Pixel or explore the numbered spots.</p>
      </div>
      <Room />
    </main>
  );
}
