# Neuroanatomy teaching coverage

This is the first Learn path. The original 30 practice questions remain separate from the 20 lesson checks. A lesson record in [the content file](../content/lessons/neuroanatomy.json) contains an introduction, a worked example, a focus note, interactive explanations, three memory cues, two checks and links to practice IDs.

## Reference key

Count the cover as PDF page 1. References identify the reading behind each lesson. Worked examples, analogy wording and memory cues are original teaching aids.

- BF is the local 2018 Brain Facts edition. NS is the local 2003 Neuroscience book.
- GUIDE is the first page of Study Guide 1 and its answer key. REVIEW is the Brain Bee Review sheet, pages 1–2. RU and TBB are the one-page Rutgers and Toronto sample sets. These calibrate scope and style.
- JH is the supplemental [Johns Hopkins anatomy guide](https://www.hopkinsmedicine.org/health/conditions-and-diseases/anatomy-of-the-brain) for membranes and fluid spaces.
- BF 13 uses the midbrain, pons and medulla convention. NS 4 uses a broader brainstem grouping. Teach the difference explicitly. The oversimplified rule that all sensory information first passes through the thalamus is qualified in lesson 7.

## Learning objectives and practice links

| Lesson | Concepts explored | Focus | Reading | Practice |
|---|---|---|---|---|
| 1. Meet your nervous system | Sensory input, Central processing, Motor output, Autonomic control | From cell to circuit | BF12, BF13, BF29, BF71, BF124, BF128, NS4, BF16, BF17, GUIDE, REVIEW | A002, A008, A028, A029 |
| 2. The two hemispheres | Longitudinal fissure, Corpus callosum, Cortex and folds, White matter, Crossed pathways | Don’t turn a tendency into a rule | BF12, BF13, BF52, BF126, BF129, NS5, RU, REVIEW | A001, A003, A009, A017, A018, A019, A020, A021, A022 |
| 3. The four lobes | Frontal, Parietal, Temporal, Occipital | Language crosses the map | BF13, BF14, BF22, BF24, BF26, BF42, NS5, NS22, GUIDE, REVIEW | A004, A007, A010, A011, A012, A013 |
| 4. The cerebellum and movement | Basal ganglia, Motor cortex, Cerebellum, Coordination error | The name behind the signal | BF13, BF15, BF32, BF33, NS4, NS23, GUIDE, BF103, REVIEW | A006 |
| 5. The brainstem | Midbrain, Pons, Medulla, Hindbrain | Arousal and automatic control | BF13, BF14, BF65, NS4, NS5, TBB, REVIEW | A016, A023, A024, A025, A026, A027 |
| 6. Memory, emotion and motivation | Hippocampus, Amygdala, Reward circuits, Evidence from H.M. | Shape clues | BF13, BF34, BF35, BF36, BF38, BF39, NS34, GUIDE, REVIEW | A005, A016 |
| 7. Thalamus and hypothalamus | Thalamus, Sensory routes, Hypothalamus, Pituitary gland | Three hypothalamic jobs | BF13, BF22, BF24, BF25, BF63, BF70, BF71, NS5, BF14, REVIEW | A014, A015 |
| 8. Protecting the brain | Dura mater, Arachnoid mater, Pia mater, Cerebrospinal fluid, Blood–brain barrier | Follow the fluid | BF17, BF91, BF124, NS49, JH, REVIEW | A030 |
| 9. Brain Bee essentials | Three divisions, Directions and views, Networks and layers, Electrical activity | Know the units | BF12, BF13, BF14, BF15, BF26, NS4, NS5, NS22, RU, GUIDE | A001, A003, A006, A010, A014, A015, A020, A027, A030 |
| 10. Topic challenge | Hear and see, Locate and decide, Throw and adjust, Feel and remember | Feedback changes what happens next | BF13, BF15, BF22, BF24, BF26, BF32, BF35, NS5, NS22, RU, TBB, BF14 | All 30 |

## Coverage limits

The path prioritizes gross human neuroanatomy and functional relationships in BF 12–15, NS 4–5, and the anatomy review questions. Other readings supply targeted details. This is a draft, not an exhaustive outline of either textbook.

- BF 14–15 covers evolution, EEG and neural circuits. The path teaches the three divisions, feedback, cortical organization and EEG bands. It does not teach the comparative species examples or amplitude ranges.
- BF 16–19 and NS 6–10 cover cells, signaling and molecular details. The path introduces neurons, glia and synapses only as context. Full lessons for these topics are pending.
- The lobe and brainstem diagrams are schematic. Review exact anatomical boundaries, sectional views, tracts, cranial nerves, vascular territories, specimen identification and histology separately before considering advanced competition coverage complete.
- The local practice bank has just one question each for lessons 4, 6 and 8. Their embedded checks and cues cover additional distinctions. Expand these practice sets in a future content pass.
- Review the source pages and supplements against the target chapter’s current syllabus. A knowledgeable reviewer should verify the mnemonic limitations, scientific accuracy, ambiguity, page references and diagrams before publication.

## Regression checks

Run `npm test`. The coverage test requires all 30 anatomy IDs to appear in the teaching lessons even when the final challenge is excluded. It checks reference ranges, item structure and uniqueness of prompts. The simulated app test checks lesson navigation, the lobe map, repeat attempts, XP, recall scheduling and returning to practice. These checks cannot establish scientific accuracy.
