# NeuroBee · brainbee_app

An independent Brain Bee practice app with 480 draft questions across 16 neuroscience topics and 31 guided lessons across eight learning paths. The separate [Brain Facts study companion](docs/brain-facts.md) adds 118 page lessons designed for 8–12 minutes of active study each and 177 glossary cards. No sign-in is required. Progress stays in the current browser.

## Run locally

Use Node.js 22 and Python 3.8 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm test` to validate the content, check scoring and rebuild the standalone preview. Run `npm run build` for the Next.js production build. See [app notes](docs/app.md) for details.

## Content validation

Run `python3 validate.py` from this directory with Python 3.8 or newer. No packages, credentials or textbooks are required for validation.

## Editing questions

- [Catalog](content/catalog.json) defines topics, concept keys, 12 question patterns, six answer formats and editorial targets. [Question plan](docs/question-types.md) gives the original three-topic pilot targets. The [curriculum](docs/curriculum.md) also lists future topics.
- Edit the corresponding JSON array in [questions](content/questions). Keep IDs stable. Use difficulty 1 through 4 for beginner through challenge. Record the PDF page counting the cover as page 1.
- A pattern describes the thinking involved. A format describes how the student responds. Short answers list accepted spellings. Choices use the exact option text. Boolean answers use JSON booleans. Matching maps each label to its answer. Ordering stores the correct sequence. Shuffle options, match values and sequence items before display.
- Image questions use original schematic SVGs in [content/images](content/images). Resolve the asset key through the catalog relative to content/. The highlighted element carries `data-highlight="true"` and its ID matches the question region. Review the drawing and answer together before publication. The preview includes drafts pending scientific review.
- Validation checks structure and coverage. A subject reviewer must check scientific accuracy, source support, accepted answers and ambiguity before marking text questions reviewed.

## Sources

The local Brain Facts (2018) and Neuroscience: Science of the Brain (2003) PDFs are referenced by BF and NS. Source files stay outside Git. Use the [Rutgers samples](https://njms.rutgers.edu/sgs/news/docs/Brain%20Bee%20sample%20questions.pdf), [Toronto samples](https://neuroscience.utoronto.ca/sites/default/files/inline-files/TBB-Sample%20Questions_0.pdf) and [USA Brain Bee examples](https://www.dental.umaryland.edu/departments--divisions/neural-and-pain-sciences/usa-brain-bee/) for style and difficulty. The targets are not official competition weights.
