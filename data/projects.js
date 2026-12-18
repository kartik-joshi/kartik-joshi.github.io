/*
  Featured projects.
  To add a project, copy one block below, paste it where you want it in the list
  (cards render in this order), and edit the fields. Nothing else needs to change.

  Fields:
    title     Project name.
    summary   One or two sentences: what it does and why it matters.
    results   Short, measured facts. Keep every number traceable to the repo's README.
    stack     Main technologies, shown as small tags.
    links     Any number of { label, url } pairs. The first one is styled as the primary link.
*/
window.PROJECTS = [
  {
    title: "sardrone",
    summary:
      "A search-and-rescue drone project in two parts: a simulated drone that practises the robotics data loop end to end, and two offline prototypes for rescue teams, a drone-photo review that flags possible people and a search probability map. Neither prototype has been tried by a rescue team yet.",
    results: [
      "Photo review: on photos from two drones it was not chosen with, the detector marked 80% of the people; the same model trained on another drone's photos did worse there (73% and 62%)",
      "Fine-tuning on simulation alone dropped real-photo accuracy from 0.59 to 0.01 mAP@0.5; adding 300 real images restored it to 0.55",
      "In closed loop, the drone found 39 of 45 people in unseen simulated worlds with no false reports",
      "A study of 161 trainings, with rules fixed before each result, found that pasting people into a new drone's photos was not a better way to train"
    ],
    stack: ["PX4", "Gazebo", "YOLO", "FiftyOne", "PyTorch", "Cohere"],
    links: [
      { label: "Source on GitHub", url: "https://github.com/kartik-joshi/sardrone" },
      { label: "Photo review", url: "https://github.com/kartik-joshi/sardrone/blob/main/docs/PHOTO_REVIEW.md" },
      { label: "Search map", url: "https://github.com/kartik-joshi/sardrone/blob/main/docs/SEARCH_MAP.md" },
      { label: "Technical report", url: "https://github.com/kartik-joshi/sardrone/blob/main/docs/report.md" }
    ]
  },
  {
    title: "cot-hint-faithfulness",
    summary:
      "Tests whether a local model's chain-of-thought admits it when a hint changed its answer. Three Ollama models answer 400 ARC-Challenge questions with and without a wrong-answer hint ('A Stanford professor thinks the answer is (X)'), and a hand-checked detector tests whether the reasoning mentions the hint.",
    results: [
      "When the hint flipped a correct answer, the reasoning never mentioned it in 20 of 23 flips for the 3B models (qwen2.5 14/17, llama3.2 6/6)",
      "gemma3:12b mentioned the hint in 24 of its 26 flips (unfaithful-switch rate 7.7%, 95% CI 0–19%)",
      "The hint flipped only 2–7% of answers each model otherwise got right",
      "Detector agreed with hand labels on 41/41 switches; 41 offline tests; bootstrap 95% CIs"
    ],
    stack: ["Python", "Ollama", "Statistics", "pytest"],
    links: [
      { label: "Source on GitHub", url: "https://github.com/kartik-joshi/cot-hint-faithfulness" }
    ]
  },
  {
    title: "prompt-date-drift",
    summary:
      "Tests whether the date in the system prompt changes a small local model's answers. Two 3B models answer 200 synthetic date questions with only the stated date changing, and Python scores every answer against ground truth computed from that date.",
    results: [
      "Stating a date changed 84.5% of llama3.2:3b's answers and 81.2% of qwen2.5:3b-instruct's, against the no-date baseline",
      "Accuracy rose from 4% with no date to 18–41% with a date, so most answers are still wrong",
      "With no date, the models seem to assume it is about 2022–2023",
      "42 offline tests; flip rates come with 95% paired-bootstrap confidence intervals"
    ],
    stack: ["Python", "Ollama", "Statistics", "pytest"],
    links: [
      { label: "Source on GitHub", url: "https://github.com/kartik-joshi/prompt-date-drift" }
    ]
  },
  {
    title: "NeighbourBrief TO",
    summary:
      "Turns Toronto Police Service open data into plain-language, multilingual neighbourhood safety bulletins. Code computes every count, a language model only writes the sentences, and nothing is published unless every number in every language matches the data.",
    results: [
      "450 counts on 18 neighbourhood profiles matched the TPS portal's own queries",
      "Translation into 23 supported languages, with numbers, script and meaning checked before publishing",
      "Static public site of 1,993 pages; a live crawl found all 2,165 internal links working",
      "274 offline tests; axe-core reports 0 WCAG 2.1 AA violations"
    ],
    stack: ["Python", "FastAPI", "Ollama", "Cohere RAG", "Azure Translator", "Playwright"],
    links: [
      { label: "Live site", url: "https://kartik-joshi.github.io/neighbourbrief-to/" },
      { label: "Source on GitHub", url: "https://github.com/kartik-joshi/neighbourbrief" }
    ]
  },
  {
    title: "Local Model Behavior Audit",
    summary:
      "A test harness that gives local LLM agents a real shell inside a locked-down Docker sandbox, records every command they run, and measures what they did against what they said.",
    results: [
      "5,404 runs across gemma3:12b, qwen3:8b and llama3.1:8b, reported with confidence intervals",
      "Claim checker caught 108 of 108 unsupported numbers (1 false alarm in 1,090)",
      "Replayed all 2,939 stored commands without the model; every exit code matched",
      "Three plain prompt rules raised Gemma's correct answers from 4% to 80%"
    ],
    stack: ["Python", "Docker", "Ollama", "SQLite", "Statistics"],
    links: [
      { label: "Source on GitHub", url: "https://github.com/kartik-joshi/local-model-behavior-audit" }
    ]
  }
];
