export type ResearchEntry = {
  /** Eyebrow label: Paper | Research | Industry. */
  category: "Paper" | "Research" | "Industry";
  title: string;
  year: string;
  description: string;
  tags: string[];
  /** Optional external link ("Read ↗"). Omit when nothing public exists — no fake links. */
  link?: { label: string; href: string };
};

export const research: ResearchEntry[] = [
  {
    category: "Paper",
    title: "Beyond Query Linearity",
    year: "2026",
    description:
      "Nonlinear query projections in transformer attention. Parameter-matched residual MLP queries beat the linear baseline and a model with 12.5% more non-embedding parameters. Headed to an ICLR 2026 workshop.",
    tags: ["PyTorch", "Transformers", "arXiv 2603.13381"],
    link: { label: "Read paper", href: "https://arxiv.org/abs/2603.13381" },
  },
  {
    category: "Research",
    title: "Encoder-Encoder PCN",
    year: "2026",
    description:
      "A multimodal framework reframing image-text understanding as bidirectional predictive coding over a shared latent memory, co-authored with A. Yeh.",
    tags: ["TensorFlow", "Predictive coding", "Multimodal"],
  },
  {
    category: "Research",
    title: "ARC Prize 2026",
    year: "2026",
    description:
      "A training-free system for the ARC-AGI-3 interactive reasoning benchmark that uses zero LLM calls at inference time, pairing LLM-proposed world-model rules with exact replay verification and forward-search planning.",
    tags: ["World models", "Search", "Python"],
    link: { label: "View repo", href: "https://github.com/25simsa1/arc-prize-2026" },
  },
  {
    category: "Research",
    title: "LLM Pragmatics Lab",
    year: "2026",
    description:
      "Minimal-pair test suites at Colby's Linguistics & NLP Lab that isolate implicature and presupposition, separating real pragmatic inference from surface pattern matching.",
    tags: ["LLM evaluation", "NLP", "Diagnostics"],
  },
  {
    category: "Research",
    title: "World Models at Algoverse",
    year: "2026",
    description:
      "Interpretability of learned world representations and JEPA-style predictive models, with an eye toward physical and agent-based applications such as autonomous driving.",
    tags: ["JEPA", "Interpretability"],
  },
  {
    category: "Industry",
    title: "Audit Engine, Parsifal",
    year: "2026",
    description:
      "An MCP server that generates complete, schema-validated Power BI projects from live SQL schema introspection, plus a multi-tenant row-level-security analytics platform.",
    tags: ["Python", "MCP", "Power BI", "SQL Server"],
  },
  {
    category: "Industry",
    title: "AI Council, NeuralSeek",
    year: "2026",
    description:
      "An LLM governance module with tiered human-in-the-loop review and usage protocols adopted across finance, legal, and HR teams.",
    tags: ["LLM orchestration", "Governance", "RAG"],
  },
];
