import { Room } from "@/components/Room";
export const metadata = { title: "My room" };
export default function RoomPage() {
  return (
    <main id="main" className="wrap space">
      <div className="page-head">
        <p className="hand">You found the little door!</p>
        <h1>
          Make yourself
          <br />
          <span className="accent">at home.</span>
        </h1>
        <p>Tap a dot to explore my desk. The lamp works, too.</p>
      </div>
      <Room />
    </main>
  );
}
