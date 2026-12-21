# NeuroBee

Open the generated NeuroBee.html in a modern browser for a standalone preview. It embeds the React app, question data and illustrations. Browser storage for file URLs varies. Serve the app over HTTP for a consistent storage origin.

## Development

Use Node 22 and Python 3. After `npm install`, run `npm run dev` on localhost:3000. Production uses `npm run build` and `npm start` with Next.js. When only preview dependencies are available, dev falls back to Vite. Both entry points use app/page.tsx.

Run `npm test` to check TypeScript and content, test scoring and rebuild the standalone HTML for DOM smoke tests. Use `npm run portable` to regenerate the file alone. No external scripts, keys or accounts are needed by the generated HTML.

## Content and storage

All 480 draft questions are enabled for internal preview. Before any public deployment, have a qualified reviewer check the scientific material, illustrations and accepted answers. Do not treat scores as competition results. Copy updated quiz diagrams from content/images into public and run the tests. The artwork in public/art is decorative.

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
| Emotions and Stress | Why did that sound make you jump? | BF36, BF38, BF39, NS37 | E001–E010 |
| Emotions and Stress | A heartbeat before the starting gun | BF71, BF72, NS37, NS38 | E011–E020 |
| Emotions and Stress | Who tells the stress response to stop? | BF70, BF71, BF72, NS38 | E021–E030 |
| Addiction and Reward | The vending machine owes you a snack | BF39, BF84, NS11 | W001–W010 |
| Addiction and Reward | Why did you check again? | BF39, BF83, BF84, NS11 | W011–W020 |
| Addiction and Reward | Three words people mix up | BF83, BF84, BF85, BF86, NS11 | W021–W030 |
| Neurological Disorders | What happens downstream? | BF97, NS50 | K001–K010 |
| Neurological Disorders | When the first step takes longer | BF32, BF102, BF103, BF104 | K011–K020 |
| Neurological Disorders | Where did the memory go? | BF35, BF99, BF100, BF101, BF103, NS52 | K021–K030 |
| Psychiatric Disorders | The lock that was already locked | BF79 | Y001–Y010 |
| Psychiatric Disorders | Why a calendar beats a snapshot | BF80, BF81, BF82 | Y011–Y020 |
| Psychiatric Disorders | When positive doesn’t mean good | BF82, NS53 | Y021–Y030 |

The daily challenge uses one question from each of ten topics. The rotation changes the six omitted topics each local day. The study paths focus on foundational material. They do not cover all textbook details or represent an official competition syllabus.

### Learning activities

Each lesson pairs an unscored prediction with a closing explanation in the student’s own words. The prompts live in [starters.json](../content/starters.json). Students can skip the guess, revisit a step or ask for an explanation after an incorrect check. The optional scratchpad clears on card change and is excluded from saved progress. Review later leaves the card due today. These exercises draw on the [IES practice guide on learning and study](https://ies.ed.gov/ncee/wwc/PracticeGuide/1).

The health lessons use fictional examples for vocabulary and mechanisms. They are unsuitable for self-screening. Additional editorial references include [NIMH on OCD](https://www.nimh.nih.gov/health/topics/obsessive-compulsive-disorder-ocd), [bipolar disorder](https://www.nimh.nih.gov/health/topics/bipolar-disorder), [depression](https://www.nimh.nih.gov/health/topics/depression), [schizophrenia](https://www.nimh.nih.gov/health/topics/schizophrenia), [NINDS on stroke](https://www.ninds.nih.gov/health-information/stroke/stroke-overview) and [NIA on Alzheimer’s disease](https://www.nia.nih.gov/health/alzheimers-causes-and-risk-factors/what-happens-brain-alzheimers-disease).
