# Brain Bee Practice

Local content repository for an independent neuroscience practice app. The first 30 questions are original drafts. No website or authentication is included.

Run `python3 validate.py` from this directory with Python 3.8 or newer. No packages, credentials or textbooks are required for validation.

## Editing questions

- [Catalog](content/catalog.json) defines topics, concept keys, 12 question patterns, six answer formats and editorial targets. [Question plan](docs/question-types.md) gives the proposed 250-item distribution. The [curriculum](docs/curriculum.md) also lists future topics.
- Edit the corresponding JSON array in [questions](content/questions). Keep IDs stable. Use difficulty 1 through 4 for beginner through challenge. Record the PDF page counting the cover as page 1.
- A pattern describes the thinking involved. A format describes how the student responds. Short answers list accepted spellings. Choices use the exact option text. Boolean answers use JSON booleans. Matching maps each label to its answer. Ordering stores the correct sequence. Shuffle options, match values and sequence items before display.
- Image questions use original schematic SVGs in [content/images](content/images). Resolve the asset key through the catalog relative to content/. The highlighted element carries `data-highlight="true"` and its ID matches the question region. Review the drawing and answer together before publication. Exclude all drafts from student practice.
- Validation checks structure and coverage. A subject reviewer must check scientific accuracy, source support, accepted answers and ambiguity before marking text questions reviewed.

## Sources

The local Brain Facts (2018) and Neuroscience: Science of the Brain (2003) PDFs are referenced by BF and NS. Source files stay outside Git. Use the [Rutgers samples](https://njms.rutgers.edu/sgs/news/docs/Brain%20Bee%20sample%20questions.pdf), [Toronto samples](https://neuroscience.utoronto.ca/sites/default/files/inline-files/TBB-Sample%20Questions_0.pdf) and [USA Brain Bee examples](https://www.dental.umaryland.edu/departments--divisions/neural-and-pain-sciences/usa-brain-bee/) for style and difficulty. The targets are not official competition weights.
