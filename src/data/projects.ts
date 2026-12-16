export type Project = {
  slug: string;
  title: string;
  category: string;
  role: string;
  status: string;
  color: string;
  summary: string;
  question: string;
  decision: string;
  challenge: string;
  result: string;
  stack: string[];
  live?: string;
  source?: string;
  next?: string;
  notes?: string[];
  contributions?: { pr: number; title: string; body: string }[];
};
export const projects: Project[] = [
  {
    slug: "fanecto",
    title: "Fanecto",
    category: "Student housing",
    role: "Product engineering · Full stack",
    status: "Live · In development",
    color: "#b9ddff",
    summary:
      "Student housing, from a first look at a listing to an independent inspection report.",
    question: "Would you pay for a room you’ve only seen in photos?",
    decision:
      "I’m building the path from a listing to an inspection. Students can compare inspectors, agree on a fee and get a report. Landlords and agents manage the homes and arrange access.",
    challenge:
      "A student needs to know how close a place is to campus. A landlord still needs privacy. The listing shows the neighbourhood and landmarks, while the assigned inspector gets the exact location.",
    result:
      "The development site is online. The listing and inspection journeys are still being tested, so the catalogue can be empty.",
    next: "Test a full booking with a student, landlord and inspector, including what happens when a visit falls through.",
    notes: [
      "Connected the listing screens to the API.",
      "Added inspection quotes and reports.",
      "Deployed the web app for testing.",
    ],
    stack: ["React", "TanStack Start", "TypeScript", "FastAPI", "PostgreSQL"],
    live: "https://fanecto.vercel.app",
  },
  {
    slug: "richmirabel",
    title: "Richmirabel",
    category: "Exam prep",
    role: "Full-stack developer",
    status: "Live · In development",
    color: "#ffd873",
    summary:
      "From a teacher’s handwritten physics notes to a timed practice exam.",
    question: "How do you turn a pile of notes into a week of practice?",
    decision:
      "I built a study space for Nigerian science students preparing for WAEC and JAMB. Teachers can turn material into editable lessons and review AI-assisted questions before publishing.",
    challenge:
      "The question bank holds 220 questions across five subjects. A student needs 180. The paper takes 60 English questions and 40 from each of their three electives. Even the start button needs to get that distinction right.",
    result:
      "The app is online with a student workspace and a teacher dashboard. Physics is the first subject getting detailed notes. The catalogue is still growing.",
    next: "Finish the next lessons and test the whole weekly exam flow with students.",
    notes: [
      "Built separate student and teacher workspaces.",
      "Moved question generation into FastAPI.",
      "Added review and scheduling for weekly exams.",
    ],
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Gemini"],
    live: "https://richmirabell.vercel.app",
  },
  {
    slug: "dameen",
    title: "Dameen",
    category: "Social platform",
    role: "Contributor",
    status: "Contributions",
    color: "#d9c2ff",
    summary:
      "Messaging, shared form controls and short video conversations across Dameen’s web and mobile apps.",
    question: "What makes a conversation feel natural on a screen?",
    decision:
      "I contribute to Feranmi’s social platform, from chat interactions and shared React Native components to the API behind Peek comments.",
    challenge:
      "Chat should stay at the newest message while you’re following a conversation. Scroll back to read an older one, though, and the app should let you stay there. I worked on the scroll behaviour and a shortcut back to the latest message.",
    result:
      "My merged messaging work includes read receipts and improvements to comment and form interactions. The Peek changes are a separate pull request with new API routes and a database migration.",
    stack: ["React Native", "TypeScript", "Hono", "Cloudflare D1"],
    live: "https://dameen.app",
    contributions: [
      {
        pr: 18,
        title: "Messaging and read receipts",
        body: "A single grey tick for sent messages and two blue ticks for seen messages, with more consistent alignment across screens.",
      },
      {
        pr: 19,
        title: "Forms and comments",
        body: "Refined input focus, rounded outlines, comment actions and the composer in light and dark themes. This work also shipped in the messaging branch.",
      },
      {
        pr: 25,
        title: "Timeline photos and Peek",
        body: "Proposed uncropped timeline photos, purple reactions and replies that survive a parent comment being deleted. A database constraint keeps repeat likes from inflating the count.",
      },
    ],
  },
  {
    slug: "teffach",
    live: "https://teffach.vercel.app",
    title: "TEFFACH",
    category: "Fashion",
    role: "Design · Frontend",
    status: "Client work",
    color: "#ffbdc6",
    summary:
      "A showroom for a label built around the little details of an outfit.",
    question: "Can a necktie carry a whole page?",
    decision:
      "I built a storefront for branded ties, socks and clothing. Burgundy, careful spacing and an editorial pace give the smaller pieces room to stand out.",
    challenge:
      "Product photos arrived with different crops and backgrounds. I worked on making the collection feel consistent while keeping the fabric and branding visible.",
    result:
      "A responsive collection, brand story and contact route give visitors a way to go from looking at a piece to asking about it.",
    stack: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    slug: "atelier-lagos",
    title: "Atelier Lagos",
    category: "Fashion",
    role: "Design · Frontend",
    status: "Client work",
    color: "#e2d7be",
    summary: "An editorial fashion site with the rhythm of a printed lookbook.",
    question: "How much can the photography say on its own?",
    decision:
      "I designed and built a quiet space for the collection. Large images lead, with short passages about the brand between them.",
    challenge:
      "A desktop spread loses its rhythm when it shrinks to a phone. I adjusted the sequence of images and text so each piece has a moment on a small screen.",
    result:
      "A responsive site connects the label’s story, collection and enquiries.",
    stack: ["Next.js", "React", "TypeScript", "CSS"],
    live: "https://atelier-lagos.vercel.app",
  },
  {
    slug: "modeals",
    title: "Modeals",
    category: "Painting & renovation",
    role: "Design · Frontend",
    status: "Client work",
    color: "#a2e1bd",
    summary: "A colour-led home for a painting and renovation business.",
    question: "What would you want to see before handing over your house keys?",
    decision:
      "I built the site around services, examples of finished work and a clear way to ask for a quote.",
    challenge:
      "Painting, decoration and renovation can blur together. I separated the services so visitors can find the right kind of work before getting in touch.",
    result:
      "A mobile-friendly route from browsing past jobs to starting a conversation with the team.",
    stack: ["React", "JavaScript", "HTML", "CSS"],
    live: "https://modeals.vercel.app",
    source: "https://github.com/iamking-igris/Modeals-Decor",
  },
];
