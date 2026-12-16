import { PageKing } from "@/components/PageKing";
import { Gallery } from "@/components/home/SelectedWork";
export const metadata = {
  title: "Work",
  description:
    "Six projects across student housing, education, community, fashion and interiors.",
};
export default function Work() {
  return (
    <main id="main" className="wrap space">
      <div className="guided-intro work-intro">
        <div className="page-head">
          <p className="hand">Six projects, six little worlds.</p>
          <h1>
            Things I’ve been <span className="accent">cooking.</span>
          </h1>
          <p>
            Some are live and still growing. Some have gone home to clients.
            Play with the illustrations, then open a title for the story.
          </p>
        </div>
        <PageKing />
      </div>
      <Gallery />
    </main>
  );
}
