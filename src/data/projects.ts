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
};
export const projects: Project[] = [
  {
    slug: "fanecto",
    title: "Fanecto",
    category: "Student housing",
    role: "Product engineering · Full stack",
    status: "Live · In development",
    color: "#b9ddff",
    summary: "A way to check out a student home before travelling across town.",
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
      "Small details in chat and comments that change how a conversation feels.",
    question: "Did they see my message? Who’s that reply for?",
    decision:
      "I contribute to Feranmi’s social platform. I worked on read receipts, scrolling to the newest message and the way comments behave under short videos called Peeks.",
    challenge:
      "A purple heart needs a bit of work behind it. A second tap or a network retry shouldn’t count a person twice. The database stores one like per comment and account.",
    result:
      "My Peek pull request adds full timeline photos, purple hearts and replies. When someone removes a parent comment, the replies can still stand on their own.",
    stack: ["React Native", "TypeScript", "Hono", "Cloudflare D1"],
    source: "https://github.com/Bakareferanmi/dameeland/pull/25",
  },
  {
    slug: "teffach",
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
