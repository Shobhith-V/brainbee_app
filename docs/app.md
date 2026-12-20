# NeuroBee

Open the generated NeuroBee.html in a modern browser for a standalone preview. It embeds the React app, question data and illustrations. Browser storage for file URLs varies. Serve the app over HTTP for a consistent storage origin.

## Development

Use Node 22 and Python 3. After `npm install`, run `npm run dev` on localhost:3000. Production uses `npm run build` and `npm start` with Next.js. When only preview dependencies are available, dev falls back to Vite. Both entry points use app/page.tsx.

Run `npm test` to check TypeScript and content, test scoring and rebuild the standalone HTML for DOM smoke tests. Use `npm run portable` to regenerate the file alone. No external scripts, keys or accounts are needed by the generated HTML.

## Content and storage

All 360 draft questions are enabled for internal preview. Before any public deployment, have a qualified reviewer check the scientific material, illustrations and accepted answers. Do not treat scores as competition results. Copy updated quiz diagrams from content/images into public and run the tests. The artwork in public/art is decorative.

Progress is saved on the current device in IndexedDB with a localStorage fallback under neurobee-v1. Settings offers a JSON export. There is no account sync. Flashcards are unscored. Each correct graded response earns 10 XP. Mastery uses the last graded attempt on each question.

## Learn

The [Neuroanatomy coverage map](neuroanatomy-coverage.md) lists lesson references, assessment links and remaining gaps. The path is open in any order. Each lesson saves the current stage, with 50 XP for the first successful completion. Individual steps restart on re-entry. The optional learning fields keep existing local profiles compatible. Cue ratings schedule reviews after 1, 3, 7 and 14 days. Reviewing early cannot advance the schedule. Again puts a card back into the current queue and makes it due immediately.

### Additional learning paths

Each row lists the PDF pages used for a lesson and the ten linked practice prompts. BF denotes Brain Facts (2018), NS denotes Neuroscience (2003). Count covers as page 1.

| Path | Lesson | Reading | Questions |
|---|---|---|---|
| Taste and Smell | Inside a taste bud | BF 24–26 | G001–010 |
| Taste and Smell | From a sniff to a pattern | BF 25–26 | G011–020 |
| Taste and Smell | How the brain builds flavor | BF 25–26 | G021–030 |
| Brain Development | From layers to a nervous system | BF 14, 46–48, NS 24–25 | D001–010 |
| Brain Development | Getting cells and axons into place | BF 47–49, NS 25–26 | D011–020 |
| Brain Development | Refining circuits | BF 50, 52–54, NS 26 | D021–030 |
| Imaging and Research | Seeing brain structure | BF 54, 107–108, NS 44 | I001–010 |
| Imaging and Research | Reading functional brain scans | BF 112–113, NS 43–45 | I011–020 |
| Imaging and Research | Time, location and evidence | BF 14, 108–109, 113, NS 45 | I021–030 |

The daily challenge uses one question from each of ten topics. The rotation changes the omitted pair each local day. The study paths focus on foundational material. They do not cover all textbook details or represent an official competition syllabus.
