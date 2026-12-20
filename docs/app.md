# NeuroBee

Open the generated NeuroBee.html in a modern browser for a standalone preview. It embeds the React app, question data and illustrations. Browser storage for file URLs varies. Serve the app over HTTP for a consistent storage origin.

## Development

Use Node 22 and Python 3. After `npm install`, run `npm run dev` on localhost:3000. Production uses `npm run build` and `npm start` with Next.js. When only preview dependencies are available, dev falls back to Vite. Both entry points use app/page.tsx.

Run `npm test` to check TypeScript and content, test scoring and rebuild the standalone HTML for DOM smoke tests. Use `npm run portable` to regenerate the file alone. No external scripts, keys or accounts are needed by the generated HTML.

## Content and storage

All 270 draft questions are enabled for internal preview. Before any public deployment, have a qualified reviewer check the scientific material, illustrations and accepted answers. Do not treat scores as competition results. Copy updated quiz diagrams from content/images into public and run the tests. The artwork in public/art is decorative.

Progress is saved on the current device in IndexedDB with a localStorage fallback under neurobee-v1. Settings offers a JSON export. There is no account sync. Flashcards are unscored. Each correct graded response earns 10 XP. Mastery uses the last graded attempt on each question.
