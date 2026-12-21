# Brain Facts study companion

Open Learn → Brain Facts · 2018. Students can read in sequence or search by keyword or printed page. Choose Glossary to practice retrieving a term from a definition. Saved terms stay in the review list until rated as known.

## Inside a lesson

- **Learn** asks for a prediction, teaches the central idea and works through a concrete example. The original page and relevant glossary terms are optional.
- **Connect** brings in short explanations and follow-up questions from two selected pages. The printed page numbers identify the sources of the review material.
- **Try it** offers a drawing, comparison, calculation or explanation task, a model response and a memory cue.
- **Recall** brings back two prompts from the main page and two from each connection. Answer from memory, compare with the answer guide, then retry any flagged questions. The closing prompt asks students to explain their original prediction.

The app remembers the section reached within each lesson on the current device. Scratch notes and recall ratings clear on leaving the lesson. Completion is self-reported, independent of guided lesson checks and XP. Section buttons let a student review in any order.

## Timing estimate

The 8–12 minute target assumes a student completes the full session. The counts include explanations, examples, linked material, the activity and model, memory cue and all six questions with answers. They exclude headings, interface text, optional glossary entries, source material and repeated prompts. The current range is 395–461 words, averaging about 430.

For planning, allow 120–180 words per minute, 2–3 minutes to work on the activity and 40–50 seconds of thinking or speaking for each of six answers. That gives roughly 8.2–11.8 minutes across the current lessons. This estimate has not been measured with students. Faster skimming, longer drawings and repeated attempts will change the duration. No timer blocks progress.

## Scope

The source is the Society for Neuroscience's *Brain Facts*, eighth edition (2018), supplied in the workspace. Printed page 4 is PDF page 6. The contents, acknowledgments, resource directory, index and organizational pages are outside the instructional sequence. The notes condense the material and include explanatory examples. Coverage of every page does not establish coverage of every statement, figure label, caption, number or named study. Clinical topics reflect a historical edition. Scientific and editorial review remain outstanding.

| Section | Printed pages | PDF pages | Lessons |
|---|---:|---:|---:|
| Introduction | 4–9 | 6–11 | 6 |
| 1. Brain basics | 10–17 | 12–19 | 8 |
| 2. Senses and perception | 18–25 | 20–27 | 8 |
| 3. Movement | 26–31 | 28–33 | 6 |
| 4. Learning, memory and emotions | 32–37 | 34–39 | 6 |
| 5. Thinking, planning and language | 38–43 | 40–45 | 6 |
| 6. The developing brain | 44–48 | 46–50 | 5 |
| 7. Infant, child and adolescent brain | 49–52 | 51–54 | 4 |
| 8. Adult and aging brain | 53–58 | 55–60 | 6 |
| 9. Brain states | 59–65 | 61–67 | 7 |
| 10. The body in balance | 66–70 | 68–72 | 5 |
| 11. Childhood disorders | 71–75 | 73–77 | 5 |
| 12. Psychiatric disorders | 76–80 | 78–82 | 5 |
| 13. Addiction | 81–87 | 83–89 | 7 |
| 14. Injury and illness | 88–95 | 90–97 | 8 |
| 15. Neurodegenerative diseases | 96–104 | 98–106 | 9 |
| 16. Kinds of research | 105–111 | 107–113 | 7 |
| 17. Solving human problems | 112–117 | 114–119 | 6 |
| 18. Neuroscience in society | 118–121 | 120–123 | 4 |
| Glossary | 122–127 | 124–129 | 177 cards |

## Original pages

On the web, choose your own 2018 file in the book contents. A browser-local object URL opens it at the corresponding page, subject to PDF viewer support. No PDF bytes are sent to the server. The URL is revoked when the book closes. Study notes and cards work independently.

For the private desktop preview only, Poppler can render the matching pages next to NeuroBee.html. Run these commands from the repository root if rebuilding from a fresh checkout with the same PDF in the parent directory.

```sh
mkdir -p .brainfacts
pdftoppm -f 6 -l 129 -scale-to 1900 -jpeg -jpegopt quality=88 "../Brain Facts Book 2018 high res.pdf" .brainfacts/page
npm run portable
```

Keep the ignored .brainfacts directory private and outside public/. The Next.js build does not need it. The portable build enables local page links only when every needed file exists.

## Verification

The book and glossary data live in content/brain-facts.json and content/glossary.json. Run npm test to check chapter boundaries, consecutive page coverage, distinct prompts, glossary counts by page, navigation, completion and review.
