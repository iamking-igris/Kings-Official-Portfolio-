import Link from "next/link";
import { King } from "@/components/King";
export default function Lost() {
  return (
    <main className="wrap space lost" id="main">
      <div className="page-head">
        <p className="hand">Wrong door!</p>
        <h1>
          4<span className="accent">0</span>4
        </h1>
        <p>
          Little King lost this page. He knows a shortcut back through the room.
        </p>
        <div className="actions">
          <Link className="btn blue" href="/">
            Take me home
          </Link>
          <Link className="under" href="/room">
            Try the shortcut ↗
          </Link>
        </div>
      </div>
      <King />
    </main>
  );
}
