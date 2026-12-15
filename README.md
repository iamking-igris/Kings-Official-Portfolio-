# Michael Anyanwu • Portfolio

A Next.js 15 App Router portfolio built with TypeScript, Tailwind and original SVG illustrations. Fonts are served locally. The MA mark uses the existing favicon.

## Local setup

Use Node 22 or 24. Run `npm ci`, copy `.env.example` to `.env.local` and run `npm run dev`. Run `npm run lint` and `npm run build` before opening a PR. Use `npm start` to check the production build.

## Content

- Edit the six projects in `src/data/projects.ts`. Project routes and the sitemap follow the data. Illustrations and local demos are in `src/components/Exhibit.tsx`.
- The guestbook and contact form use the existing public Web3Forms key `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`. Set it in the host environment before building. Without it, visitors can still use email links.
- Guestbook submissions go to the configured inbox for manual review. To publish a consented message, copy only its nickname, sticker and approved text into `src/data/guestbook.ts`, then redeploy. Never publish email addresses or other private information. Reject spam and requests without consent. There is no public write endpoint or automatic publication.
- Playground achievements and day/night preference are stored in the visitor’s browser. The Dameen demo never posts to a server. Avatar downloads are generated locally.

## Browser checks

1. At phone and desktop widths, navigate via the header and Ctrl/Command + K. Check Escape, focus outlines, dark mode and reduced motion.
2. Open Work, try the quiz and comment demo, toggle Quick view and open all six stories. Collect a crown on each. Check the gold hoodie unlock after reload.
3. Visit the room, test its eight links and controls, play the memory game and save a sticker.
4. Check form validation and test with a mock Web3Forms response. Confirm that guestbook messages cannot publish themselves.

For an automated smoke test, install Chromium with `npx playwright install chromium`. Build with a non-empty test value for `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` and run `npm start` on port 3000. Run `npm run test:browser` in a second terminal. The browser intercepts Web3Forms requests and never sends test messages. Set `CHROMIUM_PATH` to use an existing Chromium binary.
