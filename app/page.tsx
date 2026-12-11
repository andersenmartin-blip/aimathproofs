"use client";

import { useEffect, useState } from "react";
import {
  BUILD_INFO,
  LATEST_REVIEW_DATE,
  LATEST_REVIEW_ISO_DATE,
} from "../lib/build-info";

type Outcome =
  | "Proved"
  | "Disproved"
  | "Mixed claims"
  | "Demonstrated"
  | "Discovered"
  | "Designed"
  | "Improved"
  | "Classified"
  | "Clinical signal"
  | "Validated"
  | "Solved"
  | "Strengthened"
  | "Validated in vitro"
  | "Preclinical candidate";

type Result = {
  title: string;
  field: string;
  date: string;
  isoDate: string;
  outcome: Outcome;
  status: string;
  score: 1 | 2 | 3 | 4 | 5;
  ai: string;
  summary: string;
  importance: string;
  source: string;
  sourceLabel?: string;
  secondarySource?: string;
  secondarySourceLabel?: string;
  tertiarySource?: string;
  tertiarySourceLabel?: string;
  addedDate?: string;
  addedIsoDate?: string;
};

const latestReviewDate = LATEST_REVIEW_DATE;
const latestReviewIsoDate = LATEST_REVIEW_ISO_DATE;

const physicsEstablishedResults: Result[] = [
  {
    title: "Machine-Learning-Guided Discovery of Kagome Superconductors YRu₃B₂ and LuRu₃B₂",
    field: "Condensed matter physics, superconductivity & materials discovery",
    date: "June 17, 2026",
    isoDate: "2026-06-17",
    outcome: "Discovered",
    status: "Peer-reviewed in Physical Review Research with laboratory synthesis and experimental confirmation of bulk superconductivity (Tc = 0.81 K and 0.95 K, nearly 100% superconducting volume fractions).",
    score: 4,
    ai: "Aalto University, Rice University and collaborators used machine-learning-accelerated high-throughput screening paired with first-principles quantum calculations to predict both kagome superconductor candidates prior to laboratory synthesis.",
    summary: "Predicts and experimentally synthesizes two new kagome-lattice bulk superconductors, YRu₃B₂ (Tc = 0.81 K) and LuRu₃B₂ (Tc = 0.95 K), confirmed via magnetization and specific heat measurements.",
    importance: "4/5: end-to-end experimental validation of machine-learning-guided discovery of novel quantum materials beyond trial-and-error synthesis.",
    source: "https://doi.org/10.1103/lpqj-7hyg",
    secondarySource: "https://arxiv.org/abs/2512.16945",
    sourceLabel: "Read the Physical Review Research paper",
    secondarySourceLabel: "Read the arXiv preprint",
    addedDate: "December 11, 2026",
    addedIsoDate: "2026-12-11",
  },
  {
    title: "Exact Large-c Slope of the Spinless Modular Bootstrap",
    field: "Conformal field theory, modular bootstrap & mathematical physics",
    date: "November 7, 2026",
    isoDate: "2026-11-07",
    outcome: "Demonstrated",
    status: "Established theoretical bound: Anthropic reports a Lean verification, agreement between separate agents, and a physicist’s check of every main result. This is not an experimental observation.",
    score: 4,
    ai: "Claude Fable 5.2 agents identified the extremal pattern and adapted a sphere-packing argument to prove the bound. Other agents obtained the same answer, and Claude drafted the paper.",
    summary:
      "Determines the optimal large-central-charge slope of the spinless modular-bootstrap gap bound for compact unitary two-dimensional conformal field theories with only Virasoro currents: Λ_V ≈ 9.1266, narrowing the previous interval 8.503–12.",
    importance:
      "4/5: replaces a broad numerical interval by an exact optimization result and supplies an explicit functional yielding Δ₁ < c/Λ_V + 0.483 c^(1/3) + O(1). This is a sharp bound in the stated bootstrap problem, not a measurement of a physical system.",
    source: "https://hexagonmath.org/2611.00174v1",
    secondarySource: "https://www.anthropic.com/research/claude-black-hole-physics",
    sourceLabel: "View the primary paper and AI disclosure",
    secondarySourceLabel: "Read the team’s verification report",
    addedDate: "November 9, 2026",
    addedIsoDate: "2026-11-09",
  },
  {
    title: "Gauge-Invariant Measure for Lattice Chiral Fermions",
    field: "Lattice gauge theory, chiral fermions & the Standard Model",
    date: "October 6, 2026",
    isoDate: "2026-10-06",
    outcome: "Demonstrated",
    status: "Main finite-lattice theorem formalized in Lean 4 with successful compilation, standard-axiom checking and separate kernel replay; reflection positivity and the continuum limit remain open",
    score: 5,
    ai: "Nathaniel Craig supplied the refinement strategy. GPT-6 Astra proposed how to transfer gauge fields to finer lattices, established convergence and led development of the detailed proof and formal checks through several rounds with Craig and outside experts.",
    summary:
      "Constructs a smooth, exponentially local and gauge-invariant overlap-fermion measure for a class of four-dimensional nonabelian chiral gauge theories that includes the Standard Model, supplying a candidate finite-lattice definition under an admissibility bound on gauge fields.",
    importance:
      "5/5: addresses a foundational obstruction to defining the chiral Standard Model nonperturbatively on a lattice. Established status applies to the formally certified finite-lattice construction; it is not yet a simulation-ready or continuum definition, and reflection positivity remains unresolved.",
    source: "https://arxiv.org/abs/2610.09093",
    secondarySource: "https://doi.org/10.5281/zenodo.23196062",
    tertiarySource: "https://openai.com/index/step-toward-defining-the-standard-model/",
    sourceLabel: "Read the theoretical construction",
    secondarySourceLabel: "Inspect the Lean package and verification report",
    tertiarySourceLabel: "Read Craig's provenance and limitations account",
    addedDate: "November 16, 2026",
    addedIsoDate: "2026-11-16",
  },
  {
    title: "Existence of Four-Dimensional Pure Quantum Yang–Mills Theory",
    field: "Constructive quantum field theory, gauge theory & formal verification",
    date: "November 10, 2026",
    isoDate: "2026-11-10",
    outcome: "Demonstrated",
    status: "Lean construction checked against a standard physics statement by an independent five-member specialist committee; the construction does not establish a positive mass gap",
    score: 5,
    ai: "An OpenAI LLM research system produced the continuum Yang–Mills construction and its Lean development. A committee led by David Gross, with Michael Douglas, Arthur Jaffe, Igor Klebanov and Nikita Nekrasov, supervised release and assessed statement alignment and verification.",
    summary:
      "Constructs four-dimensional pure Yang–Mills quantum field theory for compact gauge groups with nonabelian simple Lie algebra, including Wilson-lattice origin, Wightman reconstruction, locality, positive energy and operator-product expansion control. The committee states that the released formal result proves existence according to standard mathematical-physics problem statements; the mass-gap half of the Clay problem remains outside scope.",
    importance:
      "5/5: supplies a machine-checked construction for one of the central existence questions behind the Standard Model. It is a major verified theoretical advance, while explicitly not claiming the still-open positive mass gap required for the full Clay Millennium problem.",
    source: "https://www.kitp.ucsb.edu/sites/default/files/3rd-Statement-About-Quantum-YangMills-Theory_Nov-9.pdf",
    secondarySource: "https://github.com/yang-mills-group/OpenAI-YM-20261028",
    tertiarySource: "https://github.com/yang-mills-group/YM/blob/main/docs/assessment-1.pdf",
    sourceLabel: "Read the specialist committee statement",
    secondarySourceLabel: "Inspect the submitted Lean construction",
    tertiarySourceLabel: "Read the committee’s detailed assessment",
    addedDate: "November 13, 2026",
    addedIsoDate: "2026-11-13",
  },
  {
    title: "Faster-than-Power-Law Correlation Decay in the 2D RP² and RP³ Models",
    field: "Statistical mechanics, lattice spin models & formal verification",
    date: "October 30, 2026",
    isoDate: "2026-10-30",
    outcome: "Demonstrated",
    status: "Rigorous correlation theorem fully formalized and verified in Lean; physical phase-diagram inference remains heuristic",
    score: 4,
    ai: "ChatGPT 6 Astra generated the rigorous proof, which Masaki Oshikawa developed into a specialist paper and formalized in Lean. The public formalization kernel-checks the correlation bound; the separate claim that vortices are always unbound is explicitly presented only as a heuristic.",
    summary:
      "Proves that two-point order-parameter correlations in the two-dimensional RP² and RP³ square-lattice models decay faster than every power at any finite temperature, ruling out a power-law-correlated phase for these observables. It does not by itself prove the full phase diagram or exponential decay.",
    importance:
      "4/5: gives a rigorous constraint on a long-debated statistical-mechanics phase scenario and is backed by a public machine-checked proof. The result is a theorem about idealized lattice models, not an experimental discovery.",
    source: "https://arxiv.org/abs/2610.41256",
    secondarySource: "https://doi.org/10.5281/zenodo.23548847",
    sourceLabel: "View the specialist paper and scope statement",
    secondarySourceLabel: "Inspect the Lean verification archive",
    addedDate: "November 3, 2026",
    addedIsoDate: "2026-11-03",
  },
  {
    title: "Exact Non-Axisymmetric 3D MHD Equilibria without Stellarator Symmetry",
    field: "Plasma physics, ideal magnetohydrodynamics & fusion",
    date: "October 5, 2026",
    isoDate: "2026-10-05",
    outcome: "Demonstrated",
    status: "Exact analytic solutions independently re-derived and symbolically checked by plasma specialists",
    score: 5,
    ai: "Gemini 4 Argon research agents proposed generalized equilibrium families that break stellarator symmetry. The human authors adversarially reviewed, independently re-derived and symbolically checked every derivation before rewriting the manuscript.",
    summary:
      "Constructs explicit three-dimensional ideal-MHD equilibria that are neither axisymmetric nor stellarator-symmetric, extending the AI-assisted counterexamples to Grad's conjecture and providing exact benchmarks for three-dimensional equilibrium solvers.",
    importance:
      "5/5: exact asymmetric equilibria address a long-standing structural question in plasma theory and are directly relevant to validating stellarator and fusion-plasma calculations. They are mathematical equilibrium solutions, not a new reactor experiment.",
    source: "https://arxiv.org/abs/2610.07304",
    sourceLabel: "View exact solutions and verification statement",
    addedDate: "October 22, 2026",
    addedIsoDate: "2026-10-22",
  },
  {
    title: "Nine-Loop Six-Particle Amplitude in Planar N=4 Super-Yang–Mills Theory",
    field: "Quantum field theory, scattering amplitudes & symbolic computation",
    date: "September 25, 2026",
    isoDate: "2026-09-25",
    outcome: "Demonstrated",
    status: "Exact result and data released; independently validated by Stanford/SLAC amplitude specialist Lance Dixon against the known form-factor route",
    score: 4,
    ai: "Claude Fable 5.1 in Anthropic's Claude Science harness developed the computation and code from scratch with minimal human intervention",
    summary:
      "Claude computed the nine-loop maximally helicity-violating six-particle amplitude in planar N=4 super-Yang–Mills theory, extending the previous frontier by one loop. It bootstrapped the corresponding form factor, mapped it through antipodal duality and imposed the remaining amplitude constraints.",
    importance:
      "Nine loops is a new exact perturbative record for this benchmark quantum field theory and required a large, intricate symbolic calculation. It is a theoretical result in a highly symmetric model rather than a prediction for a real-world experiment.",
    source: "https://www.anthropic.com/research/yes-claude-can-do-nine-loops",
    sourceLabel: "Read announcement and Dixon's validation note",
    secondarySource: "https://smsharma.io/cosmic-nine-loops/",
    secondarySourceLabel: "Inspect the released result and data",
    addedDate: "September 28, 2026",
    addedIsoDate: "2026-09-28",
  },
  {
    title: "Private Communication from Two Zero-Private-Capacity Quantum Channels",
    field: "Quantum information theory, channel capacity & formal verification",
    date: "September 9, 2026",
    isoDate: "2026-09-09",
    outcome: "Demonstrated",
    status: "Lean-verified regularized private-information bounds; operational coding equivalence remains outside Lean",
    score: 4,
    ai: "QudeLeap AI Quantum Scientist and large language models for the initial activating example and proof strategies",
    summary:
      "A four-level quantum channel and a half-erasure qubit channel each have zero private capacity, yet their joint use achieves more than 0.0001903 private bits per product use. A fixed joint measurement creates the information advantage needed for secure communication.",
    importance:
      "This resolves a long-standing superactivation question at the level of the regularized private-information formula. Scope clarified September 11: Lean covers the channels, complements, encoding, measurement and information bounds; operational coding, its equivalence to the formula and the PPT-decoder converse are outside the certificate. This is a theoretical result, not an experiment.",
    source: "https://arxiv.org/abs/2609.10520",
    sourceLabel: "View paper and formal-proof correspondence",
    secondarySource: "https://github.com/QudeLeap/lean-private-capacity",
    secondarySourceLabel: "View Lean formalization and precise coverage",
    addedDate: "September 10, 2026",
    addedIsoDate: "2026-09-10",
  },
  {
    title: "Cross-Tokamak Forecasting of Fusion-Plasma Instability",
    field: "Plasma physics & fusion",
    date: "June 1, 2026",
    isoDate: "2026-06-01",
    outcome: "Demonstrated",
    status: "Peer-reviewed; zero-shot transfer validated across two tokamaks",
    score: 4,
    ai: "Explainable neural network trained on DIII-D turbulence data",
    summary:
      "A model trained only on megahertz turbulence measurements from DIII-D forecast Type-I edge-localized-mode onsets in the KSTAR tokamak without device-specific retraining. Its salient features tracked independently calculated instability physics.",
    importance:
      "A future fusion reactor cannot supply a large failure dataset for training. Cross-machine forecasting is therefore a meaningful step toward AI systems that can generalize to new reactors, although this study forecast instabilities rather than controlling them.",
    source: "https://www.nature.com/articles/s42005-026-02689-2",
    sourceLabel: "View Communications Physics paper",
  },
  {
    title: "AI Meta-Designs Families of Quantum Experiments",
    field: "Quantum optics & condensed-matter physics",
    date: "February 19, 2026",
    isoDate: "2026-02-19",
    outcome: "Discovered",
    status: "Peer-reviewed; generated constructions verified by simulation",
    score: 4,
    ai: "Purpose-trained transformer generating human-readable experiment code",
    summary:
      "A transformer learned to write programs that generate entire families of quantum experiments. It rediscovered four known construction rules and found two previously unknown photonic constructions for spin-1/2 and Majumdar–Ghosh states.",
    importance:
      "The system discovered interpretable general design rules rather than one optimized apparatus. The constructions are computationally verified blueprints; they have not yet been physically built in the laboratory.",
    source: "https://www.nature.com/articles/s42256-025-01153-0",
    sourceLabel: "View Nature Machine Intelligence paper",
  },
  {
    title: "AI Avoids a Fusion-Plasma Tearing Instability",
    field: "Plasma physics & fusion",
    date: "February 21, 2024",
    isoDate: "2024-02-21",
    outcome: "Demonstrated",
    status: "Peer-reviewed; demonstrated on the DIII-D tokamak",
    score: 4,
    ai: "Deep reinforcement-learning controller + learned dynamics model",
    summary:
      "An AI controller adjusted neutral-beam power and plasma shape in real time to keep high-pressure plasma below a predicted tearing-instability threshold. Tests on DIII-D sustained stable discharges in conditions relevant to ITER scenarios.",
    importance:
      "Tearing instabilities are a leading cause of tokamak disruptions. This was a real hardware demonstration, not a simulation, although the authors describe it as an early proof of concept requiring further experiments.",
    source: "https://www.nature.com/articles/s41586-024-07024-9",
    sourceLabel: "View Nature paper",
  },
  {
    title: "GNoME Expands the Map of Stable Crystal Structures",
    field: "Condensed matter & materials physics",
    date: "November 29, 2023",
    isoDate: "2023-11-29",
    outcome: "Discovered",
    status: "Peer-reviewed; DFT-checked; 736 structures independently realized",
    score: 4,
    ai: "GNoME graph neural networks + active learning",
    summary:
      "DeepMind's GNoME system searched crystal space at scale and produced 381,000 new structures on its final computational stability hull, within a larger set of 2.2 million candidates below the previous hull. Hundreds matched structures independently realized experimentally.",
    importance:
      "The work expanded the computational catalogue of stable inorganic crystals by roughly an order of magnitude. Computational stability does not mean that every candidate is synthesizable or technologically useful.",
    source: "https://www.nature.com/articles/s41586-023-06735-9",
    sourceLabel: "View Nature paper",
  },
  {
    title: "General AI Control of Tokamak Plasma Shapes",
    field: "Plasma physics & fusion",
    date: "February 16, 2022",
    isoDate: "2022-02-16",
    outcome: "Demonstrated",
    status: "Peer-reviewed; experimentally verified on the TCV tokamak",
    score: 4,
    ai: "DeepMind deep-reinforcement-learning controller",
    summary:
      "A single learned controller commanded all 19 magnetic coils of the TCV tokamak at 10 kHz. It maintained conventional and advanced plasma shapes, including negative triangularity, snowflake configurations and two simultaneous plasma droplets.",
    importance:
      "The experiment replaced many separately engineered control components with one adaptable AI policy and demonstrated successful simulation-to-hardware transfer in a demanding physical system.",
    source: "https://www.nature.com/articles/s41586-021-04301-9",
    sourceLabel: "View Nature paper",
  },
  {
    title: "Fifty Kepler Exoplanets Validated by Machine Learning",
    field: "Astrophysics & exoplanets",
    date: "August 20, 2020",
    isoDate: "2020-08-20",
    outcome: "Validated",
    status: "Peer-reviewed; stringent multi-model agreement and vespa cross-check",
    score: 3,
    ai: "Gaussian-process classifier reinforced by three ML models",
    summary:
      "A machine-learning framework separated genuine transits from astrophysical and instrumental false positives, newly validating 50 Kepler candidates as planets after all four classifiers exceeded a 99% threshold.",
    importance:
      "The result added real objects to the exoplanet census and showed that automated validation can keep pace with modern surveys. The authors still caution against relying on any single validation method.",
    source: "https://academic.oup.com/mnras/article/504/4/5327/5894933",
    sourceLabel: "View MNRAS paper",
  },
];

const physicsEmergingResults: Result[] = [
  {
    title: "The Lieb–Oxford Constant Lies Below the Ion-Sphere Value",
    field: "Quantum many-body theory & density functional theory",
    date: "December 8, 2026",
    isoDate: "2026-12-08",
    outcome: "Improved",
    status: "Unrefereed arXiv preprint accompanied by author-reported Lean formalization and exact-arithmetic certificates; independent peer review and full formal audit are pending.",
    score: 4,
    ai: "Gunnar K. Pálsson directed the research, checked equations and developed the physical interpretation, crediting GPT-6.2, Gemini 4 and Claude Opus 5.5 with developing the proofs of both theorems, writing the Lean formalization and supplying exact-arithmetic certificates.",
    summary: "Proves that the universal Lieb–Oxford constant C_LO bounding indirect Coulomb exchange-correlation energy in 3D quantum systems lies strictly below the ion-sphere value C_0 ≈ 1.4508, breaking a 47-year upper-bound barrier and bringing the upper bound within 0.5% of Wigner’s crystal lower bound.",
    importance: "4/5: tightens a foundational exact constraint used across density-functional theory and quantum chemistry. Kept under review until the preprint and Lean/exact-arithmetic certificates receive independent scrutiny.",
    source: "https://arxiv.org/abs/2612.12980",
    secondarySource: "https://aiproofwatch.com/updates/the-lieb-oxford-constant-below-the-ion-sphere-value-09359f7e",
    sourceLabel: "Read the arXiv preprint",
    secondarySourceLabel: "Review AI Proof Watch assessment",
    addedDate: "December 11, 2026",
    addedIsoDate: "2026-12-11",
  },
  {
    title: "Perfect Quantum Play and Exponentially Small Classical Bias in Six-Player XOR Games",
    field: "Quantum information, nonlocality & quantum complexity",
    date: "December 1, 2026",
    isoDate: "2026-12-01",
    outcome: "Demonstrated",
    status: "Unrefereed Hexagon preprint with an explicit graph-state strategy; independent specialist verification and complete checking of supporting scripts are pending.",
    score: 4,
    ai: "OpenAI Codex found the construction and all proofs; Claude Opus 5.5 wrote the paper from Codex’s notes and re-derived specified proof steps (reported by liqsweep).",
    summary: "Constructs a family of six-player XOR games with 2n-bit questions per player in which shared n-qubit graph states win with certainty (quantum bias 1) while every classical strategy has bias at most 2^(−cn), resolving an open fixed-player quantum-vs-classical separation question.",
    importance: "4/5: achieves an exponential quantum-over-classical separation at perfect quantum winning probability for six or more players. Kept under review pending independent expert verification.",
    source: "https://hexagonmath.org/abs/2612.00042v1",
    secondarySource: "https://aiproofwatch.com/updates/perfect-quantum-play-and-exponentially-small-classical-bias-in-six-pla-73367b6d",
    sourceLabel: "Read the Hexagon preprint",
    secondarySourceLabel: "Review AI Proof Watch assessment",
    addedDate: "December 11, 2026",
    addedIsoDate: "2026-12-11",
  },
  {
    title: "Formally Verified Quantum Algorithms for Physics Simulations via Gemini 4 and Lean",
    field: "Quantum computing, quantum simulation & formal verification",
    date: "November 16, 2026",
    isoDate: "2026-11-16",
    outcome: "Improved",
    status: "Unrefereed preprint (arXiv v3, November 16) with correctness and cost proofs checked inside a Lean quantum program library; independent peer review and external library audit are pending.",
    score: 4,
    ai: "Google DeepMind and Google Quantum AI teams used collaborating Gemini 4 agents inside a Lean theorem-prover environment to synthesize novel quantum programs and formally verify both correctness and gate-cost improvements.",
    summary: "Demonstrates automated discovery of formally verified quantum programs beyond classically simulable scales, reporting baseline reductions for parallel search (up to 2.57×), quantum arithmetic (290×), and quantum simulations relevant to fusion (12×), photochemistry (8×) and drug metabolism (2.5×).",
    importance: "4/5: combines agentic AI algorithm design with Lean formal verification to reduce resource costs for scientific quantum simulations. Kept under review until peer-reviewed and independently audited.",
    source: "https://arxiv.org/abs/2611.09822",
    sourceLabel: "Read the arXiv preprint",
    addedDate: "December 2, 2026",
    addedIsoDate: "2026-12-02",
  },
  {
    title: "Critical Free-Energy Law for Disordered Hierarchical Pinning",
    field: "Statistical physics & disordered systems",
    date: "November 19, 2026",
    isoDate: "2026-11-19",
    outcome: "Demonstrated",
    status: "Several proof checkers accepted the Lean theorem. Only AI reviewed the correspondence between the formal statements and the model; independent specialist review is still needed.",
    score: 3,
    ai: "ChatGPT developed the central proof under Igor Kortchemski’s direction. A group of AI agents then formalized the results.",
    summary: "For diamond hierarchical pinning with B > 2 and a critical field strictly above log(B−1), the logarithm of the quenched free energy behaves as −K/√u, where u is the field excess above criticality and K is a positive response constant.",
    importance: "3/5: determines the leading critical singularity and its constant in a disordered model rather than fitting a simulation. No experimental claim is made.",
    source: "https://hexagonmath.org/2611.00654v1",
    secondarySource: "https://github.com/igor-kortchemski/BKT-hierarchical-pinning",
    secondarySourceLabel: "Inspect the formalization and checks",
    addedDate: "November 22, 2026",
    addedIsoDate: "2026-11-22",
  },
  {
    title: "Spontaneous X-Ray Constraint on Gaussian Classical–Quantum Gravity",
    field: "Quantum-gravity phenomenology, open quantum systems & X-ray constraints",
    date: "November 19, 2026",
    isoDate: "2026-11-19",
    outcome: "Demonstrated",
    status: "AI-derived theoretical exclusion using a new likelihood fit to published XENONnT data; independent model-review passes but no external specialist review located",
    score: 4,
    ai: "Claude systems produced the calculations and text under Marc Sperzel's direction. Separate review passes independently re-derived both exclusion arguments, checked cited equations and narrowed the claims where necessary.",
    summary:
      "Claims that spontaneous X-ray limits exclude a broad Gaussian, Lorentz-covariant class of classical–quantum gravity models at linear order. Two arguments constrain respectively the scalar and tensor sectors and identify the structural modifications a surviving model would require.",
    importance:
      "4/5: converts an existing rare-event spectrum into quantitative tests of a proposed classical-gravity framework, with reported margins of at least eight orders of magnitude for one bound. The likelihood fit is the paper's own analysis rather than a XENONnT result and needs independent reproduction.",
    source: "https://hexagonmath.org/2611.00594v1",
    sourceLabel: "Read the derivation, data fit and AI provenance",
    addedDate: "November 20, 2026",
    addedIsoDate: "2026-11-20",
  },
  {
    title: "Uniform Spectral Gap for the Square-Lattice Spin-2 AKLT Model",
    field: "Condensed-matter theory, quantum spin systems & computer-assisted proof",
    date: "November 18, 2026",
    isoDate: "2026-11-18",
    outcome: "Demonstrated",
    status: "Machine-written computer-assisted preprint with exact local certificates but no declared human understanding or independent specialist review",
    score: 4,
    ai: "Claude Opus 5.5 and Fable 5.2 plus OpenAI Luna 6, Sol 6.1 and Astra 6 performed proof discovery, verification, claimed Lean work and writing. The contributors supervised preparation; the Hexagon record declares no human authorship or understanding.",
    summary:
      "Claims that the spin-2 AKLT Hamiltonian on sufficiently large square-lattice tori has a unique ground state and a spectral gap bounded uniformly away from zero, and that the infinite-volume frustration-free state is unique. The local combinatorial inputs use exact integer certificates and directed-rounding calculations.",
    importance:
      "4/5: would solve a spectral-gap problem open since the original AKLT work and rigorously establish the expected gapped phase on the square lattice. Reproducible certificates cover important local inputs, but the full 147-page analytic chain still needs independent scrutiny.",
    source: "https://hexagonmath.org/2611.00580v1",
    secondarySource:
      "https://postcutoff.com/e/2026-11-18-aklt-square-lattice-spectral-gap-aronow-lopatto-machine-written/",
    sourceLabel: "Read the proof, certificates and provenance",
    secondarySourceLabel: "Review the verification scope and limitations",
    addedDate: "November 19, 2026",
    addedIsoDate: "2026-11-19",
  },
  {
    title: "Perturbatively Stable Passive Quantum Memory in Three Dimensions",
    field: "Quantum information, many-body physics & topological phases",
    date: "November 16, 2026",
    isoDate: "2026-11-16",
    outcome: "Demonstrated",
    status: "Two core existential conclusions machine-checked in Lean; most of the long proof is not formalized, and the positive-temperature perturbed interior is deferred to a companion paper",
    score: 5,
    ai: "Patrick Hayden set the research direction, problem and overall strategy; Gemini 4 Argon performed most of the detailed mathematical reasoning and proof construction, while Gemini 4 Carbon also assisted with drafting.",
    summary:
      "Constructs a three-dimensional local quantum-memory family that retains thermal self-correction without perturbations and, at zero temperature, remains stable under arbitrary weak superpolynomially decaying perturbations, with a bulk gap, tiny ground-state splitting and long unitary memory lifetime.",
    importance:
      "5/5: advances a central question in fault-tolerant quantum information by placing thermal and perturbative protection on the same three-dimensional code family. It remains under review because Lean checks only standalone core conclusions and the full perturbed finite-temperature regime is not yet public.",
    source: "https://arxiv.org/abs/2611.21749",
    secondarySource:
      "https://postcutoff.com/e/2026-11-18-passive-quantum-memory-3d-hayden-gemini-4-argon/",
    sourceLabel: "Read the paper and formalization statement",
    secondarySourceLabel: "Review the AI role and verification scope",
    addedDate: "November 19, 2026",
    addedIsoDate: "2026-11-19",
  },
  {
    title: "Global Twistor Sources for Analytic Einstein Spacetimes",
    field: "General relativity, twistor theory & analytic geometry",
    date: "November 13, 2026",
    isoDate: "2026-11-13",
    outcome: "Demonstrated",
    status: "AI-centered 72-page theoretical construction with selected symbolic checks and partial human understanding; no independent specialist review located",
    score: 4,
    ai: "GPT-6 Pro, GPT-6.1 Sol and Claude Opus 5.5 were used in sustained interaction to develop the global construction, test identities and revise the manuscript. SageMath and SymPy checked selected symbolic identities and examples under Marc Sperzel’s direction.",
    summary:
      "Claims a global source formalism for real-analytic Einstein spacetimes that extends the local projective-twistor correspondence, giving a global route through the gravitational googly problem under the paper’s analytic and geometric hypotheses.",
    importance:
      "4/5: would globalize a central twistor-theoretic reconstruction problem for a broad analytic class of curved spacetimes and yields precise testable identities. The result remains a model-assisted mathematical-physics claim without external validation.",
    source: "https://hexagonmath.org/2611.00425v1",
    sourceLabel: "View the construction, checks and AI disclosure",
    addedDate: "November 14, 2026",
    addedIsoDate: "2026-11-14",
  },
  {
    title: "Exact Entanglement Criterion for the Diósi–Penrose Model",
    field: "Quantum gravity phenomenology, open quantum systems & entanglement",
    date: "November 12, 2026",
    isoDate: "2026-11-12",
    outcome: "Demonstrated",
    status: "AI-generated theoretical analysis re-derived in multiple isolated model passes and checked by the author; no independent specialist review or experiment located",
    score: 3,
    ai: "Claude systems produced the calculations and manuscript under Marc Sperzel’s direction. Two isolated computations independently obtained the central criterion, two further passes re-derived the theorem and numbers, and Sperzel read and checked the full paper.",
    summary:
      "Derives a necessary-and-sufficient canonical-correlation criterion for when the Tilloy–Diósi version of the Diósi–Penrose semiclassical-gravity model entangles two finite-branch rigid bodies. It shows that many-branch states have no universal critical distance, but model-imposed dephasing keeps the effect small at large separation.",
    importance:
      "3/5: sharpens what a proposed gravity-entanglement experiment can and cannot exclude, replacing a two-branch distance rule with an exact general criterion. It remains a model-specific theoretical claim without external validation.",
    source: "https://hexagonmath.org/2611.00327v1",
    sourceLabel: "View the criterion and independent-pass disclosure",
    addedDate: "November 13, 2026",
    addedIsoDate: "2026-11-13",
  },
  {
    title: "Osterwalder–Schrader Construction of Scalar QED₃ in the Coulomb Phase",
    field: "Constructive quantum field theory, scalar electrodynamics & probability",
    date: "November 12, 2026",
    isoDate: "2026-11-12",
    outcome: "Demonstrated",
    status: "Primarily agent-generated 291-page construction with only partial human understanding; project checks are public, but independent specialist validation is pending",
    score: 4,
    ai: "An orchestrated AI-agent project generated the proofs and manuscript while Mark Goldstein and Alfredo Guevara directed the effort and began digesting the results. The authors describe the paper as verified project output but do not claim complete human understanding.",
    summary:
      "Claims the Osterwalder–Schrader axioms for the fixed-photon-mass Coulomb-phase state of three-dimensional scalar QED, including full Euclidean invariance, reflection positivity and clustering. A joint curvature/Wick-square field is also constructed on a restricted source domain, with explicitly stated coupling and amplitude limitations.",
    importance:
      "4/5: would complete a rigorous continuum quantum-field-theory construction left open by King’s earlier work and supply the reconstruction data for a physical phase. The scale and limited human digestion keep it under review despite released project checks.",
    source: "https://hexagonmath.org/2611.00369v1",
    secondarySource: "https://github.com/marikgoldstein/scalar-qed-existence",
    sourceLabel: "View the claim, scope and AI provenance",
    secondarySourceLabel: "Inspect the verification project",
    addedDate: "November 13, 2026",
    addedIsoDate: "2026-11-13",
  },
  {
    title: "Sharp Ionization Bounds for Helium and Lithium",
    field: "Mathematical physics, spectral theory & atomic structure",
    date: "November 12, 2026",
    isoDate: "2026-11-12",
    outcome: "Demonstrated",
    status: "Computer-assisted 88-page preprint with primarily AI-generated proofs and partial human understanding; no independent reproduction located",
    score: 4,
    ai: "Alec Shelley, Charles Yang and Daniel Tartakovsky developed the main ideas, while Claude Fable, OpenAI Astra and the Pharos harness generated most of the proofs and finite inequality checks.",
    summary:
      "Proves, in the nonrelativistic Coulomb model, that helium can bind at most two electrons and lithium at most four, with both bounds sharp. A quadratic-weight adaptation of Lieb's argument reduces the question to finitely many computer-verified inequalities.",
    importance:
      "4/5: gives the first sharp maximum-ionization bounds beyond hydrogen for two physical nuclei. It is a rigorous theoretical claim rather than a new experimental measurement and still needs independent specialist checking of the computer-assisted proof.",
    source: "https://hexagonmath.org/2611.00325v1",
    sourceLabel: "View the proof, finite-check method and provenance",
    addedDate: "November 12, 2026",
    addedIsoDate: "2026-11-12",
  },
  {
    title: "Exact Projector-Rank Thresholds for State-Independent Contextuality",
    field: "Quantum foundations, contextuality & combinatorics",
    date: "November 12, 2026",
    isoDate: "2026-11-12",
    outcome: "Designed",
    status: "Primarily AI-written six-page preprint checked by its contributor and a second model; no independent specialist review or formal verification located",
    score: 3,
    ai: "Claude Fable 5.2 wrote the proof; Sunay Venkat checked its foundations, and GPT-6 Astra verified the additional argument built from Westberg's construction.",
    summary:
      "Constructs, for every projector rank r, a finite exclusivity graph that exhibits state-independent quantum contextuality at rank r but cannot do so at any lower common rank, extending earlier numerical evidence only for ranks two and three.",
    importance:
      "3/5: provides the full infinite family of rank-efficient contextuality scenarios sought in prior work. The result is theoretical and has not yet been independently checked or experimentally realized.",
    source: "https://hexagonmath.org/2611.00344v1",
    sourceLabel: "View the construction and provenance statement",
    addedDate: "November 12, 2026",
    addedIsoDate: "2026-11-12",
  },
  {
    title: "Vanishing Spectral Gap of Integral Torus Partition Functions Near c = 1",
    field: "Conformal field theory, modular invariance & mathematical physics",
    date: "November 11, 2026",
    isoDate: "2026-11-11",
    outcome: "Demonstrated",
    status: "Primarily AI-generated 109-page preprint with partial human understanding and multiple AI referee passes; no independent human review located",
    score: 3,
    ai: "GPT-6 Astra developed the proof under Tzu Chen Huang's direction. Claude Fable 5.2 then performed five line-by-line referee passes, one for each proof part, plus a separate adjudication pass.",
    summary:
      "Shows that a broad integral, parity-symmetric class of modular-invariant two-dimensional CFT partition functions cannot retain any fixed nonzero primary spectral gap as the central charge approaches one from above, confirming a numerical-bootstrap indication.",
    importance:
      "3/5: converts a numerical indication into a structural no-gap theorem for a sharply defined CFT class. The threshold is non-effective and the long argument remains unrefereed by human specialists.",
    source: "https://hexagonmath.org/2611.00300v1",
    sourceLabel: "View the proof and multi-pass AI review disclosure",
    addedDate: "November 12, 2026",
    addedIsoDate: "2026-11-12",
  },
  {
    title: "Hawking–Page Transition at Weak Coupling",
    field: "Theoretical physics, gauge/gravity duality & finite-temperature field theory",
    date: "November 7, 2026",
    isoDate: "2026-11-07",
    outcome: "Demonstrated",
    status: "Primarily AI-generated Hexagon preprint checked against known special cases by one physicist; unrefereed and not independently reproduced by humans",
    score: 4,
    ai: "An internal Claude research model, prompted by a physicist, performed the three-loop calculation. The physicist checked known limits, while a separate Claude calculation using a different method reportedly obtained the same result.",
    summary:
      "Computes the previously unknown three-loop quartic coefficient b = −1.48×10^−3 λ² in weakly coupled N=4 super-Yang–Mills theory. Its negative sign implies that the Hawking–Page deconfinement transition remains first order and occurs slightly below the Hagedorn temperature.",
    importance:
      "4/5: resolves a two-decade-old perturbative calculation bearing directly on the weak-coupling phase structure of a canonical gauge/gravity system. It is a theoretical result in a highly symmetric model and still needs independent specialist reproduction.",
    source: "https://hexagonmath.org/2611.00175v1",
    secondarySource: "https://postcutoff.com/e/2026-11-07-anthropic-claude-hawking-page-modular-bootstrap-hexagon/",
    sourceLabel: "View the primary calculation and provenance",
    secondarySourceLabel: "Review the evidence and verification scope",
    addedDate: "November 9, 2026",
    addedIsoDate: "2026-11-09",
  },
  {
    title: "Potts Lattice-Gauge Correlation-Length Duality",
    field: "Mathematical physics, lattice gauge theory & probability",
    date: "July 2, 2026",
    isoDate: "2026-07-02",
    outcome: "Demonstrated",
    status: "Corrected two-author v2 preprint with referee feedback; the restored prime-q proof remains without independent verification",
    score: 3,
    ai: "Claude Opus 5.5 was used to check the manuscript for mathematical errors and suggested the appendix proof that restores Theorem 9 for every prime q. Paul Duncan and Benjamin Schweinhart retained a human-written main text and incorporated the AI-suggested reflection-positivity argument after correcting errors in the original proofs.",
    summary:
      "The revised paper proves that, for prime q, the correlation length of Potts lattice gauge theory on four-dimensional integer lattices with free boundary conditions equals that of the dual model with constant boundary conditions. It also gives a topological formula for Wilson-loop correlations and rigorous decay results away from criticality.",
    importance:
      "3/5: repairs and restores an exact duality theorem for a nontrivial family of lattice gauge models. The correction is transparent and mathematically substantive, but it is still a revised preprint rather than an independently reproduced physics result.",
    source: "https://arxiv.org/abs/2607.02434",
    sourceLabel: "View the corrected v2 paper and AI-assisted appendix",
    addedDate: "November 7, 2026",
    addedIsoDate: "2026-11-07",
  },
  {
    title: "Thermodynamic Limit for the Extensively Loaded Hopfield Model",
    field: "Spin glasses, neural-network statistical mechanics & probability",
    date: "October 30, 2026",
    isoDate: "2026-10-30",
    outcome: "Demonstrated",
    status: "Two-author analytical preprint; no independent audit or machine verification located",
    score: 4,
    ai: "Claude Opus 5.5 and ChatGPT Sol 6.1 generated the proofs through extensive interaction, using the authors' problem formulation and mathematical guidance. Adriano Barra and Fabrizio Durante take responsibility for the manuscript.",
    summary:
      "Proves existence of the thermodynamic limit of the quenched pressure for the extensively loaded Hopfield model with binary or Gaussian patterns at every load, finite inverse temperature and uniform field, without replica-symmetry or non-condensation assumptions. It also derives concentration, almost-sure convergence and ground-state consequences.",
    importance:
      "4/5: removes a long-standing foundational gap in the rigorous statistical mechanics of associative neural networks. It establishes existence rather than an explicit formula, and the new proof still awaits independent scrutiny.",
    source: "https://arxiv.org/abs/2610.41938",
    sourceLabel: "View the proof and AI-use statement",
    addedDate: "November 3, 2026",
    addedIsoDate: "2026-11-03",
  },
  {
    title: "Minimal Calibration Law for Solid-State Quantum-Spin Ensembles",
    field: "Quantum control, solid-state spin physics & autonomous experimentation",
    date: "October 29, 2026",
    isoDate: "2026-10-29",
    outcome: "Demonstrated",
    status: "Preprint with computational certificates and a precommitted laboratory test; independent replication pending",
    score: 4,
    ai: "GPT-6 Pro derived the exact law and enforced the study's acceptance criteria; GPT-6 Astra independently checked the response-space calculation on a supercomputer; Claude Fable 5 controlled the NV-diamond experiment, and Claude Opus 5 coordinated the agent laboratory.",
    summary:
      "Derives that exactly L²+1 calibration settings are necessary and sufficient to predict every phase-controlled sequence of at most L microwave pulses for an inhomogeneous quantum-spin ensemble. A six-hour NV-diamond experiment with 21,600 valid records supported the locked predictions and rejected simpler interpolation rules.",
    importance:
      "4/5: combines a new exact information law with a real experiment designed and revised by collaborating AI agents. The controlled single-laboratory demonstration is strong initial evidence, but the result remains a new preprint without independent replication.",
    source: "https://arxiv.org/abs/2610.40589",
    secondarySource: "https://github.com/E-zClap/auctopus",
    sourceLabel: "View the theoretical and experimental report",
    secondarySourceLabel: "Inspect the released agent-lab code",
    addedDate: "October 30, 2026",
    addedIsoDate: "2026-10-30",
  },
  {
    title: "Uniqueness of Translation-Invariant S=1 Heisenberg and J–D Ground States",
    field: "Quantum statistical mechanics, spin chains & mathematical physics",
    date: "October 25, 2026",
    isoDate: "2026-10-25",
    outcome: "Demonstrated",
    status: "Substantially strengthened 46-page v2 analytical preprint using OpenAI numerical inputs; independent validation pending",
    score: 4,
    ai: "Hal Tasaki formulated the problems and core strategies. ChatGPT Astra made substantial contributions to developing the proofs and preparing the manuscript, extending analytic machinery and numerical inputs from OpenAI's Haldane-gap work.",
    summary:
      "Proves uniqueness among all translation-invariant operator-algebraic ground states of the infinite S=1 Heisenberg chain and of the J–D model for sufficiently small anisotropy, without assuming a gap or spin symmetry for a competitor. It also proves full-sequence convergence for periodic and open finite chains.",
    importance:
      "4/5: the strengthened theorem gives a rigorous uniqueness result for the Haldane phase, not merely boundary-condition independence. It still does not establish uniqueness among arbitrary nontranslation-invariant infinite-chain ground states.",
    source: "https://arxiv.org/abs/2610.34330",
    sourceLabel: "View theorem, scope and AI contribution",
    addedDate: "October 27, 2026",
    addedIsoDate: "2026-10-27",
  },
  {
    title: "Critical Two-Dimensional KPZ Process",
    field: "Stochastic PDEs, statistical physics & random growth",
    date: "October 22, 2026",
    isoDate: "2026-10-22",
    outcome: "Demonstrated",
    status: "New 84-page, 11-author specialist preprint; independent validation remains pending",
    score: 5,
    ai: "ChatGPT 5.5, 5.6 and 6 contributed substantially to the proof by combining earlier advances in novel ways during an extended community project. The specialist authors state that they checked and developed the resulting argument.",
    summary:
      "Constructs a nontrivial distribution-valued solution to the critical two-dimensional Kardar-Parisi-Zhang equation as a limit of directed-polymer log partition functions. The process is non-Gaussian, has logarithmic-logarithmic covariance divergence and exhibits Gaussian fluctuations under spatial averaging.",
    importance:
      "5/5: gives a mathematical construction at the critical point of a central universal model of random interface growth, after roughly a decade of precursor work. It remains under review because the long new argument has not yet received independent confirmation.",
    source: "https://arxiv.org/abs/2610.31614",
    sourceLabel: "View construction and contribution statement",
    addedDate: "October 23, 2026",
    addedIsoDate: "2026-10-23",
  },
  {
    title: "High-Temperature Central Limit Theorem for the SYK Model",
    field: "Quantum statistical mechanics, disordered systems & probability",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Demonstrated",
    status: "Author-reviewed analytical preprint with public Lean code; formalization is conditional on an explicitly stated Proposition 4.2 that is not formalized",
    score: 4,
    ai: "After the authors redirected the problem to the partition function, ChatGPT 5.5 Pro developed proof arguments, ChatGPT 5.6 Pro found a simpler key combinatorial estimate, and AI generated the Lean formalization reviewed by the authors.",
    summary: "Proves Gaussian fluctuations of the log partition function for the q-body Gaussian Sachdev–Ye–Kitaev model at sufficiently high temperature, with the stated N^(q/2−1) normalization and explicit variance.",
    importance: "4/5: gives a new rigorous fluctuation law for a central quantum-chaos model. The public formalization is useful evidence but does not close the full verification chain because its main asymptotic input remains an assumption.",
    source: "https://arxiv.org/abs/2610.18440",
    secondarySource: "https://github.com/TokyoProbabilityGroup/SYK_CLT",
    sourceLabel: "View theorem and AI contribution",
    secondarySourceLabel: "View conditional Lean formalization",
    addedDate: "October 15, 2026",
    addedIsoDate: "2026-10-15",
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Demonstrated",
    "score": 5,
    "ai": "OpenAI's unreleased internal frontier model developed the proposed mathematical proof; manuscript and supporting proof artifacts released on October 6, 2026.",
    "status": "New theoretical claim; released Lean proof artifacts have unchecked catalogue review status; independent verification not established",
    "title": "Mézard–Parisi Formula for Diluted Spin Glasses",
    "field": "Statistical physics & disordered systems",
    "summary": "Claims that the limiting pressure equals the infimum of finite-depth hierarchical cavity trial functionals for Poisson diluted even-arity Ising models under specified factorization, independence and positivity assumptions. This includes Viana–Bray and symmetric diluted even-spin models. Manuscript dated September 23; public release October 6.",
    "importance": "5/5: an exact thermodynamic variational formula would resolve a fundamental problem for a major class of disordered systems. The released Lean target addresses this stated class, not arbitrary spin glasses; the full dependency chain has not been independently checked in this review.",
    "source": "https://github.com/openai/math/blob/main/preprints/The-Mezard-Parisi-formula-for-diluted-spin-glasses-September-23-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/221.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Demonstrated",
    "score": 5,
    "ai": "OpenAI's unreleased internal frontier model developed the proposed mathematical proof; manuscript and supporting proof artifacts released on October 6, 2026.",
    "status": "New theoretical claim; released Lean proof artifacts have unchecked catalogue review status; independent verification not established",
    "title": "Spontaneous Magnetization in the Quantum Heisenberg Ferromagnet",
    "field": "Quantum statistical mechanics & magnetism",
    "summary": "Claims low-temperature spontaneous magnetization for the nearest-neighbor isotropic model in every dimension d ≥ 3 and every positive half-integer spin S, with a zero-field equilibrium state of magnetization at least S/4. The core September 24 manuscript and October 5 Bloch-law companions were released October 6.",
    "importance": "5/5: would establish longstanding low-temperature quantum magnetic ordering and rigorous magnetization asymptotics. The Lean scope covers spontaneous magnetization and dynamics convergence only; the claimed exact Bloch T³ᐟ² coefficient, lattice correction and spherical law are not covered by that formalization.",
    "source": "https://github.com/openai/math/blob/main/preprints/Spontaneous-magnetization-in-the-quantum-Heisenberg-ferromagnet-September-24-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/271.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Demonstrated",
    "score": 5,
    "ai": "OpenAI's unreleased internal frontier model developed the proposed mathematical proof; manuscript and supporting proof artifacts released on October 6, 2026.",
    "status": "New theoretical claim; released Lean proof artifacts have unchecked catalogue review status; independent verification not established",
    "title": "Large-Data Global Smoothness for Relativistic Vlasov–Maxwell",
    "field": "Mathematical plasma physics & kinetic theory",
    "summary": "Claims unique global smooth solutions of the three-dimensional one-species relativistic Vlasov–Maxwell system for arbitrary nonnegative smooth compactly supported particle density and compatible smooth finite-energy fields with bounded derivatives. No smallness or symmetry assumption is imposed. Manuscript dated September 23; public release October 6.",
    "importance": "5/5: would resolve a major large-data regularity problem for a fundamental collisionless plasma model. The precise data conditions and one-species scope matter; the claim does not establish every variant of Vlasov–Maxwell. Lean source is released, but independent compilation and statement verification remain outstanding here.",
    "source": "https://github.com/openai/math/blob/main/preprints/Global-classical-solutions-of-the-three-dimensional-relativistic-Vlasov-Maxwell-system-September-23-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/362.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "title": "p-Adic String Two-Point Functions and Néron Local Heights",
    "field": "Mathematical physics & p-adic string theory",
    "outcome": "Demonstrated",
    "score": 3,
    "status": "New theoretical identity in a public manuscript; author-checked arguments, with no independent replication or experimental validation located",
    "ai": "Muse Spark helped extend the Tate-curve connection to general semistable curves, generated candidate proofs and drafted three technical sections that the five authors corrected",
    "summary": "The boundary two-point function of a suitable p-adic string theory is identified, with the paper's sign and normalization conventions, with the Néron local height pairing on disjoint degree-zero divisors of curves with semistable reduction.",
    "importance": "Extends a previously known special case into an exact correspondence between arithmetic geometry and a string-theory calculation. Its significance is theoretical; it is not evidence that p-adic strings describe observed physics.",
    "source": "https://ai.meta.com/research/publications/string-two-point-function-height-function-on-a-curve/",
    "date": "October 2, 2026",
    "isoDate": "2026-10-02",
    "addedDate": "October 5, 2026",
    "addedIsoDate": "2026-10-05",
    "sourceLabel": "Read the manuscript and AI contribution statement"
  },
  {
    title: "TRACE Testable Interpretation of Progressive Megathrust Destabilization",
    field: "Seismology, earthquake sequences & autonomous physical reasoning",
    date: "March 22, 2026",
    isoDate: "2026-03-22",
    outcome: "Discovered",
    status: "Retrospective multi-sequence analysis in a substantially revised preprint; testable physical interpretation without prospective or independent validation",
    score: 4,
    ai: "TRACE, a seismology-guided multi-agent system, autonomously planned and executed analysis workflows and assembled auditable evidence chains from observations to physical interpretation",
    summary:
      "TRACE linked coupled seismic and aseismic activation in the 2025–2026 Sanriku sequence to progressive destabilization of a segmented megathrust patch that later hosted an MJ 7.7 rupture. On the 2019 Ridgecrest sequence it independently recovered delayed cascading activation as a retrospective control.",
    importance:
      "The result goes beyond routine event detection by proposing a concrete physical mechanism from raw seismic observations. It is potentially important for understanding earthquake preparation, but remains retrospective and has not yet been independently confirmed or prospectively tested.",
    source: "https://arxiv.org/abs/2603.21152",
    sourceLabel: "View revised manuscript and evidence chain",
    addedDate: "October 2, 2026",
    addedIsoDate: "2026-10-02",
  },
  {
    title: "Restored Current Conservation in the CWWH Anyon-Superconductivity Calculation",
    field: "Condensed-matter theory, anyon superconductivity & response functions",
    date: "September 24, 2026",
    isoDate: "2026-09-24",
    outcome: "Demonstrated",
    status: "Public analytical correction with exact sum-rule derivation; no independent specialist validation located",
    score: 3,
    ai: "Anthropic Claude derived the correction and authored the technical note, with the public copy hosted by theoretical physicist Dam Thanh Son",
    summary:
      "The third spectral moment in the 1989 Chen–Wilczek–Witten–Halperin anyon-superconductivity calculation is exactly the particle density by the f-sum rule. Restoring a dropped factor of 1/2! removes the reported q⁴ term and makes the random-phase approximation exactly current-conserving.",
    importance:
      "The note resolves a specific 37-year-old internal inconsistency in a foundational theoretical calculation. It is an exact correction rather than a new experimental discovery, and independent expert checking is still needed.",
    source: "https://home.uchicago.edu/dtson/papers/cwwh_note.pdf",
    sourceLabel: "Read the analytical correction",
    addedDate: "September 29, 2026",
    addedIsoDate: "2026-09-29",
  },
  {
    title: "DQC1-Complete Trace Estimation for Lipschitz Functions of Log-Local Hamiltonians",
    field: "Quantum complexity, Hamiltonians & approximation theory",
    date: "September 23, 2026",
    isoDate: "2026-09-23",
    outcome: "Strengthened",
    status: "FOCS 2026-accepted manuscript, revised by the authors; no public formal certificate or independent check of the Lipschitz generalization",
    score: 4,
    ai: "GPT-5.6 Sol removed the paper's remaining technical approximation condition by reducing it to the assumption that the function is Lipschitz continuous",
    summary:
      "The revised theorem classifies normalized trace estimation for functions of log-local quantum Hamiltonians as DQC1-complete under the natural Lipschitz assumption. For sparse Hamiltonians, it also proves classical query complexity exponential in the function's approximate degree, yielding a quantum-classical separation.",
    importance:
      "The revision turns a conditional complexity classification into a substantially broader statement for a natural function class and identifies approximate degree as the governing parameter. The paper is accepted at FOCS 2026, but the AI-assisted strengthening was added in the latest arXiv version and has no separate public verification artifact.",
    source: "https://arxiv.org/abs/2604.01519",
    sourceLabel: "View revised manuscript and AI disclosure",
    addedDate: "September 24, 2026",
    addedIsoDate: "2026-09-24",
  },
  {
    title: "Onsager-Threshold Flexibility for Ideal Magnetohydrodynamics",
    field: "Magnetohydrodynamics, turbulence & convex integration",
    date: "September 16, 2026",
    isoDate: "2026-09-16",
    outcome: "Demonstrated",
    status: "Author-verified 135-page analytical preprint; no formal or independent verification yet",
    score: 5,
    ai: "Claude Fable 5.1 and ChatGPT Astra implemented higher-order transport estimates, rigorous proof components and major bookkeeping simplifications from targeted author prompts",
    summary:
      "For every Hölder exponent below 1/3, the authors construct weak solutions of the ideal MHD equations that conserve neither total energy nor cross-helicity while retaining nontrivial magnetic helicity. The construction reaches the sharp Onsager threshold and also gives anisotropic regularity along magnetic field lines.",
    importance:
      "Reaching the 1/3 threshold is a major advance in the mathematical physics of turbulent ideal MHD. The authors explicitly call it a technical extension of their earlier 1/5 result rather than a new conceptual mechanism, and independent checking of the long proof is still needed.",
    source: "https://arxiv.org/abs/2609.19506",
    sourceLabel: "View analytical proof and detailed AI declaration",
    addedDate: "September 18, 2026",
    addedIsoDate: "2026-09-18",
  },
  {
    title: "PINN-Discovered Candidate for a Stable Euler Singularity on R³",
    field: "Fluid dynamics, singularity formation & computer-assisted analysis",
    date: "September 9, 2026",
    isoDate: "2026-09-09",
    outcome: "Discovered",
    status: "Certified approximate profile and central linear-damping mechanism; full nonlinear stability and blowup proof not closed",
    score: 4,
    ai: "Physics-informed neural network with a self-similar travelling-wave ansatz, adaptive sampling, boosting and curvature-aware optimization",
    summary:
      "A PINN found a high-precision axisymmetric self-similar profile at the critical blowup rate 0.5 for the three-dimensional Euler equations on unbounded space. The profile was converted to splines, and interval methods certify its small residual and the key low- and high-order linear damping structure.",
    importance:
      "This is a distinct computationally discovered candidate for a stable finite-time singularity on R³ and a concrete route toward a computer-assisted proof. It is evidence rather than a proof: the authors still need to certify a large finite collection of remaining linear, elliptic, interpolation and nonlinear constants with a positive closing margin.",
    source: "https://arxiv.org/abs/2609.10867",
    sourceLabel: "View profile, certificates and remaining proof obligations",
    addedDate: "September 13, 2026",
    addedIsoDate: "2026-09-13",
  },
  {
    title: "No Global Supporting Functional for Some Two-Qubit Entanglement States",
    field: "Quantum information & entanglement theory",
    date: "August 27, 2026",
    isoDate: "2026-08-27",
    outcome: "Disproved",
    status: "Two-author preliminary preprint with an explicit analytic counterexample; independent review pending",
    score: 3,
    ai: "Claude Fable 5 in counterexample search",
    summary:
      "After the authors reduced the problem to failure of Lipschitz lower semicontinuity, Claude Fable 5 used Wootters' two-qubit formula to rapidly find a degenerate state where entanglement of formation has no global supporting affine functional.",
    importance:
      "The explicit example corrects an assumption used in several papers and already fails in the simplest bipartite qubit setting. The manuscript also gives existence criteria and continuity bounds, but it is a preliminary preprint without independent checking.",
    source: "https://arxiv.org/abs/2608.27363",
    sourceLabel: "View preliminary preprint and counterexample",
    addedDate: "August 28, 2026",
    addedIsoDate: "2026-08-28",
  },
  {
    title: "First Smooth Random Fast Dynamo",
    field: "Magnetohydrodynamics & analysis of PDEs",
    date: "August 20, 2026",
    isoDate: "2026-08-20",
    outcome: "Discovered",
    status: "Author-verified single-author preprint; independent review pending",
    score: 4,
    ai: "ChatGPT 5.6 Sol Ultra",
    summary:
      "The paper constructs the first smooth random velocity field on the three-torus rigorously shown to amplify a magnetic field at a resistivity-independent exponential rate. The AI generated the central proof idea autonomously; the author wrote and checked the manuscript.",
    importance:
      "Fast dynamos model how conducting flows sustain astrophysical magnetic fields, and rigorous construction is one of Arnold's problems. This resolves the smooth random example, not the broader theory of generic random flows.",
    source: "https://arxiv.org/abs/2608.20105",
    sourceLabel: "View preprint",
    addedDate: "August 23, 2026",
    addedIsoDate: "2026-08-23",
  },
  {
    title: "Unclonable Encryption From BB84 States",
    field: "Quantum information & cryptography",
    date: "August 18, 2026",
    isoDate: "2026-08-18",
    outcome: "Proved",
    status: "Three-author preprint; independent review pending",
    score: 3,
    ai: "GPT-5.6 Ultra",
    summary:
      "GPT-5.6 Ultra discovered a simultaneous Goldreich–Levin reduction for two entangled parties. It upgrades search-secure unclonable encryption to indistinguishability and proves the simplest BB84-state candidate meets that stronger standard.",
    importance:
      "The theorem supplies a missing security reduction for a foundational quantum-state construction. It is a substantial theoretical result, but currently rests on one new preprint rather than independent scrutiny or experiment.",
    source: "https://arxiv.org/abs/2608.17629",
    sourceLabel: "View preprint",
    addedDate: "August 23, 2026",
    addedIsoDate: "2026-08-23",
  },
  {
    title: "Critical Sherrington–Kirkpatrick Overlap Distribution",
    field: "Statistical physics & spin glasses",
    date: "August 9, 2026",
    isoDate: "2026-08-09",
    outcome: "Discovered",
    status: "Two-author preprint; independent review pending",
    score: 3,
    ai: "GPT-5.6 Pro",
    summary:
      "The paper derives the critical two-replica overlap distribution for both spherical and Ising Sherrington–Kirkpatrick spin-glass models, including its N^(-1/3) scale and an Airy-process limit. Most arguments were generated with GPT-5.6 Pro.",
    importance:
      "The result answers a question of Talagrand and gives a precise critical-law description for a canonical disordered-system model. It remains a new theoretical preprint without independent validation.",
    source: "https://arxiv.org/abs/2608.08752",
    sourceLabel: "View preprint",
    addedDate: "August 15, 2026",
    addedIsoDate: "2026-08-15",
  },
  {
    title: "Optical Bilinear Interaction Discovered Autonomously",
    field: "Experimental optics & photonic computing",
    date: "April 29, 2026",
    isoDate: "2026-04-29",
    outcome: "Discovered",
    status: "Experimentally demonstrated by the originating team; independent replication pending",
    score: 4,
    ai: "Qiushi Discovery Engine",
    summary:
      "An LLM-based agent autonomously proposed and experimentally validated optical bilinear interaction, a previously unreported physical mechanism structurally analogous to pairwise attention in Transformers.",
    importance:
      "This is unusually direct evidence of an AI system carrying a physical discovery from hypothesis through real experiments. The mechanism may enable fast optical pairwise computation, but the result currently rests on one team’s preprint.",
    source: "https://arxiv.org/abs/2604.27092",
    sourceLabel: "View preprint and experimental report",
    addedDate: "August 20, 2026",
    addedIsoDate: "2026-08-20",
  },
  {
    title: "Exact Cosmic-String Gravitational-Wave Spectrum",
    field: "Theoretical physics & cosmology",
    date: "March 5, 2026",
    isoDate: "2026-03-05",
    outcome: "Discovered",
    status: "Preprint; derivations and numerical checks released, independent review pending",
    score: 4,
    ai: "Gemini Deep Think + tree search + automated numerical feedback",
    summary:
      "A neuro-symbolic agent derived several analytical methods for a core integral governing gravitational radiation from cosmic-string loops, extending earlier partial asymptotic work to arbitrary loop geometries.",
    importance:
      "The authors present it as the solution of an open theoretical-physics problem and publish the discovery workflow in detail. It remains here until specialists independently scrutinize the intended scope and derivations.",
    source: "https://arxiv.org/abs/2603.04735",
    sourceLabel: "View preprint",
  },
];

const biologyEstablishedResults: Result[] = [
  {
    title: "RFdiffusion3: De Novo All-Atom Enzyme Design Targeting Amyloid-Linked Transthyretin",
    field: "De novo enzyme design, structural biology & amyloid disease",
    date: "November 26, 2026",
    isoDate: "2026-11-26",
    outcome: "Designed",
    status: "Peer-reviewed in Science with experimental wet-lab catalytic activity from zero-shot 96-construct design campaigns; therapeutic translation in human amyloidosis remains preclinical/future work.",
    score: 4,
    ai: "David Baker’s laboratory and collaborators developed RFdiffusion3 (RFD3), a free-atom generative diffusion architecture for scaffolding complex atomic active sites across proteins and biopolymers.",
    summary: "Demonstrates all-atom generative design of functional biopolymers, yielding experimentally active de novo phosphotriesterases with bimetallic carbamylated-lysine active sites and zinc proteases specific for human transthyretin involved in amyloid diseases.",
    importance: "4/5: peer-reviewed Science milestone showing zero-shot atomic-precision enzyme generation against a human disease-linked target, though clinical therapeutic application is not yet established.",
    source: "https://doi.org/10.1126/science.aeh2982",
    sourceLabel: "Read the Science paper",
    addedDate: "December 11, 2026",
    addedIsoDate: "2026-12-11",
  },
  {
    title: "AI-Discovered Antibiotics Against Drug-Resistant Gonorrhoea",
    field: "Infectious disease & drug discovery",
    date: "June 17, 2026",
    isoDate: "2026-06-17",
    outcome: "Discovered",
    status: "Peer-reviewed; in-vitro, mechanism, organ-chip and mouse validation",
    score: 4,
    ai: "Graph neural network screening roughly six million compounds",
    summary:
      "A deep-learning screen nominated 213 compounds for testing; 83 inhibited Neisseria gonorrhoeae. Two structurally novel leads retained activity against multidrug-resistant strains, and one revealed alanine racemase as its target.",
    importance:
      "Gonorrhoea is increasingly resistant to recommended antibiotics. The leads showed early effects in a human vagina-on-a-chip model and a mouse infection model, but they are still preclinical candidates rather than patient-ready drugs.",
    source: "https://doi.org/10.1126/scitranslmed.ads4699",
    sourceLabel: "View Science Translational Medicine paper",
    secondarySource: "https://pubmed.ncbi.nlm.nih.gov/42308330/",
    secondarySourceLabel: "View PubMed record",
  },
  {
    title: "Brain-Penetrant Autophagy Enhancers for Alzheimer’s Disease",
    field: "Neurodegeneration & drug discovery",
    date: "May 31, 2026",
    isoDate: "2026-05-31",
    outcome: "Discovered",
    status: "Peer-reviewed preclinical study; worm and mouse validation",
    score: 4,
    ai: "DeepDrugDiscovery mechanism-centred screen of more than one million molecules",
    summary:
      "AI identified ombuin and 2-hydroxycinnamic acid as brain-penetrant, mTOR-independent autophagy enhancers. Experiments found reduced tau and amyloid-β pathology and restored memory in animal models.",
    importance:
      "The work joins large-scale AI screening to biological and behavioural validation in Alzheimer’s models. Human safety, dosing and efficacy remain completely untested.",
    source: "https://pubmed.ncbi.nlm.nih.gov/42218670/",
    sourceLabel: "View peer-reviewed paper record",
  },
  {
    title: "Ombuin Identified as a Sepsis-Treatment Candidate",
    field: "Sepsis & immunology",
    date: "February 24, 2026",
    isoDate: "2026-02-24",
    outcome: "Discovered",
    status: "Peer-reviewed preclinical study; cellular and animal validation",
    score: 3,
    ai: "AI screening pipeline for macrophage-polarization inhibitors",
    summary:
      "An AI-led pipeline identified ombuin as an inhibitor of inflammatory M1 macrophage polarization. Follow-up experiments mapped its mechanism and tested therapeutic effects in preclinical sepsis models.",
    importance:
      "Sepsis remains a major cause of death and lacks targeted treatments for dysregulated inflammation. The finding is experimentally supported but far from evidence of benefit in humans.",
    source: "https://pubmed.ncbi.nlm.nih.gov/41735615/",
    sourceLabel: "View Acta Pharmacologica Sinica record",
  },
  {
    title: "OpenCRISPR-1: An AI-Designed Human Gene Editor",
    field: "Genome editing & biotechnology",
    date: "July 30, 2025",
    isoDate: "2025-07-30",
    outcome: "Designed",
    status: "Peer-reviewed; functional editing demonstrated in human cells",
    score: 4,
    ai: "Protein language model trained on more than one million CRISPR operons",
    summary:
      "Generative models produced CRISPR–Cas proteins far from known natural sequences. OpenCRISPR-1 successfully edited human DNA, showed strong activity and specificity, and was compatible with base editing.",
    importance:
      "This was the first entirely AI-designed CRISPR system shown to edit human DNA. It is a validated research tool, not yet a demonstrated therapy in patients.",
    source: "https://www.nature.com/articles/s41586-025-09298-z",
    sourceLabel: "View Nature paper",
  },
  {
    title: "Organ-Specific Aging Clocks in Human Blood",
    field: "Human aging & biomarkers",
    date: "December 6, 2023",
    isoDate: "2023-12-06",
    outcome: "Discovered",
    status: "Peer-reviewed; reproduced across five cohorts and 5,676 adults",
    score: 4,
    ai: "Machine-learning plasma-proteomic clocks",
    summary:
      "Machine-learning models estimated the biological age of 11 organs from blood proteins. Nearly 20% of participants had strongly accelerated aging in one organ, which was associated with organ-specific disease and 20–50% higher mortality risk.",
    importance:
      "The work provided a non-invasive way to separate how individual human organs age and linked those signatures to heart failure, Alzheimer's progression and mortality across multiple cohorts.",
    source: "https://www.nature.com/articles/s41586-023-06802-1",
    sourceLabel: "View Nature paper",
  },
  {
    title: "Abaucin, an AI-Discovered Antibiotic Candidate",
    field: "Infectious disease & drug discovery",
    date: "May 25, 2023",
    isoDate: "2023-05-25",
    outcome: "Discovered",
    status: "Peer-reviewed; laboratory, mechanism and mouse-model validation",
    score: 3,
    ai: "Deep neural network for molecular screening",
    summary:
      "A neural network trained on growth-inhibition experiments identified abaucin, a structurally unusual narrow-spectrum compound against multidrug-resistant Acinetobacter baumannii. Laboratory work identified its mechanism and it suppressed infection in a mouse wound model.",
    importance:
      "A. baumannii is a serious hospital pathogen with extensive drug resistance. Abaucin is a credible preclinical lead, but it has not yet been shown safe or effective in humans.",
    source: "https://www.nature.com/articles/s41589-023-01349-8",
    sourceLabel: "View Nature Chemical Biology paper",
  },
];

const biologyEmergingResults: Result[] = [
  {
    title: "Deep-Learning Patient Similarity from Tumor Genomics for Precision Oncology",
    field: "Precision oncology, clinicogenomics & cancer therapy",
    date: "December 10, 2026",
    isoDate: "2026-12-10",
    outcome: "Validated",
    status: "Peer-reviewed in Cell using retrospective real-world breast cancer and pan-cancer clinicogenomic cohorts; prospective clinical trial validation is pending.",
    score: 3,
    ai: "Dana-Farber and Harvard researchers developed a deep-learning framework embedding tumor genomic profiles to compute patient similarity neighborhoods linked to shared therapeutic outcomes.",
    summary: "Distills complex tumor genomics into patient-specific similarity clusters across breast cancer and pan-cancer cohorts, identifying known and previously unknown treatment-response associations even for patients lacking actionable biomarkers or with cancer of unknown primary.",
    importance: "3/5: strong peer-reviewed real-world clinicogenomic study in Cell expanding precision oncology beyond standard biomarkers. Kept under review until prospective clinical utility trials confirm improved patient outcomes.",
    source: "https://doi.org/10.1016/j.cell.2026.11.017",
    sourceLabel: "Read the Cell paper",
    addedDate: "December 11, 2026",
    addedIsoDate: "2026-12-11",
  },
  {
    title: "ORIDTP: De Novo Dual-Target Therapeutic Peptides for Metabolic Disease and Immuno-Oncology",
    field: "Therapeutic peptide design, metabolic disease & immuno-oncology",
    date: "November 25, 2026",
    isoDate: "2026-11-25",
    outcome: "Preclinical candidate",
    status: "Peer-reviewed preclinical study in Nature with in vitro and mouse-model validation (diet-induced obese/diabetic mice and humanized PD-1/CTLA-4 knock-in mice); no human clinical trial yet.",
    score: 3,
    ai: "Tencent’s AI for Life Sciences Lab and collaborators built ORIDTP—combining a latent diffusion transformer (PepDif), dual-target reinforcement learning (PepDRL) and GNN affinity prediction (PepDAF) with wet-lab active learning.",
    summary: "Designs high-potency dual-target therapeutic peptides from scratch, producing GLP-1R/GCGR dual agonists that improved weight loss and glycaemic control in obese mouse models and zero-shot PD-1/CTLA-4 co-inhibitors that reduced tumour volume in humanized mouse models.",
    importance: "3/5: strong peer-reviewed preclinical demonstration of AI-designed dual-target biologics across two major human disease areas. Kept under review until human clinical safety and efficacy data exist.",
    source: "https://doi.org/10.1038/s41586-026-11338-1",
    sourceLabel: "Read the Nature article",
    addedDate: "December 2, 2026",
    addedIsoDate: "2026-12-02",
  },
  {
    title: "REC-4881 Phase 2 Signal in Familial Adenomatous Polyposis",
    field: "Inherited cancer prevention, clinical development & phenotypic AI discovery",
    date: "November 2, 2026",
    isoDate: "2026-11-02",
    outcome: "Clinical signal",
    status: "Open-label sponsor-reported signal in 15 evaluable adults. On November 18 the sponsor reported FDA agreement on an element of the planned Phase 3 endpoint; this is neither a Phase 3 result nor drug approval.",
    score: 4,
    ai: "Recursion's AI foundation models analyzed unbiased phenotypic screens and identified MEK1/2 inhibition as a way to reverse cellular effects of APC loss, motivating development of REC-4881 for FAP.",
    summary:
      "After 12 weeks of REC-4881, 13 of 15 adults had lower total gastrointestinal polyp burden, with a 47% median reduction; 11 of 13 evaluable participants remained below baseline after 12 weeks off treatment. Reductions were reported in both upper and lower GI disease and in larger polyps.",
    importance:
      "4/5: moves an AI-enabled disease-mechanism hypothesis into encouraging patient evidence for a hereditary cancer syndrome with no approved drug therapy. The small single-arm interim dataset cannot establish efficacy, durability or a favorable risk-benefit profile.",
    source: "https://recursion.gcs-web.com/news-releases/news-release-details/new-phase-2-rec-4881-data-presented-cga-igc-show-deep-durable",
    secondarySource: "https://clinicaltrials.gov/study/NCT05552755",
    sourceLabel: "View the presented Phase 2 data and limitations",
    secondarySourceLabel: "View the registered TUPELO trial",
    tertiarySource: "https://ir.recursion.com/news-releases/news-release-details/recursion-announces-alignment-fda-registrational-phase-3-trial",
    tertiarySourceLabel: "Read the November 18 trial-design update",
    addedDate: "November 4, 2026",
    addedIsoDate: "2026-11-04",
  },
  {
    title: "First Human Antitumour Responses for AI-Designed ISM6331",
    field: "Mesothelioma, oncology & generative drug design",
    date: "October 25, 2026",
    isoDate: "2026-10-25",
    outcome: "Clinical signal",
    status: "Preliminary ongoing Phase 1 company-reported data presented at ESMO; small non-randomized dose cohorts, no peer-reviewed full report",
    score: 4,
    ai: "Insilico's Chemistry42 generative platform performed multiparameter molecular optimization of the oral pan-TEAD1–4 inhibitor that became ISM6331.",
    summary:
      "In heavily pretreated mesothelioma, four of 22 response-evaluable participants across 30–130 mg had partial responses, including two of five at 130 mg; three responses were ongoing at the August cutoff. No dose-limiting toxicities were reported among 36 enrolled participants through 130 mg.",
    importance:
      "4/5: provides the first reported human antitumour signal for a generatively designed TEAD inhibitor against a difficult target. The tiny dose cohorts and uncontrolled Phase 1 design make the response estimate highly uncertain and do not establish clinical benefit.",
    source: "https://insilico.com/news/pr8951ba20602e4375b723-insilico-medicine-reports-40-orr-at-130-mg-for-pan-tead-inhibitor-ism6331-designed-using-generative",
    secondarySource: "https://www.cancer.gov/research/participate/clinical-trials-search/v?id=NCI-2024-07922",
    sourceLabel: "View the ESMO results and cohort details",
    secondarySourceLabel: "View the active Phase 1/2 trial record",
    addedDate: "November 4, 2026",
    addedIsoDate: "2026-11-04",
  },
  {
    title: "Compact AI-Designed Signaling Domains Improve CAR T-Cell Function",
    field: "Cancer immunotherapy, synthetic biology & CAR-T engineering",
    date: "October 27, 2026",
    isoDate: "2026-10-27",
    outcome: "Improved",
    status: "Preclinical laboratory study in primary human T cells and cell models; no animal, independent or clinical validation",
    score: 4,
    ai: "Tool-using AI agents searched the literature and proposed intracellular-domain sequences over three experimental rounds. Generate Biomedicines scientists reviewed the designs and fed laboratory measurements back into later rounds.",
    summary:
      "Agent-guided design produced a 45-amino-acid CAR intracellular domain, under one third the length of a clinical reference, with higher surface expression, stronger antigen-driven signaling and more durable target-cell killing in laboratory assays.",
    importance:
      "4/5: the work uses a genuine design–build–test loop to discover a compact signaling architecture rather than merely predicting an endpoint. It is an early engineering result, not evidence that the construct is safe or effective in patients.",
    source: "https://generatebiomedicines.com/publications/refactored-intracellular-domains-enhance-car-expression-and-function/",
    secondarySource: "https://www.anthropic.com/research/early-progress-drug-development",
    sourceLabel: "View the experimental preprint",
    secondarySourceLabel: "View the collaboration overview",
    addedDate: "October 29, 2026",
    addedIsoDate: "2026-10-29",
  },
  {
    title: "Claude-Designed IgE Antibody Arms for Food-Allergy Drug Discovery",
    field: "Food allergy, therapeutic antibodies & protein design",
    date: "October 27, 2026",
    isoDate: "2026-10-27",
    outcome: "Designed",
    status: "Early preclinical in-vitro hits reported by the collaborating developer; complete two-arm antibody, cell safety, animal and clinical tests remain undone",
    score: 3,
    ai: "Claude turned the therapeutic goal into a staged design plan and generated roughly 35,000 sequences over 22 largely autonomous runs, using structure models and Divergence Labs tools to nominate candidates for wet-lab testing.",
    summary:
      "Laboratory screening found 20 disruptor-arm designs that measurably displaced receptor-bound IgE and three anchor arms that bound IgE. Three disruptor hits appeared to outperform omalizumab in the reported biophysical assay, but the two functions have not yet been combined in one molecule.",
    importance:
      "3/5: AI materially accelerated the search for components of a more complex food-allergy antibody mechanism and produced experimentally active hits. These are subcomponents, not a drug, and all evidence comes from the partner collaboration without independent replication.",
    source: "https://divergencelabs.com/publications/ige-preprint.pdf",
    secondarySource: "https://www.anthropic.com/research/early-progress-drug-development",
    sourceLabel: "View the technical report",
    secondarySourceLabel: "View the experimental summary and limitations",
    addedDate: "October 29, 2026",
    addedIsoDate: "2026-10-29",
  },
  {
    title: "Single-Cell Digital Twins Nominate Aspirin plus Lansoprazole for Preterm-Birth Prevention",
    field: "Maternal health, immunology & AI-guided drug repurposing",
    date: "October 21, 2026",
    isoDate: "2026-10-21",
    outcome: "Discovered",
    status: "Peer-reviewed preclinical evidence: retrospective human-data validation and an animal model; human efficacy trial has no results yet",
    score: 4,
    ai: "The SIMCO digital-twin system learned drug responses from roughly 250 million single immune cells and longitudinal data from 63 pregnancies, then simulated individualized effects of nine candidate regimens.",
    summary:
      "The model identified aspirin plus lansoprazole as a synergistic candidate predicted to delay the immune clock of labor far more than aspirin alone. The combination also delayed labor in an inflammatory pregnancy animal model, motivating a registered human trial.",
    importance:
      "4/5: AI connected single-cell immune mechanisms to a concrete repurposed-drug combination for a major cause of childhood mortality. This is not an established treatment: clinical safety and efficacy for preventing preterm birth remain unproven.",
    source: "https://www.science.org/doi/10.1126/sciadv.aed2741",
    secondarySource: "https://clinicaltrials.gov/study/NCT07337655",
    sourceLabel: "View peer-reviewed Science Advances study",
    secondarySourceLabel: "View registered human trial",
    addedDate: "October 22, 2026",
    addedIsoDate: "2026-10-22",
  },
  {
    title: "Closed-Loop AI Discovery of Human-Protein Aptamer Binders",
    field: "Human molecular diagnostics, aptamer discovery & coagulation biology",
    date: "October 17, 2026",
    isoDate: "2026-10-17",
    outcome: "Validated in vitro",
    status: "Preclinical laboratory validation in bead-binding assays; new preprint, no clinical testing or matched non-agent control",
    score: 3,
    ai: "Google AI Co-Scientist generated the first candidate library; Gemini Pro and Flash agents independently analyzed sequencing data, diagnosed assay failures and designed later rounds with computational tools",
    summary:
      "Across three design-test-improve cycles and about 4,400 constructs, the agent pipeline raised new-candidate hit rates to 42.1% for human α-thrombin and 33.5% for human myoglobin. Eight thrombin candidates were confirmed by single-clone titration; engineered literature-motif descendants reached apparent affinities of 24.6–133 nM, while strictly de novo scaffolds bound in the low-micromolar range.",
    importance:
      "This is a concrete closed-loop demonstration in which AI agents used fresh wet-lab data to discover binders, detect cross-reactivity and restore specificity. The targets are human proteins relevant to coagulation and biomarker work, but the evidence is in vitro and does not show diagnostic or therapeutic benefit in people.",
    source: "https://arxiv.org/abs/2610.24806",
    sourceLabel: "View preprint, assays and AI-system disclosure",
    addedDate: "October 20, 2026",
    addedIsoDate: "2026-10-20",
  },
  {
    "title": "X-Design Vega: Functional Antibodies for XA-1 and XA-4",
    "field": "Human drug discovery & therapeutic antibody design",
    "outcome": "Designed",
    "score": 3,
    "status": "Preclinical company experimental report: binding and functional cell assays; undisclosed program targets, no independent or clinical validation",
    "ai": "Xaira's X-Design Vega generated new VHH sequences, including a 60,000-design library spanning candidate epitopes and conformations for the difficult XA-4 GPCR",
    "summary": "Xaira reports an oncology-program XA-1 lead and functional XA-4 antagonists after conventional screening and immunization failed for XA-4. Its best XA-4 candidate exceeded 96% inhibition in a β-arrestin assay at an IC50 of 183 nM and bound human target-expressing cells.",
    "importance": "AI designed experimentally active molecules for a challenging human therapeutic target, beyond predicting binding alone. Evidence is limited to developer-reported laboratory assays with partly undisclosed targets; therapeutic safety and efficacy remain unproven.",
    "source": "https://www.xaira.com/news/de-novo-design-of-progressable-antibodies-to-therapeutic-targets",
    "sourceLabel": "Read the experimental report and assay figures",
    "date": "October 2, 2026",
    "isoDate": "2026-10-02",
    "addedDate": "October 5, 2026",
    "addedIsoDate": "2026-10-05"
  },
  {
    title: "Virtual Biotech Drug-Target Signal and B7-H3 Lung-Cancer Strategy",
    field: "Human drug discovery, oncology & clinical translation",
    date: "September 17, 2026",
    isoDate: "2026-09-17",
    outcome: "Discovered",
    status: "Peer-reviewed retrospective evidence and hypothesis generation; direct prospective or experimental validation of the AI workflow remains pending",
    score: 4,
    ai: "A human-guided organization of more than 37,000 specialized AI agents annotated 55,984 clinical trials, integrated single-cell and clinical evidence, and proposed therapeutic strategies",
    summary:
      "The agents found that drugs aimed at cell-type-specific genes were 48% more likely to reach market and had 32% fewer adverse events, then integrated genetic, single-cell, spatial and clinicogenomic evidence to propose a B7-H3 antibody–drug conjugate strategy for lung cancer.",
    importance:
      "The result shows agentic AI producing a new, testable target-selection signal across human trials and a concrete oncology strategy. A pharmaceutical company later converged independently on the same B7-H3 modality, but the paper itself is retrospective and does not establish that the AI-designed strategy treats patients.",
    source: "https://www.science.org/doi/10.1126/science.aeg6779",
    sourceLabel: "View peer-reviewed Science paper",
    secondarySource: "https://pubmed.ncbi.nlm.nih.gov/42752167/",
    secondarySourceLabel: "View PubMed abstract and evidence scope",
    tertiarySource: "https://virtualbiotech.ai/",
    tertiarySourceLabel: "View framework, analyses and open-source project",
    addedDate: "September 20, 2026",
    addedIsoDate: "2026-09-20",
  },
  {
    title: "Brain-Penetrant LILRB4 Inhibitor for Alzheimer’s Models",
    field: "Alzheimer’s disease & AI-guided drug discovery",
    date: "September 10, 2026",
    isoDate: "2026-09-10",
    outcome: "Preclinical candidate",
    status: "Peer-reviewed preclinical study; human microglia and mouse-model validation; no human trial",
    score: 4,
    ai: "Retrieval-based AI screening of approximately 500 million compounds for inhibitors of the LILRB4–ApoE interaction",
    summary:
      "AI-guided screening identified chemically distinct nanomolar LILRB4 binders. Compound 4 restored amyloid-β uptake and reduced inflammatory signalling in human iPSC-derived microglia, then showed oral brain penetration, lower amyloid and inflammation, and improved Y-maze performance in 5xFAD mice.",
    importance:
      "The study links ultra-large AI screening to orthogonal binding assays, a defined receptor pocket, human-cell experiments and in-vivo validation. It remains an early preclinical candidate: safety, dosing and efficacy in people are unknown, so it is not an Alzheimer’s treatment.",
    source: "https://doi.org/10.1016/j.bioorg.2026.110508",
    sourceLabel: "View peer-reviewed Bioorganic Chemistry paper",
    secondarySource: "https://pubmed.ncbi.nlm.nih.gov/42731186/",
    secondarySourceLabel: "View PubMed record and evidence scope",
    addedDate: "October 14, 2026",
    addedIsoDate: "2026-10-14",
  },
  {
    title: "AI-Designed Bacteriophage Genomes",
    field: "Antimicrobial resistance & synthetic biology",
    date: "August 6, 2026",
    isoDate: "2026-08-06",
    outcome: "Designed",
    status: "Peer-reviewed laboratory validation; no animal or human evidence",
    score: 4,
    ai: "Evo 1 and Evo 2 genome language models",
    summary:
      "The models generated complete bacteriophage genomes, 285 designs were synthesized, and 16 produced viable phages. Several outperformed the natural template, while a cocktail overcame phage resistance in three E. coli strains.",
    importance:
      "This is the first experimentally validated generative design of viable whole viral genomes and could eventually support therapies for antibiotic-resistant infections. It remains an early laboratory proof of concept and also raises substantial biosecurity questions.",
    source: "https://www.science.org/doi/10.1126/science.aec2657",
    sourceLabel: "View Science paper",
    secondarySource:
      "https://news.stanford.edu/stories/2026/08/evo-2-ai-tool-e-coli-killer-bacteriophages",
    secondarySourceLabel: "View Stanford explanation",
  },
  {
    title: "AI Prioritizes Shared Targets for Aging and 12 Age-Related Diseases",
    field: "Human aging, multi-omics & target discovery",
    date: "June 12, 2026",
    isoDate: "2026-06-12",
    outcome: "Discovered",
    status: "Peer-reviewed computational study; experimental validation still needed",
    score: 3,
    ai: "AI multi-omic target discovery + Mendelian randomization and colocalization",
    summary:
      "An AI-guided framework identified 29 high-confidence and 16 previously unrecognized targets shared across aging and neurological, inflammatory, metabolic and fibrotic diseases. Genetic analyses supported several candidates, including IL6R and NOS2.",
    importance:
      "The result connects aging biology to repurposable drug targets and adds causal-genetic checks, but it generates hypotheses rather than demonstrating that modulating the new targets improves human healthspan.",
    source: "https://pubmed.ncbi.nlm.nih.gov/42295090/",
    sourceLabel: "View Aging and Disease paper",
  },
  {
    title: "Rentosertib for Idiopathic Pulmonary Fibrosis",
    field: "Age-related lung disease & clinical trials",
    date: "June 3, 2025",
    isoDate: "2025-06-03",
    outcome: "Clinical signal",
    status: "Randomized phase 2a; exploratory proteomic follow-up; efficacy and geroprotection not established",
    score: 4,
    ai: "PandaOmics target discovery + Chemistry42 generative drug design",
    summary:
      "AI identified TNIK as a target and generated rentosertib. In a 12-week double-blind trial, the highest-dose group showed a mean forced-vital-capacity change of +98.4 ml versus −20.3 ml with placebo, while overall safety was broadly comparable.",
    importance:
      "A substantial clinical test of AI-led drug discovery, but the 71-person safety-focused trial cannot establish efficacy. A September 7, 2026 follow-up reports lower predicted age across six proteomic clocks. The clocks cannot separate disease improvement from aging effects: this is not evidence of rejuvenation or longer life and does not warrant a separate established longevity result.",
    source: "https://www.nature.com/articles/s41591-025-03743-2",
    sourceLabel: "View Nature Medicine trial",
    secondarySource: "https://www.nature.com/articles/s41587-026-03286-y",
    secondarySourceLabel: "View exploratory proteomic-clock follow-up",
  },
  {
    title: "Deep-Learning Discovery of New Senolytics",
    field: "Longevity & cellular senescence",
    date: "May 4, 2023",
    isoDate: "2023-05-04",
    outcome: "Discovered",
    status: "Peer-reviewed preclinical study; cells and one aged-mouse experiment",
    score: 3,
    ai: "Graph neural networks screening more than 800,000 molecules",
    summary:
      "AI screening identified three drug-like compounds that selectively killed senescent cells across multiple laboratory models. One candidate reduced senescent-cell burden and associated gene expression in the kidneys of aged mice.",
    importance:
      "Senescent cells are implicated in many diseases of aging. The experimental result is real, but translation to safe rejuvenation or longer healthy life in humans remains unproven.",
    source: "https://www.nature.com/articles/s43587-023-00415-z",
    sourceLabel: "View Nature Aging paper",
  },
];

const researchAreas = [
  {
    key: "physics",
    label: "Physics",
    shortLabel: "Physics",
    established: physicsEstablishedResults,
    emerging: physicsEmergingResults,
  },
  {
    key: "biology",
    label: "Human biology",
    shortLabel: "Biology",
    established: biologyEstablishedResults,
    emerging: biologyEmergingResults,
  },
] as const;

function monthRange(start: string, end: string) {
  const [startYear, startMonth] = start.split("-").map(Number);
  const [endYear, endMonth] = end.split("-").map(Number);
  const periods: { key: string; label: string }[] = [];

  for (
    let cursor = new Date(Date.UTC(startYear, startMonth - 1, 1));
    cursor <= new Date(Date.UTC(endYear, endMonth - 1, 1));
    cursor = new Date(Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth() + 1, 1))
  ) {
    const year = cursor.getUTCFullYear();
    const month = String(cursor.getUTCMonth() + 1).padStart(2, "0");
    const monthLabel = cursor.toLocaleString("en", { month: "short", timeZone: "UTC" });
    periods.push({
      key: `${year}-${month}`,
      label: cursor.getUTCMonth() === 0 ? `${monthLabel} ’${String(year).slice(-2)}` : monthLabel,
    });
  }

  return periods;
}

const trendPeriods = [
  { key: "before-2026", label: "Before ’26" },
  ...monthRange("2026-01", latestReviewIsoDate.slice(0, 7)),
];

function isPublishedBy(isoDate: string, period: string) {
  if (period === "before-2026") return isoDate < "2026-01-01";
  return isoDate.slice(0, 7) <= period;
}

function isPublishedIn(isoDate: string, period: string) {
  if (period === "before-2026") return isoDate < "2026-01-01";
  return isoDate.slice(0, 7) === period;
}

type AiFamily =
  | "OpenAI / GPT"
  | "Anthropic / Claude"
  | "DeepMind / Gemini"
  | "Domain AI";

const aiFamilyOrder: AiFamily[] = [
  "OpenAI / GPT",
  "Anthropic / Claude",
  "DeepMind / Gemini",
  "Domain AI",
];

function getAiFamilies(ai: string): AiFamily[] {
  const lower = ai.toLowerCase();
  const families: AiFamily[] = [];
  if (
    lower.includes("gpt") ||
    lower.includes("chatgpt") ||
    lower.includes("openai") ||
    lower.includes("codex") ||
    lower.includes("astra")
  ) {
    families.push("OpenAI / GPT");
  }
  if (lower.includes("claude") || lower.includes("anthropic")) {
    families.push("Anthropic / Claude");
  }
  if (
    lower.includes("gemini") ||
    lower.includes("deepmind") ||
    lower.includes("alphafold") ||
    lower.includes("alphaproteo") ||
    lower.includes("gnome") ||
    lower.includes("alphaevolve")
  ) {
    families.push("DeepMind / Gemini");
  }
  return families.length > 0 ? families : ["Domain AI"];
}

function getVerificationStage(
  item: Result,
  areaKey: "physics" | "biology",
  emerging: boolean,
): string {
  const s = item.status.toLowerCase();
  if (areaKey === "physics") {
    if (
      s.includes("lean") ||
      s.includes("formal") ||
      s.includes("certificate") ||
      s.includes("exact-arithmetic")
    ) {
      return "Formal / machine-checked";
    }
    if (
      !emerging ||
      s.includes("peer-reviewed") ||
      s.includes("nature") ||
      s.includes("science") ||
      s.includes("accepted") ||
      s.includes("journal")
    ) {
      return "Peer-reviewed / validated";
    }
    return "Preprint under review";
  }

  if (
    (s.includes("phase") || s.includes("clinical") || s.includes("human")) &&
    !s.includes("no human") &&
    !s.includes("no clinical")
  ) {
    return "Clinical / human data";
  }
  if (
    !emerging ||
    s.includes("peer-reviewed") ||
    s.includes("nature") ||
    s.includes("science") ||
    s.includes("cell")
  ) {
    return "Peer-reviewed / validated";
  }
  return "Preclinical / in vitro";
}

function buildTrendSeries(mode: "cumulative" | "monthly", scope: "all" | "established") {
  const matcher = mode === "cumulative" ? isPublishedBy : isPublishedIn;
  return trendPeriods.map((period) => ({
    ...period,
    values: researchAreas.map((area) => {
      const pool =
        scope === "established"
          ? area.established
          : [...area.established, ...area.emerging];
      return {
        key: area.key,
        label: area.label,
        value: pool.filter((item) => matcher(item.isoDate, period.key)).length,
      };
    }),
  }));
}

const totalResults = researchAreas.reduce(
  (sum, area) => sum + area.established.length + area.emerging.length,
  0,
);
const totalEstablished = researchAreas.reduce(
  (sum, area) => sum + area.established.length,
  0,
);
const totalUnderReview = totalResults - totalEstablished;

function Score({ value }: { value: number }) {
  return (
    <div className="score" aria-label={`Importance ${value} out of 5`}>
      <span className="score-number">{value}</span>
      <span className="score-scale">/ 5</span>
      <span className="score-dots" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((dot) => (
          <i className={dot <= value ? "active" : ""} key={dot} />
        ))}
      </span>
    </div>
  );
}

function resultId(title: string) {
  return `result-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;
}

function ResultCard({
  item,
  emerging = false,
  showCategory = false,
  highlighted = false,
}: {
  item: Result;
  emerging?: boolean;
  showCategory?: boolean;
  highlighted?: boolean;
}) {
  const isNew = item.addedIsoDate === latestReviewIsoDate;
  const outcomeClass =
    item.outcome === "Mixed claims"
      ? "mixed"
      : item.outcome === "Proved" || item.outcome === "Disproved"
        ? item.outcome.toLowerCase()
        : "scientific";

  return (
    <article
      className={`result-card${emerging ? " emerging-card" : ""}${isNew ? " new-review-card" : ""}${highlighted ? " highlight-flash" : ""}`}
      id={resultId(item.title)}
    >
      <div className="card-topline">
        <span className={`outcome ${outcomeClass}`}>{item.outcome}</span>
        <span>{item.field}</span>
        <time dateTime={item.isoDate}>{item.date}</time>
      </div>

      <div className="card-grid">
        <div className="card-main">
          {isNew && (
            <span className="new-review-badge">
              New in the {item.addedDate} review
            </span>
          )}
          {showCategory && (
            <span className={`verification-category${emerging ? " review" : ""}`}>
              {emerging ? "New & under review" : "Established result"}
            </span>
          )}
          <h3>{item.title}</h3>
          <p className="summary">{item.summary}</p>
          <dl className="facts">
            <div>
              <dt>AI system</dt>
              <dd>{item.ai}</dd>
            </div>
            <div>
              <dt>Verification</dt>
              <dd>{item.status}</dd>
            </div>
          </dl>
        </div>

        <aside className="importance">
          <p className="importance-label">Importance</p>
          <Score value={item.score} />
          <p>{item.importance}</p>
          <div className="source-links">
            <a href={item.source} target="_blank" rel="noreferrer">
              {item.sourceLabel ?? "View original source"}{" "}
              <span aria-hidden="true">↗</span>
            </a>
            {item.secondarySource && (
              <a href={item.secondarySource} target="_blank" rel="noreferrer">
                {item.secondarySourceLabel ?? "View additional source"}{" "}
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {item.tertiarySource && (
              <a href={item.tertiarySource} target="_blank" rel="noreferrer">
                {item.tertiarySourceLabel ?? "View further source"}{" "}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
}

function LatestReviewPanel({
  items,
  onSelect,
}: {
  items: Result[];
  onSelect?: (item: Result) => void;
}) {
  if (items.length === 0) return null;

  return (
    <aside className="latest-review-panel" aria-label="New results in the latest review">
      <div>
        <p className="section-kicker">New in the latest review</p>
        <h2>
          {items.length} {items.length === 1 ? "result" : "results"} added
        </h2>
        <p>
          Added on {latestReviewDate}; ordered below by their original
          publication date.
        </p>
      </div>
      <nav className="latest-review-links" aria-label="Jump to newly added results">
        {items.map((item) => (
          <a
            href={`#${resultId(item.title)}`}
            key={item.title}
            onClick={(event) => {
              event.preventDefault();
              onSelect?.(item);
              window.setTimeout(() => {
                document
                  .getElementById(resultId(item.title))
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }, 50);
            }}
          >
            <span>{item.title}</span>
            <time dateTime={item.isoDate}>{item.date}</time>
          </a>
        ))}
      </nav>
    </aside>
  );
}

function MomentumChart() {
  const [mode, setMode] = useState<"cumulative" | "monthly">("cumulative");
  const [scope, setScope] = useState<"all" | "established">("all");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const width = 820;
  const height = 330;
  const margin = { top: 24, right: 24, bottom: 54, left: 56 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  const activeTrend = buildTrendSeries(mode, scope);
  const maxValue = Math.max(
    1,
    ...activeTrend.flatMap((period) =>
      period.values.map((series) => series.value),
    ),
  );
  const niceSteps = [2, 5, 10, 20, 25, 50, 100];
  const targetStep = maxValue / 5;
  const tickStep =
    niceSteps.find((step) => step >= targetStep) ??
    Math.ceil(targetStep / 50) * 50;
  const yMax = Math.max(tickStep, Math.ceil(maxValue / tickStep) * tickStep);
  const ticks = Array.from(
    { length: Math.round(yMax / tickStep) + 1 },
    (_, index) => index * tickStep,
  );
  const x = (index: number) =>
    margin.left +
    (activeTrend.length > 1
      ? (index / (activeTrend.length - 1)) * plotWidth
      : plotWidth / 2);
  const y = (value: number) =>
    margin.top + plotHeight - (value / yMax) * plotHeight;
  const labelStep = trendPeriods.length > 16 ? 3 : trendPeriods.length > 11 ? 2 : 1;
  const activePeriod = activeTrend[hoveredIndex ?? activeTrend.length - 1];
  const stripWidth = plotWidth / Math.max(1, activeTrend.length - 1);

  return (
    <figure className="trend-card trend-card-primary" aria-labelledby="momentum-title">
      <div className="trend-card-head">
        <div>
          <p className="chart-label">
            {mode === "cumulative" ? "Cumulative record" : "Monthly publication pace"}
          </p>
          <h3 id="momentum-title">
            {mode === "cumulative" ? "Published results over time" : "New results per month"}
          </h3>
        </div>
        <div className="chart-controls-wrap">
          <div className="chart-segmented" role="group" aria-label="Chart view mode">
            <button
              className={mode === "cumulative" ? "active" : ""}
              onClick={() => setMode("cumulative")}
              type="button"
            >
              Cumulative
            </button>
            <button
              className={mode === "monthly" ? "active" : ""}
              onClick={() => setMode("monthly")}
              type="button"
            >
              Monthly
            </button>
          </div>
          <div className="chart-segmented" role="group" aria-label="Evidence scope">
            <button
              className={scope === "all" ? "active" : ""}
              onClick={() => setScope("all")}
              type="button"
            >
              All ({totalResults})
            </button>
            <button
              className={scope === "established" ? "active" : ""}
              onClick={() => setScope("established")}
              type="button"
            >
              Established ({totalEstablished})
            </button>
          </div>
        </div>
      </div>

      <div className="chart-subbar">
        <div className="chart-legend" aria-label="Chart legend">
          {researchAreas.map((area) => (
            <span className={`legend-${area.key}`} key={area.key}>
              <i aria-hidden="true" />
              {area.shortLabel}
            </span>
          ))}
        </div>
        {activePeriod && (
          <div className="chart-readout" aria-live="polite">
            <strong>{activePeriod.label}</strong>
            {activePeriod.values.map((entry) => (
              <span key={entry.key}>
                {entry.key === "physics" ? "Physics" : "Biology"} {entry.value}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="chart-wrap">
        <svg
          className="momentum-chart"
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-labelledby="momentum-svg-title momentum-svg-desc"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <title id="momentum-svg-title">
            {mode === "cumulative"
              ? "Cumulative published results by research area"
              : "Monthly published results by research area"}
          </title>
          <desc id="momentum-svg-desc">
            The chart counts tracked results by their original publication date.
            In {activePeriod?.label ?? "the latest period"},{" "}
            {(activePeriod?.values ?? [])
              .map((item) => `${item.label} has ${item.value}`)
              .join(", ")}{" "}
            tracked results.
          </desc>

          {ticks.map((tick) => (
            <g key={tick}>
              <line
                className="chart-gridline"
                x1={margin.left}
                x2={width - margin.right}
                y1={y(tick)}
                y2={y(tick)}
              />
              <text className="chart-axis-label" x={margin.left - 15} y={y(tick) + 4} textAnchor="end">
                {tick}
              </text>
            </g>
          ))}

          {hoveredIndex !== null && (
            <line
              className="chart-crosshair"
              x1={x(hoveredIndex)}
              x2={x(hoveredIndex)}
              y1={margin.top}
              y2={margin.top + plotHeight}
            />
          )}

          {trendPeriods.map((period, index) =>
            index === 0 ||
            index === trendPeriods.length - 1 ||
            index % labelStep === 0 ? (
              <text
                className="chart-axis-label chart-x-label"
                key={period.key}
                x={x(index)}
                y={height - 18}
                textAnchor={index === 0 ? "start" : index === trendPeriods.length - 1 ? "end" : "middle"}
              >
                {period.label}
              </text>
            ) : null,
          )}

          {mode === "cumulative"
            ? researchAreas.map((area) => {
                const points = activeTrend.map((period, index) => ({
                  x: x(index),
                  y: y(period.values.find((value) => value.key === area.key)?.value ?? 0),
                  period,
                  index,
                }));

                return (
                  <g className={`series-${area.key}`} key={area.key}>
                    <polyline
                      className="chart-line"
                      points={points.map((point) => `${point.x},${point.y}`).join(" ")}
                    />
                    {points.map((point) => {
                      const value = point.period.values.find((entry) => entry.key === area.key)?.value ?? 0;
                      const isActive = hoveredIndex === point.index;
                      return (
                        <circle
                          className={`chart-point${isActive ? " active" : ""}`}
                          cx={point.x}
                          cy={point.y}
                          key={point.period.key}
                          r={isActive ? 5.5 : 4}
                        >
                          <title>{`${area.label}: ${value} ${value === 1 ? "result" : "results"} by ${point.period.label}`}</title>
                        </circle>
                      );
                    })}
                  </g>
                );
              })
            : researchAreas.map((area, areaIdx) => {
                const offset = areaIdx === 0 ? -7 : 7;
                return (
                  <g className={`series-${area.key}`} key={area.key}>
                    {activeTrend.map((period, index) => {
                      const value = period.values.find((entry) => entry.key === area.key)?.value ?? 0;
                      const barHeight = (value / yMax) * plotHeight;
                      return (
                        <rect
                          className="chart-bar"
                          height={Math.max(0, barHeight)}
                          key={period.key}
                          rx="2"
                          width="12"
                          x={x(index) + offset - 6}
                          y={y(value)}
                        >
                          <title>{`${area.label}: ${value} ${value === 1 ? "result" : "results"} in ${period.label}`}</title>
                        </rect>
                      );
                    })}
                  </g>
                );
              })}

          {activeTrend.map((period, index) => (
            <rect
              className="chart-hover-strip"
              height={plotHeight}
              key={period.key}
              onFocus={() => setHoveredIndex(index)}
              onMouseEnter={() => setHoveredIndex(index)}
              width={stripWidth}
              x={Math.max(margin.left, x(index) - stripWidth / 2)}
              y={margin.top}
            />
          ))}
        </svg>
      </div>
      <figcaption>
        Hover a period to inspect exact counts. Based on each entry&apos;s original publication date—not the date it was added to this tracker.
      </figcaption>
    </figure>
  );
}

function EvidenceChart() {
  return (
    <figure className="trend-card evidence-card" aria-labelledby="evidence-title">
      <div className="trend-card-head">
        <div>
          <p className="chart-label">Current evidence</p>
          <h3 id="evidence-title">Established vs under review</h3>
        </div>
      </div>

      <div className="evidence-bars">
        {researchAreas.map((area) => {
          const total = area.established.length + area.emerging.length;
          const establishedShare = (area.established.length / total) * 100;
          const emergingShare = 100 - establishedShare;

          const stageOrder =
            area.key === "physics"
              ? ["Formal / machine-checked", "Peer-reviewed / validated", "Preprint under review"]
              : ["Clinical / human data", "Peer-reviewed / validated", "Preclinical / in vitro"];

          const stageCounts = new Map<string, number>();
          for (const stage of stageOrder) stageCounts.set(stage, 0);
          for (const item of area.established) {
            const st = getVerificationStage(item, area.key, false);
            stageCounts.set(st, (stageCounts.get(st) ?? 0) + 1);
          }
          for (const item of area.emerging) {
            const st = getVerificationStage(item, area.key, true);
            stageCounts.set(st, (stageCounts.get(st) ?? 0) + 1);
          }

          return (
            <div className="evidence-row" key={area.key}>
              <div className="evidence-row-head">
                <strong>{area.label}</strong>
                <span>{total} results</span>
              </div>
              <div
                className="evidence-bar"
                role="img"
                aria-label={`${area.label}: ${area.established.length} established and ${area.emerging.length} under review`}
              >
                <span
                  className="evidence-established"
                  style={{ width: `${establishedShare}%` }}
                />
                <span
                  className="evidence-review"
                  style={{ width: `${emergingShare}%` }}
                />
              </div>
              <div className="evidence-values">
                <span><i className="established-swatch" />{area.established.length} established</span>
                <span><i className="review-swatch" />{area.emerging.length} under review</span>
              </div>
              <div className="verification-breakdown" aria-label={`${area.label} verification breakdown`}>
                {stageOrder.map((stage) => (
                  <span key={stage}>
                    <strong>{stageCounts.get(stage) ?? 0}</strong> {stage}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <figcaption>
        Status reflects the strongest verification evidence available at the latest review.
      </figcaption>
    </figure>
  );
}

function FrontierInsights() {
  const physicsAll = [...physicsEstablishedResults, ...physicsEmergingResults];
  const biologyAll = [...biologyEstablishedResults, ...biologyEmergingResults];

  const familyStats = aiFamilyOrder.map((family) => {
    const physicsCount = physicsAll.filter((item) =>
      getAiFamilies(item.ai).includes(family),
    ).length;
    const biologyCount = biologyAll.filter((item) =>
      getAiFamilies(item.ai).includes(family),
    ).length;
    return {
      family,
      physicsCount,
      physicsPct: Math.round((physicsCount / physicsAll.length) * 100),
      biologyCount,
      biologyPct: Math.round((biologyCount / biologyAll.length) * 100),
    };
  });

  const scoreLevels = [5, 4, 3] as const;
  const maxScoreCount = Math.max(
    1,
    ...scoreLevels.flatMap((s) => [
      physicsAll.filter((item) => item.score === s).length,
      biologyAll.filter((item) => item.score === s).length,
    ]),
  );

  return (
    <div className="insights-grid">
      <figure className="trend-card" aria-labelledby="ai-systems-title">
        <div className="trend-card-head">
          <div>
            <p className="chart-label">Attribution split</p>
            <h3 id="ai-systems-title">AI systems by frontier</h3>
          </div>
          <div className="chart-legend" aria-label="Area colors">
            <span className="legend-physics"><i aria-hidden="true" />Physics ({physicsAll.length})</span>
            <span className="legend-biology"><i aria-hidden="true" />Biology ({biologyAll.length})</span>
          </div>
        </div>

        <div className="family-bars">
          {familyStats.map((row) => (
            <div className="family-row" key={row.family}>
              <div className="family-row-head">
                <strong>{row.family}</strong>
                <span>
                  {row.physicsCount} physics ({row.physicsPct}%) · {row.biologyCount} biology ({row.biologyPct}%)
                </span>
              </div>
              <div className="family-track-pair">
                <div className="family-track" title={`Physics: ${row.physicsCount} of ${physicsAll.length} (${row.physicsPct}%)`}>
                  <span className="family-fill-physics" style={{ width: `${row.physicsPct}%` }} />
                </div>
                <div className="family-track" title={`Human Biology: ${row.biologyCount} of ${biologyAll.length} (${row.biologyPct}%)`}>
                  <span className="family-fill-biology" style={{ width: `${row.biologyPct}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <figcaption>
          Entries naming multiple model families are counted in each matching row. Physics relies heavily on frontier reasoning models; biology relies largely on specialized domain models.
        </figcaption>
      </figure>

      <figure className="trend-card" aria-labelledby="score-profile-title">
        <div className="trend-card-head">
          <div>
            <p className="chart-label">Significance profile</p>
            <h3 id="score-profile-title">Impact scores (3–5 / 5)</h3>
          </div>
          <div className="chart-legend">
            <span><i className="established-swatch" />Established</span>
            <span><i className="review-swatch" />Under review</span>
          </div>
        </div>

        <div className="score-matrix">
          {scoreLevels.map((scoreValue) => {
            const physEst = physicsEstablishedResults.filter((i) => i.score === scoreValue).length;
            const physRev = physicsEmergingResults.filter((i) => i.score === scoreValue).length;
            const bioEst = biologyEstablishedResults.filter((i) => i.score === scoreValue).length;
            const bioRev = biologyEmergingResults.filter((i) => i.score === scoreValue).length;

            return (
              <div className="score-row" key={scoreValue}>
                <div className="score-row-label">
                  <strong>{scoreValue} / 5</strong>
                  <span>
                    {scoreValue === 5
                      ? "Historic major advance"
                      : scoreValue === 4
                        ? "Major field advance"
                        : "Important specialist advance"}
                  </span>
                </div>
                <div className="score-area-bars">
                  <div className="score-area-line">
                    <span className="score-area-tag">Physics</span>
                    <div className="score-bar-track">
                      <span
                        className="evidence-established"
                        style={{ width: `${(physEst / maxScoreCount) * 100}%` }}
                      />
                      <span
                        className="evidence-review"
                        style={{ width: `${(physRev / maxScoreCount) * 100}%` }}
                      />
                    </div>
                    <span className="score-area-count">{physEst + physRev}</span>
                  </div>
                  <div className="score-area-line">
                    <span className="score-area-tag">Biology</span>
                    <div className="score-bar-track">
                      <span
                        className="evidence-established"
                        style={{ width: `${(bioEst / maxScoreCount) * 100}%` }}
                      />
                      <span
                        className="evidence-review"
                        style={{ width: `${(bioRev / maxScoreCount) * 100}%` }}
                      />
                    </div>
                    <span className="score-area-count">{bioEst + bioRev}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <figcaption>
          No Biology advance yet clears the 5/5 bar due to clinical timelines; Physics includes 9 score-5 theoretical results.
        </figcaption>
      </figure>
    </div>
  );
}

function ResearchTrends() {
  return (
    <section className="trends-section" aria-labelledby="trends-heading">
      <div className="trends-heading">
        <div>
          <p className="section-kicker">Research momentum</p>
          <h2 id="trends-heading">The frontier, in motion.</h2>
          <p>
            A publication-date view of how the record is growing, paired with
            verification strength, AI attribution and impact across Physics and Human Biology.
          </p>
        </div>
        <div className="trend-totals" aria-label="Tracker totals">
          <div><strong>{totalResults}</strong><span>results tracked</span></div>
          <div><strong>{totalEstablished}</strong><span>established</span></div>
          <div><strong>{totalUnderReview}</strong><span>under review</span></div>
        </div>
      </div>
      <div className="trend-grid">
        <MomentumChart />
        <EvidenceChart />
      </div>
      <FrontierInsights />
    </section>
  );
}

type Area = "home" | "physics" | "human-biology";

type ReviewLogEntry = {
  date: string;
  isoDate: string;
  summary: string;
};

const recentReviewLog: ReviewLogEntry[] = [
  {
    date: "December 11, 2026",
    isoDate: "2026-12-11",
    summary:
      "Rebranded to AI Science Frontiers, upgraded chart contrast (blue vs. rose), and added 5 verified Physics & Human Biology results (Lieb–Oxford constant, kagome superconductors YRu₃B₂/LuRu₃B₂, six-player quantum XOR games, Science RFdiffusion3 enzymes, and Cell precision oncology).",
  },
  {
    date: "December 2, 2026",
    isoDate: "2026-12-02",
    summary:
      "Added Lean-verified quantum simulation algorithms (Google DeepMind / Google Quantum AI) in Physics and Nature peer-reviewed ORIDTP dual-target therapeutic peptides in Human Biology.",
  },
  {
    date: "November 22, 2026",
    isoDate: "2026-11-22",
    summary:
      "Added Critical Free-Energy Law for Disordered Hierarchical Pinning under review in Physics.",
  },
  {
    date: "November 20, 2026",
    isoDate: "2026-11-20",
    summary:
      "Added Spontaneous X-Ray Constraint on Gaussian Classical–Quantum Gravity under review in Physics.",
  },
];

type RecentAddition = {
  item: Result;
  areaKey: Exclude<Area, "home">;
  areaLabel: string;
  emerging: boolean;
};

const recentAdditions: RecentAddition[] = researchAreas
  .flatMap((area) => {
    const areaKey: Exclude<Area, "home"> =
      area.key === "biology" ? "human-biology" : "physics";
    return [
      ...area.established.map((item) => ({
        item,
        areaKey,
        areaLabel: area.label,
        emerging: false,
      })),
      ...area.emerging.map((item) => ({
        item,
        areaKey,
        areaLabel: area.label,
        emerging: true,
      })),
    ];
  })
  .filter((entry) => Boolean(entry.item.addedIsoDate))
  .sort((a, b) => {
    const byAdded = (b.item.addedIsoDate ?? "").localeCompare(
      a.item.addedIsoDate ?? "",
    );
    if (byAdded !== 0) return byAdded;
    return b.item.isoDate.localeCompare(a.item.isoDate);
  })
  .slice(0, 6);

function findAreaForResultId(id: string): Exclude<Area, "home"> | null {
  if (
    physicsEstablishedResults.some((item) => resultId(item.title) === id) ||
    physicsEmergingResults.some((item) => resultId(item.title) === id)
  ) {
    return "physics";
  }
  if (
    biologyEstablishedResults.some((item) => resultId(item.title) === id) ||
    biologyEmergingResults.some((item) => resultId(item.title) === id)
  ) {
    return "human-biology";
  }
  return null;
}

function RecentUpdatesSection({
  onOpenResult,
}: {
  onOpenResult: (area: Exclude<Area, "home">, title: string) => void;
}) {
  return (
    <section
      className="recent-updates-section"
      aria-labelledby="recent-updates-heading"
    >
      <div className="recent-updates-inner">
        <div className="recent-updates-log">
          <p className="section-kicker">Recent updates</p>
          <h2 id="recent-updates-heading">Latest review activity</h2>
          <p className="recent-updates-meta">
            Latest review: <strong>{latestReviewDate}</strong>
          </p>
          <ol className="review-log-list">
            {recentReviewLog.map((entry) => (
              <li key={entry.isoDate}>
                <time dateTime={entry.isoDate}>{entry.date}</time>
                <p>{entry.summary}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="recent-additions">
          <p className="recent-additions-label">
            Recently added across all areas
          </p>
          <div className="recent-additions-grid">
            {recentAdditions.map(({ item, areaKey, areaLabel, emerging }) => (
              <a
                className="recent-addition-card"
                href={`#${resultId(item.title)}`}
                key={`${areaKey}-${item.title}`}
                onClick={(event) => {
                  event.preventDefault();
                  onOpenResult(areaKey, item.title);
                }}
              >
                <div className="recent-addition-meta">
                  <span>{areaLabel}</span>
                  <span
                    className={
                      emerging ? "badge-review" : "badge-established"
                    }
                  >
                    {emerging ? "Under review" : "Established"}
                  </span>
                </div>
                <strong>{item.title}</strong>
                <span className="recent-addition-date">
                  Added {item.addedDate ?? item.date}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function mapDateToProgress(isoDate: string): number {
  const preEnd = Date.UTC(2025, 11, 31);
  const preStart = Date.UTC(2023, 0, 1);
  const start2026 = Date.UTC(2026, 0, 1);
  const end2026 = Date.UTC(2026, 11, 15);
  const [y, m, d] = isoDate.split("-").map(Number);
  const t = Date.UTC(y, (m || 1) - 1, d || 1);
  if (t <= preEnd) {
    const ratio = Math.max(0, Math.min(1, (t - preStart) / (preEnd - preStart)));
    return ratio * 0.16;
  }
  const ratio = Math.max(0, Math.min(1, (t - start2026) / (end2026 - start2026)));
  return 0.16 + ratio * 0.84;
}

type FrontierNode = {
  item: Result;
  areaKey: Exclude<Area, "home">;
  areaLabel: string;
  emerging: boolean;
  x: number;
  y: number;
};

const frontierMapWidth = 460;
const frontierMapHeight = 236;
const frontierMargin = { top: 20, right: 18, bottom: 28, left: 38 };
const frontierPlotWidth = frontierMapWidth - frontierMargin.left - frontierMargin.right;
const frontierPlotHeight = frontierMapHeight - frontierMargin.top - frontierMargin.bottom;

const frontierNodes: FrontierNode[] = [
  ...physicsEstablishedResults.map((item) => ({
    item,
    areaKey: "physics" as const,
    areaLabel: "Physics",
    emerging: false,
  })),
  ...physicsEmergingResults.map((item) => ({
    item,
    areaKey: "physics" as const,
    areaLabel: "Physics",
    emerging: true,
  })),
  ...biologyEstablishedResults.map((item) => ({
    item,
    areaKey: "human-biology" as const,
    areaLabel: "Human Biology",
    emerging: false,
  })),
  ...biologyEmergingResults.map((item) => ({
    item,
    areaKey: "human-biology" as const,
    areaLabel: "Human Biology",
    emerging: true,
  })),
].map((entry, idx) => {
  const progress = mapDateToProgress(entry.item.isoDate);
  const xJitter = ((idx % 5) - 2) * 2.2;
  const rawX = frontierMargin.left + progress * frontierPlotWidth + xJitter;
  const x = Math.max(
    frontierMargin.left + 6,
    Math.min(frontierMapWidth - frontierMargin.right - 6, rawX),
  );
  const scoreNorm = (entry.item.score - 3) / 2;
  const yBase =
    frontierMargin.top +
    frontierPlotHeight -
    scoreNorm * (frontierPlotHeight - 28) -
    14;
  const yJitter = (((idx * 3) % 7) - 3) * 4.2;
  const y = Math.max(
    frontierMargin.top + 8,
    Math.min(frontierMargin.top + frontierPlotHeight - 8, yBase + yJitter),
  );
  return { ...entry, x, y };
});

function HeroFrontierMap({
  onOpenResult,
}: {
  onOpenResult: (area: Exclude<Area, "home">, title: string) => void;
}) {
  const defaultTitle =
    recentAdditions[0]?.item.title ?? frontierNodes[0]?.item.title ?? "";
  const [activeTitle, setActiveTitle] = useState<string>(defaultTitle);
  const activeNode =
    frontierNodes.find((node) => node.item.title === activeTitle) ??
    frontierNodes[0];

  const xTicks = [
    { label: "’23–25", pos: 0.04 },
    { label: "Jan ’26", pos: 0.16 },
    { label: "Apr", pos: 0.41 },
    { label: "Jul", pos: 0.65 },
    { label: "Oct", pos: 0.86 },
    { label: "Dec", pos: 0.99 },
  ];

  const yLanes = [
    { label: "5/5", score: 5 },
    { label: "4/5", score: 4 },
    { label: "3/5", score: 3 },
  ];

  return (
    <aside className="frontier-map-card" aria-label="Interactive Frontier map">
      <div className="frontier-map-head">
        <div>
          <p className="chart-label">Frontier map</p>
          <h2>{totalResults} advances plotted by date &amp; impact</h2>
        </div>
        <div className="frontier-map-legend">
          <span><i className="dot-physics" />Physics</span>
          <span><i className="dot-biology" />Biology</span>
          <span><i className="dot-established" />Established</span>
          <span><i className="dot-review" />Under review</span>
        </div>
      </div>

      <svg
        className="frontier-map-svg"
        viewBox={`0 0 ${frontierMapWidth} ${frontierMapHeight}`}
        role="img"
        aria-label="Scatter map of Physics and Human Biology results by publication date and importance score"
      >
        {yLanes.map((lane) => {
          const laneY =
            frontierMargin.top +
            frontierPlotHeight -
            ((lane.score - 3) / 2) * (frontierPlotHeight - 28) -
            14;
          return (
            <g key={lane.score}>
              <line
                className="frontier-gridline"
                x1={frontierMargin.left}
                x2={frontierMapWidth - frontierMargin.right}
                y1={laneY}
                y2={laneY}
              />
              <text
                className="frontier-axis-label"
                textAnchor="end"
                x={frontierMargin.left - 8}
                y={laneY + 3.5}
              >
                {lane.label}
              </text>
            </g>
          );
        })}

        {xTicks.map((tick) => (
          <text
            className="frontier-axis-label"
            key={tick.label}
            textAnchor={tick.pos > 0.9 ? "end" : "middle"}
            x={frontierMargin.left + tick.pos * frontierPlotWidth}
            y={frontierMapHeight - 8}
          >
            {tick.label}
          </text>
        ))}

        {frontierNodes.map((node) => {
          const isSelected = activeNode?.item.title === node.item.title;
          const areaClass = node.areaKey === "physics" ? "node-physics" : "node-biology";
          const statusClass = node.emerging ? "node-review" : "node-established";
          return (
            <g
              aria-label={`${node.areaLabel}, ${node.emerging ? "Under review" : "Established"}: ${node.item.title}`}
              className={`frontier-node ${areaClass} ${statusClass}${isSelected ? " is-selected" : ""}`}
              key={`${node.areaKey}-${node.item.title}`}
              onClick={() => onOpenResult(node.areaKey, node.item.title)}
              onFocus={() => setActiveTitle(node.item.title)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onOpenResult(node.areaKey, node.item.title);
                }
              }}
              onMouseEnter={() => setActiveTitle(node.item.title)}
              role="button"
              tabIndex={0}
            >
              {node.emerging && (
                <circle
                  className="frontier-node-pulse"
                  cx={node.x}
                  cy={node.y}
                  r={isSelected ? 10 : 7}
                />
              )}
              <circle
                className="frontier-node-core"
                cx={node.x}
                cy={node.y}
                r={isSelected ? 6 : 4.2}
              >
                <title>{`${node.item.title} (${node.item.date}, ${node.item.score}/5)`}</title>
              </circle>
            </g>
          );
        })}
      </svg>

      {activeNode && (
        <div className="frontier-inspector" aria-live="polite">
          <div className="frontier-inspector-meta">
            <span className={activeNode.areaKey === "physics" ? "tag-physics" : "tag-biology"}>
              {activeNode.areaLabel}
            </span>
            <span className={activeNode.emerging ? "tag-review" : "tag-established"}>
              {activeNode.emerging ? "Under review" : "Established"}
            </span>
            <span>{activeNode.item.outcome}</span>
            <span>{activeNode.item.score}/5</span>
            <time dateTime={activeNode.item.isoDate}>{activeNode.item.date}</time>
          </div>
          <div className="frontier-inspector-row">
            <strong>{activeNode.item.title}</strong>
            <button
              onClick={() => onOpenResult(activeNode.areaKey, activeNode.item.title)}
              type="button"
            >
              Jump to entry <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}

export default function Home() {
  const [area, setArea] = useState<Area>("home");
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    const readHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "physics" || hash === "human-biology") {
        setArea(hash);
        return;
      }
      if (hash.startsWith("result-")) {
        const matchedArea = findAreaForResultId(hash);
        if (matchedArea) {
          setArea(matchedArea);
          setHighlightedId(hash);
          window.setTimeout(() => {
            document
              .getElementById(hash)
              ?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 80);
          return;
        }
      }
      setArea("home");
    };

    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  const goToArea = (nextArea: Area) => {
    setArea(nextArea);
    setHighlightedId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openResult = (targetArea: Exclude<Area, "home">, title: string) => {
    const targetId = resultId(title);
    setArea(targetArea);
    setHighlightedId(targetId);
    window.history.replaceState(null, "", `#${targetId}`);
    window.setTimeout(() => {
      document
        .getElementById(targetId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <main>
      <header className="site-header">
        <a
          className="brand"
          href="/"
          aria-label="AI Science Frontiers, home"
        >
          <span className="brand-mark" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(35 12 12)" />
              <ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(-35 12 12)" />
              <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span className="brand-text">
            <span>AI Science Frontiers</span>
            <span className="brand-tagline">Physics &amp; Human Biology</span>
          </span>
        </a>
        <nav className="header-nav" aria-label="Site navigation">
          <a
            className={area === "physics" ? "active" : ""}
            href="#physics"
            onClick={() => goToArea("physics")}
          >
            Physics
          </a>
          <a
            className={area === "human-biology" ? "active" : ""}
            href="#human-biology"
            onClick={() => goToArea("human-biology")}
          >
            Human biology
          </a>
          <a href="/simplechess">SimpleChess</a>
        </nav>
      </header>

      {area === "home" && (
        <>
          <section className="hero" id="top">
            <div className="hero-grid">
              <div className="hero-main">
                <div className="eyebrow">
                  <span className="live-dot" />
                  Physics &amp; Human Biology · Live Tracker
                </div>
                <h1>Where AI meets<br />physical reality.</h1>
                <p className="hero-copy">
                  With formal mathematics rapidly saturating, AI Science Frontiers
                  tracks decisive AI advances in physics, medicine and human
                  longevity—separating verified discoveries from claims still
                  under review.
                </p>
                <div className="hero-meta">
                  <span><strong>2</strong> research areas</span>
                  <span><strong>{totalResults}</strong> advances tracked</span>
                  <span>Last checked {latestReviewDate}</span>
                </div>
              </div>
              <HeroFrontierMap onOpenResult={openResult} />
            </div>
          </section>

          <RecentUpdatesSection onOpenResult={openResult} />

          <section className="area-section" aria-labelledby="areas-heading">
            <div className="section-head area-head">
              <div>
                <p className="section-kicker">Explore the evidence</p>
                <h2 id="areas-heading">Two frontiers, one standard.</h2>
                <p className="section-intro">
                  Each area records the AI system, its role, the strongest
                  available source and a clearly stated verification status.
                </p>
              </div>
            </div>
            <div className="area-grid">
              <a className="area-card" href="#physics" onClick={() => goToArea("physics")}>
                <span className="area-number">01</span>
                <div>
                  <h3>Physics</h3>
                  <p>New laws, solutions and experimentally testable predictions.</p>
                </div>
                <div className="area-counts">
                  <span><strong>{physicsEstablishedResults.length}</strong> established</span>
                  <span><strong>{physicsEmergingResults.length}</strong> under review</span>
                </div>
                <span className="area-arrow" aria-hidden="true">↗</span>
              </a>
              <a className="area-card" href="#human-biology" onClick={() => goToArea("human-biology")}>
                <span className="area-number">02</span>
                <div>
                  <h3>Human Biology &amp; Longevity</h3>
                  <p>Disease, therapies, regeneration and healthy ageing.</p>
                </div>
                <div className="area-counts">
                  <span><strong>{biologyEstablishedResults.length}</strong> established</span>
                  <span><strong>{biologyEmergingResults.length}</strong> under review</span>
                </div>
                <span className="area-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </section>

          <ResearchTrends />

          <section className="method" id="method">
            <div>
              <p className="section-kicker">How results are assessed</p>
              <h2>Evidence first. Excitement second.</h2>
            </div>
            <div className="method-copy">
              <p>
                An established entry needs a strong public source and meaningful
                verification. Promotion from “under review” depends on the
                quality of checking—not time passed or headline size.
              </p>
              <div className="criteria">
                <span><b>Direct</b> The AI contribution is material to the result</span>
                <span><b>Verified</b> Experts, experiments or formal tools support it</span>
                <span><b>Traceable</b> Readers can inspect the strongest public source</span>
              </div>
              <div className="legend">
                <span><b>1</b> Narrow specialist result</span>
                <span><b>3</b> Important within its field</span>
                <span><b>5</b> Historic major advance</span>
              </div>
            </div>
          </section>
        </>
      )}

      {area === "physics" && (
        <SubjectResults
          area="Research area 01"
          title="Physics"
          intro="AI-assisted advances in theoretical, computational and experimental physics—only when AI is decisive to the result."
          established={physicsEstablishedResults}
          emerging={physicsEmergingResults}
          highlightedId={highlightedId}
          onHighlightClear={() => setHighlightedId(null)}
        />
      )}

      {area === "human-biology" && (
        <SubjectResults
          area="Research area 02"
          title="Human Biology & Longevity"
          intro="Disease mechanisms, therapies, regeneration and healthy ageing—tracked with a deliberately high evidence bar."
          established={biologyEstablishedResults}
          emerging={biologyEmergingResults}
          caution="Biomedical claims remain under review until the relevant experimental or clinical evidence exists. AI predictions alone are not treated as established results."
          highlightedId={highlightedId}
          onHighlightClear={() => setHighlightedId(null)}
        />
      )}

      <footer>
        <p>AI Science Frontiers · Physics &amp; Human Biology</p>
        <p className="footer-meta">
          <span>Last checked {latestReviewDate}</span>
          <span aria-hidden="true">·</span>
          <span>
            Build {BUILD_INFO.commit}
            {BUILD_INFO.buildTime
              ? ` (${BUILD_INFO.buildTime.replace("T", " ").replace("Z", " UTC")})`
              : ""}
          </span>
        </p>
      </footer>
    </main>
  );
}

function SubjectResults({
  area,
  title,
  intro,
  established,
  emerging,
  caution,
  highlightedId,
  onHighlightClear,
}: {
  area: string;
  title: string;
  intro: string;
  established: Result[];
  emerging: Result[];
  caution?: string;
  highlightedId?: string | null;
  onHighlightClear?: () => void;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Established" | "Under review" | "Score 4–5"
  >("All");
  const [aiFilter, setAiFilter] = useState<"All AI" | AiFamily>("All AI");

  const totalCount = established.length + emerging.length;
  const normalizedQuery = query.trim().toLowerCase();

  const matchesFilters = (item: Result) => {
    if (statusFilter === "Score 4–5" && item.score < 4) return false;
    if (aiFilter !== "All AI" && !getAiFamilies(item.ai).includes(aiFilter)) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = `${item.title} ${item.field} ${item.ai} ${item.summary} ${item.outcome}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  };

  const sortedEstablished =
    statusFilter === "Under review"
      ? []
      : [...established]
          .filter(matchesFilters)
          .sort((a, b) => b.isoDate.localeCompare(a.isoDate));

  const sortedEmerging =
    statusFilter === "Established"
      ? []
      : [...emerging]
          .filter(matchesFilters)
          .sort((a, b) => b.isoDate.localeCompare(a.isoDate));

  const shownCount = sortedEstablished.length + sortedEmerging.length;
  const isFiltered =
    normalizedQuery.length > 0 ||
    statusFilter !== "All" ||
    aiFilter !== "All AI";

  const resetFilters = () => {
    setQuery("");
    setStatusFilter("All");
    setAiFilter("All AI");
    onHighlightClear?.();
  };

  const latestReviewItems = [...established, ...emerging]
    .filter((item) => item.addedIsoDate === latestReviewIsoDate)
    .sort((a, b) => b.isoDate.localeCompare(a.isoDate));

  return (
    <>
      <section className="subject-hero">
        <div>
          <p className="section-kicker">{area}</p>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        <div className="subject-stats">
          <span><strong>{established.length}</strong> established</span>
          <span><strong>{emerging.length}</strong> under review</span>
          <span>Last checked {latestReviewDate}</span>
        </div>
      </section>

      <section className="subject-latest-review">
        <LatestReviewPanel
          items={latestReviewItems}
          onSelect={() => {
            resetFilters();
          }}
        />
      </section>

      <section className="subject-controls" aria-label="Search and filter results">
        <div className="subject-controls-inner">
          <div className="subject-search-row">
            <input
              aria-label={`Search ${title} results`}
              className="subject-search-input"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search titles, fields, AI systems…"
              type="search"
              value={query}
            />
            <div className="subject-count-meta">
              <span>
                Showing <strong>{shownCount}</strong> of {totalCount} results
              </span>
              {isFiltered && (
                <button
                  className="reset-filters-btn"
                  onClick={resetFilters}
                  type="button"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
          <div className="subject-filter-rows">
            <div className="filter-pills" role="group" aria-label="Filter by status or impact">
              {(["All", "Established", "Under review", "Score 4–5"] as const).map(
                (opt) => (
                  <button
                    className={statusFilter === opt ? "active" : ""}
                    key={opt}
                    onClick={() => setStatusFilter(opt)}
                    type="button"
                  >
                    {opt}
                  </button>
                ),
              )}
            </div>
            <div className="filter-pills" role="group" aria-label="Filter by AI family">
              {(["All AI", ...aiFamilyOrder] as const).map((fam) => (
                <button
                  className={aiFilter === fam ? "active" : ""}
                  key={fam}
                  onClick={() => setAiFilter(fam)}
                  type="button"
                >
                  {fam}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {shownCount === 0 && (
        <section className="results-section empty-filter-state">
          <p>No results match your current search or filter selection.</p>
          <button className="reset-filters-btn" onClick={resetFilters} type="button">
            Reset filters
          </button>
        </section>
      )}

      {sortedEstablished.length > 0 && (
        <section className="results-section" aria-labelledby={`${area}-established-heading`}>
          <div className="section-head">
            <div>
              <p className="section-kicker">Established results</p>
              <h2 id={`${area}-established-heading`}>Verified advances</h2>
              <p className="section-intro">
                Results backed by peer review and direct experimental,
                observational or computational verification of the stated claim.
              </p>
            </div>
          </div>
          <div className="result-list">
            {sortedEstablished.map((item) => (
              <ResultCard
                highlighted={highlightedId === resultId(item.title)}
                item={item}
                key={item.title}
              />
            ))}
          </div>
        </section>
      )}

      {sortedEmerging.length > 0 && (
        <section className="emerging-section" aria-labelledby={`${area}-emerging-heading`}>
          <div className="section-head emerging-head">
            <div>
              <p className="section-kicker">New &amp; under review</p>
              <h2 id={`${area}-emerging-heading`}>Promising, not yet settled</h2>
              <p className="section-intro">
                New claims and early results whose scope, verification or wider
                significance still requires independent confirmation.
              </p>
            </div>
            <div className="review-key"><span aria-hidden="true">!</span>Status may change</div>
          </div>
          {caution && (
            <div className="verification-note">
              <strong>Why the caution?</strong>
              <p>{caution}</p>
            </div>
          )}
          <div className="result-list emerging-list">
            {sortedEmerging.map((item) => (
              <ResultCard
                emerging
                highlighted={highlightedId === resultId(item.title)}
                item={item}
                key={item.title}
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
