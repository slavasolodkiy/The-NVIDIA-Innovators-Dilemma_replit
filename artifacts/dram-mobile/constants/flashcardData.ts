export interface Flashcard {
  id: string;
  front: string;
  back: string;
  tag: string;
}

export const flashcards: Flashcard[] = [
  {
    id: "fc1",
    front: "Innovator's Dilemma",
    back: "A company's excellence at sustaining innovation creates the conditions for its own disruption. The better you serve your best customers, the more you ignore the low-margin markets where disruption begins. Clayton Christensen (1997) — applied to NVIDIA.",
    tag: "CORE THEORY",
  },
  {
    id: "fc2",
    front: "CUDA Moat",
    back: "NVIDIA's proprietary software ecosystem: 6 million developers + 300+ acceleration libraries. The moat isn't being breached — it's being quietly routed around by Triton, vLLM, and MLIR. A 'lock-in' becoming a 'legacy.'",
    tag: "NVIDIA",
  },
  {
    id: "fc3",
    front: "DePIN",
    back: "Decentralized Physical Infrastructure Networks. 'Airbnb for AI' — aggregating idle consumer GPUs (RTX 4090s/5090s) into compute capacity at 30-50% of cloud cost. Key players: Akash, io.net, Bittensor, Render.",
    tag: "DISRUPTION PILLAR 1",
  },
  {
    id: "fc4",
    front: "Hyperscaler Defection",
    back: "Google, Amazon, Meta, Microsoft are NVIDIA's best customers and deadliest rivals. The math: a $1-3B ASIC program that saves $20B in annual margin compounds powerfully in favor of 'build' over 'buy.' NVIDIA tax drives this.",
    tag: "DISRUPTION VECTOR 2",
  },
  {
    id: "fc5",
    front: "LPU — Groq",
    back: "Language Processing Unit. On-chip SRAM + dataflow architecture = predictable single-digit millisecond latency + 60% lower cost than GPU inference. Designed specifically for transformer inference workloads.",
    tag: "DISRUPTOR",
  },
  {
    id: "fc6",
    front: "Brownfield Energy",
    back: "Repurposed industrial sites — coal plants, abandoned smelters, old aluminum foundries — solving the desperate AI power bottleneck. Land + power + cooling already exist; no permitting from scratch. Disruption Pillar #2.",
    tag: "DISRUPTION PILLAR 2",
  },
  {
    id: "fc7",
    front: "Sovereign AI / Metastates",
    back: "Hardware heterogeneity driven by geopolitics and experimental chartered cities. Nations and city-states building independent AI stacks. Creates demand for non-NVIDIA hardware as a matter of policy. Disruption Pillar #3.",
    tag: "DISRUPTION PILLAR 3",
  },
  {
    id: "fc8",
    front: "HBM — High Bandwidth Memory",
    back: "Stacked DRAM wrapped around NVIDIA's H100/H200 chips. Produced by only Samsung, SK Hynix, and Micron. Supply is structurally constrained. Demand compounds at 60% annually. The binding constraint on AI scale.",
    tag: "DRAM ECONOMY",
  },
  {
    id: "fc9",
    front: "Inference vs. Training",
    back: "Training: frontier model development. Requires high-precision (FP32/16), ultra-high bandwidth. NVIDIA wins. // Inference: model serving at scale. Requires low cost per token, deterministic latency, low precision (FP4/INT8). NVIDIA is over-engineered. 2/3 of AI compute is now inference.",
    tag: "JOB TO BE DONE",
  },
  {
    id: "fc10",
    front: "ASIC",
    back: "Application-Specific Integrated Circuit. Custom chips built for specific workloads. Google TPU, AWS Trainium, Microsoft Maia, Meta MTIA — all ASICs targeting internal inference to escape the NVIDIA Tax. 30-50% TCO advantage.",
    tag: "HARDWARE",
  },
  {
    id: "fc11",
    front: "vLLM",
    back: "Open-source LLM serving framework. Treats all GPU vendors — NVIDIA, AMD, and custom ASICs — as first-class targets. Part of the software modularization that routes around CUDA without breaking it.",
    tag: "SOFTWARE LEAK",
  },
  {
    id: "fc12",
    front: "OpenAI Triton",
    back: "A domain-specific language that lets developers write GPU kernels that run on NVIDIA, AMD, and custom ASICs. The single most important tool routing around CUDA — enabling hardware-agnostic AI software.",
    tag: "SOFTWARE LEAK",
  },
  {
    id: "fc13",
    front: "DRAM Shortage",
    back: "Every AI inference is a memory transaction. GPU tensor cores sit idle waiting for data from DRAM. Supply: Samsung + SK Hynix + Micron only. Demand: +60% annually. Result: the binding constraint on the AI economy.",
    tag: "DRAM ESSAY",
  },
  {
    id: "fc14",
    front: "AI Factory (NVIDIA)",
    back: "NVIDIA's shift from selling chips to selling integrated rack-scale systems — NVL72 with NVLink 5 + InfiniBand — that function as a single compute domain. Customers buy 'AI factories' not GPUs. Changes the customer relationship to data center co-design.",
    tag: "NVIDIA STRATEGY",
  },
  {
    id: "fc15",
    front: "The Token Standard",
    back: "The sequel essay arguing that the AI token (cost of one generated thought) is the next reserve currency — replacing kilowatt-hours and dollars as the fundamental unit of economic value. What the NVIDIA Innovator's Dilemma leaves implicit.",
    tag: "TOKEN STANDARD",
  },
  {
    id: "fc16",
    front: "Sustaining Innovation Trap",
    back: "NVIDIA's 75% gross margin organizes the entire company's value system around defending that margin. A $500M inference niche = massive win for a startup; = distraction for a company generating $750M/day. This asymmetry is the trap.",
    tag: "CORE THEORY",
  },
  {
    id: "fc17",
    front: "RPV Framework",
    back: "Resources-Process-Values. NVIDIA's current RPV reflexively starves low-margin, high-volume opportunities. The prescription: establish autonomous business units with separate P&Ls, metrics, and physical locations to pursue 'zero-billion-dollar markets.'",
    tag: "STRATEGY",
  },
];
