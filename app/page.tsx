"use client";

import { useEffect, useMemo, useState } from "react";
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

const establishedResults: Result[] = [
  {
    title: "Minimal Degrees for Frobenius Series Modulo Prime Powers",
    field: "Number theory & formal power series",
    date: "November 21, 2026",
    isoDate: "2026-11-21",
    outcome: "Proved",
    status: "Lean-checked; the pinned project maps the conjecture to Theorem 5.1 and reports a separate rebuild and a standard-axiom audit.",
    score: 3,
    ai: "Joseph Farland chose the questions and directed Claude Opus agents, which found the proofs and wrote the Lean code. Separate agents checked correspondence with the paper.",
    summary: "For the series with terms z raised to successive powers of a prime p, the smallest degree of a monic polynomial relation modulo pᵏ is the least integer s for which pᵏ divides s!.",
    importance: "3/5: gives the exact answer at every prime power, settling the original power-of-two conjecture and its generalization.",
    source: "https://doi.org/10.5281/zenodo.24411195",
    secondarySource: "https://github.com/jkfarland-bot/frobenius/blob/8587838137d563ef938e2d0db66ac31043cce7ad/formalization.yaml",
    secondarySourceLabel: "Inspect the theorem correspondence and build checks",
    addedDate: "November 23, 2026",
    addedIsoDate: "2026-11-23",
  },
  {
    title: "Stafford’s Conjecture on Cyclic Torsion Modules",
    field: "Noncommutative algebra & differential operators",
    date: "November 18, 2026",
    isoDate: "2026-11-18",
    outcome: "Proved",
    status: "Machine-checked: Comparator matched the theorems to separate Mathlib-only statements. The authors report acceptance by both the Lean kernel and NanoDa.",
    score: 4,
    ai: "GPT, Claude, Qwen and DeepSeek agents participated in discovery and checking. Agents found the first complete argument and repaired steps during formalization; the paper was rewritten from the checked proof.",
    summary: "For every nonzero element d of a characteristic-zero Weyl algebra, two right multiples of d, one multiplied on the left by a suitable element, sum to one. It follows that any finitely generated torsion right module over that algebra has a single generator.",
    importance: "4/5: settles Stafford’s 1978 conjecture and yields a structural theorem for modules over rings of differential operators.",
    source: "https://arxiv.org/abs/2611.24577",
    secondarySource: "https://doi.org/10.5281/zenodo.24140371",
    secondarySourceLabel: "Inspect the archived Lean formalization",
    addedDate: "November 23, 2026",
    addedIsoDate: "2026-11-23",
  },
  {
    title: "Riemann Hypothesis and Dirichlet Generalized Riemann Hypothesis",
    field: "Analytic number theory & formal verification",
    date: "November 20, 2026",
    isoDate: "2026-11-20",
    outcome: "Proved",
    status: "The original 17-million-line archive is fully certified by Lean and Mathlib. On November 26, MIT independently completed multi-checker verification of both shortened editions (about 300,000 and 76,000 lines), matching all five RH/Dirichlet-GRH statements and checking only the three standard axioms. The argument still lacks a broadly understood human exposition.",
    score: 5,
    ai: "Levent Alpöge credits Claude as a collaborator in finding the argument and formalizing it in Lean.",
    summary: "Every nontrivial zeta zero has real part one half. The checked extension covers zeros in the critical strip for Dirichlet L-functions of all moduli and characters, not arbitrary L-functions.",
    importance: "5/5: resolves a central problem about the distribution of primes. Established denotes verification of the intended mathematical statements, not a prize decision.",
    source: "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/",
    secondarySource: "https://math.mit.edu/~drew/shortgrh/",
    secondarySourceLabel: "Inspect MIT checks of the shortened proofs",
    tertiarySource: "https://alpo.ge/remark.pdf",
    tertiarySourceLabel: "Read the original announcement",
    addedDate: "November 21, 2026",
    addedIsoDate: "2026-11-21",
  },
  {
    title: "Unfair 0–1 Polynomial Conjecture: Trinomial Factors",
    field: "Algebraic combinatorics & probability",
    date: "November 19, 2026",
    isoDate: "2026-11-19",
    outcome: "Proved",
    status: "Trinomial theorem checked in Lean with standard axioms; formal record and revised manuscript dated November 20.",
    score: 3,
    ai: "Under Alessandro Baravelli’s direction, GPT-6.2 Astra completed the proof. Codex helped revise the text and check the Lean formalization.",
    summary: "If two monic polynomials with nonnegative real coefficients multiply to a 0–1 polynomial and one factor has three nonzero terms, both factors have only zeros and ones as coefficients.",
    importance: "3/5: settles the trinomial case without restricting the exponents or the other factor’s degree; it does not settle the full conjecture.",
    source: "https://hexagonmath.org/2611.00674v2",
    secondarySource: "https://palomar-registry.org/entry?id=PALOMAR-2026-11-20-000022&version=1",
    secondarySourceLabel: "Inspect the formal record",
    addedDate: "November 22, 2026",
    addedIsoDate: "2026-11-22",
  },
  {
    title: "Nine-Point Heilbronn Optimum in the Unit Square",
    field: "Discrete geometry, extremal configurations & formal verification",
    date: "November 20, 2026",
    isoDate: "2026-11-20",
    outcome: "Proved",
    status: "Exact optimum and uniqueness theorem checked by the Lean kernel with a standard-axiom audit; the long case elimination has little independent human exposition",
    score: 3,
    ai: "ChatGPT 6 Pro wrote the first draft of the proof under The-Anh Vu-Le's direction, and Claude produced the Lean implementation. Vu-Le reports a successful kernel check of the optimum and equality cases.",
    summary:
      "Proves that the largest possible minimum triangle area determined by nine points in the closed unit square is (9√65 − 55)/320, and that the Comellas–Yebra configuration is the unique maximizer up to square symmetries and relabelling.",
    importance:
      "3/5: turns a 2002 numerical extremizer into an exact optimum with uniqueness. Established status is limited to the literal Lean theorem; the five-family elimination still lacks a detailed independent human explanation.",
    source:
      "https://aiproofwatch.com/updates/the-nine-point-heilbronn-optimum-in-the-unit-square-8c6b55e9",
    secondarySource:
      "https://palomar-registry.org/registry/the-nine-point-heilbronn-optimum-in-the-unit-square",
    sourceLabel: "Review the formal scope and AI attribution",
    secondarySourceLabel: "Inspect the registered theorem and checking record",
    addedDate: "November 21, 2026",
    addedIsoDate: "2026-11-21",
  },
  {
    title: "Sharp Topological Overlap in Every Dimension",
    field: "Topological combinatorics, simplex overlap & formal verification",
    date: "November 19, 2026",
    isoDate: "2026-11-19",
    outcome: "Proved",
    status: "Statement-aligned Lean theorem built with only standard axioms; specialist author rewrote and explains the proof, but no independent referee report located",
    score: 3,
    ai: "GPT-6 Astra found the proof following Sergey Norin's directions. Norin rewrote and restructured the argument, explained its bramble and filling-theorem components, and supplied the Lean verification record.",
    summary:
      "Determines the optimal asymptotic overlap constant for both continuous and affine maps of simplex faces into d-dimensional Euclidean space: c_d = (d+1)!/(d+1)^(d+1) for every positive dimension.",
    importance:
      "3/5: supplies the missing sharp lower bound matching the known affine construction in every dimension. Established status rests on the author-explained proof and a public theorem-level Lean check.",
    source: "https://arxiv.org/abs/2611.26229",
    secondarySource:
      "https://aiproofwatch.com/updates/sharp-topological-overlap-in-every-dimension-a4dc4b03",
    sourceLabel: "Read the proof and AI disclosure",
    secondarySourceLabel: "Review the formal scope and checking evidence",
    addedDate: "November 21, 2026",
    addedIsoDate: "2026-11-21",
  },
  {
    title: "Additive-Square-Free Infinite Word on Six Integers",
    field: "Combinatorics on words, additive patterns & formal verification",
    date: "November 18, 2026",
    isoDate: "2026-11-18",
    outcome: "Disproved",
    status: "Explicit construction formalized in Lean 4; specialist author takes responsibility, but the formal archive has not yet received an independent public audit",
    score: 4,
    ai: "GPT-6.2 Astra wrote almost the entire proof and paper and also produced the Lean verification. Jeffrey Shallit added introductory material, references and discussion, hosts the formal project, and accepts responsibility for correctness.",
    summary:
      "Constructs an infinite word over six positive integers with no two adjacent nonempty blocks of equal length and equal sum, disproving the Brown–Freedman expectation and resolving a problem posed in several forms since 1972.",
    importance:
      "4/5: settles a prominent 54-year-old avoidance problem in combinatorics on words; the least possible alphabet size is now narrowed to four, five or six. Established status rests on the public Lean theorem for the stated construction and specialist responsibility for the result.",
    source: "https://arxiv.org/abs/2611.24441",
    secondarySource:
      "https://cs.uwaterloo.ca/~shallit/Papers/additive_square_lean-2.zip",
    tertiarySource:
      "https://postcutoff.com/e/2026-11-18-additive-square-free-word-six-letters-shallit-gpt-6-2-astra/",
    sourceLabel: "Read the construction and AI statement",
    secondarySourceLabel: "Download the Lean verification project",
    tertiarySourceLabel: "Review the scope and verification status",
    addedDate: "November 20, 2026",
    addedIsoDate: "2026-11-20",
  },
  {
    title: "Sharp Endpoint Restriction for the Sphere and Paraboloid",
    field: "Harmonic analysis, Fourier restriction & formal verification",
    date: "November 19, 2026",
    isoDate: "2026-11-19",
    outcome: "Proved",
    status: "Exact sphere and compact-paraboloid upper and lower theorem wrappers passed Lean 4 and Palomar Comparator preflight with a standard-axiom audit",
    score: 3,
    ai: "ChatGPT refined Mark Lewko's argument to obtain the sharp endpoint logarithmic factor for the sphere and compact paraboloid patch. Lewko directed the refinement, building on earlier OpenAI local-smoothing and sharp Kakeya developments.",
    summary:
      "Determines the optimal logarithmic growth of the Fourier extension operator at the critical exponent for the unit sphere and compact paraboloid in every ambient dimension, with matching fixed-input lower bounds proving sharpness.",
    importance:
      "3/5: closes a precise endpoint question for two fundamental curved surfaces and supplies the exact logarithmic loss needed in related restriction and Kakeya arguments. Established status is limited to the literal machine-checked upper and lower estimates.",
    source:
      "https://aiproofwatch.com/updates/sharp-logarithmic-endpoint-restriction-estimates-for-the-sphere-and-pa-7728e7b2",
    secondarySource:
      "https://github.com/openai/math/tree/main/lean/Palomar/Palomar/RegistryEndpointRestriction",
    sourceLabel: "Review the statement, provenance and formal scope",
    secondarySourceLabel: "Inspect the Lean theorem wrappers",
    addedDate: "November 20, 2026",
    addedIsoDate: "2026-11-20",
  },
  {
    title: "Aaronson–Ambainis Conjecture",
    field: "Quantum complexity, analysis of Boolean functions & polynomial influence",
    date: "November 6, 2026",
    isoDate: "2026-11-06",
    outcome: "Proved",
    status: "Original-normalization theorem replayed by the Lean kernel and Nanoda; independent experts published an exposition of the main proof and a separate partial rederivation",
    score: 4,
    ai: "A PSI research harness running instances of a non-public Anthropic model found the proof, strengthened it twice, drafted the manuscript and produced the Lean formalization. David Turturean reviewed the paper and accepts responsibility for correctness.",
    summary:
      "Proves that a bounded degree-d polynomial on the Boolean cube with variance at least ε has a coordinate of influence at least (ε/d)^7. This settles the Aaronson–Ambainis conjecture and rules out exponential quantum query speedups on random inputs unless the problem has rare structure.",
    importance:
      "4/5: resolves a central 2008 conjecture connecting Boolean-function analysis to the limits of quantum speedups. Promotion to Established follows exact statement-aligned kernel checking, a manuscript audit and independent human explanations of the central determinant and routing argument.",
    source: "https://github.com/physical-superintelligence/aaronson-ambainis",
    secondarySource: "https://psi.inc/research/aaronson-ambainis/",
    tertiarySource:
      "https://aiproofwatch.com/updates/a-proof-of-the-aaronson-ambainis-conjecture-1cd81793",
    sourceLabel: "Inspect the Lean proof, checks and disclosure",
    secondarySourceLabel: "Read PSI's primary announcement",
    tertiarySourceLabel: "Review the formal scope and independent follow-up",
    addedDate: "November 8, 2026",
    addedIsoDate: "2026-11-08",
  },
  {
    title: "Diffie–Hellman with Short Advice Is as Hard as Discrete Logarithm",
    field: "Number theory, cryptography & computational complexity",
    date: "November 17, 2026",
    isoDate: "2026-11-17",
    outcome: "Proved",
    status: "The author critically examined the AI-generated proof, verified every step for correctness and rigor, and revised it where needed; unrefereed preprint",
    score: 4,
    ai: "Claude Fable 5.2 and Claude Opus 5.5 explored multiple proof strategies with Yuwen Zhou and generated the initial proof draft. Zhou then checked each step, revised the argument and accepts full responsibility for the result.",
    summary:
      "Removes the 30-year smoothness proviso from Maurer's reduction: for every prime-order group, discrete logarithms can be computed in polynomial time from a Diffie–Hellman oracle with O(log p) advice bits depending only on the prime. The proof supplies the missing smooth numbers in short intervals using the new zero-free half-plane for zeta.",
    importance:
      "4/5: gives an unconditional non-uniform equivalence between two foundational cryptographic problems and also removes assumptions from several related reductions. Established status rests on the author's documented line-by-line expert verification, not peer review or formalization.",
    source: "https://arxiv.org/abs/2611.22290",
    sourceLabel: "Read the proof and detailed AI-use statement",
    addedDate: "November 19, 2026",
    addedIsoDate: "2026-11-19",
  },
  {
    title: "Compact Non-Kähler Gradient Shrinking Ricci Soliton",
    field: "Differential geometry, Ricci flow & computer-assisted proof",
    date: "November 16, 2026",
    isoDate: "2026-11-16",
    outcome: "Demonstrated",
    status: "The authors checked the mathematical argument and replayed the complete exact-arithmetic verification certificate; unrefereed preprint",
    score: 4,
    ai: "ChatGPT Sol 6.1 initially generated the construction, proof arguments and verification code. The specialist authors then checked the arguments, reviewed the code and replayed every computational check in the exact certificate.",
    summary:
      "Constructs a compact simply connected eight-manifold carrying a non-Einstein gradient shrinking Ricci soliton that is nowhere locally Kähler and locally irreducible, answering Question 9.1 of Tian and Cao.",
    importance:
      "4/5: supplies the first compact example with this combination of geometric properties and resolves a stated open question in Ricci-flow geometry. Established status rests on detailed specialist checking and a reproducible exact-arithmetic certificate, not peer review.",
    source: "https://arxiv.org/abs/2611.20552",
    secondarySource:
      "https://postcutoff.com/e/2026-11-16-compact-non-kahler-gradient-shrinking-ricci-soliton-chatgpt-sol-6-1/",
    sourceLabel: "Read the paper and certificate instructions",
    secondarySourceLabel: "Review the AI provenance and verification report",
    addedDate: "November 18, 2026",
    addedIsoDate: "2026-11-18",
  },
  {
    title: "Explicit Restricted Isometries at the Two-Thirds Exponent",
    field: "Compressed sensing, harmonic analysis & formal verification",
    date: "November 10, 2026",
    isoDate: "2026-11-10",
    outcome: "Improved",
    status: "Both authors checked the proof and computations; the main theorem and its dependencies are formalized in Lean 4",
    score: 4,
    ai: "GPT-6 Astra produced the proof of the main theorem in one attempt. Christian Kümmerle and Dustin Mixon developed the exposition, extracted the hybrid-norm estimate and investigated the construction's limitations with further model assistance.",
    summary:
      "Gives explicit deterministic matrices with the restricted isometry property for sparsity k = m^(2/3-o(1)), breaking the square-root bottleneck by a polynomial margin and reaching the long-sought two-thirds exponent.",
    importance:
      "4/5: makes a major explicit-construction advance on a problem highlighted by Tao, with consequences for deterministic sparse recovery. Established status rests on author checking plus a public Lean development of the mathematical theorem; runtime claims lie outside that certificate.",
    source: "https://arxiv.org/abs/2611.14475",
    secondarySource: "https://github.com/dmixon/rip",
    sourceLabel: "View the paper and verification statement",
    secondarySourceLabel: "Inspect the Lean formalization and code",
    addedDate: "November 16, 2026",
    addedIsoDate: "2026-11-16",
  },
  {
    title: "Power Saving for Planar Unit Distances",
    field: "Discrete geometry, incidence theory & formal verification",
    date: "September 23, 2026",
    isoDate: "2026-09-23",
    outcome: "Improved",
    status: "The fixed-exponent improvement is formalized in Lean 4; a specialist audit found one correctable overstatement in the paper that it says does not change the applications",
    score: 5,
    ai: "An OpenAI frontier research model generated the proof and manuscript; OpenAI's formalization pipeline encoded the universal unit-distance bound in Lean 4.",
    summary:
      "Proves that absolute constants C and beta < 4/3 bound the number of unit-distance pairs in every n-point planar set by C n^beta, giving the first fixed power improvement over the classical 4/3 exponent.",
    importance:
      "5/5: advances one of Erdős's central planar-distance problems by a polynomial factor. The intended theorem is machine-checked; the released paper should still be read with the documented, repairable genericity correction.",
    source: "https://github.com/openai/math/tree/main/preprints/A-power-saving-for-planar-unit-distances-September-23-2026",
    secondarySource: "https://github.com/openai/math/blob/main/lean/docs/167.md",
    tertiarySource: "https://osverify.github.io/cases/planar-unit-distances.html",
    sourceLabel: "Read the proof manuscript",
    secondarySourceLabel: "Inspect the Lean scope and theorem link",
    tertiarySourceLabel: "Read the specialist correction report",
    addedDate: "November 16, 2026",
    addedIsoDate: "2026-11-16",
  },
  {
    title: "Petty’s Polar Projection Conjecture",
    field: "Convex geometry, projection bodies & rigidity",
    date: "November 12, 2026",
    isoDate: "2026-11-12",
    outcome: "Proved",
    status: "Complete derivation independently re-derived and checked by the specialist author; no formalization or external referee report located",
    score: 4,
    ai: "GPT-6 Astra supplied the final key ideas and derivation after Sihan Chen connected the problem to another fixed-point classification. Chen then re-derived and verified the entire argument and reported finding no issues.",
    summary:
      "Proves that, in every dimension at least three, a convex body whose polar projection body is a positive dilate of itself must be an origin-centred ellipsoid. The same classification holds for the square of the operator and also yields the translative constant-volume conjecture of Horváth and Lángi.",
    importance:
      "4/5: settles Petty’s long-standing fixed-point conjecture and a second convex-geometric conjecture with a short rigidity argument. Established status rests on full specialist re-derivation by the author, not on formal or independent external verification.",
    source: "https://hexagonmath.org/2611.00401v1",
    sourceLabel: "View the proof and verification statement",
    addedDate: "November 13, 2026",
    addedIsoDate: "2026-11-13",
  },
  {
    title: "Cranston–Li–Su–Wang–Xu Flow-Reconfiguration Conjecture",
    field: "Graph theory, nowhere-zero flows & formal verification",
    date: "November 12, 2026",
    isoDate: "2026-11-12",
    outcome: "Proved",
    status: "All theorems proved in Lean 4 from the standard axioms and checked with Lean Comparator; public source accompanies the paper",
    score: 3,
    ai: "Claude and ChatGPT systems produced most of the proof and formalization under Dave Goel's continuous supervision and critical redirection; Goel checked the work, edited the paper and accepts responsibility for it.",
    summary:
      "Proves that, on every even-degree graph, all nowhere-zero flows over a finite abelian group of order at least four are connected by nowhere-zero cycle changes. The analogous reconfiguration statement also holds for integer k-flows for every k at least four.",
    importance:
      "3/5: settles a recent full reconfiguration conjecture for two broad classes of graph flows. Established status rests on a public kernel-checked formalization of the paper's theorems, not on independent specialist review.",
    source: "https://hexagonmath.org/2611.00365v1",
    secondarySource:
      "https://github.com/david44hello/papers_supporting_materials/tree/main/cranston-li-su-wang-xu-2026-conjecture-v2.00/cranston-li-su-wang-xu-2026-conjecture",
    sourceLabel: "View the proof and AI provenance",
    secondarySourceLabel: "Inspect the Lean development",
    addedDate: "November 12, 2026",
    addedIsoDate: "2026-11-12",
  },
  {
    title: "Optimal Packing of Eleven Unit Squares",
    field: "Discrete geometry, packing & formal verification",
    date: "November 12, 2026",
    isoDate: "2026-11-12",
    outcome: "Solved",
    status: "Exact optimum and continuous soundness argument formalized in Lean 4 with pinned certificates and source snapshots",
    score: 3,
    ai: "OpenAI Astra generated the initial proof while building on an earlier incremental computer search; the contributor checked the basic mathematical route, and the final exhaustive certificate argument was formalized in Lean.",
    summary:
      "Determines the exact smallest square that can contain eleven freely oriented unit squares: T = 3.877083590022814… . The proof combines an explicit algebraic packing with an exhaustive Voronoi-cell lower-bound argument over 2,184 combinatorial patterns.",
    importance:
      "3/5: closes a concrete long-standing packing problem whose difficulty is proving global optimality over all positions and orientations. Kernel checking and pinned computational certificates support Established status.",
    source: "https://hexagonmath.org/2611.00359v1",
    secondarySource:
      "https://github.com/Queuingtheorydotcom/11SquaresFormalized/tree/cdc746ed907d258057c283aeb6d077cb2c27e349",
    tertiarySource:
      "https://github.com/Queuingtheorydotcom/11SquaresOptimal/tree/4262f07c7723428c1725bb757ed06d0c4d28be1a",
    sourceLabel: "View the formalized proof and provenance",
    secondarySourceLabel: "Inspect the pinned Lean formalization",
    tertiarySourceLabel: "Inspect the pinned certificate sources",
    addedDate: "November 12, 2026",
    addedIsoDate: "2026-11-12",
  },
  {
    title: "Countable Hyperspaces of Regular Subcontinua",
    field: "General topology, continuum theory & formal verification",
    date: "November 12, 2026",
    isoDate: "2026-11-12",
    outcome: "Classified",
    status: "All numbered results needed for the classification formalized in Lean 4 and reported as passing Lean Comparator; examples and remarks are outside scope",
    score: 2,
    ai: "Claude Fable 5.2 carried out the main research and wrote the Lean code; ChatGPT Astra independently re-derived and literature-checked the results. Lucas Almeida chose and redirected the questions, edited the text and checked the mathematics.",
    summary:
      "Shows that every countable hyperspace of regular subcontinua is completely metrizable and scattered, so it can never be homeomorphic to the rational numbers. The paper also proves structural density and reconstruction results, answering questions of Ramírez Angarita and of Camargo, Ordoñez and Ramírez.",
    importance:
      "2/5: answers a specialized pair of questions in continuum theory and supplies a structural classification. Established status is limited to the numbered results covered by the released Lean development.",
    source: "https://hexagonmath.org/2611.00342v1",
    sourceLabel: "View the proof, verification scope and AI provenance",
    addedDate: "November 12, 2026",
    addedIsoDate: "2026-11-12",
  },
  {
    title: "Wolfe’s Minimum-Norm-Point Iteration Problem",
    field: "Optimization, algorithmic complexity & formal verification",
    date: "November 9, 2026",
    isoDate: "2026-11-09",
    outcome: "Disproved",
    status: "Both authors verified and explained the reduction; the main reduction, first four corollaries and supporting statements are formalized in Lean 4",
    score: 3,
    ai: "The central link between Wolfe’s minimum-norm-point method and the simplex method emerged in Yann Disser and Nils Mosis’s discussions with Claude Opus 5.5. The authors developed and rewrote the proofs with model assistance.",
    summary:
      "Disproves the conjectured polynomial iteration bound for Wolfe’s original linopt insertion rule by reducing bounded nondegenerate linear programs to minimum-norm-point instances and transferring an exponential Dantzig-rule lower bound. The same framework transfers many other simplex lower bounds.",
    importance:
      "3/5: resolves an open worst-case-complexity question left by the 2018 STOC analysis, and also yields the first exponential example for the Lawson–Hanson algorithm. Human explanation plus scoped Lean checking supports Established status.",
    source: "https://arxiv.org/abs/2611.12680",
    secondarySource:
      "https://aiproofwatch.com/updates/wolfe-s-minimum-norm-point-method-generalizes-the-simplex-method-f758fe76",
    sourceLabel: "View the proof, AI disclosure and Lean archive",
    secondarySourceLabel: "Review the formal-checking scope",
    addedDate: "November 14, 2026",
    addedIsoDate: "2026-11-14",
  },
  {
    title: "Smale’s Mean Value Constant",
    field: "Complex analysis, polynomial critical points & formal verification",
    date: "November 11, 2026",
    isoDate: "2026-11-11",
    outcome: "Classified",
    status: "Main sharp-constant and degree-limit statements accepted by Lean 4 Comparator; the formal proof uses the standard axioms and a documented alternate route",
    score: 4,
    ai: "Claude and ChatGPT models did the work overwhelmingly under Dave Goel’s continuous critical steering. Goel accepts responsibility for the paper and checked the formalization.",
    summary:
      "Determines Smale’s optimal universal mean-value constant: the supremum over polynomial degrees equals 4 and the degree-d constants converge to 4, although every individual constant remains strictly below 4.",
    importance:
      "4/5: gives the exact answer to Smale’s 1981 constant problem and shows his classical upper bound is asymptotically sharp. Public statement-aligned Lean checking now supports promotion to Established.",
    source: "https://hexagonmath.org/2611.00283v1",
    secondarySource:
      "https://aiproofwatch.com/updates/smale-s-mean-value-constant-1981-equals-4-990c7d9c",
    sourceLabel: "View the proof and AI disclosure",
    secondarySourceLabel: "Review the formal-checking scope",
    addedDate: "November 11, 2026",
    addedIsoDate: "2026-11-11",
  },
  {
    title: "Meyer’s Dimension Question for Crystalline Measures",
    field: "Functional analysis, Fourier quasicrystals & formal verification",
    date: "November 11, 2026",
    isoDate: "2026-11-11",
    outcome: "Solved",
    status: "Core existence theorem formally checked in Lean 4 and registered in Palomar; stronger symmetry and layer-growth refinements remain outside the formalized scope",
    score: 3,
    ai: "OpenAI Codex Sol 5.6 and Astra 6, Claude models and verification tooling produced and cross-checked the construction with little human understanding; Jamie Martin contributed the manuscript and registered formal developments.",
    summary:
      "Constructs a locally finite set on the real line whose space of crystalline measures has countably infinite Hamel dimension, answering Meyer’s question about possible dimensions. The paper further gives symmetric examples and prescribed growth of finite-order layers.",
    importance:
      "3/5: realizes the previously missing countably infinite case in the dimension trichotomy for crystalline-measure spaces. Established status applies to the machine-checked core existence statement, not every stronger refinement in the paper.",
    source: "https://hexagonmath.org/2611.00280v1",
    secondarySource:
      "https://palomar-registry.org/entry?id=PALOMAR-2026-10-08-000002&version=1",
    sourceLabel: "View the paper, provenance and formalization scope",
    secondarySourceLabel: "Inspect the registered Lean development",
    addedDate: "November 11, 2026",
    addedIsoDate: "2026-11-11",
  },
  {
    title: "Gasull’s Global-Periodicity Classification",
    field: "Dynamical systems, rational recurrences & formal verification",
    date: "November 7, 2026",
    isoDate: "2026-11-07",
    outcome: "Classified",
    status: "Exact two-way classification formalized in Lean and independently replayed through Palomar with Comparator, nanoda and con-ron",
    score: 3,
    ai: "Claude Opus 5.5 and Claude Fable 5.1 found the proof and wrote the Lean development after John F. Rudge supplied the problem and relevant papers and steered experiments from individual orders to the general case.",
    summary:
      "Classifies globally periodic affine-ratio recurrences of every positive order: all arise from five known families by positive rescaling and unfolding. This settles Problem 11 in Armengol Gasull’s survey, previously known only in selected orders.",
    importance:
      "3/5: closes a general classification problem in nonlinear recurrence dynamics. The pinned statement covers both directions, and independent multi-kernel replay supports Established status even though the contributor reports limited understanding of the proof details.",
    source: "https://hexagonmath.org/2611.00183v1",
    secondarySource: "https://aiproofwatch.com/updates/globally-periodic-rational-difference-equations-of-arbitrary-order-2c87f005",
    sourceLabel: "View the proof, Lean source and AI disclosure",
    secondarySourceLabel: "Review statement alignment and formal checks",
    addedDate: "November 9, 2026",
    addedIsoDate: "2026-11-09",
  },
  {
    title: "Pach–Shahrokhi–Szegedy Quasiplanar Graph Conjecture",
    field: "Topological graph theory & extremal combinatorics",
    date: "November 5, 2026",
    isoDate: "2026-11-05",
    outcome: "Proved",
    status: "ChatGPT-6 proof reconstructed as a simplified, self-contained proof by three graph theorists, including original co-conjecturer János Pach",
    score: 4,
    ai: "ChatGPT-6 produced the core proof after being directed to a theorem of Beeker and Lazarovich. János Pach, Gábor Tardos and Ji Zeng interpreted the generated argument, simplified it and replaced its topological machinery with a self-contained combinatorial exposition.",
    summary:
      "Proves that every k-quasiplanar topological graph on n vertices has O_k(n) edges. This removes the remaining polylogarithmic factor for every k at least 5 and completes the conjecture previously known only for k at most 4.",
    importance:
      "4/5: resolves a three-decade-old extremal graph-theory conjecture in full generality. Reconstruction by three specialists, including an author of the original conjecture, supports Established status, although no formal proof or separate independent audit has been located.",
    source: "https://arxiv.org/abs/2611.07314",
    sourceLabel: "View the self-contained proof and AI-use account",
    addedDate: "November 6, 2026",
    addedIsoDate: "2026-11-06",
  },
  {
    title: "2s SSP Conjecture for Implicit Runge–Kutta Methods",
    field: "Numerical analysis, time integration & stability theory",
    date: "November 5, 2026",
    isoDate: "2026-11-05",
    outcome: "Proved",
    status: "Six-author specialist reconstruction; elementary components of every proof machine-verified in Lean 4",
    score: 3,
    ai: "ChatGPT, Claude and Gemini exposed a dictionary between strong-stability-preserving Runge–Kutta methods and absorbing Markov chains, suggested phase-type distribution tools and assisted the algebra. The authors checked, corrected and rewrote every argument; elementary components of all proofs were then verified in Lean 4.",
    summary:
      "Proves the sharp upper bound C(A,b) ≤ 2s for every s-stage implicit Runge–Kutta method of order at least two, settling the Ketcheson–Macdonald–Gottlieb conjecture. The same framework gives a third-order bound and an algebraic-stability order barrier.",
    importance:
      "3/5: settles a fundamental optimality question for stability-preserving time integrators and adds two related structural bounds. Multi-author specialist checking and released Lean verification of the elementary proof components support Established status.",
    source: "https://arxiv.org/abs/2611.07981",
    sourceLabel: "View the proof, verification scope and AI methodology",
    addedDate: "November 6, 2026",
    addedIsoDate: "2026-11-06",
  },
  {
    title: "Kinetic Kato Square Root Problem",
    field: "Analysis of PDEs, hypoelliptic operators & functional calculus",
    date: "November 2, 2026",
    isoDate: "2026-11-02",
    outcome: "Proved",
    status: "Complete specialist-authored proof; the author reports verifying every argument, but no independent audit or formalization has been located",
    score: 4,
    ai: "GPT-6 Astra identified positive Rockland operators as the missing route to an intrinsic smoothing theory. Kaj Nyström used that lead to develop the Littlewood–Paley machinery, with the model also helping to develop, check and rewrite arguments; Nyström states that he verified all mathematics and references.",
    summary:
      "Identifies the square-root domain of a rough complex measurable Kolmogorov operator with its intrinsic Sobolev energy space, with comparable norms and no symmetry, continuity or smallness assumptions on the coefficients.",
    importance:
      "4/5: solves the kinetic analogue of the Kato square root problem for the natural rough-coefficient class and supplies a new intrinsic smoothing framework. Detailed checking by the expert author supports Established status, while independent scrutiny is still pending.",
    source: "https://arxiv.org/abs/2611.03104",
    sourceLabel: "View the proof and detailed AI declaration",
    addedDate: "November 6, 2026",
    addedIsoDate: "2026-11-06",
  },
  {
    title: "Quadratic-Size Universal Random Permutations",
    field: "Probabilistic combinatorics & permutation patterns",
    date: "October 9, 2026",
    isoDate: "2026-10-09",
    outcome: "Proved",
    status: "GPT-6 Pro proof verified and digested by the two authors; no independent audit or formalization has been located",
    score: 3,
    ai: "GPT-6 Pro found the proof strategy that removes the iterated-logarithm overhead in the best previous bound. Yu Chen and Yiting Wang verified the argument, digested it into a human proof and strengthened the revised quantitative estimate.",
    summary:
      "Proves that a uniformly random permutation of length 32n² contains every permutation of length n with probability at least 1 − exp(−n/25). This gives the optimal quadratic order and resolves an open problem of Noga Alon.",
    importance:
      "3/5: closes the asymptotic gap for random universal permutations and answers a named combinatorics problem with an explicit high-probability bound. Author verification supports Established status, though broader independent scrutiny has not yet appeared.",
    source: "https://arxiv.org/abs/2610.13530",
    sourceLabel: "View the proof and revised quantitative bound",
    addedDate: "November 6, 2026",
    addedIsoDate: "2026-11-06",
  },
  {
    title: "Hinrichs–Vybíral Conjecture",
    field: "Functional analysis, positive-definite functions & matrix inequalities",
    date: "September 18, 2026",
    isoDate: "2026-09-18",
    outcome: "Disproved",
    status: "Explicit finite counterexample directly verified by original co-conjecturer Jan Vybíral; no further independent audit located",
    score: 3,
    ai: "ChatGPT 6 found the counterexample in a single prompt. Jan Vybíral, a co-author of the original conjecture, analysed it and published the explicit construction with direct checks of every hypothesis and the exact inequality gap.",
    summary:
      "Gives a nonnegative positive-definite trigonometric polynomial on R^7 and eight points that violate the proposed matrix lower bound. Nonnegative Fourier coefficients certify positive definiteness, cube interpolation proves pointwise nonnegativity, and the quadratic-form gap is exactly −1/10.",
    importance:
      "3/5: settles a concrete functional-analysis conjecture with a small, fully explicit counterexample. Detailed checking and publication by an original co-conjecturer support Established status, although broader independent scrutiny has not yet appeared.",
    source: "https://arxiv.org/abs/2609.21733",
    sourceLabel: "View the explicit counterexample and verification",
    addedDate: "November 5, 2026",
    addedIsoDate: "2026-11-05",
  },
  {
    title: "Just Finite Presentation Conjecture (Kourovka Problem 21.10)",
    field: "Group theory, finite presentations & geometric group theory",
    date: "May 11, 2026",
    isoDate: "2026-05-11",
    outcome: "Proved",
    status: "Accepted by the Journal of Group Theory after referee review; revised proof incorporates referee extensions",
    score: 3,
    ai: "Google DeepMind's Gemini 3.1 Pro-based AI co-mathematician proposed the core construction and proof, detected a flaw in its first argument, confirmed Marc Lackenby's human fix, wrote up the repair and later checked and corrected the manuscript. Lackenby added the just-(FA) and just-(T) extensions; the referee supplied further extensions.",
    summary:
      "Proves that every finite group has a finite presentation in which deleting any relation makes the presented group infinite, resolving Kourovka Notebook Problem 21.10. The construction in fact gives stronger just-(FA) and just-small presentations for broad classes of finitely presented groups.",
    importance:
      "3/5: resolves a named open problem in group theory and produces a stronger general construction. Acceptance after specialist referee review, including substantive referee extensions, supports Established status.",
    source: "https://arxiv.org/abs/2605.10402",
    sourceLabel: "View the accepted proof and detailed AI methodology",
    addedDate: "November 5, 2026",
    addedIsoDate: "2026-11-05",
  },
  {
    title: "Kaplansky Conjectures for Torsion-Free Hyperbolic Groups in Positive Characteristic",
    field: "Group theory, group rings & formal verification",
    date: "November 3, 2026",
    isoDate: "2026-11-03",
    outcome: "Disproved",
    status: "Main theorem for every prime formalized in Lean 4; intended-statement interpretation remains the principal trust boundary",
    score: 5,
    ai: "The construction and proof build decisively on OpenAI's AI-generated characteristic-two counterexample and exclusion machinery. The authors and S. V. Ivanov developed the odd-characteristic signed cancellation; Nidhal Mghirbi formalized the full result for every prime in Lean 4.",
    summary:
      "For every prime p, constructs a finitely presented torsion-free word-hyperbolic group whose group algebra over characteristic p is not directly finite and therefore violates all four Kaplansky conjectures. The odd-characteristic groups are new, and the characteristic-two case gains hyperbolicity.",
    importance:
      "5/5: settles the positive-characteristic version for a central class of groups and supplies the first torsion-free hyperbolic counterexamples. The main existence theorem and its algebraic consequences are kernel-checked in Lean, supporting Established status.",
    source: "https://arxiv.org/abs/2611.04599",
    secondarySource: "https://github.com/Apsiape/kaplansky-conjectures-hyperbolic-groups/tree/v1.0.3/lean/KaplanskyLean",
    sourceLabel: "View the paper and verification scope",
    secondarySourceLabel: "Inspect the Lean 4 formalization",
    addedDate: "November 4, 2026",
    addedIsoDate: "2026-11-04",
  },
  {
    title: "Kung–Traub Conjecture",
    field: "Numerical analysis, root-finding complexity & formal verification",
    date: "September 20, 2026",
    isoDate: "2026-09-20",
    outcome: "Proved",
    status: "Full paper theorems formally verified in Lean 4 and checked against the manuscript",
    score: 4,
    ai: "ChatGPT 6 assisted the complete Lean formalization, while ChatGPT 5.6 and 6 also helped discuss and check parts of the mathematical argument. Matthew J. Colbrook reviewed every argument and used Lean 4 Comparator to confirm that the formal statements match the paper, with no unproved axioms added.",
    summary:
      "Proves the 1974 Kung–Traub conjecture: a deterministic stationary root-finding method without memory that uses at most n real scalar function or derivative evaluations per iteration cannot have universal local order above 2^(n−1). The proof allows adaptive evaluation points and derivative orders and includes sharper grouped and complex-valued variants.",
    importance:
      "4/5: settles a fifty-year-old optimal-complexity conjecture for iterative root finding under very general evaluation rules. The released kernel-checked formalization supports Established status.",
    source: "https://arxiv.org/abs/2610.40660",
    secondarySource: "https://github.com/MColbrook/Kung-Traub_conjecture",
    sourceLabel: "View the proof and formal-verification account",
    secondarySourceLabel: "Inspect the Lean 4 development",
    addedDate: "November 3, 2026",
    addedIsoDate: "2026-11-03",
  },
  {
    title: "Kervaire and Kervaire–Laudenbach Conjectures",
    field: "Group theory, equations over groups & formal verification",
    date: "October 30, 2026",
    isoDate: "2026-10-30",
    outcome: "Proved",
    status: "Independently confirmed by a named group theorist and recorded as solved in the official Kourovka Notebook update",
    score: 4,
    ai: "An internal OpenAI mathematics model produced the proof. The single-relator case was formalized in Lean, and group theorist N. V. Bogachev independently confirmed the general argument before the Kourovka Notebook editors marked Problems 17.94 and 18.87(a) solved.",
    summary:
      "Proves the Kervaire conjecture that every nonsingular equation over a nontrivial group has a solution over that group, together with the Kervaire–Laudenbach strengthening for systems of equations under the corresponding rank condition.",
    importance:
      "4/5: resolves two long-standing problems about equations over groups. Named specialist confirmation and the official problem-list update provide substantial external scrutiny, while only the single-relator part currently has a public machine-checked proof.",
    source:
      "https://kourovkanotebookorg.wordpress.com/wp-content/uploads/2026/10/21upd-3.pdf",
    secondarySource:
      "https://github.com/openai/math/blob/main/preprints/The-Kervaire-Theorem-for-Groups-September-24-2026/The-Kervaire-Theorem-for-Groups-September-24-2026.pdf",
    sourceLabel: "View the official Kourovka Notebook confirmation",
    secondarySourceLabel: "View OpenAI's proof and Lean-verification account",
    addedDate: "October 31, 2026",
    addedIsoDate: "2026-10-31",
  },
  {
    title: "Pure Semisimplicity Conjecture",
    field: "Representation theory, module theory & formal verification",
    date: "October 29, 2026",
    isoDate: "2026-10-29",
    outcome: "Disproved",
    status: "Main counterexample theorem fully formalized in Lean 4 and independently checked by the author",
    score: 4,
    ai: "GPT-6 Astra developed the criterion, construction and main proof. Junpeng Ren independently verified the arguments, while GPT-6.1 Sol and Claude Opus 5.5 assisted a Lean 4 formalization that replays from imported declarations using only standard axioms.",
    summary:
      "Constructs a left pure-semisimple ring that is not of finite representation type, disproving the pure semisimplicity conjecture. The construction converts an infinite locally finite quiver with controlled path relations into the required module-theoretic counterexample.",
    importance:
      "4/5: settles a major representation-theoretic conjecture that had remained open for decades. A complete machine-checked main theorem and released source code support Established status, though broader specialist commentary is still limited.",
    source: "https://arxiv.org/abs/2610.39883",
    secondarySource: "https://github.com/oasisss6666/pure-semisimplicity-lean",
    sourceLabel: "View the paper and formal-verification statement",
    secondarySourceLabel: "View the Lean 4 development",
    addedDate: "October 31, 2026",
    addedIsoDate: "2026-10-31",
  },
  {
    title: "Spectral Isometry Conjecture for Unital C*-Algebras",
    field: "Operator algebras, spectral geometry & Jordan structure",
    date: "October 29, 2026",
    isoDate: "2026-10-29",
    outcome: "Proved",
    status: "AI proof independently digested into a concise human proof by two operator-algebra specialists",
    score: 4,
    ai: "GPT-6 Astra found the proof. Matthew J. Colbrook and George Stepaniants independently extracted the argument, verified its steps and rewrote it as a self-contained nine-page human proof.",
    summary:
      "Proves that every unital surjective complex-linear spectral isometry between unital C*-algebras is a Jordan isomorphism. In the non-unital case it is a central-unitary multiple of one, settling the long-standing spectral isometry conjecture.",
    importance:
      "4/5: gives a broad structural classification for spectrum-preserving maps on C*-algebras. The two-author specialist reconstruction provides substantial human checking, though no formalization or further independent audit is yet available.",
    source: "https://arxiv.org/abs/2610.40470",
    sourceLabel: "View the specialist proof and AI-use statement",
    addedDate: "October 30, 2026",
    addedIsoDate: "2026-10-30",
  },
  {
    title: "Serre's Conjecture on the Artin Character",
    field: "Algebraic geometry, commutative algebra & Artin characters",
    date: "October 28, 2026",
    isoDate: "2026-10-28",
    outcome: "Proved",
    status: "Senior specialist developed, checked and refined the AI-assisted proof into a complete manuscript",
    score: 4,
    ai: "Mark Kisin used GPT-6 Astra extensively to find the proof and prepare a first draft, then invested substantial specialist effort in understanding, checking and refining every part of the final argument.",
    summary:
      "Proves the mixed-characteristic case of Serre's conjecture on the Artin character, completing the remaining case of the 1960 conjecture by establishing the required effectivity for local intersection multiplicities.",
    importance:
      "4/5: closes a long-standing conjecture at the intersection of arithmetic geometry and commutative algebra. The final paper reflects detailed checking by a leading specialist, though no independent formalization or second proof has yet appeared.",
    source: "https://hexagonmath.org/2610.00597v1",
    sourceLabel: "View the proof and detailed human-checking account",
    addedDate: "October 31, 2026",
    addedIsoDate: "2026-10-31",
  },
  {
    title: "Structure of Khovanov Local Equivalence Groups",
    field: "Knot theory, Khovanov homology & smooth concordance",
    date: "October 27, 2026",
    isoDate: "2026-10-27",
    outcome: "Classified",
    status: "Specialist author checked the AI-developed results; no independent audit or formalization located",
    score: 4,
    ai: "Anthropic Claude models carried out most of the research with modest prompting from Robert Lipshitz. Lipshitz checked the results, supplied corrections where noted and wrote the final paper.",
    summary:
      "Determines substantial new structure in Khovanov local-equivalence groups, including independent infinite 2-torsion subgroups, infinite-rank free direct summands and at least six new integer-valued smooth-concordance homomorphisms.",
    importance:
      "4/5: answers explicit structural questions from earlier work and adds several new concordance invariants. A leading specialist performed detailed checking, but independent scrutiny and machine verification are still absent.",
    source: "https://arxiv.org/abs/2610.37595",
    sourceLabel: "View the paper and detailed AI-use statement",
    addedDate: "October 29, 2026",
    addedIsoDate: "2026-10-29",
  },
  {
    title: "Smale's Mean Value Problem",
    field: "Complex analysis, polynomial critical points & interval arithmetic",
    date: "October 26, 2026",
    isoDate: "2026-10-26",
    outcome: "Disproved",
    status: "AI counterexample independently digested by two specialists, with an explicit example verified by interval arithmetic",
    score: 5,
    ai: "GPT-6 Astra found the original counterexample. Tom Adamczewski and Matthew J. Colbrook independently extracted the geometric mechanism, developed a human proof and certified an explicit degree-29,984 example by interval arithmetic.",
    summary:
      "Disproves Smale's mean value conjecture by turning a boundary-geometric re-entry mechanism into polynomial counterexamples in every sufficiently large degree, while also describing the critical points and their limiting distribution.",
    importance:
      "5/5: resolves a prominent long-standing problem in complex analysis with both a conceptual human explanation and a rigorous explicit certificate. The independent reconstruction goes well beyond merely restating the AI output.",
    source: "https://arxiv.org/abs/2610.36158",
    sourceLabel: "View the independent specialist analysis",
    addedDate: "October 28, 2026",
    addedIsoDate: "2026-10-28",
  },
  {
    title: "Harary–Hill Conjecture",
    field: "Topological graph theory & crossing numbers",
    date: "October 25, 2026",
    isoDate: "2026-10-25",
    outcome: "Proved",
    status: "OpenAI proof independently reconstructed, simplified and extended in a complete specialist exposition",
    score: 5,
    ai: "OpenAI's mathematics system produced the original proof. Combinatorics specialist Martin Balko independently worked through it, streamlined several difficult steps and combined it with known reductions for further graph families.",
    summary:
      "Proves the Harary–Hill formula for the crossing number of every complete graph K_n, settling the long-standing conjecture that the standard construction has the minimum possible number of crossings.",
    importance:
      "5/5: resolves a central problem in topological graph theory open since the 1960s. The independent 16-page specialist reconstruction supplies substantial human scrutiny and also determines crossing numbers for several related graph families.",
    source: "https://arxiv.org/abs/2610.34444",
    sourceLabel: "View the independent specialist exposition",
    addedDate: "October 27, 2026",
    addedIsoDate: "2026-10-27",
  },
  {
    title: "Propeller Conjecture",
    field: "Gaussian geometry, probability & approximation algorithms",
    date: "October 23, 2026",
    isoDate: "2026-10-23",
    outcome: "Proved",
    status: "OpenAI's proof independently simplified and strengthened in a complete specialist manuscript",
    score: 4,
    ai: "OpenAI's mathematics system produced the original proof. Steven Heilman independently reworked it into a shorter human proof, removed the epsilon-net computer search from the three-dimensional case and established the equality classification.",
    summary:
      "Proves the Khot–Naor propeller conjecture: for every measurable partition of Euclidean space, the sum of the squared Gaussian centroid lengths is at most 9/(8π), with equality only for three 120-degree planar sectors, up to the natural symmetries and products.",
    importance:
      "4/5: settles a 2008 Gaussian-partition conjecture with consequences for approximation algorithms and Grothendieck-type inequalities. The independent specialist proof supplies substantial human scrutiny and strengthens the original AI result.",
    source: "https://arxiv.org/abs/2610.32158",
    sourceLabel: "View the independent specialist proof",
    addedDate: "October 26, 2026",
    addedIsoDate: "2026-10-26",
  },
  {
    title: "Frame-Indifferent Rank-One Convexity Does Not Imply Quasiconvexity in Three Dimensions",
    field: "Calculus of variations, nonlinear elasticity & formal verification",
    date: "October 22, 2026",
    isoDate: "2026-10-22",
    outcome: "Disproved",
    status: "Main theorems formally verified in Lean 4; authors checked the mathematical proof and its formal statements",
    score: 4,
    ai: "Claude Opus 5.5 assisted the construction, proofs, symbolic and numerical calculations, then wrote the entire Lean 4 formalization under the authors' guidance. The authors checked every paper argument and the formal theorem statements.",
    summary:
      "Constructs a smooth frame-indifferent energy density on 3×3 matrices that is rank-one convex but not quasiconvex, giving the first known counterexample compatible with the left-rotation invariance required in nonlinear elasticity.",
    importance:
      "4/5: resolves a structural open question at the interface of the calculus of variations and elasticity. The explicit construction and released kernel-checked formalization make the result unusually reproducible; the stronger isotropic case remains open.",
    source: "https://arxiv.org/abs/2610.31886",
    secondarySource: "https://github.com/sergioconti/so3-r1c-and-not-qc",
    sourceLabel: "View paper and verification statement",
    secondarySourceLabel: "View the Lean 4 formalization",
    addedDate: "October 26, 2026",
    addedIsoDate: "2026-10-26",
  },
  {
    title: "Barnette's Conjecture",
    field: "Graph theory, planar graphs & Hamiltonian cycles",
    date: "October 21, 2026",
    isoDate: "2026-10-21",
    outcome: "Proved",
    status: "AI proof independently rebuilt and statement-checked, with a complete specialist exposition",
    score: 5,
    ai: "OpenAI generated the proof. Graph theorist Zhentao Li wrote a self-contained 14-page human exposition, while Cameron Nottingham independently rebuilt the Lean development, checked it against the intended statement and successfully compiled all 8,955 jobs using only standard axioms.",
    summary:
      "Proves that every 3-connected cubic bipartite planar graph has a Hamiltonian cycle, settling Barnette's long-standing conjecture.",
    importance:
      "5/5: resolves a prominent conjecture about Hamiltonicity in planar graphs. The independent executable reconstruction and full specialist exposition provide unusually strong verification for an AI-originated result.",
    source: "https://arxiv.org/abs/2610.30490",
    secondarySource: "https://github.com/cjnott1999/barnette-conjecture",
    sourceLabel: "View the specialist exposition",
    secondarySourceLabel: "View the independent Lean reconstruction",
    addedDate: "October 23, 2026",
    addedIsoDate: "2026-10-23",
  },
  {
    title: "Imaginary Quadratic Fields of Class Number at Most 2000",
    field: "Number theory, class groups & formal verification",
    date: "October 15, 2026",
    isoDate: "2026-10-15",
    outcome: "Classified",
    status: "Exact unconditional classification; decisive zero-free input formalized in Lean and checked by two kernels",
    score: 4,
    ai: "An OpenAI-derived zero-free argument supplied the decisive new analytic input. Iwao Kimura made the estimates explicit and formalized the discriminant bound in Lean; the authors report checks by two independent kernels and disclose additional AI assistance throughout the project.",
    summary:
      "Determines all 16,453,493 imaginary quadratic fields with class number at most 2000, with largest absolute discriminant 1,062,350,083. The result makes unconditional lists and counts that had previously depended on the generalized Riemann hypothesis.",
    importance:
      "4/5: extends an exact unconditional classification from class number 100 to 2000 and releases reproducible code and data. The machine-checked analytic bound supports Established status.",
    source: "https://arxiv.org/abs/2610.21511",
    sourceLabel: "View paper, verification and data links",
    addedDate: "October 23, 2026",
    addedIsoDate: "2026-10-23",
  },
  {
    title: "Nagata Conjecture",
    field: "Algebraic geometry, plane curves & interpolation",
    date: "October 21, 2026",
    isoDate: "2026-10-21",
    outcome: "Proved",
    status: "AI-originated proof reorganized, simplified and checked in a complete specialist exposition",
    score: 5,
    ai: "OpenAI's mathematics system generated the original proof. Algebraic geometer Jenia Tevelev then reconstructed the argument, simplified its architecture and wrote a self-contained human proof of the intended conjecture.",
    summary:
      "Proves Nagata's conjecture for at least ten very general points in the projective plane: every plane curve through the points with equal multiplicity has degree at least the square root of the number of points times that multiplicity.",
    importance:
      "5/5: resolves a central 1959 problem connecting linear systems, interpolation and birational geometry. The detailed specialist reconstruction supplies substantial human scrutiny beyond the original AI manuscript.",
    source: "https://arxiv.org/abs/2610.30050",
    sourceLabel: "View Tevelev's checked and simplified proof",
    addedDate: "October 22, 2026",
    addedIsoDate: "2026-10-22",
  },
  {
    title: "Kozma–Nitzan Conjecture on Critical Percolation",
    field: "Probability, percolation theory & harmonic analysis",
    date: "October 21, 2026",
    isoDate: "2026-10-21",
    outcome: "Proved",
    status: "AI-originated proof independently reconstructed in a complete specialist exposition",
    score: 5,
    ai: "OpenAI supplied the proof. Probability theorist Jean-Baptiste Gouéré independently worked through the argument and wrote a complete human exposition with the theorem, lemmas and estimates made explicit.",
    summary:
      "Proves the Kozma–Nitzan decay conjecture for the critical two-point function. As a consequence, critical Bernoulli bond percolation on the integer lattice has no infinite cluster in every dimension at least two, closing the dimensions left between the classical planar and high-dimensional results.",
    importance:
      "5/5: settles a major all-dimensional critical-percolation question. A full specialist reconstruction provides the detailed human checking required for Established status.",
    source: "https://arxiv.org/abs/2610.30063",
    sourceLabel: "View Gouéré's specialist exposition",
    addedDate: "October 22, 2026",
    addedIsoDate: "2026-10-22",
  },
  {
    title: "Matrix-Multiplication Exponent at Most 9/4 over Every Field",
    field: "Algebraic complexity, matrix multiplication & formal verification",
    date: "October 21, 2026",
    isoDate: "2026-10-21",
    outcome: "Improved",
    status: "Human specialist proof plus multiple independent Lean formalizations of the core bound",
    score: 5,
    ai: "OpenAI discovered the original complex-field argument. Three complexity researchers reconstructed and generalized it to every field and rectangular exponents; independent teams produced several Lean proofs of the central inequality.",
    summary:
      "Proves that the matrix-multiplication exponent is at most 9/4 over every field, extends the construction to rectangular matrix multiplication and identifies a sharp operational barrier for this method.",
    importance:
      "5/5: gives a field-uniform improvement to one of theoretical computer science's most important quantitative frontiers. The result has an unusually strong verification chain: a detailed human generalization and multiple independent machine-checked proofs.",
    source: "https://arxiv.org/abs/2610.30054",
    sourceLabel: "View specialist proof, generalization and verification history",
    addedDate: "October 22, 2026",
    addedIsoDate: "2026-10-22",
  },
  {
    title: "Small Cohen–Macaulay Counterexamples in Every Dimension at Least Three",
    field: "Commutative algebra, singularities & algebraic geometry",
    date: "October 21, 2026",
    isoDate: "2026-10-21",
    outcome: "Disproved",
    status: "AI-originated mechanism checked and generalized with complete specialist proofs",
    score: 5,
    ai: "An OpenAI manuscript supplied the core variance identity and the initial counterexample mechanism. Cristian Anghel checked the construction and developed complete human proofs extending it to all dimensions at least three.",
    summary:
      "Constructs complete local domains with isolated singularities and no small Cohen–Macaulay modules in every dimension at least three, disproving the expected existence statement throughout that range.",
    importance:
      "5/5: resolves a foundational existence problem in commutative algebra far beyond one isolated example. The new specialist manuscript gives complete proofs of both the base mechanism and its all-dimensional extension.",
    source: "https://arxiv.org/abs/2610.30027",
    sourceLabel: "View checked proof and all-dimensional generalization",
    addedDate: "October 22, 2026",
    addedIsoDate: "2026-10-22",
  },
  {
    title: "Separation of Microstates and Non-Microstates Free Entropy",
    field: "Operator algebras, free probability & information geometry",
    date: "October 19, 2026",
    isoDate: "2026-10-19",
    outcome: "Disproved",
    status: "AI-originated counterexample independently reconstructed and extended in a detailed specialist manuscript",
    score: 5,
    ai: "OpenAI's October mathematics release produced the first example with finite microstates free entropy χ strictly below non-microstates free entropy χ*. David Jekel then built and checked a closely related example and exposed the Fisher-information mechanism.",
    summary:
      "A long-standing expectation that the two principal versions of Voiculescu's free entropy might agree is false even for Connes-embeddable variables with finite χ. The specialist follow-up also proves an explicit separation between free Fisher information and the large-matrix limit of classical Fisher information.",
    importance:
      "5/5: resolves a foundational open problem in free probability and changes the expected large-deviation picture for random matrices. The independent 32-page expert treatment supplies substantial human scrutiny and a variant proof rather than merely restating the AI manuscript.",
    source: "https://arxiv.org/abs/2610.27243",
    sourceLabel: "View independent specialist reconstruction and extension",
    addedDate: "October 21, 2026",
    addedIsoDate: "2026-10-21",
  },
  {
    title: "Macroscopic Geroch and Hyperbolic Conjectures in Dimension Two",
    field: "Differential geometry, scalar curvature & systolic geometry",
    date: "August 31, 2026",
    isoDate: "2026-08-31",
    outcome: "Proved",
    status: "AI-generated proof checked and reworked by two differential-geometry specialists",
    score: 4,
    ai: "ChatGPT-5.6 Pro produced the results and fundamental proof strategy without significant author assistance. Otis Chodosh and Noa Vikman checked and reworked the proof and wrote the human exposition.",
    summary:
      "Proves the generalized Geroch conjecture and the corresponding hyperbolic volume conjecture in dimension two, giving sharp macroscopic scalar-curvature and volume-growth obstructions for tori and closed hyperbolic surfaces.",
    importance:
      "4/5: settles two geometric conjectures in the full two-dimensional case. The October revision makes the unusually strong provenance explicit and provides detailed checking by two relevant human experts, satisfying the archive's Established threshold.",
    source: "https://arxiv.org/abs/2609.00186",
    sourceLabel: "View checked human presentation of the AI proof",
    addedDate: "October 21, 2026",
    addedIsoDate: "2026-10-21",
  },
  {
    title: "Two Torus-Polynomial Open Problems",
    field: "Circuit complexity, Boolean functions & formal verification",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Proved",
    status: "Both main results released as Lean 4 proofs in the public circuit-complexity library, including the required explicit approximate-degree bound",
    score: 3,
    ai: "GPT-6 Astra discovered the arguments and formalized them in Lean using Saint Wesonga's circuit-complexity framework; the author selected the questions, checked the proof development and wrote the exposition.",
    summary: "Answers two open problems of Krishan and Vishwanathan: bounded three-valued lifts cannot give low-degree torus approximations to Majority, and every Boolean function has an explicit degree-at-most n−1 torus approximation with the optimal parity-dependent error.",
    importance: "3/5: closes two precise questions in an approach to the major ACC⁰-versus-Majority problem and supplies reproducible kernel-checked proofs. It does not itself separate Majority from ACC⁰.",
    source: "https://arxiv.org/abs/2610.19174",
    secondarySource: "https://github.com/formalcs/circuit-complexity/releases/tag/release%2F0.2.0",
    sourceLabel: "View theorem and formalization scope",
    secondarySourceLabel: "View released Lean proofs",
    addedDate: "October 16, 2026",
    addedIsoDate: "2026-10-16",
  },
  {
    title: "Rational Exponents Conjecture",
    field: "Extremal graph theory",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Proved",
    status: "Full proof reconstructed, explained and checked in a specialist manuscript by eight extremal-combinatorics researchers; no formal proof",
    score: 5,
    ai: "GPT-6 Astra found the proof during an Epoch AI research benchmark. David Conlon, Oliver Janzer, Tao Jiang, Jaehoon Kim, Joonkyung Lee, Hong Liu, Sean Longbrake and Liana Yepremyan then produced the mathematical exposition and situated every ingredient.",
    summary: "For every rational r between 1 and 2, there is a graph H whose extremal number grows as Theta(n^r). This proves the Erdős–Simonovits rational exponents conjecture for single forbidden graphs, removing the degeneracy obstacle left by the earlier finite-family result.",
    importance: "5/5: closes a central program in extremal graph theory. The unusually broad specialist author team provides substantial human scrutiny of the AI-originated proof, although the result remains a new preprint rather than a machine-checked development.",
    source: "https://arxiv.org/abs/2610.18713",
    sourceLabel: "View the eight-author proof",
    addedDate: "October 15, 2026",
    addedIsoDate: "2026-10-15",
  },
  {
    title: "GPT-6 Astra's 1.844 LMP Approximation and 1.8 Barrier",
    field: "Approximation algorithms, facility location & k-median",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Improved",
    status: "The two AI-originated claims in Remark 1.5 have public Lean proofs; this entry does not attribute the paper's separate human-only 1.9499 analysis to AI",
    score: 4,
    ai: "GPT-6 Astra found a 13-term bidding function with LMP ratio 1.844, proved that every admissible bidding function in this framework has factor-revealing value at least 1.8, and generated Lean certificates for both claims.",
    summary: "Improves the factor revealed by the paper's generalized-bidding framework from 1.9499 to 1.844 and proves that the same framework cannot go below 1.8 without a new idea. These are facility-location LMP guarantees used inside the broader better-than-2 k-median program, not by themselves a 1.844 approximation for exact k-median.",
    importance: "4/5: provides both a stronger certified bound and a certified limitation on a promising approximation framework. The scope is deliberately narrow: the surrounding k-median theorems were developed by the human authors without AI.",
    source: "https://arxiv.org/abs/2610.18144",
    secondarySource: "https://github.com/epfl-thl2/project-k-median",
    sourceLabel: "View manuscript and exact scope",
    secondarySourceLabel: "View Lean certificates",
    addedDate: "October 15, 2026",
    addedIsoDate: "2026-10-15",
  },
  {
    title: "Exact Selection Complexity: V₇(16) = 28",
    field: "Selection algorithms, decision trees & formal verification",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Demonstrated",
    status: "Exact decision-graph certificates checked by an independent verifier; all new bounds also formalized in Lean and archived with code",
    score: 3,
    ai: "AI coding assistants implemented the exhaustive search software and produced first proof drafts under the author's direction; the resulting certificates and formal proofs make the mathematical claims independently checkable.",
    summary: "Determines that selecting the seventh-smallest of 16 elements needs exactly 28 comparisons and that selecting the fifth-smallest of 17 needs exactly 27, together with several new upper bounds. The upper bounds are explicit decision graphs rather than heuristic search outputs.",
    importance: "3/5: settles concrete long-open exact comparison counts and supplies unusually strong reproducibility through certificates, a static checker and Lean. The result is precise but narrower than the major structural conjectures in the archive.",
    source: "https://arxiv.org/abs/2610.18740",
    secondarySource: "https://github.com/JCremerr/selection-7-of-16",
    sourceLabel: "View proof and AI disclosure",
    secondarySourceLabel: "View code, certificates and Lean",
    addedDate: "October 15, 2026",
    addedIsoDate: "2026-10-15",
  },
  {
    "title": "Truly Subquadratic 3SUM and Truly Subcubic APSP",
    "field": "Fine-grained complexity & graph algorithms",
    "date": "October 5, 2026",
    "isoDate": "2026-10-05",
    "addedDate": "October 9, 2026",
    "addedIsoDate": "2026-10-09",
    "outcome": "Disproved",
    "score": 5,
    "status": "Central deterministic theorems and all relied-on lemmas machine-checked in public Lean 4/Mathlib; the specialist authors reconstructed, simplified and extended the AI-discovered algorithm",
    "ai": "An internal Anthropic research model autonomously discovered the core thin-matrix-product algorithm during a 16-million-output-token session with no human input. A separate Anthropic model later formalized the main results in Lean.",
    "summary": "Gives deterministic O(n^1.9992) time for integer 3SUM and O(n^2.9995) time for directed integer-weight all-pairs shortest paths, the first polynomial improvements over their textbook bounds. This refutes the standard 3SUM and APSP hypotheses and, through reductions, several related fine-grained-complexity hypotheses.",
    "importance": "5/5: breaks two foundational fine-grained-complexity barriers underlying many conditional lower bounds. The paper carefully separates the AI-shared core algorithm from the authors' new data-structure extension and reductions; the formalization covers the stated 3SUM, Exact Triangle, APSP and zero-weight clique bounds.",
    "source": "https://arxiv.org/abs/2610.06783",
    "secondarySource": "https://github.com/anthropics/formal-math/tree/main/3sum-apsp",
    "sourceLabel": "View specialist manuscript",
    "secondarySourceLabel": "View Lean certification"
  },
  {
    "title": "Linear Hadwiger Conjecture",
    "field": "Graph coloring & graph minors",
    "date": "October 4, 2026",
    "isoDate": "2026-10-04",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Proved",
    "score": 4,
    "status": "Full unconditional Lean formalization with documented successful clean CI build and dependency audit; not rebuilt in this review",
    "ai": "GPT-6 Astra found the central proof and bootstrap under Sergey Norin and Raphael Steiner's research directions; the authors wrote the exposition. Codex 6 Sol and Astra formalized the proof and its graph-theoretic inputs.",
    "summary": "Proves that an absolute constant C exists such that every finite Kₜ-minor-free graph is Ct-colorable. The arXiv manuscript was submitted October 4. The public Lean theorem uses Mathlib graph and coloring definitions and explicitly defined clique-minor branch sets.",
    "importance": "4/5: completes the long-running search for an asymptotically linear coloring bound. The repository documents a fresh September 25 build and audits with only standard Lean axioms, including proofs of the required inputs. This is the linear version, not the full Hadwiger conjecture; neither an optimized constant nor an executable coloring algorithm is supplied.",
    "source": "https://arxiv.org/abs/2610.05291",
    "secondarySource": "https://github.com/snorin239/LinearHadwiger",
    "tertiarySource": "https://github.com/snorin239/LinearHadwiger/actions/runs/36144270677",
    "sourceLabel": "View manuscript",
    "secondarySourceLabel": "View complete Lean formalization",
    "tertiarySourceLabel": "View recorded clean build"
  },
  {
    "title": "Strict Gaussian Ellipsoid-Fitting Threshold",
    "field": "Probability & random convex geometry",
    "outcome": "Proved",
    "score": 4,
    "status": "Proof checked and refined by four named mathematicians; independent concurrent papers establish the same strict threshold",
    "ai": "Muse Spark 1.1/1.2 Thinking Mode developed proof strategies and candidate arguments with Aykut Arslan; human reviewers corrected and refined the proof",
    "summary": "For n independent Gaussian points in dimension d, an exact positive-definite ellipsoid fit exists with high probability strictly below n/d² = 1/4; above that threshold even positive-semidefinite fitting fails. The critical window remains unresolved.",
    "importance": "Resolves the strict-threshold form of the Saunderson–Parrilo–Willsky conjecture. Independent August 2026 proofs corroborate the result; this is an independently developed AI-assisted proof, not a claim of publication priority.",
    "source": "https://ai.meta.com/research/publications/the-strict-threshold-for-gaussian-ellipsoid-fitting/",
    "secondarySource": "https://arxiv.org/abs/2608.10184",
    "secondarySourceLabel": "Read an independent threshold proof",
    "date": "October 2, 2026",
    "isoDate": "2026-10-02",
    "addedDate": "October 5, 2026",
    "addedIsoDate": "2026-10-05",
    "sourceLabel": "Read the manuscript and AI contribution statement"
  },
  {
    "title": "Finite-Time Blow-Up for Radial Mass-Critical Biharmonic NLS",
    "field": "Partial differential equations & nonlinear dispersive analysis",
    "outcome": "Proved",
    "score": 4,
    "status": "Detailed specialist review by Fazel Hadadifard and Salem Selim; human-refined proof, without claimed machine formalization",
    "ai": "Muse Spark 1.1/1.2 Thinking Mode helped Leonard Dinh develop calculations, candidate arguments and proof revisions; Dinh supplied the problem and key ideas",
    "summary": "In dimensions N ≥ 2, every radial H² solution of the focusing mass-critical biharmonic nonlinear Schrödinger equation with negative energy blows up in finite time in both time directions, ruling out infinite-time-only growth.",
    "importance": "Settles the radial negative-energy question left open by Boulenger and Lenzmann in 2015, using localized virial estimates and a Riccati argument. The theorem concerns this precise equation and hypothesis set, not arbitrary wave collapse.",
    "source": "https://ai.meta.com/research/publications/finite-time-blow-up-of-radial-negative-energy-solutions-for-the-mass-critical-biharmonic-nonlinear-schrodinger-equation/",
    "date": "October 2, 2026",
    "isoDate": "2026-10-02",
    "addedDate": "October 5, 2026",
    "addedIsoDate": "2026-10-05",
    "sourceLabel": "Read the manuscript and AI contribution statement"
  },
  {
    "title": "Kida's Semiabelian–Monomial Conjecture",
    "field": "Finite groups & computational algebra",
    "outcome": "Disproved",
    "score": 3,
    "status": "Explicit order-384 counterexample checked by the authors and two additional mathematicians; GAP search and outputs supplied",
    "ai": "Muse Spark generated the GAP search program that found SmallGroup(384,20127); Joseph Phillip Brennan and Milana Golich verified its properties and completed the argument",
    "summary": "A group with 384 elements is semiabelian but not monomial, refuting Kida's conjecture. The paper supplies an explicit recursive abelian-factor decomposition establishing the required semiabelian property.",
    "importance": "Separates two proposed classes of finite groups through a concrete, reproducible obstruction. Andres Barei and John Portin reviewed the work; a different independent Nilradical counterexample is acknowledged.",
    "source": "https://ai.meta.com/research/publications/semiabelian-groups-need-not-be-monomial/",
    "date": "October 2, 2026",
    "isoDate": "2026-10-02",
    "addedDate": "October 5, 2026",
    "addedIsoDate": "2026-10-05",
    "sourceLabel": "Read the manuscript and AI contribution statement"
  },
  {
    "title": "Exact Cycle Relaxations for Completed Length-Three Alpha-Cycles",
    "field": "Discrete optimization & multilinear polytopes",
    "outcome": "Proved",
    "score": 3,
    "status": "Proof checked, corrected and refined by Aykut Arslan and specialist reviewer Kien Trung Le",
    "ai": "Muse Spark helped reformulate the problem probabilistically, find a parity obstruction and develop the proof strategy; the mathematicians repaired gaps",
    "summary": "For completed supports of length-three alpha-cycles, the cycle-based relaxation with switched generalized triangle inequalities equals the multilinear polytope exactly when each pair-only intersection contains one vertex. Common and private blocks may have arbitrary sizes.",
    "importance": "Answers the Del Pia–Khajavirad characterization question for this structured family, identifying precisely when the relaxation loses information and when extra inequalities are necessary.",
    "source": "https://ai.meta.com/research/publications/tightness-of-the-cycle-based-relaxation-for-completed-length-three-alpha-cycles/",
    "date": "October 2, 2026",
    "isoDate": "2026-10-02",
    "addedDate": "October 5, 2026",
    "addedIsoDate": "2026-10-05",
    "sourceLabel": "Read the manuscript and AI contribution statement"
  },
  {
    "title": "Idempotent-Free Evolution Algebras Need Not Be Solvable",
    "field": "Non-associative algebra",
    "outcome": "Disproved",
    "score": 3,
    "status": "Explicit three-dimensional counterexample and replacement criterion checked by the author and Nicolás Jaramillo Torres; independent counterexamples also published",
    "ai": "Muse Spark generated the counterexample and proposed alternative characterizations and proofs; Andres Barei checked, revised and rewrote the mathematics",
    "summary": "A complex evolution algebra of dimension three has no nonzero idempotent but is not solvable, disproving the García-Martínez–Pérez-Rodríguez conjecture. A replacement solvability criterion uses idempotent subspaces instead of individual elements.",
    "importance": "Corrects a proposed structural characterization at the smallest possible counterexample dimension. Independent work by Hu and Wen corroborates the failure of the conjecture; this is an algebra result, not a biological finding.",
    "source": "https://ai.meta.com/research/publications/on-solvable-evolution-algebras-and-a-conjecture-by-garcia-martinez-and-perez-rodriguez/",
    "secondarySource": "https://arxiv.org/abs/2609.25023",
    "secondarySourceLabel": "Read independent counterexamples",
    "date": "October 2, 2026",
    "isoDate": "2026-10-02",
    "addedDate": "October 5, 2026",
    "addedIsoDate": "2026-10-05",
    "sourceLabel": "Read the manuscript and AI contribution statement"
  },
  {
    "title": "Non-Convergence in Heterogeneous Hegselmann–Krause Models",
    "field": "Dynamical systems & mathematical opinion models",
    "outcome": "Disproved",
    "score": 3,
    "status": "Explicit AI-found trajectories and counterexamples verified by the three specialist authors across two manuscripts; no machine formalization claimed",
    "ai": "Claude Opus 5.5 found the earlier auxiliary counterexamples; an AI system also helped locate the final bounded-influence non-convergent trajectory. Peter Hegarty, Damiano Ognissanti and Edvin Wedin verified the constructions and wrote the papers.",
    "summary": "An explicit synchronized bounded-influence trajectory does not converge, resolving the principal 2012 conjecture negatively. Together with the bounded-confidence counterexample and the earlier failures of freezing and pseudostability, both standard heterogeneous models can fail to converge.",
    "importance": "3/5: completes a correction of the 2012 heterogeneous opinion-dynamics framework and shows that heterogeneity can prevent convergence in both principal models. The evidence is explicit and author-checked, but not independently formalized.",
    "source": "https://arxiv.org/abs/2610.37246",
    "secondarySource": "https://arxiv.org/abs/2610.03229",
    "secondarySourceLabel": "View the earlier auxiliary counterexamples",
    "date": "October 27, 2026",
    "isoDate": "2026-10-27",
    "addedDate": "October 5, 2026",
    "addedIsoDate": "2026-10-05",
    "sourceLabel": "Read the final non-convergence manuscript"
  },
  {
    title: "Borowiecki–Broere Generalized Total Colouring Conjecture for Planar Graphs",
    field: "Graph theory, planar colouring & formal verification",
    date: "September 7, 2026",
    isoDate: "2026-09-07",
    outcome: "Proved",
    status: "All novel arguments kernel-checked in Lean 4 without sorry, admit or native_decide, relative to six explicit standard background theorems",
    score: 3,
    ai: "ChatGPT 6 Astra generated the mathematical proof; ChatGPT 5.6 Sol helped translate it into Lean 4, and the author independently checked the result",
    summary:
      "Every finite simple planar graph has a generalized total colouring with four colours. More strongly, every proper four-colouring of the vertices extends to such a colouring.",
    importance:
      "The result settles the planar case of a 1995 generalized total-colouring conjecture and sharpens it with an extension theorem. The public formalization checks the new proof while stating its six classical graph-theoretic and topological dependencies explicitly.",
    source: "https://arxiv.org/abs/2610.00091",
    sourceLabel: "View proof, formalization scope and AI disclosure",
    secondarySource: "https://github.com/jamesschreib/borowiecki-broere-conjecture",
    secondarySourceLabel: "Inspect the Lean 4 formalization",
    addedDate: "October 2, 2026",
    addedIsoDate: "2026-10-02",
  },
  {
    title: "Wormald's Conjecture on Common Transversals in Cubic Graphs",
    field: "Graph theory, perfect matchings & formal verification",
    date: "September 7, 2026",
    isoDate: "2026-09-07",
    outcome: "Disproved",
    status: "Explicit 16-vertex counterexample and infinite family kernel-checked in Lean 4 without custom axioms; the connected case remains open",
    score: 3,
    ai: "ChatGPT 6 Astra found the disconnected counterexample family and proof; ChatGPT 5.6 Sol assisted the Lean 4 formalization, which the author independently checked",
    summary:
      "A 16-vertex cubic graph has two perfect matchings with no common transversal, and the construction extends to every order 16 + 4t. This disproves Wormald's 1987 conjecture as originally stated.",
    importance:
      "The result closes the unrestricted formulation through a small, formally verified obstruction. Because the construction exploits disconnected graphs, the structurally stronger connected version is still unresolved.",
    source: "https://arxiv.org/abs/2610.00086",
    sourceLabel: "View counterexample, Lean scope and AI disclosure",
    secondarySource: "https://github.com/jamesschreib/wormald-conjecture",
    secondarySourceLabel: "Inspect the Lean 4 proof",
    addedDate: "October 2, 2026",
    addedIsoDate: "2026-10-02",
  },
  {
    title: "Tracelike Vectors for Modular Orbits in Bergman Space",
    field: "Operator algebras, automorphic forms & independent replication",
    date: "September 30, 2026",
    isoDate: "2026-09-30",
    outcome: "Proved",
    status: "Core critical-parameter construction independently obtained in a simultaneous specialist paper; the broader parameter range has one author-reviewed proof",
    score: 3,
    ai: "ChatGPT helped turn a long-stalled near-solution into the decisive infinite semidefinite system and polar-decomposition correspondence",
    summary:
      "An explicit tracelike vector is constructed at Vaughan Jones's critical parameter, and the method extends across the full admissible range 1 < s ≤ s₀. At the endpoint its group orbit is an orthonormal basis of the weighted Bergman space.",
    importance:
      "The result answers a concrete question left by Jones and identifies the implementing vector for the associated von Neumann-algebra correspondence. Abreu's independent paper confirms the endpoint theorem by a related orthonormalization method; the full-range extension remains unique to the AI-assisted paper.",
    source: "https://arxiv.org/abs/2609.39904",
    sourceLabel: "View the AI-assisted proof and disclosure",
    secondarySource: "https://arxiv.org/abs/2609.30014",
    secondarySourceLabel: "View the independent endpoint construction",
    addedDate: "October 1, 2026",
    addedIsoDate: "2026-10-01",
  },
  {
    title: "Complex Structures on the Six-Sphere",
    field: "Complex geometry, topology & independent specialist verification",
    date: "September 29, 2026",
    isoDate: "2026-09-29",
    outcome: "Proved",
    status: "Self-contained specialist proof independently verifies and substantially recasts the Claude-produced construction",
    score: 5,
    ai: "Claude produced the original 108-page construction under Levent Alpöge's direction; Philip Engel used ChatGPT while exploring it and drafting a new proof, then independently verified the mathematics",
    summary:
      "A one-parameter family of compact complex threefolds is constructed and shown to be diffeomorphic to S⁶. The proof builds a torus fibration, performs logarithmic transforms, and establishes simple connectivity and integral-homology-sphere topology.",
    importance:
      "Whether S⁶ admits a complex structure is the classical Hopf problem, open since the 1950s and marked by earlier flawed claims. Engel's independent, self-contained specialist treatment provides the strong human verification needed to treat this AI-originated construction as established.",
    source: "https://arxiv.org/abs/2609.38442",
    sourceLabel: "View the independent proof and AI disclosure",
    secondarySource: "https://alpo.ge/s6.pdf",
    secondarySourceLabel: "View the original Claude-produced manuscript",
    addedDate: "October 1, 2026",
    addedIsoDate: "2026-10-01",
  },
  {
    title: "Negative Answer to Erdős Problem #786",
    field: "Number theory, extremal multiplicative combinatorics & formal verification",
    date: "September 28, 2026",
    isoDate: "2026-09-28",
    outcome: "Disproved",
    status: "Both negative answers kernel-checked in Lean 4 against the Formal Conjectures statements; the separate harmonic-sum theorem is not formalized",
    score: 4,
    ai: "OpenAI GPT models and Anthropic Claude substantially assisted development of the proofs and the Lean formalization",
    summary:
      "Admissible subsets of {1,…,N} cannot have density tending to one: an absolute positive fraction must be omitted for all sufficiently large N. This answers the remaining distinct-products part of Erdős Problem #786 negatively.",
    importance:
      "The result closes a problem posed in 1965 about multiplicative relations among distinct integers. The exact headline claims are publicly formalized and checked by Lean's kernel, while the paper's stronger harmonic-sum estimate remains outside that certificate.",
    source: "https://arxiv.org/abs/2609.37471",
    sourceLabel: "View proof, scope and AI disclosure",
    secondarySource: "https://github.com/daizisheng/erdos-786",
    secondarySourceLabel: "Inspect the Lean formalization",
    addedDate: "September 30, 2026",
    addedIsoDate: "2026-09-30",
  },
  {
    title: "Three Open Questions on Gödel's Ontological-Argument Formalization",
    field: "Modal logic, automated reasoning & dual formal verification",
    date: "September 28, 2026",
    isoDate: "2026-09-28",
    outcome: "Proved",
    status: "Every positive result independently kernel-checked in Isabelle/HOL and Lean 4; negative results have reproducible Nitpick or explicit-model certificates",
    score: 3,
    ai: "Anthropic Claude interactively helped develop the formal proofs, hybrid-witness detector and parts of both formalizations over a large, sustained research session",
    summary:
      "Three questions left open by the 2025 Monatshefte notes on Gödel's and Scott's ontological arguments are settled after correcting a degenerate conjunction axiom. The work also proves that all 294 earlier results have object-language proofs without nominals.",
    importance:
      "The contribution resolves a cluster of specialist questions while auditing an entire formal corpus across two proof assistants. Its philosophical scope is narrow, but the unusually redundant, rebuildable verification is strong.",
    source: "https://arxiv.org/abs/2609.36279",
    sourceLabel: "View results, certificates and AI disclosure",
    addedDate: "September 30, 2026",
    addedIsoDate: "2026-09-30",
  },
  {
    title: "Crown Graphs Maximise Bipartite Representation Number",
    field: "Graph theory, word-representable graphs & formal verification",
    date: "September 24, 2026",
    isoDate: "2026-09-24",
    outcome: "Proved",
    status: "Main theorem, exact crown values and finite obstruction certificates checked in Lean 4; independent certificate verifiers and complete data released",
    score: 4,
    ai: "ChatGPT 5.5, 5.6 and 6 supplied the key obstruction classification and distinguished-coordinate argument; Codex assisted certificate generation and Lean formalization",
    summary:
      "Every bipartite graph on N ≥ 9 vertices has representation number at most ⌈N/4⌉, and balanced crown graphs attain the bound. This settles the conjecture that crown graphs maximize representation number among bipartite graphs.",
    importance:
      "The theorem gives the sharp extremal value for an established graph parameter. The complete Lean proof and separately reproducible finite certificates strongly support both the infinite reduction and exceptional cases.",
    source: "https://arxiv.org/abs/2609.35842",
    sourceLabel: "View proof and detailed AI contribution statement",
    secondarySource: "https://github.com/miinadietrich/crown_graphs_maximise",
    secondarySourceLabel: "Inspect formal proofs and certificates",
    addedDate: "September 30, 2026",
    addedIsoDate: "2026-09-30",
  },
  {
    title: "Inhomogeneous Duffin–Schaeffer Conjecture for Rational Shifts",
    field: "Diophantine approximation, metric number theory & independent replication",
    date: "September 25, 2026",
    isoDate: "2026-09-25",
    outcome: "Disproved",
    status: "AI-discovered counterexamples independently confirmed by a simultaneous specialist paper; broader residual-set claim has only the first proof",
    score: 4,
    ai: "GPT-5.6 Sol discovered the counterexample construction for the He–Liao paper; the authors checked and completed the proof",
    summary:
      "For every nonzero rational shift, there is a divergent approximating function whose inhomogeneous Duffin–Schaeffer limsup set nevertheless has measure zero. He and Liao further show that failure occurs for a residual set of shifts.",
    importance:
      "The rational-shift result disproves a natural inhomogeneous analogue of the Duffin–Schaeffer conjecture and was obtained independently at the same time by Hauke-Treuer, Maynard and Pollington. That independent agreement establishes the core counterexample; the stronger residual-set extension still rests on the AI-assisted paper.",
    source: "https://arxiv.org/abs/2609.30870",
    sourceLabel: "View the AI-assisted proof and attribution",
    secondarySource: "https://arxiv.org/abs/2609.30921",
    secondarySourceLabel: "View the independent simultaneous proof",
    addedDate: "September 29, 2026",
    addedIsoDate: "2026-09-29",
  },
  {
    title: "Irrationality of at Least One of ζ₂(7) and ζ₂(9)",
    field: "p-adic number theory, irrationality & formal verification",
    date: "September 25, 2026",
    isoDate: "2026-09-25",
    outcome: "Proved",
    status: "Headline theorem kernel-checked in Lean 4 with Mathlib; the identification with Kubota–Leopoldt values uses one cited literature lemma outside the formalization",
    score: 4,
    ai: "AI agents produced the mathematical argument and Lean development under human direction; the public registry does not enumerate the individual models",
    summary:
      "At least one of the two 2-adic zeta values ζ₂(7) and ζ₂(9) is irrational. The formal development proves the result for the corresponding Volkenborn-integral values and audits the final theorem without extra hypotheses.",
    importance:
      "Irrationality of individual p-adic zeta values remains extremely difficult. Reducing the alternative from three candidate values to two is concrete progress, and the released kernel-checked proof supports the exact stated disjunction.",
    source: "https://palomar-registry.org/entry.html?id=PALOMAR-2026-09-25-000026&version=1",
    sourceLabel: "View registry record and verification report",
    secondarySource: "https://github.com/gmDevi/zeta2-7-9-lean",
    secondarySourceLabel: "Inspect the Lean proof",
    addedDate: "September 28, 2026",
    addedIsoDate: "2026-09-28",
  },
  {
    title: "A Left PCI Left V-Domain Without the Right-Hand Properties",
    field: "Ring theory, module theory & formal verification",
    date: "September 25, 2026",
    isoDate: "2026-09-25",
    outcome: "Disproved",
    status: "Explicit construction and asymmetry theorems kernel-checked in Lean; Palomar integrity and axiom checks passed",
    score: 4,
    ai: "Anthropic Claude produced the mathematics, paper and Lean code under human direction",
    summary:
      "A countable domain is constructed that is simultaneously left PCI and a left V-domain but is not right Ore, right PCI or a right V-domain. This gives one object answering three long-standing left–right symmetry questions negatively.",
    importance:
      "The construction settles questions dating to the 1970s about whether these homological and module-theoretic properties are left–right symmetric. The complete public Lean certificate supports the exact counterexample claims.",
    source: "https://palomar-registry.org/entry.html?id=PALOMAR-2026-09-25-000005&version=1",
    sourceLabel: "View registry record and verification report",
    secondarySource: "https://github.com/vlad902/left-pci-v-domain-not-right-pci-v-domain",
    secondarySourceLabel: "Inspect the Lean development",
    addedDate: "September 28, 2026",
    addedIsoDate: "2026-09-28",
  },
  {
    title: "Khachiyan’s Ellipsoid Conjecture",
    field: "Convex geometry, optimization & formal verification",
    date: "September 23, 2026",
    isoDate: "2026-09-23",
    outcome: "Proved",
    status: "Main theorem, optimality and supporting results fully kernel-checked in Lean 4 with Mathlib",
    score: 4,
    ai: "An unnamed AI language model discovered the spectral proof in a human-directed research process and also assisted the Lean 4 formalization",
    summary:
      "Every halfspace through the center of a convex body’s maximum-volume inscribed ellipsoid reduces the maximal ellipsoid volume to at most √e/2 of the original, and circular cones show that this dimension-free constant is sharp.",
    importance:
      "The result settles Khachiyan’s conjecture with the exact optimal constant, strengthening the geometric foundation of central-cut ellipsoid methods. The released Lean development verifies the headline theorem and its sharpness.",
    source: "https://arxiv.org/abs/2609.28447",
    sourceLabel: "View proof and AI disclosure",
    secondarySource: "https://github.com/DrZhouKarl/KhachiyanEllipsoidConjecture",
    secondarySourceLabel: "Inspect the Lean verification",
    addedDate: "September 27, 2026",
    addedIsoDate: "2026-09-27",
  },
  {
    title: "Phase Retrieval from a Uniformly Discrete Point Set",
    field: "Harmonic analysis, sampling theory & formal verification",
    date: "September 23, 2026",
    isoDate: "2026-09-23",
    outcome: "Proved",
    status: "Headline existence theorem formally verified in Lean 4; public proof and code released",
    score: 4,
    ai: "GPT-5.5 supplied the decisive VC-dimension bound and enabled the first one-dimensional proof; GPT-5.4 and GPT-5.5 assisted the broader development, which the authors extended and formalized",
    summary:
      "For every Gaussian-times-polynomial window, there is a uniformly discrete set of phase-space samples whose short-time Fourier-transform magnitudes determine every L² function up to a global phase, with separation independent of the polynomial degree.",
    importance:
      "The theorem overcomes the known impossibility of lattice-based sampled phase retrieval and supplies an existence result in every dimension. The paper’s main result has a public Lean certificate.",
    source: "https://arxiv.org/abs/2609.28341",
    sourceLabel: "View paper and detailed AI attribution",
    secondarySource: "https://github.com/josefgreilhuber/DiscretePhaseRetrieval",
    secondarySourceLabel: "Inspect the Lean formalization",
    addedDate: "September 27, 2026",
    addedIsoDate: "2026-09-27",
  },
  {
    title: "Komlós Conjecture and the Beck–Fiala Square-Root Bound",
    field: "Discrepancy theory, combinatorics & probability",
    date: "September 10, 2026",
    isoDate: "2026-09-10",
    outcome: "Proved",
    status: "Original proof independently reconstructed by multiple specialist teams, including a separate elementary proof",
    score: 5,
    ai: "The Odin Automatic AI Research Agent discovered the original directional-total-variation proof; GPT-6 later helped an independent team develop and check a distinct quadratic-energy exposition",
    summary:
      "Any finite collection of Euclidean unit vectors admits signs whose signed sum has dimension-free bounded infinity norm. The original proof obtains 3√(2π), settling Komlós and yielding the conjectured O(√t) Beck–Fiala discrepancy bound.",
    importance:
      "Komlós was one of discrepancy theory’s central long-standing conjectures, and its consequence gives the correct square-root order for Beck–Fiala. Independent specialist proofs now provide substantial confirmation beyond the AI-discovered manuscript.",
    source: "https://arxiv.org/abs/2609.11189",
    sourceLabel: "View the original AI-discovered proof",
    secondarySource: "https://arxiv.org/abs/2609.20979",
    secondarySourceLabel: "View the independent elementary proof",
    tertiarySource: "https://arxiv.org/abs/2609.27172",
    tertiarySourceLabel: "View a second independent exposition",
    addedDate: "September 27, 2026",
    addedIsoDate: "2026-09-27",
  },
  {
    title: "Stochastic Domination of Gaussian Maxima by the Regular Simplex",
    field: "Probability, information theory & formal verification",
    date: "September 23, 2026",
    isoDate: "2026-09-23",
    outcome: "Proved",
    status: "Main theorem and equality characterization fully kernel-checked in Lean; complete public verification report",
    score: 4,
    ai: "GPT-5.6 Pro proved dimensions three and four; GPT-6 Pro introduced the decisive second-variation matrix; the author completed the general proof and formalized Theorem 1.1 in Lean",
    summary:
      "Among centered Gaussian vectors with unit coordinate variances, the regular-simplex correlation matrix stochastically minimizes the maximum. Equality at any positive threshold uniquely characterizes the simplex configuration, proving the full Balitskiy–Karasev–Tsigler simplex conjecture.",
    importance:
      "The theorem resolves the full simplex conjecture and now has a public end-to-end Lean certificate for the headline result, including the equality case. That combination of a new AI-assisted proof and kernel-level verification meets the established threshold.",
    source: "https://arxiv.org/abs/2609.28452",
    sourceLabel: "View paper and detailed AI attribution",
    secondarySource: "https://github.com/abhmul/full-simplex-conjecture-lean",
    secondarySourceLabel: "Inspect the complete Lean verification",
    addedDate: "September 26, 2026",
    addedIsoDate: "2026-09-26",
  },
  {
    title: "Conway’s Refinement Conjecture for Omnific Integers",
    field: "Surreal numbers, algebra & formal verification",
    date: "September 18, 2026",
    isoDate: "2026-09-18",
    outcome: "Proved",
    status: "Headline statement kernel-checked in Lean; Palomar checks passed; independent mathematical review still limited",
    score: 4,
    ai: "A month-long multi-agent ChatGPT and Claude workflow selected the problem, developed and adversarially audited the mathematics, and produced the Lean proof",
    summary:
      "Whenever ab = cd for omnific integers, there are omnific integers e, f, g and h with a = ef, b = gh, c = eg and d = fh. The released development proves both a CombinatorialGames formulation and a largely self-contained Mathlib-only formulation.",
    importance:
      "The result addresses a 50-year-old Conway conjecture about the integer part of the surreal numbers. The author explicitly invites specialist scrutiny, but the intended headline statement has a public kernel-checked certificate with constrained imports and an axiom audit.",
    source: "https://overreacted.io/how-i-vibed-a-proof-of-conways-conjecture/",
    sourceLabel: "Read the proof announcement and verification account",
    secondarySource: "https://github.com/gaearon/conway-refinement",
    secondarySourceLabel: "Inspect the Lean proof",
    tertiarySource: "https://palomar-registry.org/entry?id=PALOMAR-2026-09-03-000002&version=1",
    tertiarySourceLabel: "View Palomar registry checks",
    addedDate: "September 20, 2026",
    addedIsoDate: "2026-09-20",
  },
  {
    title: "Universal Completeness of Exponential Systems",
    field: "Harmonic analysis, Fourier uniqueness & formal verification",
    date: "September 17, 2026",
    isoDate: "2026-09-17",
    outcome: "Proved",
    status: "Main theorems and higher-dimensional versions formally verified in Lean",
    score: 4,
    ai: "GPT-5.4, GPT-5.5 and GPT-5.6 developed the constructions and extensions; Claude Fable models helped refine the arguments; Codex produced the Lean formalization",
    summary:
      "The authors construct density-one frequency sets that are complete on every measurable set of measure below one, prove that asymptotically integer perturbations cannot be universal, settle the integer-frequency problem for every density v, and identify the sharp Sobolev threshold for periodic weak gaps.",
    importance:
      "The work resolves several linked Fourier-analysis questions, including cases previously conjectured impossible below density one half. The public Lean package checks the stated results directly, including their higher-dimensional forms.",
    source: "https://arxiv.org/abs/2609.20805",
    sourceLabel: "View paper and detailed AI attribution",
    secondarySource: "https://github.com/EnricFloritMath/UniversalCompleteness",
    secondarySourceLabel: "View Lean verification",
    addedDate: "September 20, 2026",
    addedIsoDate: "2026-09-20",
  },
  {
    title: "Strong Secretary Conjecture for Linear Matroids",
    field: "Online algorithms, matroid theory & optimal stopping",
    date: "September 17, 2026",
    isoDate: "2026-09-17",
    outcome: "Proved",
    status: "Independently obtained by a separate specialist team using an essentially identical approach; both preprints public",
    score: 4,
    ai: "ChatGPT-6 Astra produced the main proof in a recorded conversation on September 15; five specialists prepared, checked and wrote the manuscript",
    summary:
      "Linear matroids admit the optimal 1/e-probability-competitive secretary guarantee, both when the matroid is known in advance and when a finite-field representation arrives online. Every element of a fixed optimal basis is selected with probability at least 1/e.",
    importance:
      "This proves the strong secretary conjecture for the broad class of linear matroids, though the conjecture for arbitrary matroids remains open. A separate team posted the same result first after developing it independently, providing unusually strong immediate confirmation.",
    source: "https://arxiv.org/abs/2609.20797",
    sourceLabel: "View the AI-assisted proof and disclosure",
    secondarySource: "https://arxiv.org/abs/2609.19118",
    secondarySourceLabel: "View the independently developed proof",
    addedDate: "September 21, 2026",
    addedIsoDate: "2026-09-21",
  },
  {
    title: "Quantum Hedetniemi Conjecture",
    field: "Quantum graph theory, operator algebras & formal verification",
    date: "September 17, 2026",
    isoDate: "2026-09-17",
    outcome: "Disproved",
    status: "All paper theorems, lemmas and propositions checked in Lean in the projective formulation; exact integer certificates released",
    score: 4,
    ai: "A generative AI system proposed the core construction and proof idea; the author verified, simplified and organized the argument",
    summary:
      "Explicit finite graphs G and H satisfy χ(G×H) ≤ 1538 < 1539 = min{χq(G), χq(H)}, disproving the claim that the quantum chromatic number of a categorical product always equals the smaller factor value. The failure extends to spatial, approximate, commuting-operator and C*-algebraic variants.",
    importance:
      "This closes the quantum version of a classical graph-product conjecture with explicit counterexamples. The released Lean development checks the graph constructions, exact certificates and the projective-formulation counterexample statements.",
    source: "https://arxiv.org/abs/2609.20690",
    sourceLabel: "View counterexample and verification scope",
    secondarySource: "https://github.com/JuliusAZeiss/Lean-Verification-and-More-Quantum-Hedetniemi-conjecture",
    secondarySourceLabel: "View Lean verification and certificates",
    addedDate: "September 20, 2026",
    addedIsoDate: "2026-09-20",
  },
  {
    title: "Uniform Turán Density of the Tetrahedron",
    field: "Extremal combinatorics, hypergraphs & exact certificates",
    date: "September 10, 2026",
    isoDate: "2026-09-10",
    outcome: "Proved",
    status: "Exact independently auditable certificate plus a separate, independently developed non-AI-assisted proof",
    score: 5,
    ai: "ChatGPT 6 Pro found the decisive tensor inequality and generated programs for its sum-of-squares expansion; Aristotle separately audited the verifier",
    summary:
      "The uniform Turán density of the complete three-uniform hypergraph on four vertices is exactly 1/2, resolving the tetrahedron problem posed by Erdős and Sós in 1982.",
    importance:
      "This was the central open case in uniform Turán theory. The AI-assisted proof has an exact integer verifier, and an independent specialist team obtained the same result by a different computer-assisted route.",
    source: "https://arxiv.org/abs/2609.11802",
    sourceLabel: "View AI-assisted proof and exact certificate",
    secondarySource: "https://arxiv.org/abs/2609.08336",
    secondarySourceLabel: "View independent proof",
    addedDate: "September 20, 2026",
    addedIsoDate: "2026-09-20",
  },
  {
    title: "Köthe’s Conjecture and Rowen’s Question",
    field: "Ring theory, nil ideals & formal verification",
    date: "September 7, 2026",
    isoDate: "2026-09-07",
    outcome: "Disproved",
    status: "Original counterexample formally verified in Lean; general countable-field construction and Rowen application checked by specialist authors",
    score: 5,
    ai: "GPT-6 Astra found the initial counterexample from a Lean statement; ChatGPT assisted the authors with the generalization and technical development",
    summary:
      "The authors construct a ring in which the sum of two nil left ideals is not nil, disproving Köthe’s conjecture and its equivalent matrix and polynomial-ring formulations. The construction also answers a question of Rowen.",
    importance:
      "Köthe’s conjecture had remained open since 1930 and is one of ring theory’s best-known nil-ideal problems. The original AI-found construction has a public Lean proof, while the paper develops it over arbitrary countable fields.",
    source: "https://arxiv.org/abs/2609.07996",
    sourceLabel: "View proof and contribution statement",
    secondarySource: "https://github.com/tadamcz/koethe",
    secondarySourceLabel: "View original construction and Lean proof",
    addedDate: "September 20, 2026",
    addedIsoDate: "2026-09-20",
  },
  {
    title: "Benjamini–Häggström–Mossel and Loebl–Nešetřil–Reed Expectation Conjectures",
    field: "Probabilistic combinatorics, graph homomorphisms & formal verification",
    date: "September 17, 2026",
    isoDate: "2026-09-17",
    outcome: "Proved",
    status: "Main results fully checked in Lean 4; author-verified natural-language proof",
    score: 4,
    ai: "GPT-6 Astra developed the proof through interaction with the author; the resulting theorems were then formalized in Lean 4",
    summary:
      "Among connected bipartite graphs of a fixed order, a path maximizes the expected range of an integer-valued graph homomorphism pinned at zero. This proves the expectation form of the Benjamini–Häggström–Mossel conjecture and implies the Loebl–Nešetřil–Reed expectation conjecture for integer 1-Lipschitz functions.",
    importance:
      "The theorem resolves two linked conjectures with one structural induction argument. The public Lean development checks the intended main statements without placeholders or problem-specific axioms, meeting the established threshold.",
    source: "https://arxiv.org/abs/2609.19728",
    sourceLabel: "View proof and AI attribution",
    secondarySource: "https://github.com/yinfengzhu7-oss/graph-indexed-random-walk-lean",
    secondarySourceLabel: "View Lean verification",
    addedDate: "September 18, 2026",
    addedIsoDate: "2026-09-18",
  },
  {
    title: "Huang–Jiang–Oblomkov Torus-Knot Identity Conjecture",
    field: "Partition theory, algebraic geometry & formal verification",
    date: "September 17, 2026",
    isoDate: "2026-09-17",
    outcome: "Proved",
    status: "Main finite identity and conjecture Lean-checked conditional on two explicit published inputs",
    score: 5,
    ai: "AxiomProver formalized the paper's main finite identity and the resulting conjecture in Lean",
    summary:
      "For every coprime pair 1 < a < b, the normalized count attached to the torus-knot singularity Xᵃ = Yᵇ equals both the Huang–Jiang–Oblomkov q-series and an explicit infinite product. A stronger finite identity links the same series to bounded cylindric partitions.",
    importance:
      "The result extends the Rogers–Ramanujan and Andrews–Gordon identities to every torus-knot singularity, including all previously unknown cases with a > 3. The certificate is strong but explicitly depends on two named theorems from the literature rather than re-formalizing them.",
    source: "https://arxiv.org/abs/2609.20567",
    sourceLabel: "View proof and certificate scope",
    secondarySource: "https://github.com/AxiomMath/HJO",
    secondarySourceLabel: "View AxiomProver Lean certificate",
    addedDate: "September 18, 2026",
    addedIsoDate: "2026-09-18",
  },
  {
    title: "Sharper Trickle-Down Spectral-Gap Theorem",
    field: "Probability, high-dimensional expanders & Markov-chain mixing",
    date: "September 17, 2026",
    isoDate: "2026-09-17",
    outcome: "Proved",
    status: "Independently obtained in a separate paper with an extremely similar argument",
    score: 3,
    ai: "GPT-5.6 Sol Ultra developed the proofs in two separate author groups",
    summary:
      "A streamlined Bochner argument strengthens the quantitative dependence of the global down-up-walk spectral gap on dimension and spectral influence, resolving an open question of Leake and Oveis Gharan.",
    importance:
      "The bound improves a widely used local-to-global mixing theorem. A separate team independently reached the same strengthening, with the same model finding a closely related argument, providing strong cross-checking despite both discoveries being AI-assisted.",
    source: "https://arxiv.org/abs/2609.19514",
    sourceLabel: "View theorem and independent-confirmation note",
    secondarySource: "https://arxiv.org/abs/2608.06172",
    secondarySourceLabel: "View the independently obtained strengthening",
    addedDate: "September 18, 2026",
    addedIsoDate: "2026-09-18",
  },
  {
    title: "Browning–Sawin Conjecture on Random Sign Hypersurfaces",
    field: "Arithmetic geometry, random polynomials & formal verification",
    date: "September 16, 2026",
    isoDate: "2026-09-16",
    outcome: "Proved",
    status: "Main results formalized in Lean; five standard results from the literature remain explicit hypotheses",
    score: 4,
    ai: "AxiomProver helped search the literature, run experiments, reject failed strategies, develop the proof and formalize its main theorems",
    summary:
      "A random degree-d hypersurface whose coefficients are independent signs is smooth with probability tending to one as d grows. The paper proves the sharper singularity bound O_n(d^{-1/2}), exponential rarity of positive-dimensional singular loci, and—when n is at least three—an exponential bound for failure of absolute irreducibility.",
    importance:
      "This resolves Browning and Sawin's conjecture and strengthens it quantitatively. The public Lean development checks the paper's principal claims while clearly exposing the five imported algebraic-geometric facts on which it relies.",
    source: "https://arxiv.org/abs/2609.18879",
    sourceLabel: "View proof and verification scope",
    secondarySource: "https://github.com/AxiomMath/BrowningSawin",
    secondarySourceLabel: "View AxiomProver Lean certificate",
    addedDate: "September 17, 2026",
    addedIsoDate: "2026-09-17",
  },
  {
    title: "Global Spectral Gap for Uniformly Randomized-Step MALA",
    field: "Probability, Markov-chain Monte Carlo & formal verification",
    date: "September 5, 2026",
    isoDate: "2026-09-05",
    outcome: "Proved",
    status: "Principal theorem-level conclusions kernel-checked in Lean without placeholders or problem-specific axioms",
    score: 4,
    ai: "ChatGPT 5.6 Sol proposed the randomized-step approach, developed the principal proof strategy and generated the simulation and Lean 4 code",
    summary:
      "For strongly log-concave targets, uniformly randomizing the MALA step size restores a near-optimal global spectral-gap lower bound of order 1/(κ√d), up to logarithmic factors, even though no single fixed step works uniformly over the same target class.",
    importance:
      "The result supplies a rigorous global convergence guarantee for a fundamental sampling algorithm and separates randomized from fixed step sizes. The September 16 revision added a complete public Lean audit of the principal statements.",
    source: "https://arxiv.org/abs/2609.05847",
    sourceLabel: "View revised paper and verification account",
    secondarySource: "https://github.com/qianqin11/spectral-gap-randomized-step-MALA",
    secondarySourceLabel: "View Lean and simulation package",
    addedDate: "September 17, 2026",
    addedIsoDate: "2026-09-17",
  },
  {
    title: "Cassels–Swinnerton-Dyer Conjecture for Cubic Surfaces",
    field: "Arithmetic geometry, cubic surfaces & zero-cycles",
    date: "September 14, 2026",
    isoDate: "2026-09-14",
    outcome: "Proved",
    status: "Two independently developed proofs, checked and combined by specialist authors",
    score: 5,
    ai: "GPT-6 Astra supplied the rational-section idea for one proof; separate GPT conversations identified the tangent-direction jump behind the second",
    summary:
      "A cubic surface over any field has a rational point exactly when it has a point of degree coprime to three, equivalently a zero-cycle of degree one. Two independent arguments settle the missing smooth characteristic-zero degree-four case, followed by extensions to arbitrary fields and singular surfaces.",
    importance:
      "This closes the cubic-surface case of a major arithmetic-geometric conjecture. The two separately originated proof routes and detailed checking by two expert authors provide substantial human scrutiny.",
    source: "https://arxiv.org/abs/2609.15930",
    sourceLabel: "View both proofs and the detailed AI disclosure",
    addedDate: "September 16, 2026",
    addedIsoDate: "2026-09-16",
  },
  {
    title: "Dimension-Free Discrete Euclidean Ball Maximal Estimates",
    field: "Harmonic analysis, discrete maximal operators & asymptotic expansions",
    date: "September 9, 2026",
    isoDate: "2026-09-09",
    outcome: "Proved",
    status: "Confirmed by two concurrent independent papers; the AI-assisted author makes no priority claim",
    score: 4,
    ai: "ChatGPT and Codex developed the decisive small-radius expansion and the complete p ≥ 2 argument; the author checked it and extended the method to 1 < p < 2",
    summary:
      "The full discrete Euclidean-ball maximal operator on integer lattices is bounded on every ℓᵖ space with 1 < p ≤ ∞ by a constant independent of dimension. This resolves a question posed by Elias Stein in the mid-1990s.",
    importance:
      "The result settles a long-standing dimension-free harmonic-analysis problem. Two independently developed concurrent papers establish the same theorem, supplying strong external confirmation while clarifying that this manuscript does not claim priority.",
    source: "https://arxiv.org/abs/2609.10083",
    sourceLabel: "View revised AI-assisted proof and priority note",
    secondarySource: "https://arxiv.org/abs/2609.08433",
    secondarySourceLabel: "View one concurrent independent proof",
    tertiarySource: "https://arxiv.org/abs/2609.10763",
    tertiarySourceLabel: "View the other concurrent proof",
    addedDate: "September 16, 2026",
    addedIsoDate: "2026-09-16",
  },
  {
    title: "Erdős–Sós Conjecture",
    field: "Extremal graph theory, tree embeddings & formal verification",
    date: "September 14, 2026",
    isoDate: "2026-09-14",
    outcome: "Proved",
    status: "Complete Lean 4 verification plus a separate simplified proof by two specialist mathematicians",
    score: 5,
    ai: "GPT-6 Astra discovered the short counting argument; human authors subsequently simplified and extended it",
    summary:
      "Every graph with average degree greater than k−2 contains every k-vertex tree. GPT-6 Astra found the decisive counting proof, closing the classical 1960s conjecture; Oliver Riordan and Alex Scott then published a shorter, independently written presentation of the argument.",
    importance:
      "This settles a central extremal-graph conjecture that resisted a complete exact proof for roughly six decades. The intended theorem has both a public Lean certificate and detailed human specialist scrutiny, so it meets the established threshold.",
    source: "https://arxiv.org/abs/2609.15893",
    sourceLabel: "View independent simplified proof",
    secondarySource: "https://www.erdosproblems.com/static/548copy.pdf",
    secondarySourceLabel: "View GPT-6 Astra's original proof",
    tertiarySource: "https://github.com/tadamcz/erdos548",
    tertiarySourceLabel: "View complete Lean verification",
    addedDate: "September 15, 2026",
    addedIsoDate: "2026-09-15",
  },
  {
    title: "Addario-Berry–Havet–Linhares Sales–Reed–Thomassé Conjecture",
    field: "Directed graph theory & oriented tree embeddings",
    date: "September 14, 2026",
    isoDate: "2026-09-14",
    outcome: "Proved",
    status: "Two independently written proofs from specialist teams, both adapting the AI-originated Erdős–Sós argument",
    score: 3,
    ai: "GPT-6 Astra supplied the core counting method; the two author groups independently adapted it to antidirected trees",
    summary:
      "Every digraph with average outdegree greater than k−2 contains every antidirected tree with k vertices. Riordan and Scott derive the theorem with minor changes to the Astra argument, while Santos, Stein and Williams independently obtained the same result a few days earlier.",
    importance:
      "The theorem resolves a 2013 conjecture and gives the sharp directed extension naturally implied by the new Erdős–Sós method. Independent agreement between two specialist groups supplies substantial external scrutiny.",
    source: "https://arxiv.org/abs/2609.15893",
    sourceLabel: "View one proof and its relation to the AI argument",
    secondarySource: "https://arxiv.org/abs/2609.09142",
    secondarySourceLabel: "View the independent proof",
    addedDate: "September 15, 2026",
    addedIsoDate: "2026-09-15",
  },
  {
    title: "Tuza's Ryser-Conjecture Claim for (r, ν) = (4, 2)",
    field: "Extremal combinatorics, hypergraphs & exact computation",
    date: "September 13, 2026",
    isoDate: "2026-09-13",
    outcome: "Proved",
    status: "Short human-readable proof; every AI-supplied structural claim independently checked by exact MILP and brute force",
    score: 3,
    ai: "GPT-5.6 Sol Pro found the projection lemma and five-sentence core proof through four verified reasoning rounds; Claude built the independent checking workflow",
    summary:
      "Every four-partite, four-uniform hypergraph with matching number two has a vertex cover of size at most six. This confirms Tuza's unpublished 1979 claim and closes the (4,2) case of Ryser's conjecture, improving the previous bound of seven.",
    importance:
      "The result closes a concrete Ryser case that was still recorded as open in 2021. The proof is only five pages, and the author reports exhaustive exact checks of every structural claim, including corrections to two intermediate model claims.",
    source: "https://arxiv.org/abs/2609.14281",
    sourceLabel: "View proof, exact-checking record and AI methodology",
    addedDate: "September 15, 2026",
    addedIsoDate: "2026-09-15",
  },
  {
    title: "Caragiu–Vicol–Zaki Golden-Ratio Conjecture",
    field: "Number theory, additive closure & formal verification",
    date: "September 12, 2026",
    isoDate: "2026-09-12",
    outcome: "Proved",
    status: "Full mathematical proof formally verified in Lean 4 with public source code",
    score: 2,
    ai: "GPT-6 Astra provided algorithmic assistance in constructing the underlying proof",
    summary:
      "For Conway's subprime closure generated from one, the ratio of the sizes of two consecutive stages converges to the golden ratio. The theorem proves the conjecture of Caragiu, Vicol and Zaki.",
    importance:
      "This resolves a focused conjecture about a recursively generated number-theoretic set. Its reach is specialized, but the complete proof is independently checkable through the released Lean development.",
    source: "https://arxiv.org/abs/2609.14188",
    sourceLabel: "View paper and AI statement",
    secondarySource: "https://github.com/Renriviera/conway-subprime-golden",
    secondarySourceLabel: "View Lean formalization",
    addedDate: "September 15, 2026",
    addedIsoDate: "2026-09-15",
  },
  {
    title: "Undecidability of Medvedev Logic",
    field: "Mathematical logic, computability & formal verification",
    date: "September 11, 2026",
    isoDate: "2026-09-11",
    outcome: "Proved",
    status: "Authors report formal Lean verification of the main undecidability proof; full natural-language methodology released",
    score: 5,
    ai: "ChatGPT Sol 5.6 obtained the core reduction and technical proof; Claude Opus 5 translated and checked it in Lean",
    summary:
      "Medvedev's logic of finite problems is undecidable, settling a long-standing question by reducing periodic tiling to non-theoremhood.",
    importance:
      "Medvedev logic connects computability, superintuitionistic logic, dependence logic and topos theory, so undecidability changes the foundation of several related classification questions. The main claim was produced by an LLM and then machine-checked.",
    source: "https://arxiv.org/abs/2609.13359",
    sourceLabel: "View proof, formal-verification statement and methodology",
    addedDate: "September 15, 2026",
    addedIsoDate: "2026-09-15",
  },
  {
    title: "Complete Classification of Four-Arm Polyomino Tilings",
    field: "Combinatorics, tilings & formal verification",
    date: "September 11, 2026",
    isoDate: "2026-09-11",
    outcome: "Proved",
    status: "Complete all-parameter classification formally verified in Lean 4; finite certificates linked to arbitrary infinite tilings",
    score: 3,
    ai: "GPT-6 Astra explored cases, reconstructed and developed proofs, found constructions and counterexamples, generated certificates and produced the Lean formalization",
    summary:
      "The work completely classifies every square-grid tile formed from a central square and four straight arms by its ability to tile rectangles, strips, quadrants, half-planes, the plane and integer enlargements. Exactly five capability profiles occur.",
    importance:
      "The result closes an infinite family of tiling-classification questions and connects finite symbolic obstructions rigorously to infinite regions. The public Lean proof checks every natural arm-length tuple without trusted solver answers.",
    source: "https://arxiv.org/abs/2609.13641",
    sourceLabel: "View classification and AI provenance",
    secondarySource: "https://angelraychev.com/four-arm-polyominoes/",
    secondarySourceLabel: "View formal artifact and interactive companion",
    addedDate: "September 15, 2026",
    addedIsoDate: "2026-09-15",
  },
  {
    title: "Pierce–Birkhoff Conjecture",
    field: "Real algebraic geometry, lattice-ordered rings & formal verification",
    date: "September 9, 2026",
    isoDate: "2026-09-09",
    outcome: "Disproved",
    status: "Explicit hand-checkable counterexample; five examples formally verified in Lean 4",
    score: 5,
    ai: "Multi-agent Danus workflow chaining GPT-5.6, GPT-6, Claude Opus 5 and Claude Fable 5.1",
    summary:
      "The authors construct a continuous piecewise-quadratic function on a finite semialgebraic partition of R^30 that cannot be written as any finite lattice combination of polynomials, disproving the Pierce–Birkhoff conjecture. AI investigations produced the matrix-pair construction and the argument excluding representations of arbitrary degree.",
    importance:
      "The conjecture dates to the 1950s and was previously known only in dimensions at most two and for restricted partition classes. The published example is designed for direct human checking, while counterexamples in dimensions 5, 6, 7, 30 and 72 have independent Lean certificates.",
    source: "https://arxiv.org/abs/2609.10420",
    sourceLabel: "View paper and AI-discovery account",
    secondarySource: "https://github.com/7pocheR/Pierce-Birkhoff",
    secondarySourceLabel: "View Lean-verified counterexamples",
    addedDate: "September 10, 2026",
    addedIsoDate: "2026-09-10",
  },
  {
    title: "Small Undecidable Groups and Unrecognizable 4-Manifolds",
    field: "Group theory, geometric topology & formal verification",
    date: "September 9, 2026",
    isoDate: "2026-09-09",
    outcome: "Proved",
    status: "Three main algebraic theorems fully Lean-verified; author and specialist checks documented",
    score: 4,
    ai: "GPT-5.6 Sol Pro for the main construction and presentation reductions; Codex for the 28,000-line Lean formalization",
    summary:
      "The work constructs a 3-generator, 9-relator group with unsolvable word problem and smaller fixed-size Adian–Rabin families. These imply improved bounds: the seven-fold connected sum of S²×S² is topologically unrecognizable and the nine-fold sum is smoothly unrecognizable.",
    importance:
      "The construction improves records dating back to Borisov and sharpens quantitative undecidability bounds in four-manifold topology. Lean checks the three source theorems and all dependencies without project axioms or admitted steps; the topological corollaries use established external results.",
    source: "https://arxiv.org/abs/2609.10461",
    sourceLabel: "View paper, proof provenance and formalization audit",
    addedDate: "September 10, 2026",
    addedIsoDate: "2026-09-10",
  },
  {
    title: "Navier–Stokes Millennium Problem — Forced Finite-Time Blowup",
    field: "Partial differential equations, fluid dynamics & formal verification",
    date: "September 8, 2026",
    isoDate: "2026-09-08",
    outcome: "Disproved",
    status: "Zero-sorry Lean 4 proof released; independent specialists have reproduced the profile-construction stage and downstream work uses the result, but the full cancellation stage and Clay review remain incomplete",
    score: 5,
    ai: "An internal post-Astra OpenAI model across roughly 10,000 coordinated agents for discovery and proof; GPT-6 Astra for the complete Lean formalization",
    summary:
      "For every positive viscosity, the construction starts the three-dimensional incompressible Navier–Stokes flow from rest under a smooth compactly supported force and produces unbounded velocity in finite time while kinetic energy stays bounded. The whole-space and periodic versions establish alternatives C and D in Clay's official formulation.",
    importance:
      "This is a claimed resolution of one of the seven Millennium Prize Problems and a historic counterexample to global smoothness with allowed forcing. The target statements are machine-checked, and independent PDE work now supports and uses substantial parts of the construction, but no complete outside audit or Clay recognition exists.",
    source: "https://cdn.openai.com/pdf/32d9f210-8b73-45e0-91bc-82a30aef8a9a/navier-stokes.pdf",
    sourceLabel: "Read the 166-page proof",
    secondarySource: "https://github.com/openai/NavierStokesAndEuler",
    secondarySourceLabel: "View Lean proofs and independent-checking instructions",
    tertiarySource: "https://arxiv.org/abs/2609.35406",
    tertiarySourceLabel: "Read the independent profile-construction exposition",
    addedDate: "September 9, 2026",
    addedIsoDate: "2026-09-09",
  },
  {
    title: "Three-Dimensional Unforced Euler Equation — Smooth Finite-Time Blowup",
    field: "Partial differential equations, ideal-fluid dynamics & formal verification",
    date: "September 8, 2026",
    isoDate: "2026-09-08",
    outcome: "Disproved",
    status: "Complete zero-sorry Lean 4 formalization released; external specialist review has only begun",
    score: 5,
    ai: "OpenAI's coordinated internal research-agent system for the construction; GPT-6 Astra for Lean formalization and verification",
    summary:
      "The paper constructs smooth, compactly supported, divergence-free initial data on three-dimensional Euclidean space whose unforced incompressible Euler solution develops a finite-time singularity. Its velocity C¹ norm becomes unbounded and the time integral of the vorticity L∞ norm diverges.",
    importance:
      "Smooth finite-time blowup for the unforced three-dimensional Euler equation was a central open regularity problem in mathematical fluid mechanics. The source-facing theorem has a complete Lean certificate with independent comparator instructions, although broad human scrutiny is still at the starting line.",
    source: "https://cdn.openai.com/pdf/315b36cd-ec98-4023-8342-93345194ece1/euler.pdf",
    sourceLabel: "Read the 57-page proof",
    secondarySource: "https://github.com/openai/NavierStokesAndEuler",
    secondarySourceLabel: "View Lean proofs and independent-checking instructions",
    tertiarySource: "https://openai.com/index/navier-stokes-solution/",
    tertiarySourceLabel: "Read the research announcement and AI workflow",
    addedDate: "September 9, 2026",
    addedIsoDate: "2026-09-09",
  },
  {
    title: "Carlet's Cyclic-Additive Conjecture for Kasami APN Functions — Four Congruence Classes",
    field: "Finite fields, combinatorics, cryptography & formal verification",
    date: "August 19, 2026",
    isoDate: "2026-08-19",
    outcome: "Proved",
    status: "All new results and proofs formally verified in Lean 4; general conjecture remains open",
    score: 3,
    ai: "Claude Fable 5 for every new derivation, reduction and proof; Aristotle (Harmonic) for the subsequent Lean formalization",
    summary:
      "The authors prove Carlet's exact triple-count conjecture for Kasami almost-perfect-nonlinear functions whenever k modulo n is 1, 2, n−2 or n−1, including the first genuinely open case k=2. They also verify every admissible parameter pair through n=13, while leaving the remaining congruence classes open.",
    importance:
      "The theorem resolves four infinite parameter families in a cryptographic finite-field problem posed openly since 2018–2019. Its importance is substantial within the specialty, and the public Lean development independently checks the complete AI-originated proof record rather than only numerical examples.",
    source: "https://arxiv.org/abs/2608.18584",
    sourceLabel: "View revised paper and proof provenance",
    secondarySource: "https://github.com/nagygp/conjecture-on-kasami",
    secondarySourceLabel: "View complete Lean formalization",
    addedDate: "September 8, 2026",
    addedIsoDate: "2026-09-08",
  },
  {
    title: "Burris–Yeats Minimum-Countermodel Conjecture for Tarski Algebra",
    field: "Mathematical logic, finite model theory & formal verification",
    date: "August 9, 2026",
    isoDate: "2026-08-09",
    outcome: "Proved",
    status: "Accepted at LPAR 2026; Lean-checked encoding with an imported LRAT certificate",
    score: 3,
    ai: "ChatGPT 5.5 Pro through Codex for more than 10,000 lines of Lean autoformalization",
    summary:
      "The smallest finite algebra satisfying Tarski's eleven high-school identities but falsifying Wilkie's identity has exactly 12 elements, confirming the conjecture of Burris and Yeats. The authors also classify all 8,957,952 labelled countermodels of size 12.",
    importance:
      "This closes the remaining one-element gap in a long-running finite-model problem attached to Tarski's famous question. SAT established unsatisfiability at size 11, while AI-generated Lean code proves that the exact CNF encoding is equivalent to the intended algebraic statement and imports the independently checkable certificate.",
    source: "https://arxiv.org/abs/2608.08421",
    sourceLabel: "View accepted paper and formal-verification account",
    secondarySource: "https://github.com/bsubercaseaux/HighSchoolAlgebraSAT",
    secondarySourceLabel: "View Lean formalization, encodings and certificates",
    addedDate: "September 4, 2026",
    addedIsoDate: "2026-09-04",
  },
  {
    title: "Zaporozhets–Tarasov Conjecture on Mean Distances",
    field: "Convex geometry, metric geometry & probability",
    date: "August 6, 2026",
    isoDate: "2026-08-06",
    outcome: "Mixed claims",
    status: "Independently reproduced in both the planar and higher-dimensional regimes",
    score: 3,
    ai: "GPT-5.6 Sol for simplifying the planar argument and finding the explicit higher-dimensional construction from the author's idea",
    summary:
      "For a convex body, the conjecture compares the mean distance of two interior points with that of two boundary points. The paper proves the inequality in dimension two but gives a six-vertex three-dimensional counterexample and extends the failure to every dimension at least three.",
    importance:
      "The work settles the conjecture in every dimension: true in the plane and false above it. A separate paper independently proves the planar case, while another independently constructs centrally symmetric counterexamples in all higher dimensions.",
    source: "https://arxiv.org/abs/2608.06470",
    sourceLabel: "View proof, counterexamples and AI-use declaration",
    secondarySource: "https://arxiv.org/abs/2608.14833",
    secondarySourceLabel: "View independent planar proof",
    addedDate: "September 4, 2026",
    addedIsoDate: "2026-09-04",
  },
  {
    title: "Universal 4/3 Pairwise-Independent Correlation-Gap Conjecture",
    field: "Probability, operations research & submodular optimization",
    date: "June 18, 2026",
    isoDate: "2026-06-18",
    outcome: "Disproved",
    status: "Exact rational primal and dual certificates validated by both authors; later extended",
    score: 3,
    ai: "GPT-5.5 Pro for autonomous search and the decisive counterexample",
    summary:
      "GPT-5.5 Pro found a five-element monotone submodular coverage function and rational marginal probabilities for which the pairwise-independent correlation gap is 640/479, strictly greater than 4/3. The authors validated the explicit primal and dual certificates, disproving the proposed universal upper bound in every dimension n at least five.",
    importance:
      "The conjecture concerned a basic robustness limit for stochastic submodular optimization. The exact instance is directly checkable, and a September follow-up by one of the original authors reconfirms its consequence for all n at least five and resolves the remaining n=4 case.",
    source: "https://arxiv.org/abs/2606.19663",
    sourceLabel: "View original counterexample and exact certificate",
    secondarySource: "https://arxiv.org/abs/2609.02659",
    secondarySourceLabel: "View follow-up and extension",
    addedDate: "September 3, 2026",
    addedIsoDate: "2026-09-03",
  },
  {
    title: "Cubic-Root Gaussian Approximation Under Unrestricted Covariance",
    field: "High-dimensional probability, statistics & formal verification",
    date: "August 31, 2026",
    isoDate: "2026-08-31",
    outcome: "Disproved",
    status: "Complete Lean 4 formalization of the source-facing theorem released",
    score: 3,
    ai: "ChatGPT 5.6 Pro for the initial proof; authors corrected and rewrote it",
    summary:
      "The paper proves an n^(-1/3), up to logarithmic factors, Gaussian-approximation bound for high-dimensional rectangles with arbitrary, possibly singular covariance. This falsifies the conjecture that the earlier n^(-1/4) rate is near-optimal in polynomial dimension.",
    importance:
      "The result improves a central high-dimensional central-limit bound without covariance structure. The public Lean development covers the fully quantified critical-value theorem, pins its dependencies and reports no sorry, admit, project axioms or native_decide in the final declarations.",
    source: "https://arxiv.org/abs/2608.30221",
    sourceLabel: "View preprint and AI-contribution statement",
    secondarySource:
      "https://github.com/WeihanZhang2001/cubic-root-gaussian-approximation-under-unrestricted-covariance",
    secondarySourceLabel: "View complete Lean formalization and trust audit",
    addedDate: "September 1, 2026",
    addedIsoDate: "2026-09-01",
  },
  {
    title: "Beyond the Bethe Approximation of the Permanent",
    field: "Algorithms, combinatorics & formal verification",
    date: "August 28, 2026",
    isoDate: "2026-08-28",
    outcome: "Proved",
    status: "Author-verified; complete Lean 4 formalization of the main theorem released",
    score: 4,
    ai: "ChatGPT 5.6 Sol Pro for proof development; Codex for checking and manuscript assembly",
    summary:
      "For every nonnegative n-by-n matrix, the paper gives a deterministic polynomial-time approximation to the permanent within c^n for an absolute constant c smaller than √2, breaking through the sharp barrier of the canonical Bethe approximation. The author supplied the high-level plan, and the proof was developed interactively with ChatGPT 5.6 Sol Pro.",
    importance:
      "The permanent is a central #P-hard quantity, and this is the first deterministic exponential-factor improvement beyond the previously tight Bethe guarantee. The public Lean development formalizes the fixed rational algorithm, its polynomial running time and the c < √2 approximation theorem without sorry, admit or project-specific axioms.",
    source: "https://arxiv.org/abs/2608.28031",
    sourceLabel: "View preprint and AI-contribution statement",
    secondarySource: "https://github.com/nimaanari/formalization-beyond-bethe",
    secondarySourceLabel: "View complete Lean formalization",
    addedDate: "August 31, 2026",
    addedIsoDate: "2026-08-31",
  },
  {
    title: "Nevanlinna's Three-Omitted-Values Problem in Half-Planes",
    field: "Complex analysis, value distribution & formal verification",
    date: "August 26, 2026",
    isoDate: "2026-08-26",
    outcome: "Disproved",
    status: "Full main theorem formalized in Lean 4 and registered with Palomar; proof replayed by three kernels",
    score: 4,
    ai: "GPT-5.6 Sol Ultra autonomously generated the core construction and informal proof. OpenAI Codex translated the checked argument into Lean 4; the authors audited and revised the mathematics and manuscript.",
    summary:
      "Constructs a meromorphic function on the plane with exactly three exceptional values whose every other point divisor fails the Blaschke condition in both half-planes. This gives a negative answer to a century-old question in Nevanlinna theory.",
    importance:
      "4/5: resolves a classical value-distribution problem and strengthens the counterexample fiber by fiber. The October 29 formalization covers the complete theorem and passed Lean, NanoDa and con-ron checks at a pinned Palomar snapshot.",
    source: "https://arxiv.org/abs/2608.26062",
    secondarySource:
      "https://palomar-registry.org/entry?id=PALOMAR-2026-10-29-000014&version=1",
    sourceLabel: "View the revised paper and verification statement",
    secondarySourceLabel: "Inspect the registered Lean proof",
    addedDate: "October 30, 2026",
    addedIsoDate: "2026-10-30",
  },
  {
    title: "Gaussian Completely Monotone Conjecture",
    field: "Information theory, probability & mathematical physics",
    date: "May 12, 2026",
    isoDate: "2026-05-12",
    outcome: "Disproved",
    status: "Exact Arb certificate released; independently confirmed and strengthened analytically",
    score: 4,
    ai: "GPT-5.5 Pro found the explicit counterexample",
    summary:
      "GPT-5.5 Pro found a 17-point probability measure whose fifth entropy derivative along heat flow has the forbidden sign. This disproves the Gaussian completely monotone conjecture and, by implication, the stronger McKean Gaussian-optimality and Toscani entropy-power conjectures; the same paper proves that failure also occurs for a log-concave measure.",
    importance:
      "The conjecture organized a hierarchy of higher-order entropy inequalities. Exact rational input and SageMath/Arb ball arithmetic certify the decisive sign, and a later independent paper gives an analytic family of smooth, strictly log-concave counterexamples in every dimension.",
    source: "https://arxiv.org/abs/2605.11656",
    sourceLabel: "View original counterexample and verification code",
    secondarySource: "https://arxiv.org/abs/2608.30275",
    secondarySourceLabel: "View independent analytic strengthening",
    addedDate: "September 1, 2026",
    addedIsoDate: "2026-09-01",
  },
  {
    title: "Norm-Variation for Multiple Ergodic Averages",
    field: "Ergodic theory, harmonic analysis & formal verification",
    date: "August 27, 2026",
    isoDate: "2026-08-27",
    outcome: "Proved",
    status: "Complete Lean 4 formalization released; reproducible Comparator check documented",
    score: 4,
    ai: "GPT-5.6 Sol Pro, OpenAI 5.6 Terra Ultra and Claude Opus 5 High",
    summary:
      "The authors prove quantitative variation bounds for averages generated by any number of commuting measure-preserving transformations, strengthening Tao's norm-convergence theorem and answering an open question of Avigad and Rute. AI optimized constants, filled routine arguments and generated virtually all of the Lean development from carefully hand-formalized main statements.",
    importance:
      "The theorem completes a progression previously known only for two and three transformations and gives a quantitative result in every dimension. The mathematical architecture was human-designed, but the full machine-checked proof makes the result established and demonstrates unusually large-scale LLM autoformalization in analysis.",
    source: "https://arxiv.org/abs/2608.27321",
    sourceLabel: "View blueprint and automation disclosure",
    secondarySource: "https://github.com/roos-j/lean-nct",
    secondarySourceLabel: "View Lean formalization and checking instructions",
    addedDate: "August 29, 2026",
    addedIsoDate: "2026-08-29",
  },
  {
    title: "More Than Two Thirds of Zeta Zeros Are Simple and on the Critical Line",
    field: "Analytic number theory & formal verification",
    date: "August 19, 2026",
    isoDate: "2026-08-19",
    outcome: "Proved",
    status: "Human specialist exposition after a month-long check and repair of the original argument; an independent proof is also available",
    score: 5,
    ai: "Claude (Anthropic)",
    summary:
      "Claude autonomously developed an unconditional proof that more than two thirds of the nontrivial zeros of the Riemann zeta function are simple and lie on the critical line, with stronger optimized constants and corresponding results for primitive Dirichlet L-functions.",
    importance:
      "This is a major new unconditional record for the distribution of zeta zeros. It does not prove the Riemann Hypothesis. Number theorist J. Arias de Reyna reports spending a month checking the argument, finding false statements in the original exposition, making the needed repair and rewriting the proof for human readers; a separate proof by Youness Lamzouri remains additional support.",
    source: "https://arxiv.org/abs/2608.13637",
    sourceLabel: "View original AI-assisted proof",
    secondarySource: "https://arxiv.org/abs/2610.24612",
    secondarySourceLabel: "View human specialist check, repair and exposition",
    addedDate: "August 26, 2026",
    addedIsoDate: "2026-08-26",
  },
  {
    title: "Petersen Coloring Conjecture",
    field: "Graph theory & computer-assisted proof",
    date: "August 14, 2026",
    isoDate: "2026-08-14",
    outcome: "Disproved",
    status: "Checked DRAT certificates plus an independent human-checkable proof",
    score: 5,
    ai: "OpenAI models in discovery and search; GPT-5.6 Sol in independent exposition",
    summary:
      "A 112-vertex simple connected bridgeless cubic graph has neither a Petersen coloring nor a normal 5-edge-coloring. The original computational result includes reproducible SAT encodings and checked DRAT certificates; a separate author then published a short human-checkable proof for the same graph.",
    importance:
      "The counterexample overturns a prominent graph-theory conjecture that would have implied both the Berge–Fulkerson and five-cycle-double-cover conjectures. It also yields an infinite family of counterexamples, although minimality is not claimed.",
    source: "https://arxiv.org/abs/2608.10012",
    sourceLabel: "View counterexample and certificates",
    secondarySource: "https://arxiv.org/abs/2608.10028",
    secondarySourceLabel: "View independent human-checkable proof",
    addedDate: "August 26, 2026",
    addedIsoDate: "2026-08-26",
  },
  {
    title: "Heil–Ramanathan–Topiwala (HRT) Conjecture",
    field: "Harmonic analysis, time-frequency analysis & certified numerics",
    date: "August 5, 2026",
    isoDate: "2026-08-05",
    outcome: "Disproved",
    status: "Author-verified and rewritten; certified explicit 12-point proof, separate analytic proof and independent specialist scrutiny",
    score: 5,
    ai: "ChatGPT GPT-5.6 Pro developed the counterexample and its proof strategy in dialogue with the four authors. The authors directed the search, found and repaired a nontrivial error, filled substantial gaps, independently checked every AI-influenced part and rewrote the paper.",
    summary:
      "The paper constructs a nonzero Schwartz function whose twelve distinct time-frequency shifts are linearly dependent, disproving the roughly thirty-year-old HRT conjecture even under strong smoothness and rapid-decay assumptions. The explicit construction has a certified numerical audit, while a second theorem gives a purely analytic qualitative counterexample.",
    importance:
      "5/5: overturns a central long-standing conjecture in time-frequency analysis. Confidence is unusually strong: the authors performed a detailed human reconstruction, the explicit instance is certified, the analytic mechanism avoids numerical dependence, and independent specialists published a clearer extension with optimally fast counterexample decay.",
    source: "https://arxiv.org/abs/2608.05044",
    secondarySource: "https://arxiv.org/abs/2608.13539",
    sourceLabel: "View counterexample, AI disclosure and certification",
    secondarySourceLabel: "View independent specialist extension",
    addedDate: "October 18, 2026",
    addedIsoDate: "2026-10-18",
  },
  {
    title: "Bijective Proof of the Berkovich–Uncu Partition Theorem",
    field: "Partition theory & enumerative combinatorics",
    date: "August 5, 2026",
    isoDate: "2026-08-05",
    outcome: "Proved",
    status: "Four-author proof; main theorem formalized and verified in Lean",
    score: 2,
    ai: "AxiomProver",
    summary:
      "The authors answer Berkovich and Uncu's 2016 request for a combinatorial proof with an explicit bijection assembled from three classical constructions. AxiomProver autonomously formalized and verified the main theorem in Lean.",
    importance:
      "This resolves a specialist open question in partition theory and provides a machine-checked certificate. Its importance is narrower than the field's major structural conjectures, but the autonomous formalization is unusually strong verification.",
    source: "https://arxiv.org/abs/2608.05142",
    sourceLabel: "View preprint and Lean-verification statement",
    addedDate: "August 23, 2026",
    addedIsoDate: "2026-08-23",
  },
  {
    title: "Compact Hyperbolic Coxeter 6-Polytopes With 10 Facets",
    field: "Hyperbolic geometry & combinatorics",
    date: "August 3, 2026",
    isoDate: "2026-08-03",
    outcome: "Proved",
    status: "Exact exhaustion certificates; independently checked with CoxIter",
    score: 4,
    ai: "AI coding assistant under author direction",
    summary:
      "An exhaustive classification found exactly one compact hyperbolic Coxeter 6-polytope with ten facets, completing the d+4-facet classification in every dimension. Most of the classification software was written by AI.",
    importance:
      "The result completes a finite but technically demanding classification program. Exact machine-checkable exhaustion certificates and an independent CoxIter check provide unusually strong verification.",
    source: "https://arxiv.org/abs/2608.02894",
    sourceLabel: "View preprint and certificate description",
  },
  {
    title: "Schubitopes Are Not Ehrhart Positive",
    field: "Algebraic combinatorics & discrete geometry",
    date: "August 1, 2026",
    isoDate: "2026-08-01",
    outcome: "Disproved",
    status: "Explicit counterexample; SageMath computation released and certified by hand",
    score: 2,
    ai: "GPT-5.6 Sol Pro",
    summary:
      "GPT-5.6 Sol Pro found a two-column Schubitope whose Ehrhart polynomial has a negative quadratic coefficient, disproving the 2019 Monical–Tokcan–Yong positivity conjecture.",
    importance:
      "The result settles a specialised conjecture about a notable family of generalized permutahedra. The explicit example is directly checkable, and the authors released the SageMath computation and report certifying it by hand.",
    source: "https://arxiv.org/abs/2608.00377",
    sourceLabel: "View preprint and verification code",
  },
  {
    title: "High-dimensional Sphere Packing",
    field: "Discrete geometry",
    date: "August 1, 2026",
    isoDate: "2026-08-01",
    outcome: "Proved",
    status: "Full Lean certificate released",
    score: 5,
    ai: "Astra (internal OpenAI model)",
    summary:
      "Astra determined the exact asymptotic strength of the Cohn–Elkies linear program, improving the general high-dimensional sphere-packing exponent and settling the associated Fourier sign-uncertainty problem.",
    importance:
      "This is the first improvement to the general sphere-packing exponent since 1978 and establishes the precise limit of one of the field’s central proof methods.",
    source: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf",
    sourceLabel: "View manuscript collection",
    secondarySource:
      "https://github.com/openai/ten-proofs/blob/main/SpherePacking.lean",
    secondarySourceLabel: "View Lean certificate",
  },
  {
    title: "Binary and Spherical Code Bounds",
    field: "Coding theory",
    date: "August 1, 2026",
    isoDate: "2026-08-01",
    outcome: "Proved",
    status: "Full Lean certificate released",
    score: 5,
    ai: "Astra (internal OpenAI model)",
    summary:
      "Astra obtained exponential improvements to classical upper bounds for fixed-distance binary codes across all parameters, with analogous results for high-dimensional spherical codes.",
    importance:
      "These bounds sharpen fundamental limits on error-correcting codes and connect directly to the new sphere-packing exponent.",
    source: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf",
    sourceLabel: "View manuscript collection",
    secondarySource:
      "https://github.com/openai/ten-proofs/blob/main/MetricCodes.lean",
    secondarySourceLabel: "View Lean certificate",
  },
  {
    title: "Non-sofic Groups Exist",
    field: "Group theory",
    date: "August 1, 2026",
    isoDate: "2026-08-01",
    outcome: "Proved",
    status: "Full Lean certificate released",
    score: 5,
    ai: "Astra (internal OpenAI model)",
    summary:
      "Astra constructed an explicit infinite, finitely presented non-sofic group using property-(T) expanders and the binary Leavitt algebra.",
    importance:
      "The result answers the central question of whether every countable group admits finite permutation approximations, open since sofic groups were introduced.",
    source: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf",
    sourceLabel: "View manuscript collection",
    secondarySource:
      "https://github.com/openai/ten-proofs/blob/main/NonSoficGroup.lean",
    secondarySourceLabel: "View Lean certificate",
  },
  {
    title: "Connes’s Rigidity Conjecture",
    field: "Operator algebras & group theory",
    date: "August 1, 2026",
    isoDate: "2026-08-01",
    outcome: "Disproved",
    status: "Full Lean certificate released; independently and concurrently reproduced",
    score: 5,
    ai: "Astra (internal OpenAI model)",
    summary:
      "Astra constructed infinitely many pairwise nonisomorphic property-(T) groups sharing the same group von Neumann algebra, disproving Connes’s rigidity conjecture.",
    importance:
      "The counterexamples overturn a longstanding proposed bridge between group structure and operator algebras and also answer a related finite-to-one question. An independently developed GPT-5.6-assisted construction now supplies a distinct route to the same disproof.",
    source: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf",
    sourceLabel: "View manuscript collection",
    secondarySource:
      "https://github.com/openai/ten-proofs/blob/main/ConnesRigidity.lean",
    secondarySourceLabel: "View Lean certificate",
    tertiarySource: "https://arxiv.org/abs/2608.02327",
    tertiarySourceLabel: "View independent concurrent proof",
  },
  {
    title: "Permanent Circuit Lower Bounds",
    field: "Arithmetic complexity",
    date: "August 1, 2026",
    isoDate: "2026-08-01",
    outcome: "Proved",
    status: "Full Lean certificate released",
    score: 4,
    ai: "Astra (internal OpenAI model)",
    summary:
      "Astra proved that division-free circuits computing the permanent require Ω(n² log log n) gates and that arithmetic formulas require Ω(n⁴/log n) leaves.",
    importance:
      "Lower bounds for the permanent are a central test of progress in algebraic complexity, where strong unconditional bounds have been exceptionally difficult.",
    source: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf",
    sourceLabel: "View manuscript collection",
    secondarySource:
      "https://github.com/openai/ten-proofs/blob/main/Permanent.lean",
    secondarySourceLabel: "View Lean certificate",
  },
  {
    title: "Quantum Parallel Repetition",
    field: "Quantum complexity theory",
    date: "August 1, 2026",
    isoDate: "2026-08-01",
    outcome: "Proved",
    status: "Full Lean certificate released",
    score: 5,
    ai: "Astra (internal OpenAI model)",
    summary:
      "Astra proved exponential parallel repetition for every finite two-player entangled game, extending a foundational classical complexity principle to general quantum games.",
    importance:
      "The theorem controls how rapidly cheating probability falls under repetition and has broad consequences for quantum interactive proofs and nonlocal games.",
    source: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf",
    sourceLabel: "View manuscript collection",
    secondarySource:
      "https://github.com/openai/ten-proofs/blob/main/QuantumParallelRepetition.lean",
    secondarySourceLabel: "View Lean certificate",
  },
  {
    title: "Closest Vector Problem Hardness",
    field: "Lattice complexity & cryptography",
    date: "August 1, 2026",
    isoDate: "2026-08-01",
    outcome: "Proved",
    status: "Full Lean certificate released",
    score: 5,
    ai: "Astra (internal OpenAI model)",
    summary:
      "Astra gave a direct reduction from 3SAT proving n^(1/400)-factor hardness for Euclidean CVP, with related consequences for binary decoding and other lattice norms.",
    importance:
      "CVP is foundational in computational complexity and lattice-based cryptography; a polynomial approximation-hardness factor is a major qualitative advance.",
    source: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf",
    sourceLabel: "View manuscript collection",
    secondarySource:
      "https://github.com/openai/ten-proofs/blob/main/GapCVP.lean",
    secondarySourceLabel: "View Lean certificate",
  },
  {
    title: "Ehrhart’s Volume Conjecture",
    field: "Convex & discrete geometry",
    date: "August 1, 2026",
    isoDate: "2026-08-01",
    outcome: "Proved",
    status: "Full Lean certificate released",
    score: 4,
    ai: "Astra (internal OpenAI model)",
    summary:
      "Astra proved in every dimension the sharp volume bound (n+1)ⁿ/n! for a convex body whose centroid is its only interior lattice point.",
    importance:
      "The theorem resolves a long-standing lattice-geometry conjecture and determines the exact extremal volume in all dimensions.",
    source: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf",
    sourceLabel: "View manuscript collection",
    secondarySource:
      "https://github.com/openai/ten-proofs/blob/main/EhrhartVolumeInequality.lean",
    secondarySourceLabel: "View Lean certificate",
  },
  {
    title: "Multicolor Triangle Ramsey Numbers",
    field: "Extremal combinatorics",
    date: "August 1, 2026",
    isoDate: "2026-08-01",
    outcome: "Proved",
    status: "Full Lean certificate released",
    score: 4,
    ai: "Astra (internal OpenAI model)",
    summary:
      "Astra established a superexponential lower bound for multicolor triangle Ramsey numbers, proving Rₖ(3) = k^Θ(k).",
    importance:
      "The result resolves Erdős problem 183 and determines the correct growth scale of a classical Ramsey-theory quantity.",
    source: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf",
    sourceLabel: "View manuscript collection",
    secondarySource:
      "https://github.com/openai/ten-proofs/blob/main/MulticolorTriangleRamsey.lean",
    secondarySourceLabel: "View Lean certificate",
  },
  {
    title: "Compactness and Degeneracy Conjectures",
    field: "Extremal graph theory",
    date: "August 1, 2026",
    isoDate: "2026-08-01",
    outcome: "Disproved",
    status: "Full Lean certificate released",
    score: 4,
    ai: "Astra (internal OpenAI model)",
    summary:
      "Astra produced separate bipartite graph constructions disproving the Erdős–Simonovits compactness conjecture and an Erdős degeneracy conjecture.",
    importance:
      "The constructions settle Erdős problems 146 and 180 and revise the expected structure of extremal bipartite graphs.",
    source: "https://cdn.openai.com/pdf/ten-proofs-oai.pdf",
    sourceLabel: "View manuscript collection",
    secondarySource:
      "https://github.com/openai/ten-proofs/blob/main/CompactnessAndDegeneracy.lean",
    secondarySourceLabel: "View Lean certificate",
  },
  {
    title: "The Maxwell Conjecture",
    field: "Mathematical physics",
    date: "July 29, 2026",
    isoDate: "2026-07-29",
    outcome: "Disproved",
    status: "Three-author verified + CAS-checked",
    score: 4,
    ai: "GPT-5.6 Sol",
    summary:
      "GPT-5.6 Sol suggested a five-charge construction whose electrostatic potential has at least 24 non-degenerate critical points, exceeding Maxwell’s proposed upper bound of 16.",
    importance:
      "The counterexample overturns an influential bound rooted in Maxwell’s 1873 treatise and advances the study of equilibria in point-charge fields. The authors verified the mathematics and checked computations with Mathematica and Maple.",
    source: "https://arxiv.org/abs/2607.27197",
    sourceLabel: "View preprint",
  },
  {
    title: "The 2-adic Absolute Galois Group",
    field: "Number theory",
    date: "July 28, 2026",
    isoDate: "2026-07-28",
    outcome: "Proved",
    status: "Two Lean formalizations + expert review",
    score: 3,
    ai: "GPT-5.5 Pro · Fable 5 · Opus 4.8",
    summary:
      "GPT-5.5 Pro found an explicit presentation of the absolute Galois group of the 2-adic numbers and produced the core proof; Fable 5, Opus 4.8 and GPT agents helped formalize it.",
    importance:
      "The result closes a roughly 40-year gap left after the odd-prime cases and supports explicit counting of 2-adic field extensions. Epoch AI rates it a solid, specialty-journal result.",
    source: "https://roed314.github.io/gq2/formalizations/",
    sourceLabel: "View proof and formalizations",
  },
  {
    title: "Crouzeix’s Conjecture",
    field: "Numerical linear algebra & operator theory",
    date: "July 27, 2026",
    isoDate: "2026-07-27",
    outcome: "Proved",
    status: "Expert-checked; independent proof and public Lean formalization",
    score: 5,
    ai: "GPT-5.6 Sol in ChatGPT Work",
    summary:
      "During an approximately 16-hour autonomous run, GPT-5.6 Sol produced the decisive theorem in Shanmu Jin’s proof that every matrix numerical range is a 2-spectral set. Jin checked and developed the argument into a manuscript.",
    importance:
      "The theorem resolves a central 22-year problem about functions of nonnormal matrices. Michel Crouzeix, Alex Townsend and Anne Greenbaum checked the proof, and a different independent proof appeared eight days later.",
    source:
      "https://www.preprints.org/manuscript/202607.1919",
    sourceLabel: "View original preprint",
    secondarySource:
      "https://alextownsend.net/essays/SIAMNews_CrouzeixConjecture.pdf",
    secondarySourceLabel: "View expert account and verification",
    addedDate: "August 17, 2026",
    addedIsoDate: "2026-08-17",
  },
  {
    title: "Feige’s Conjecture",
    field: "Probability",
    date: "July 27, 2026",
    isoDate: "2026-07-27",
    outcome: "Proved",
    status: "Two independent proofs; author-checked",
    score: 4,
    ai: "GPT-5.6 Pro · GPT-5.6 Sol",
    summary:
      "Two independent teams used GPT-5.6 to find proofs that independent nonnegative mean-one random variables satisfy the sharp 1/e lower-tail bound conjectured by Feige in 2006.",
    importance:
      "The conjecture has broad links to probability, randomized algorithms and extremal combinatorics. The simultaneous, independently written proofs substantially strengthen confidence in the result.",
    source: "https://arxiv.org/abs/2607.23980",
    sourceLabel: "View first proof",
    secondarySource: "https://arxiv.org/abs/2607.24528",
    secondarySourceLabel: "View independent proof",
  },
  {
    title: "Two-copy Distillability of Werner States",
    field: "Quantum information",
    date: "July 27, 2026",
    isoDate: "2026-07-27",
    outcome: "Proved",
    status: "Three independent proofs; human-checked",
    score: 4,
    ai: "GPT-5.6 Sol · Fable 5 · Opus 4.8",
    summary:
      "AI helped derive a sharp matrix inequality proving that a Werner state is two-copy distillable exactly when it is already one-copy distillable, resolving a longstanding test case.",
    importance:
      "The result settles Problem 5 from a prominent list of five open quantum-information problems. Three groups independently reached the same threshold, although the unrestricted many-copy problem remains open.",
    source: "https://arxiv.org/abs/2607.24479",
  },
  {
    title: "The Sharp Thin-Shell Inequality",
    field: "Convex geometry & probability",
    date: "July 25, 2026",
    isoDate: "2026-07-25",
    outcome: "Proved",
    status: "Verified and revised by two expert authors",
    score: 4,
    ai: "GPT-5.6 Pro",
    summary:
      "GPT-5.6 Pro found the initial argument proving the optimal variance bound Var(|X|²) ≤ 8n for isotropic log-concave random vectors, including the equality case.",
    importance:
      "The result determines the sharp universal constant in a central high-dimensional concentration theorem and identifies the extremal distributions and convex bodies.",
    source: "https://arxiv.org/abs/2607.23307",
  },
  {
    title: "The Jacobian Conjecture",
    field: "Algebraic geometry",
    date: "July 20, 2026",
    isoDate: "2026-07-20",
    outcome: "Disproved",
    status: "Lean-verified; reviewed and merged",
    score: 5,
    ai: "Fable · Ulam AI",
    summary:
      "An explicit polynomial map in three variables has a constant, non-zero Jacobian determinant but is not invertible—exactly the counterexample the 1939 conjecture said could not exist.",
    importance:
      "One of algebraic geometry’s classic open problems. The Lean proof of the intended counterexample was reviewed, passed all repository checks and was merged into Google DeepMind’s Formal Conjectures on July 26.",
    source:
      "https://github.com/google-deepmind/formal-conjectures/pull/4474",
    sourceLabel: "View merged Lean proof",
  },
  {
    title: "Feige’s Hypergraph Moore Bound Conjecture",
    field: "Combinatorics",
    date: "July 17, 2026",
    isoDate: "2026-07-17",
    outcome: "Proved",
    status: "Five-author checked + expert feedback",
    score: 4,
    ai: "GPT-5.6 Sol · GPT-5.5 Pro · Fable 5 · Opus 4.8",
    summary:
      "GPT-5.6 Sol found the core polynomial-method idea behind a proof of Feige’s 2008 hypergraph Moore bound for every uniformity k ≥ 3, removing the remaining polylogarithmic losses.",
    importance:
      "The conjecture governs short even covers in sparse hypergraphs and has consequences across average-case complexity, coding theory and algorithms.",
    source: "https://arxiv.org/abs/2607.14068",
  },
  {
    title:
      "Oracle Complexity of Derivative-Free Convex Optimization",
    field: "Optimization & complexity",
    date: "July 14, 2026",
    isoDate: "2026-07-14",
    outcome: "Proved",
    status: "Lean-verified + human-reviewed",
    score: 4,
    ai: "GPT-5.6 Sol Pro",
    summary:
      "AI produced a near-quadratic lower bound for minimizing convex Lipschitz functions using exact function values, closing a complexity gap dating to 1996 up to logarithmic factors.",
    importance:
      "The result establishes that a classic value-only optimization method is essentially optimal. The core argument was checked in Lean and reviewed by the author.",
    source: "https://arxiv.org/abs/2607.13335",
  },
  {
    title: "The Cycle Double Cover Conjecture",
    field: "Graph theory",
    date: "July 10, 2026",
    isoDate: "2026-07-10",
    outcome: "Proved",
    status: "Independent expert exposition",
    score: 5,
    ai: "GPT-5.6 Sol Ultra · 64-agent run",
    summary:
      "AI found a short proof that every finite bridgeless undirected graph has a collection of cycles covering every edge exactly twice.",
    importance:
      "A major graph-theory conjecture open for roughly half a century. Graph theorist Sang-il Oum independently rewrote and presented the proof.",
    source: "https://arxiv.org/abs/2607.16356",
  },
  {
    title: "The da Silva Machado–Seade Conjecture",
    field: "Singularity theory",
    date: "June 29, 2026",
    isoDate: "2026-06-29",
    outcome: "Proved",
    status: "Human-verified",
    score: 3,
    ai: "Rethlas",
    summary:
      "Rethlas generated a self-contained proof characterising weighted homogeneous isolated hypersurface singularities through logarithmic vector fields.",
    importance:
      "A genuine research result in complex geometry. An existing theorem was later found to shorten a central part of the argument.",
    source: "https://arxiv.org/abs/2606.29891",
  },
  {
    title: "The Near-Quadratic Elekes–Rónyai Conjecture",
    field: "Additive combinatorics",
    date: "June 15, 2026",
    isoDate: "2026-06-15",
    outcome: "Disproved",
    status: "Human-verified",
    score: 4,
    ai: "ChatGPT 5.5 Pro + Rethlas",
    summary:
      "AI found a fixed, non-special quadratic polynomial and arbitrarily large finite sets whose image grows more slowly than conjectured.",
    importance:
      "The result changes the expected bound in an active research area, though its reach is narrower than that of the major classical conjectures.",
    source: "https://arxiv.org/abs/2606.16738",
  },
  {
    title: "9 Erdős Problems and 44 OEIS Conjectures",
    field: "Formal mathematics",
    date: "May 21, 2026",
    isoDate: "2026-05-21",
    outcome: "Proved",
    status: "Formally verified",
    score: 4,
    ai: "AI agent + Lean",
    summary:
      "An agent resolved nine open problems from the Erdős collection and 44 conjectures associated with integer sequences. The proofs were machine-checked in Lean.",
    importance:
      "Not one monumental result, but the strongest large-scale demonstration yet that AI can resolve open problems with formal guarantees.",
    source: "https://arxiv.org/abs/2605.22763",
  },
  {
    title: "Erdős’s Unit Distance Conjecture",
    field: "Discrete geometry",
    date: "May 20, 2026",
    isoDate: "2026-05-20",
    outcome: "Disproved",
    status: "Human-verified",
    score: 5,
    ai: "Internal OpenAI system",
    summary:
      "The AI system found planar point sets with more unit distances than Erdős’s proposed upper bound. The argument uses towers of number fields.",
    importance:
      "A famous problem dating to 1946 and a central question in combinatorial geometry. Nine leading mathematicians reviewed and rewrote the proof.",
    source: "https://arxiv.org/abs/2605.20695",
  },
  {
    title: "Erdős Problem on Random Subset Sums",
    field: "Additive combinatorics",
    date: "February 6, 2026",
    isoDate: "2026-02-06",
    outcome: "Disproved",
    status: "Human-verified",
    score: 3,
    ai: "ChatGPT 5.2 Pro",
    summary:
      "An initial AI construction contained a serious flaw. A separate AI session found the error and repaired the argument with a valid counterexample.",
    importance:
      "A specialised Erdős problem, but an instructive example of separate AI roles proposing, criticising and repairing a research proof.",
    source: "https://arxiv.org/abs/2602.05768",
  },

{
    title: "Girth 14 for Lazebnik–Ustimenko Graphs D(9,q) and D(10,q)",
    field: "Extremal graph theory & combinatorics",
    date: "November 24, 2026",
    isoDate: "2026-11-24",
    outcome: "Proved",
    status: "Lean 4 + Mathlib formalization: 208 audited declarations, zero sorry, zero native_decide, and standard axioms only. The precise D(9,F) and D(10,F) girth-14 statements are machine-checked; the author reports that no human mathematician has yet refereed the proof.",
    score: 3,
    ai: "Tyler B. Hughes directed AI research agents that generated and checked the Lean formalization. Hughes is responsible for the release.",
    summary: "For every finite field F with |F| ≥ 4, both Lazebnik–Ustimenko graphs D(9,F) and D(10,F) have girth exactly 14. The formalization closes the field-characteristic cases two and three left open by the earlier result and also records related table-cell and binary-law results.",
    importance: "3/5: completes an exact girth result across the remaining field characteristics and adds formally checked consequences. Established status rests on the explicit Lean theorem and reported kernel build, not human refereeing.",
    source: "https://github.com/mathdiscoveries/lazebnik-ustimenko/blob/ba3e40579b1a93f927b768ea55fa0b05a740dcd5/README.md",
    sourceLabel: "Inspect the Lean theorem scope and verification instructions",
    secondarySource: "https://aiproofwatch.com/updates/girth-14-for-two-lazebnik-ustimenko-graphs-over-all-fields-of-size--afa25020",
    secondarySourceLabel: "Review the tracker record and AI disclosure",
    addedDate: "November 25, 2026",
    addedIsoDate: "2026-11-25",
  },
{
    title: "Exact Factor Complexity and Critical Exponent of Badkobeh–Ochem's Word b5",
    field: "Combinatorics on words & interval-exchange coding",
    date: "November 24, 2026",
    isoDate: "2026-11-24",
    outcome: "Proved",
    status: "Lean 4 + Mathlib formalization: 514 audited declarations, zero sorry, zero native_decide, and standard axioms only. The repository reports a build and verification target; no human referee has yet reviewed the proof.",
    score: 3,
    ai: "AI research agents directed by Tyler B. Hughes generated and checked the formalization. Hughes is responsible for the release.",
    summary: "For the five-letter morphic fixed point b5, the formalization proves exact factor complexity 4n + 1, an unattained critical exponent (5 + √5)/4, a golden-ratio interval-exchange coding, and projection/related observations. It resolves four questions and observations from Badkobeh and Ochem's 2015 work.",
    importance: "3/5: gives exact structural invariants for a word with highly constrained repetition and formalizes multiple previously posed questions. Established status rests on the machine-checked theorem scope, not human refereeing.",
    source: "https://github.com/mathdiscoveries/badkobeh-ochem-word-b5",
    sourceLabel: "Read the formalization, theorem list and build instructions",
    secondarySource: "https://doi.org/10.5281/zenodo.24490746",
    secondarySourceLabel: "Open the archived release",
    tertiarySource: "https://aiproofwatch.com/updates/exact-factor-complexity-and-critical-exponent-of-the-word-b5-368b9e1e",
    tertiarySourceLabel: "Review the tracker record and AI disclosure",
    addedDate: "November 25, 2026",
    addedIsoDate: "2026-11-25",
  }
,
{
    title: "WOWII Conjecture 213: Hamiltonian Path from 2-Domination",
    field: "Graph theory & combinatorics",
    date: "November 23, 2026",
    isoDate: "2026-11-23",
    outcome: "Proved",
    status: "Lean 4 + Mathlib formalization proves the conjecture and a literal odd-order median variant. The source has an indexing ambiguity for odd order, and the package explicitly checks both readings. No human referee has reviewed the proof.",
    score: 2,
    ai: "Claude Opus 5.5 agents in Claude Code produced the searches, proof, paper and Lean formalization under Jiří Chmel's direction. The author reports agent review but no human referee.",
    summary: "For a simple connected graph G on more than one vertex, if the complement's 2-domination number is at least two plus its lower median degree, G has a Hamiltonian path. The formal package also proves the literal odd-order reading of the source's median definition.",
    importance: "2/5: settles a specific sufficient condition for Hamiltonian paths and explicitly resolves an ambiguity in the original median convention. Established status rests on the machine-checked statements, not human refereeing.",
    source: "https://github.com/jirichmel/wowii-213-palomar/blob/73a888bf7966a2a726baf5ce7cfd3f9a6018b4ee/README.md",
    sourceLabel: "Inspect the formal theorem, statement scope and build instructions",
    secondarySource: "https://github.com/jirichmel/wowii-213-proof",
    secondarySourceLabel: "Read the hand proof and original supplement",
    tertiarySource: "https://aiproofwatch.com/updates/claude-s-hamiltonian-path-proof-for-wowii-conjecture-213-35f8a5c1",
    tertiarySourceLabel: "Review the tracker record and AI disclosure",
    addedDate: "November 25, 2026",
    addedIsoDate: "2026-11-25",
  }
];

const emergingResults: Result[] = [
  {
    title: "Galactic Quasi-Polynomial Quantum Algorithms for Module-LWE and Integral Lattices",
    field: "Lattice cryptography, quantum algorithms & formal verification",
    date: "November 30, 2026",
    isoDate: "2026-11-30",
    outcome: "Proved",
    status: "Anthropic released four papers with a Lean 4 formalization covering 132 main statements and 190 intermediate statements checked via Comparator; independent cryptographic and mathematical audit is pending. Asymptotic only—no practical impact on ML-KEM or ML-DSA.",
    score: 5,
    ai: "An internal research Claude model discovered the lattice algorithms and reductions; AI models wrote the Lean 4 formalization.",
    summary: "Presents four theoretical papers on lattice problems, including a galactic quasi-polynomial-time quantum algorithm for search Module-LWE for fixed rank, large power-of-two degrees, and moduli above a polynomial bound, alongside new reductions among SVP, SIS, SIVP, LWE and GapSVP.",
    importance: "5/5: if verified, changes the asymptotic quantum complexity landscape for structured lattice problems. Kept under review pending independent expert scrutiny of the quantum word RAM model and formal statement alignment; explicitly impractical for deployed post-quantum standards.",
    source: "https://github.com/anthropics/formal-math/tree/main/lattices",
    secondarySource: "https://postcutoff.com/e/2026-11-30-anthropic-lattice-papers-quantum-module-lwe-algorithm/",
    sourceLabel: "Inspect the papers and Lean 4 formalization",
    secondarySourceLabel: "Review independent tracking and scope notes",
    addedDate: "December 2, 2026",
    addedIsoDate: "2026-12-02",
  },
  {
    title: "Limit Shape of Uniformly Random Alternating Sign Matrices",
    field: "Integrable probability, statistical mechanics & formal verification",
    date: "December 1, 2026",
    isoDate: "2026-12-01",
    outcome: "Proved",
    status: "Unrefereed arXiv preprint accompanied by a public Lean 4 repository reporting a complete formal proof of the main theorem; independent audit and peer review are pending.",
    score: 4,
    ai: "Alexey Bufetov and Evgeny Obukhov report using ChatGPT at all stages of the project, alongside a Lean formalization of the main result.",
    summary: "Proves a law of large numbers for the height function of uniformly random alternating sign matrices (equivalently, the equal-weight six-vertex model with domain-wall boundary conditions), combining the Lammers–Tassy variational principle with a rigorous Bethe ansatz analysis.",
    importance: "4/5: resolves a major limit-shape problem in integrable probability beyond the arctic curve. Kept under review until the unrefereed preprint and Lean formalization receive independent expert scrutiny.",
    source: "https://arxiv.org/abs/2612.02173",
    secondarySource: "https://github.com/evgobmm/asm-limit-shape",
    tertiarySource: "https://postcutoff.com/e/2026-12-02-alternating-sign-matrices-limit-shape-bufetov-obukhov-chatgpt-lean/",
    sourceLabel: "Read the arXiv preprint",
    secondarySourceLabel: "Inspect the Lean 4 formalization",
    tertiarySourceLabel: "Review the AI provenance summary",
    addedDate: "December 2, 2026",
    addedIsoDate: "2026-12-02",
  },
  {
    title: "Kontsevich–Zorich K(π,1) Conjecture for Strata of Abelian Differentials",
    field: "Algebraic geometry, Teichmüller dynamics & topology",
    date: "December 1, 2026",
    isoDate: "2026-12-01",
    outcome: "Disproved",
    status: "Unrefereed four-author specialist preprint; no formalization or independent referee report located.",
    score: 4,
    ai: "Dawei Chen, Jingyin Huang, Yu Qiu and Fei Yu report an AI-assisted project in which ChatGPT proposed the Euler-characteristic argument and, unprompted, a second proof via Smith theory.",
    summary: "Proves that the principal stratum of holomorphic Abelian differentials is not an orbifold K(π,1) for every genus g ≥ 3, yielding counterexamples to the Kontsevich–Zorich conjecture and K. Saito’s conjecture on deformations of complete intersection singularities.",
    importance: "4/5: refutes a prominent topological conjecture on moduli of translation surfaces with two independent arguments. Kept under review as a brand-new unrefereed preprint.",
    source: "https://arxiv.org/abs/2612.02401",
    secondarySource: "https://postcutoff.com/e/2026-12-02-kontsevich-zorich-conjecture-strata-not-aspherical-chen-huang-qiu-yu-chatgpt/",
    sourceLabel: "Read the arXiv preprint",
    secondarySourceLabel: "Review the AI disclosure summary",
    addedDate: "December 2, 2026",
    addedIsoDate: "2026-12-02",
  },
  {
    title: "Asymptotic Effective Slopes of M̄_g and Ā_g Tend to Zero",
    field: "Algebraic geometry & moduli of curves",
    date: "December 1, 2026",
    isoDate: "2026-12-01",
    outcome: "Proved",
    status: "Unrefereed specialist preprint; no formalization or independent referee report located.",
    score: 4,
    ai: "Benjamin Bakker and Samuel Grushevsky credit ChatGPT 6 Astra with the boundary-restriction trick for the upper bound and note that the plumbing-disk idea for the lower bound was found by AI.",
    summary: "Proves that the slope of the effective cone of the moduli space of curves M̄_g has asymptotic order (log g)⁻² and therefore tends to zero as g → ∞, and shows that the effective slope of Ā_g tends to zero at order g⁻¹.",
    importance: "4/5: settles the long-studied asymptotic behaviour of effective slopes on M̄_g and Ā_g. Kept under review pending independent specialist verification.",
    source: "https://arxiv.org/abs/2612.02343",
    secondarySource: "https://postcutoff.com/e/2026-12-02-effective-slope-moduli-of-curves-tends-to-zero-bakker-grushevsky-astra/",
    sourceLabel: "Read the arXiv preprint",
    secondarySourceLabel: "Review the AI contribution note",
    addedDate: "December 2, 2026",
    addedIsoDate: "2026-12-02",
  },
  {
    title: "All Bishop Operators Have Nontrivial Closed Hyperinvariant Subspaces",
    field: "Operator theory & functional analysis",
    date: "November 30, 2026",
    isoDate: "2026-11-30",
    outcome: "Proved",
    status: "Unrefereed specialist preprint; authors developed and wrote the proof themselves, but peer review and independent scrutiny are pending.",
    score: 4,
    ai: "Eva A. Gallardo-Gutiérrez and Miguel Monsalve López disclose that Claude Opus 5.5 suggested lifting Bishop operators into a II₁ factor via the Haagerup–Schultz theorem; the authors developed the complete construction themselves.",
    summary: "Settles the invariant subspace problem for Bishop’s 1950s operators T_α on L²[0,1) by proving that every irrational α ∈ (0,1) yields a nontrivial closed hyperinvariant subspace, extending Davie’s non-Liouville theorem to all irrational parameters and more general weighted translations.",
    importance: "4/5: resolves a classic 70-year-old family of candidate counterexamples to the Invariant Subspace Problem on Hilbert spaces. Kept under review until the preprint is independently checked.",
    source: "https://arxiv.org/abs/2612.00252",
    secondarySource: "https://postcutoff.com/e/2026-12-02-bishop-operators-invariant-subspaces-gallardo-gutierrez-monsalve-lopez-claude/",
    sourceLabel: "Read the arXiv preprint",
    secondarySourceLabel: "Review the AI provenance note",
    addedDate: "December 2, 2026",
    addedIsoDate: "2026-12-02",
  },
  {
    title: "Rationality of the Center of the Generic Division Algebra of Degree 5",
    field: "Algebraic geometry, division algebras & invariant theory",
    date: "December 1, 2026",
    isoDate: "2026-12-01",
    outcome: "Proved",
    status: "Unrefereed single-author specialist preprint; no formalization or independent referee report located.",
    score: 4,
    ai: "Pieter Belmans states that the central ingredient—an explicit rank-26 comparison lattice—and the proof of Proposition 19 were discovered using an LLM.",
    summary: "Proves that the center Z(5) of the generic division algebra of degree 5 is rational over an arbitrary field via an explicit lattice construction and semilinear descent, strengthening Bessenrodt–Le Bruyn’s 1991 stable rationality theorem and extending known rationality beyond degrees 2, 3 and 4.",
    importance: "4/5: resolves the degree-5 rationality problem left open since Procesi and Formanek’s work on lower degrees. Kept under review pending peer review and independent checking.",
    source: "https://arxiv.org/abs/2612.01836",
    secondarySource: "https://postcutoff.com/e/2026-12-02-generic-division-algebra-degree-5-rational-center-belmans-llm/",
    sourceLabel: "Read the arXiv preprint",
    secondarySourceLabel: "Review the AI provenance summary",
    addedDate: "December 2, 2026",
    addedIsoDate: "2026-12-02",
  },
  {
    title: "Claimed Explicit Asymptotically Good Linear Tree Codes with Efficient Decoding",
    field: "Coding theory, interactive communication & algorithms",
    date: "December 1, 2026",
    isoDate: "2026-12-01",
    outcome: "Designed",
    status: "Unrefereed single-author preprint; no independent expert reaction or formal verification located.",
    score: 4,
    ai: "Haoran Wang reports using GPT-6 and GPT-6.2 extensively to develop the constructions and decoding algorithms and to derive and check proofs.",
    summary: "Claims an explicit binary-input linear tree code of constant rate and constant relative distance for unbounded streams, with deterministic Õ(t) encoding and decoding via dyadic Cauchy rational interpolation—addressing an explicit-construction gap open since Schulman’s 1993–96 existence proof.",
    importance: "4/5: if valid, resolves a classic explicit-construction problem in interactive coding theory. Kept firmly under review pending independent verification.",
    source: "https://arxiv.org/abs/2612.00857",
    secondarySource: "https://postcutoff.com/e/2026-12-02-explicit-asymptotically-good-tree-codes-haoran-wang-gpt-6/",
    sourceLabel: "Read the arXiv preprint",
    secondarySourceLabel: "Review the tracking note",
    addedDate: "December 2, 2026",
    addedIsoDate: "2026-12-02",
  },
  {
    title: "Matching Lower Bound: Matrix-Multiplication Exponent Exactly 9/4",
    field: "Algebraic complexity, tensor networks & computational complexity",
    date: "November 24, 2026",
    isoDate: "2026-11-24",
    outcome: "Improved",
    status: "New AI-generated lower-bound claim; selected Lean statements are formalized, but the release explicitly warns that the statement-to-paper correspondence has not been independently checked. Human specialist scrutiny is pending.",
    score: 5,
    ai: "OpenAI attributes the manuscript and selected Lean formalizations to its internal AI research model; the specific model and degree of human intervention are not disclosed.",
    summary: "Claims the matching lower bound that completes the already established 9/4 upper bound: over every field, formal arithmetic circuits multiplying two n-by-n matrices require at least n^(9/4)/2 nonscalar multiplication or division gates. The authors also claim the square exponent is exactly 9/4.",
    importance: "5/5: if correct, it settles the asymptotic exponent of matrix multiplication in the stated formal-circuit model. This is a major claim, not yet independently verified; the formalization covers selected statements and has not been audited for correspondence with the manuscript.",
    source: "https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/README.md",
    secondarySource: "https://github.com/openai/math/blob/main/lean/docs/379.md",
    sourceLabel: "Read the manuscript and release description",
    secondarySourceLabel: "Review the formalization scope",
    addedDate: "November 26, 2026",
    addedIsoDate: "2026-11-26",
  },
  {
    title: "Claimed Strongly Polynomial Algorithm for Linear Programming (Smale's Ninth Problem)",
    field: "Optimization, algorithms & computational complexity",
    date: "November 24, 2026",
    isoDate: "2026-11-24",
    outcome: "Improved",
    status: "New claim under review; Lean checks cover fixed rational-RAM feasibility and optimization statements, but the release says correspondence with the manuscript has not been independently checked.",
    score: 5,
    ai: "OpenAI says the manuscript and selected Lean formalizations were generated by an internal AI research model; the model identity and exact human contribution are not disclosed.",
    summary: "Claims a deterministic strongly polynomial algorithm for linear programming: polynomially many steps in the numbers of variables and constraints, with polynomial bit lengths for rational inputs, and certificates for optimality, feasibility or infeasibility. The paper also claims extensions to convex quadratic programming and turn-based mean-payoff games.",
    importance: "5/5: a correct strongly polynomial algorithm for general linear programming would resolve Smale's ninth problem and be a major algorithmic advance. The claim remains unreviewed; the Lean evidence is partial and does not independently certify that the formal statement captures the full manuscript.",
    source: "https://github.com/openai/math/blob/main/preprints/Strongly-polynomial-linear-programming-November-24-2026/README.md",
    secondarySource: "https://github.com/openai/math/blob/main/lean/docs/380.md",
    sourceLabel: "Read the manuscript and release description",
    secondarySourceLabel: "Review the formalization scope",
    addedDate: "November 26, 2026",
    addedIsoDate: "2026-11-26",
  },
  {
    title: "Claimed Refutation of the Polynomial Hirsch Conjecture",
    field: "Polytope geometry, combinatorics & computational complexity",
    date: "November 24, 2026",
    isoDate: "2026-11-24",
    outcome: "Disproved",
    status: "New claim under review; selected Lean statements formalize the polytope-diameter claim, but independent statement-to-paper checking and specialist review remain pending.",
    score: 5,
    ai: "OpenAI attributes the manuscript and selected Lean formalization to its internal AI research model; model identity and exact human contribution are not disclosed.",
    summary: "Claims bounded simple rational polytopes with n facets and subpolynomial dimension whose graph diameter exceeds every fixed polynomial in n. It also claims superpolynomial distance persists when steps may cross faces of prescribed subpolynomial dimension.",
    importance: "5/5: if valid, it refutes a longstanding polynomial-diameter conjecture and extends the lower-bound phenomenon beyond edge paths. The manuscript is unreviewed and its formalization is partial.",
    source: "https://github.com/openai/math/blob/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/README.md",
    secondarySource: "https://github.com/openai/math/blob/main/lean/docs/380.md",
    sourceLabel: "Read the manuscript and release description",
    secondarySourceLabel: "Review the formalization scope",
    addedDate: "November 26, 2026",
    addedIsoDate: "2026-11-26",
  },

  {
    title: "Brück’s Conjecture on an Entire Function and Its Derivative",
    field: "Complex analysis & value distribution",
    date: "November 21, 2026",
    isoDate: "2026-11-21",
    outcome: "Proved",
    status: "The authors report Lean kernel and axiom checks. A separate comparison of the formal statement with the original analytic hypotheses was not verified in this review.",
    score: 3,
    ai: "The authors used ChatGPT to explore, develop and check parts of the argument, and Codex to help formalize the main theorem in Lean 4.",
    summary: "Suppose a nonconstant entire function f has finite hyper-order other than a positive integer. If f and its derivative take a finite value a at the same points with the same multiplicities, the authors show that f′−a is a nonzero constant multiple of f−a.",
    importance: "3/5: claims the full conjecture for the stated growth range rather than a special case.",
    source: "https://hexagonmath.org/2611.00826v1",
    secondarySource: "https://github.com/QuanyuTang/bruck-conjecture-formalization",
    secondarySourceLabel: "Inspect the authors’ formalization",
    addedDate: "November 23, 2026",
    addedIsoDate: "2026-11-23",
  },
  {
    title: "A Polynomial Sample-Compression Bound for All VC Classes",
    field: "Statistical learning theory & combinatorics",
    date: "November 18, 2026",
    isoDate: "2026-11-18",
    outcome: "Proved",
    status: "Specialist-authored preprint with a full proof simplified by the authors; no separate formal certificate or external check verified in this review.",
    score: 4,
    ai: "Cogentic agents running Gemini 4 Carbon found the proof without hints and repeatedly tightened the bound. The human authors simplified the argument and related it to prior work.",
    summary: "Any binary concept class of VC dimension d admits a sample compression scheme of size O(d² log² d). The retained information suffices to reconstruct predictions consistent with the entire realizable sample.",
    importance: "4/5: replaces the general exponential bound with a polynomial one. It settles the weak sample-compression conjecture, not the stronger O(d) conjecture.",
    source: "https://arxiv.org/abs/2611.25011",
    secondarySource: "https://arxiv.org/pdf/2611.25011",
    secondarySourceLabel: "Read the proof and AI disclosure",
    addedDate: "November 23, 2026",
    addedIsoDate: "2026-11-23",
  },
  {
    title: "A Counterexample to the El-Zahar–Erdős Graph Conjecture",
    field: "Extremal graph theory & graph coloring",
    date: "November 18, 2026",
    isoDate: "2026-11-18",
    outcome: "Disproved",
    status: "Preprint with a probabilistic construction; no formal proof or detailed independent verification located.",
    score: 3,
    ai: "Liu and Meng used GPT-6.2 Astra to construct the counterexample and develop the proof.",
    summary: "There are graphs with arbitrarily large chromatic number and girth in which any two disjoint induced subgraphs that each need at least seven colors have an edge between them. Thus high chromatic number need not split into two separated, highly chromatic parts.",
    importance: "3/5: refutes the 1985 conjecture even in graphs with no short cycles.",
    source: "https://arxiv.org/abs/2611.24735",
    secondarySource: "https://arxiv.org/html/2611.24735v1",
    secondarySourceLabel: "Read the construction and AI attribution",
    addedDate: "November 23, 2026",
    addedIsoDate: "2026-11-23",
  },
  {
    title: "Density of Rapid Blow-Up Data for 3D Euler Flow",
    field: "Partial differential equations & fluid mechanics",
    date: "November 21, 2026",
    isoDate: "2026-11-21",
    outcome: "Demonstrated",
    status: "Unrefereed preprint checked by separate AI agents; no detailed human check or formal certificate reported.",
    score: 3,
    ai: "Manvir Jaswal selected the question; his research system running Claude Opus 5.5 and GPT-6.2 Astra produced the arguments and paper.",
    summary: "Claims that smooth initial flows developing a singularity arbitrarily quickly are dense among smooth divergence-free fields on the three-dimensional torus in the uniform and H¹ norms and in Hölder norms of order between zero and 5/6.",
    importance: "3/5: extends a specific blow-up construction to data near arbitrary smooth flows in these norms, if verified. It does not imply instability in the stronger norms where Euler flow is well posed.",
    source: "https://hexagonmath.org/2611.00769v1",
    addedDate: "November 22, 2026",
    addedIsoDate: "2026-11-22",
  },
  {
    title: "Shortest Paths on Rational Convex 4-Polytopes",
    field: "Computational geometry, convex polytopes & complexity",
    date: "November 20, 2026",
    isoDate: "2026-11-20",
    outcome: "Disproved",
    status: "Specialist-authored 63-page preprint with extensive AI-generated technical work; no independent specialist check or peer review located",
    score: 3,
    ai: "Igor Pak reports extensive collaboration with ChatGPT models across research, calculations and writing, says the details were unlikely to succeed without AI assistance, and notes that some sections were written entirely by AI.",
    summary:
      "Proves NP-hardness and SQRTSUM-hardness for exact geodesic distance on rational convex 4-polytopes, and constructs examples with exponentially many equal shortest paths, disproving three Miller–Pak conjectures.",
    importance:
      "3/5: resolves a problem left open since 2008 and overturns polynomial-complexity expectations for convex four-dimensional geometry. It remains an unrefereed single-author preprint.",
    source: "https://arxiv.org/abs/2611.25164",
    secondarySource:
      "https://postcutoff.com/e/2026-11-19-shortest-paths-4-polytopes-np-hard-igor-pak-chatgpt/",
    sourceLabel: "Read the proof and AI-use declaration",
    secondarySourceLabel: "Review the claims and verification status",
    addedDate: "November 21, 2026",
    addedIsoDate: "2026-11-21",
  },
  {
    title: "Ehrhart Positivity for Integral Polypositroids",
    field: "Algebraic combinatorics, matroid polytopes & Ehrhart theory",
    date: "November 19, 2026",
    isoDate: "2026-11-19",
    outcome: "Proved",
    status: "Mostly AI-generated unrefereed Hexagon manuscript with an AI cross-check and only partial human checking; no formalization or independent specialist review located",
    score: 3,
    ai: "GPT-6 Astra produced the original 117-page proof with little human input; GPT-6.2 Astra simplified and extended it, and Claude Opus 5.5 checked the claims and computations. Luis Ferroni supplied direction and deposited the result without claiming human authorship.",
    summary:
      "Claims strict positivity of every coefficient of the Ehrhart polynomial of an integral polypositroid, proving the Ferroni–Jochemko–Schröter positroid conjecture and giving stronger coefficient comparisons.",
    importance:
      "3/5: settles a natural positivity conjecture in an active part of matroid Ehrhart theory and proves a stronger polypositroid theorem. The manuscript's limited human understanding keeps it under review.",
    source: "https://hexagonmath.org/2611.00653v1",
    secondarySource:
      "https://postcutoff.com/e/2026-11-19-positroid-ehrhart-positivity-ferroni-gpt-6-astra/",
    sourceLabel: "Read the manuscript and provenance statement",
    secondarySourceLabel: "Review the evidence and open verification gaps",
    addedDate: "November 21, 2026",
    addedIsoDate: "2026-11-21",
  },
  {
    title: "Planar Mumford–Shah Crack-Tip Has No Calibration",
    field: "Calculus of variations, free-discontinuity problems & convex lifting",
    date: "November 19, 2026",
    isoDate: "2026-11-19",
    outcome: "Disproved",
    status: "Human-written specialist preprint built from an AI-proposed key competitor; no independent review or peer-reviewed publication located",
    score: 3,
    ai: "After unsuccessful human attempts, GPT-6 Astra suggested looking for a positive gap in the convex lifting and proposed the initial competitor. Marcello Carioni and Giorgio Patrini developed the proof and wrote the paper without further substantive AI assistance.",
    summary:
      "Shows that the standard calibration-based convex lifting of the planar Mumford–Shah functional is not sharp for crack-tip boundary data, so the canonical crack-tip admits no calibration in that framework.",
    importance:
      "3/5: rules out the long-pursued calibration route for a central singular configuration and answers a question that resisted specialists for years. The result is still an unrefereed preprint.",
    source: "https://arxiv.org/abs/2611.26245",
    secondarySource:
      "https://postcutoff.com/e/2026-11-19-mumford-shah-crack-tip-no-calibration-carioni-patrini-gpt-6-astra/",
    sourceLabel: "Read the proof and AI attribution",
    secondarySourceLabel: "Review the scope and verification status",
    addedDate: "November 21, 2026",
    addedIsoDate: "2026-11-21",
  },
  {
    title: "Globally F-Regular Varieties Are Rationally Chain Connected",
    field: "Algebraic geometry, positive characteristic & rational curves",
    date: "November 19, 2026",
    isoDate: "2026-11-19",
    outcome: "Proved",
    status: "Three-specialist preprint with itemized decisive AI steps; no peer review or independent public verification located",
    score: 3,
    ai: "ChatGPT 6 Sol supplied the missing proof of Theorem 4.10 and a reordering that removed the characteristic bound; the authors say they did not contribute to the ideas of that theorem. Claude Opus 5.5 suggested another method and checked an example.",
    summary:
      "Proves that every projective globally F-regular variety is rationally chain connected in all positive characteristics, using a unique purely inseparable crepant cover carrying very free curves.",
    importance:
      "3/5: resolves a long-standing positive-characteristic analogue of rational connectedness for varieties of Fano type. The contribution is substantial but remains an unrefereed preprint.",
    source: "https://arxiv.org/abs/2611.25068",
    secondarySource:
      "https://postcutoff.com/e/2026-11-19-globally-f-regular-rationally-chain-connected-jovinelly-lehmann-riedl/",
    sourceLabel: "Read the proof and detailed AI-use statement",
    secondarySourceLabel: "Review the evidence and verification status",
    addedDate: "November 21, 2026",
    addedIsoDate: "2026-11-21",
  },
  {
    title: "McKay–Praeger Conjecture for Vertex-Transitive Graphs",
    field: "Algebraic graph theory, permutation groups & asymptotic enumeration",
    date: "November 18, 2026",
    isoDate: "2026-11-18",
    outcome: "Proved",
    status: "Specialist-authored unrefereed preprint; the authors critically examined, rewrote and simplified the AI-generated central proposition, but no independent review is public",
    score: 4,
    ai: "GPT-6.1 discovered Proposition 4.1 and developed the supporting arguments in Sections 3 and 4. Ning Su and Binzhou Xia explored arguments with the model, then critically checked, rewrote and simplified the AI-produced work.",
    summary:
      "Proves that almost all vertex-transitive graphs and digraphs are Cayley, with the non-Cayley proportions exponentially small—at most 2^(−n/24+o(n)) for graphs and 2^(−n/4+o(n)) for digraphs.",
    importance:
      "4/5: settles the McKay–Praeger conjecture and its digraph analogue with strong quantitative bounds. It remains under review pending substantial independent scrutiny.",
    source: "https://arxiv.org/abs/2611.23641",
    secondarySource:
      "https://postcutoff.com/e/2026-11-18-mckay-praeger-conjecture-almost-all-vertex-transitive-cayley-su-xia-gpt-6-1/",
    sourceLabel: "Read the proof and AI disclosure",
    secondarySourceLabel: "Review the claim and verification status",
    addedDate: "November 21, 2026",
    addedIsoDate: "2026-11-21",
  },
  {
    title: "Brakensiek–Guruswami Promise-Coloring Conjectures",
    field: "Computational complexity, graph homomorphisms & promise CSPs",
    date: "November 19, 2026",
    isoDate: "2026-11-19",
    outcome: "Proved",
    status: "Primarily AI-generated preprint; the author checked the main statements and proof outline, but detailed sections were checked only by AI systems",
    score: 4,
    ai: "GPT-6.2 Astra and Claude Opus 5.5 explored proof strategies with Yuwen Zhou and generated the initial draft. Zhou understands the main results and outline, but reports that AI systems alone checked the detailed proofs.",
    summary:
      "Claims both Brakensiek–Guruswami conjectures: NP-hardness of promise graph homomorphism for every non-bipartite source and compatible loopless target, and the corresponding strong-coloring hardness conjecture for uniform hypergraphs, via a circle-configuration theorem.",
    importance:
      "4/5: the graph result would include NP-hardness of coloring 3-colorable graphs with any fixed constant number of colors, a long-standing approximation-complexity problem. The lack of human or formal checking of the detailed proof requires under-review status.",
    source: "https://hexagonmath.org/2611.00619v1",
    secondarySource:
      "https://postcutoff.com/e/2026-11-18-brakensiek-guruswami-promise-coloring-conjectures-claim-yuwen-zhou/",
    sourceLabel: "Read the claimed proof and provenance",
    secondarySourceLabel: "Review the verification gaps and significance",
    addedDate: "November 20, 2026",
    addedIsoDate: "2026-11-20",
  },
  {
    title: "Bourgain's Unbounded Sobolev-Growth Problem for Cubic NLS",
    field: "Nonlinear dispersive PDEs, Hamiltonian dynamics & mathematical physics",
    date: "November 18, 2026",
    isoDate: "2026-11-18",
    outcome: "Proved",
    status: "Mixed human-and-AI preprint with only partial declared human understanding; no formalization, referee report or independent specialist verification located",
    score: 4,
    ai: "Xi Chen used ChatGPT 6.2 Astra during the research to explore mathematical ideas, discuss possible proof strategies, and help draft and edit the manuscript. The disclosure does not attribute individual lemmas to the model.",
    summary:
      "Claims a global solution of the defocusing cubic nonlinear Schrödinger equation on the square torus whose H^(6/5) norm becomes unbounded, resolving Bourgain's question about whether a single periodic solution can exhibit unlimited higher-Sobolev growth.",
    importance:
      "4/5: would settle a well-known problem in weak turbulence and nonlinear dispersive dynamics, strengthening earlier constructions that achieved only arbitrarily large finite growth. The proof remains under review because the deposit is unrefereed and only partly human-checked.",
    source: "https://hexagonmath.org/2611.00577v1",
    secondarySource:
      "https://postcutoff.com/e/2026-11-18-bourgain-sobolev-growth-cubic-nls-torus-xi-chen-gpt-6-2-astra/",
    sourceLabel: "Read the proof and AI disclosure",
    secondarySourceLabel: "Review the claim and verification status",
    addedDate: "November 19, 2026",
    addedIsoDate: "2026-11-19",
  },
  {
    title: "Nonconvergence of the Theories of Tracial Matrix Algebras",
    field: "Operator algebras, continuous model theory & ultraproducts",
    date: "November 17, 2026",
    isoDate: "2026-11-17",
    outcome: "Disproved",
    status: "Human-directed LLM-developed proof in an unrefereed preprint; no formalization or independent specialist report located",
    score: 3,
    ai: "Large language models suggested the central strategy of recovering the diagonal from commutants and spectral gap, helped develop the subsequent arguments, and assisted with the manuscript. Vadim Alekseev and Andreas Thom directed the work.",
    summary:
      "Shows that the complete continuous first-order theories of the matrix algebras M_n(C) and metric unitary groups U(n) do not converge with dimension. The construction yields continuum many pairwise non-elementarily-equivalent matrix ultraproducts and answers questions of Farah–Hart–Sherman and Popa.",
    importance:
      "3/5: resolves two structural questions in operator-algebra model theory and sharply separates matrix ultraproducts. The authors' expertise is substantial, but the source does not document a statement-by-statement check or independent review, so the result remains under review.",
    source: "https://arxiv.org/abs/2611.22822",
    secondarySource:
      "https://postcutoff.com/e/2026-11-18-tracial-matrix-algebras-theories-do-not-converge-alekseev-thom-llm/",
    sourceLabel: "Read the paper and AI-assistance statement",
    secondarySourceLabel: "Review the questions answered and evidence status",
    addedDate: "November 19, 2026",
    addedIsoDate: "2026-11-19",
  },
  {
    title: "Osserman Conjecture in the Remaining Dimension-16 Case",
    field: "Riemannian geometry, curvature operators & Clifford structures",
    date: "November 17, 2026",
    isoDate: "2026-11-17",
    outcome: "Proved",
    status: "AI-generated proof claim with contributor supervision; no formal certificate, specialist referee report or independent verification located",
    score: 4,
    ai: "Claude and ChatGPT systems produced most of the proof under Dave Goel's continuous supervision and redirection. Goel reports some human understanding, edited the manuscript and accepts responsibility for the argument.",
    summary:
      "Claims the last unresolved dimension-16 case of Nikolayevsky's algebraic Conjecture A and thereby completes the pointwise and conformal Osserman conjectures, classifying the corresponding curvature tensors through Clifford structures.",
    importance:
      "4/5: would complete a long-running curvature-classification program whose exceptional dimension resisted the existing argument. It remains under review because the very substantial AI-led proof has not yet received independent specialist or machine checking.",
    source: "https://hexagonmath.org/2611.00544v1",
    secondarySource: "https://hexagonmath.org/2611.00546v1",
    sourceLabel: "Read the main proof and provenance statement",
    secondarySourceLabel: "Read the expanded companion manuscript",
    addedDate: "November 18, 2026",
    addedIsoDate: "2026-11-18",
  },
  {
    title: "Matsaev's Conjecture for Every p Not Equal to 2",
    field: "Functional analysis, operator theory & polynomial inequalities",
    date: "November 17, 2026",
    isoDate: "2026-11-17",
    outcome: "Disproved",
    status: "AI-generated counterexample claim with contributor supervision; no formal certificate or independent specialist verification located",
    score: 4,
    ai: "Claude and ChatGPT systems did the work overwhelmingly under Dave Goel's supervision and critical steering. Goel reports some human understanding, checked and edited the manuscript and accepts responsibility for it.",
    summary:
      "Claims that Matsaev's 1971 operator-norm conjecture fails for every exponent p other than 2, using an explicit real two-by-two matrix and a real quadratic polynomial and extending the previously known p = 4 and p = 4/3 counterexamples.",
    importance:
      "4/5: if correct, gives a complete negative resolution of a 55-year-old conjecture across its entire non-Hilbert range with a remarkably small counterexample. Independent scrutiny is still needed before promotion.",
    source: "https://hexagonmath.org/2611.00547v1",
    secondarySource: "https://hexagonmath.org/2611.00548v1",
    sourceLabel: "Read the counterexample and AI provenance",
    secondarySourceLabel: "Read the expanded companion manuscript",
    addedDate: "November 18, 2026",
    addedIsoDate: "2026-11-18",
  },
  {
    title: "Reinhardt's Conjecture on the Worst Lattice Packing",
    field: "Discrete geometry, convex bodies & lattice packing",
    date: "November 16, 2026",
    isoDate: "2026-11-16",
    outcome: "Proved",
    status: "Large AI-assisted proof claim with a finite-check archive; no formalization, referee report or independent specialist verification located",
    score: 4,
    ai: "Fei Xue supplied a finite reduction and worked with ChatGPT on the local cost analysis; ChatGPT 6.1 Sol proved the six remaining combinatorial types and helped organize the more than 470-page manuscript.",
    summary:
      "Claims that the smoothed regular octagon uniquely minimizes lattice packing density among centrally symmetric planar convex bodies, up to affine equivalence, settling Reinhardt's 1934 conjecture.",
    importance:
      "4/5: would resolve a classical extremal problem in planar packing and identify the unique worst lattice-packing shape. The scale and AI-heavy final case analysis make independent checking essential despite the released finite-check materials.",
    source: "https://arxiv.org/abs/2611.21470",
    secondarySource:
      "https://postcutoff.com/e/2026-11-16-reinhardt-conjecture-proof-claim-fei-xue-chatgpt/",
    sourceLabel: "Read the proof manuscript and finite-check materials",
    secondarySourceLabel: "Review the claim, AI role and verification status",
    addedDate: "November 18, 2026",
    addedIsoDate: "2026-11-18",
  },
  {
    title: "HLRV Formula for Generic Semisimple Character Varieties",
    field: "Algebraic geometry, character varieties & mixed Hodge theory",
    date: "November 15, 2026",
    isoDate: "2026-11-15",
    outcome: "Proved",
    status: "Primarily AI-generated preprint with no reported human understanding; planned Rethlas-OSV audit is pending",
    score: 4,
    ai: "GPT-6 Pro developed the claimed proof in a roughly six-hour research session, building on earlier work on the primitive-twisted case, and then reviewed and polished the manuscript. Qiyue Tang released the output for checking.",
    summary:
      "Claims the Hausel–Letellier–Rodriguez-Villegas formula for mixed Hodge polynomials of generic semisimple GL(n) character varieties, extending the earlier primitive-twisted result to the full generic semisimple setting.",
    importance:
      "4/5: would establish a broad geometric and arithmetic formula for character varieties. The extension is new, but no specialist verification, formalization or completed independent audit has yet been reported.",
    source: "https://hexagonmath.org/2611.00441v1",
    sourceLabel: "View the claimed proof and AI provenance",
    addedDate: "November 16, 2026",
    addedIsoDate: "2026-11-16",
  },
  {
    title: "L³ Bound for the Trilinear Hilbert Transform",
    field: "Harmonic analysis, singular integrals & formal verification",
    date: "October 5, 2026",
    isoDate: "2026-10-05",
    outcome: "Proved",
    status: "AI-generated preprint with a very large Lean development; formal coverage reaches the Schwartz-class estimate, while the full L³ extension and specialist review remain pending",
    score: 4,
    ai: "An OpenAI frontier research model generated the proof and manuscript. Joris Roos stated the operator and theorem by hand in Lean, and AI agents produced the approximately 194,000-line formal development from a GPT-6 Astra blueprint.",
    summary:
      "Claims that the fixed-slope trilinear Hilbert transform with slopes 1, 2 and 3 maps L³ × L³ × L³ to L¹, resolving this long-open boundedness case for a singular multilinear operator.",
    importance:
      "4/5: would settle a substantial fixed-slope case of a central multilinear-harmonic-analysis problem. It remains under review because the released formal statement does not yet certify every functional-analytic step of the full claim.",
    source: "https://github.com/openai/math/tree/main/preprints/An-L3-bound-for-the-trilinear-Hilbert-transform-October-5-2026",
    secondarySource: "https://aiproofwatch.com/updates/openai-reports-an-l3-bound-for-the-trilinear-hilbert-transform-64e264aa",
    sourceLabel: "Read the proof manuscript",
    secondarySourceLabel: "Review the verification scope and follow-up",
    addedDate: "November 16, 2026",
    addedIsoDate: "2026-11-16",
  },
  {
    title: "Lusztig’s P1–P15 Conjectures for Extended Affine Weyl Groups",
    field: "Representation theory, Hecke algebras & affine Weyl groups",
    date: "November 13, 2026",
    isoDate: "2026-11-13",
    outcome: "Proved",
    status: "Primarily AI-generated preprint with no reported human understanding; planned Rethlas-OSV audit is pending",
    score: 4,
    ai: "GPT-6 Pro developed the claimed proof over fourteen research rounds totaling more than 110 hours, then reviewed the arguments and polished the manuscript. Qiyue Tang supplied the problem context and released the output for checking.",
    summary:
      "Claims all fifteen of Lusztig’s structural conjectures P1–P15 for extended affine Weyl groups with arbitrary positive integer-valued weight functions, extending the known equal-parameter and selected unequal-parameter cases.",
    importance:
      "4/5: would supply the full unequal-parameter foundation for cells and asymptotic Hecke algebras in this broad affine setting. No specialist verification, formalization or completed independent audit has yet been reported.",
    source: "https://hexagonmath.org/2611.00411v1",
    sourceLabel: "View the claimed proof and AI provenance",
    addedDate: "November 14, 2026",
    addedIsoDate: "2026-11-14",
  },
  {
    title: "Hausel–Rodriguez-Villegas Character-Variety Conjecture",
    field: "Algebraic geometry, character varieties & mixed Hodge theory",
    date: "November 13, 2026",
    isoDate: "2026-11-13",
    outcome: "Proved",
    status: "Primarily AI-generated preprint with no reported human understanding; planned Rethlas-OSV audit is pending",
    score: 4,
    ai: "GPT-6 Pro developed the claimed proof in two research sessions totaling about 22 hours and then reviewed and polished the manuscript. Qiyue Tang released the model output for independent checking.",
    summary:
      "Claims the Hausel–Rodriguez-Villegas formula for mixed Hodge polynomials of primitive-twisted GL(n) character varieties, identifying the geometric invariants with the conjectured symmetric-function expression.",
    importance:
      "4/5: would resolve a central conjectural formula connecting character-variety geometry, representation theory and arithmetic. The long new argument has not yet been understood by the contributor or checked by outside specialists.",
    source: "https://hexagonmath.org/2611.00427v1",
    sourceLabel: "View the claimed proof and provenance statement",
    addedDate: "November 14, 2026",
    addedIsoDate: "2026-11-14",
  },
  {
    title: "Brauer’s k(B) Conjecture for 2-Blocks",
    field: "Finite groups, block theory & character theory",
    date: "November 13, 2026",
    isoDate: "2026-11-13",
    outcome: "Proved",
    status: "Primarily AI-generated preprint with no reported human understanding; planned Rethlas-OSV audit is pending",
    score: 4,
    ai: "GPT-6 Pro developed the claimed proof during an approximately 29-hour research run and then performed mathematical review and manuscript polishing. Qiyue Tang released it for external scrutiny.",
    summary:
      "Claims that the number of ordinary irreducible characters in every 2-block of a finite group is at most the order of its defect group, proving the prime-two case of Brauer’s k(B) conjecture.",
    importance:
      "4/5: would settle a major uniform character-count conjecture at the most delicate prime. The claim currently lacks human specialist checking, a formal certificate or a completed independent audit.",
    source: "https://hexagonmath.org/2611.00426v1",
    sourceLabel: "View the claimed proof and AI provenance",
    addedDate: "November 14, 2026",
    addedIsoDate: "2026-11-14",
  },
  {
    title: "Connectedness of Kazhdan–Lusztig Left Cells in Finite Type",
    field: "Representation theory, Coxeter groups & Kazhdan–Lusztig theory",
    date: "November 13, 2026",
    isoDate: "2026-11-13",
    outcome: "Proved",
    status: "Primarily AI-generated preprint with no reported human understanding; planned Rethlas-OSV audit is pending",
    score: 3,
    ai: "GPT-6 Pro developed the claimed proof across twelve research sessions totaling about 88 hours and later reviewed and edited the manuscript. Qiyue Tang supplied the problem and published the output for checking.",
    summary:
      "Claims that every equal-parameter Kazhdan–Lusztig left cell of a finite Weyl group is connected under simple left multiplication, settling the finite-type connectedness conjecture.",
    importance:
      "3/5: closes a natural structural question about cells across all finite Weyl groups. The contributor reports no human understanding, and no formal or independent verification has been released.",
    source: "https://hexagonmath.org/2611.00406v1",
    sourceLabel: "View the claimed proof and AI provenance",
    addedDate: "November 14, 2026",
    addedIsoDate: "2026-11-14",
  },
  {
    title: "Shapiro–Shapiro Conjecture for Ordered Positive Flags",
    field: "Real algebraic geometry, flag varieties & Schubert calculus",
    date: "November 13, 2026",
    isoDate: "2026-11-13",
    outcome: "Proved",
    status: "Primarily AI-generated preprint with no reported human understanding; planned Rethlas-OSV audit is pending",
    score: 3,
    ai: "GPT-6 Pro carried out the research, proof development, manuscript drafting and review in a documented run totaling about 10.9 hours. Qiyue Tang released the result for outside checking.",
    summary:
      "Claims the Shapiro–Shapiro conjecture in the ordered positive-flags setting, showing that the relevant transverse Schubert intersections are real under the stated positivity and ordering hypotheses.",
    importance:
      "3/5: would establish a broad reality theorem at the intersection of positivity and enumerative geometry. The proof is new, model-generated and not yet independently audited or formally verified.",
    source: "https://hexagonmath.org/2611.00409v1",
    sourceLabel: "View the claimed proof and provenance statement",
    addedDate: "November 14, 2026",
    addedIsoDate: "2026-11-14",
  },
  {
    title: "Scheme-Theoretic Humphreys Conjectures",
    field: "Representation theory, algebraic groups & support schemes",
    date: "November 13, 2026",
    isoDate: "2026-11-13",
    outcome: "Proved",
    status: "Primarily AI-generated preprint with no reported human understanding; planned Rethlas-OSV audit is pending",
    score: 3,
    ai: "GPT-6 Pro produced the claimed scheme-theoretic argument in an initial research session of about 2.1 hours and then reviewed and polished the manuscript. Qiyue Tang released it for external checking.",
    summary:
      "Claims both the relative and traditional scheme-theoretic Humphreys conjectures for connected reductive groups in characteristic greater than the Coxeter number, including reducedness of the predicted self-extension support schemes.",
    importance:
      "3/5: strengthens the set-theoretic support statement to its scheme structure in the natural large-characteristic range. The brief new proof has no human specialist validation or formal certificate.",
    source: "https://hexagonmath.org/2611.00408v1",
    sourceLabel: "View the claimed proof and AI provenance",
    addedDate: "November 14, 2026",
    addedIsoDate: "2026-11-14",
  },
  {
    title: "Domino Insertion and Kazhdan–Lusztig Cells in Type B",
    field: "Representation theory, Coxeter groups & algebraic combinatorics",
    date: "November 12, 2026",
    isoDate: "2026-11-12",
    outcome: "Proved",
    status: "Primarily AI-generated 14-page preprint with no reported human understanding; planned Rethlas-OSV audit not yet released",
    score: 3,
    ai: "GPT-6 Pro developed the claimed proof in two research sessions totaling about 64 minutes and then reviewed and polished the manuscript. Qiyue Tang supplied the problem context and released the output for others to check and finish.",
    summary:
      "Claims proofs of Conjectures A, A+ and B of Bonnafé, Geck, Iancu and Lam, identifying Kazhdan–Lusztig left, right and two-sided cells in unequal-parameter type B through domino insertion data.",
    importance:
      "3/5: would close a coherent family of representation-theoretic conjectures dating to 2006. The contributor explicitly reports no human understanding, formal certificate or completed independent audit, so the result remains under review.",
    source: "https://hexagonmath.org/2611.00405v1",
    sourceLabel: "View the claimed proof and AI provenance",
    addedDate: "November 13, 2026",
    addedIsoDate: "2026-11-13",
  },
  {
    title: "Euler’s 1747 Restricted-Prime-Factor Sum Conjecture",
    field: "Additive number theory, modular forms & exact computation",
    date: "November 12, 2026",
    isoDate: "2026-11-12",
    outcome: "Proved",
    status: "Primarily AI-generated eight-page preprint with exact arithmetic checks and partial human checking; no independent audit or public formal certificate located",
    score: 3,
    ai: "OpenAI Codex generated the mathematical argument, performed the exact arithmetic checks and drafted the manuscript under the contributors’ direction; the authors report checking and understanding some parts.",
    summary:
      "Claims that every positive integer congruent to two modulo four is a sum of two positive integers whose prime factors are all congruent to one modulo four, with one allowed as a summand. The proof combines a quaternionic Hecke bound with an exact finite check of 4,194,304 cases.",
    importance:
      "3/5: resolves a concrete conjecture recorded by Euler in 1747 using a modern analytic argument plus finite verification. The exact computation is described but has not yet received independent or kernel-checked validation.",
    source: "https://hexagonmath.org/2611.00370v1",
    sourceLabel: "View the proof, computation and provenance",
    addedDate: "November 13, 2026",
    addedIsoDate: "2026-11-13",
  },
  {
    title: "Humphreys Support Conjecture",
    field: "Representation theory, algebraic groups & support varieties",
    date: "November 12, 2026",
    isoDate: "2026-11-12",
    outcome: "Proved",
    status: "Primarily AI-generated 98-page preprint with no reported human understanding; public code is available but a planned independent model audit is still pending",
    score: 4,
    ai: "GPT-6 Pro developed the claimed proof during an approximately 506-minute research run and then performed repeated review and revision passes. Qiyue Tang released the manuscript and supporting repository for external checking.",
    summary:
      "Claims the Humphreys support conjecture for every connected reductive group over an algebraically closed field of characteristic p greater than the Coxeter number, identifying support varieties of simple modules with the predicted nilpotent orbit closures.",
    importance:
      "4/5: would settle a major modular-representation-theory conjecture in its natural large-characteristic range. No human specialist verification or formal proof has yet been reported.",
    source: "https://hexagonmath.org/2611.00364v1",
    secondarySource: "https://github.com/tqyqiqi1509/humphreys-support-conjecture",
    sourceLabel: "View the manuscript and AI provenance",
    secondarySourceLabel: "Inspect the supporting repository",
    addedDate: "November 12, 2026",
    addedIsoDate: "2026-11-12",
  },
  {
    title: "Quantum Kazhdan–Lusztig Conjecture for Quantum Loop Algebras",
    field: "Representation theory, quantum algebra & geometric methods",
    date: "November 12, 2026",
    isoDate: "2026-11-12",
    outcome: "Proved",
    status: "Single-contributor, primarily AI-generated 76-page preprint with no reported human understanding; planned Rethlas-OSV audit pending",
    score: 4,
    ai: "GPT-6 Pro spent about 6.1 hours developing the claimed proof in one research round, then reviewed the mathematical arguments and polished the manuscript. Qiyue Tang released it specifically to invite checking and a finished human account.",
    summary:
      "Claims the quantum Kazhdan–Lusztig conjecture for finite-dimensional type-1 representations of every untwisted quantum loop algebra at each complex parameter that is not a root of unity.",
    importance:
      "4/5: would establish a sweeping character-theoretic bridge across all untwisted quantum loop algebras. The contributor claims no priority and reports no human understanding, formalization or independent audit.",
    source: "https://hexagonmath.org/2611.00322v1",
    sourceLabel: "View the claimed proof and provenance statement",
    addedDate: "November 12, 2026",
    addedIsoDate: "2026-11-12",
  },
  {
    title: "Hermite's Problem for Cubic Irrationals",
    field: "Number theory, continued fractions & Diophantine approximation",
    date: "November 12, 2026",
    isoDate: "2026-11-12",
    outcome: "Solved",
    status: "Brief primarily AI-generated preprint; no independent specialist audit or formal verification located",
    score: 4,
    ai: "OpenAI Codex assisted the author in developing the construction, proof and manuscript for the proposed multidimensional continued-fraction algorithm.",
    summary:
      "Constructs a single recoverable expansion by positive unimodular simplex transformations whose digit sequence is eventually periodic exactly for cubic irrational numbers, giving a claimed solution to Hermite's nineteenth-century problem in degree three.",
    importance:
      "4/5: a correct construction would solve a celebrated analogue of Lagrange's theorem for cubic irrationals. The six-page claim is new and has not yet received independent expert scrutiny.",
    source: "https://hexagonmath.org/2611.00361v1",
    sourceLabel: "View the construction and AI disclosure",
    addedDate: "November 12, 2026",
    addedIsoDate: "2026-11-12",
  },
  {
    title: "Benson–Etingof–Ostrik Conjecture",
    field: "Representation theory, tensor categories & positive characteristic",
    date: "November 11, 2026",
    isoDate: "2026-11-11",
    outcome: "Proved",
    status: "AI-generated preprint with partial contributor understanding; the authors explicitly plan to replace it with a human paper",
    score: 4,
    ai: "GPT-6 Astra generated the proof after Kevin Coulembier, Pavel Etingof, Johannes Flake, Joseph Newton and Victor Ostrik supplied questions, reduction arguments and ideas from their prior work. Claude Fable 5.2 also assisted review.",
    summary:
      "Claims that every symmetric tensor category of moderate growth over an algebraically closed field of positive characteristic admits a symmetric tensor functor to a higher Verlinde category, possibly of infinite height.",
    importance:
      "4/5: would resolve the 2023 Benson–Etingof–Ostrik conjecture in full and extend a central structure theory beyond finite tensor categories. The expert contributors have not yet produced their planned human proof or an independent audit.",
    source: "https://hexagonmath.org/2611.00301v1",
    sourceLabel: "View the AI-generated proof and author comments",
    addedDate: "November 12, 2026",
    addedIsoDate: "2026-11-12",
  },
  {
    title: "Talagrand’s Ultimate Matching Conjecture",
    field: "Probability, optimal transport & random matching",
    date: "November 11, 2026",
    isoDate: "2026-11-11",
    outcome: "Proved",
    status: "Three-author AI-generated preprint with partial human understanding; no independent specialist audit or formal verification located",
    score: 4,
    ai: "GPT-6 developed the initial solution through extensive interaction with the authors and sharpened the endpoint argument. Further LLM interactions generated and proof-checked much of the manuscript; Michael Goldman, Francesco Grotto and Dario Trevisan contributed their ideas and report overall understanding.",
    summary:
      "Proves Talagrand’s Ultimate Matching Conjecture for every pair of finite critical exponents, giving one matching with both anisotropic exponential-Orlicz bounds at the optimal square-root log-N-over-N scale. It also shows that the two hard endpoint cases fail.",
    importance:
      "4/5: resolves the finite-exponent form of a major random-matching conjecture and sharply classifies its endpoints. The specialist authors’ involvement is substantial, but external checking is still absent.",
    source: "https://hexagonmath.org/2611.00294v1",
    sourceLabel: "View the proof and detailed AI provenance",
    addedDate: "November 11, 2026",
    addedIsoDate: "2026-11-11",
  },
  {
    title: "Broué’s Abelian Defect Group Conjecture for 2-Blocks",
    field: "Representation theory, finite groups & derived equivalence",
    date: "November 11, 2026",
    isoDate: "2026-11-11",
    outcome: "Proved",
    status: "Revised AI-generated preprint with no human understanding; a four-worker GPT-6 Astra Rethlas-OSV audit reported no mathematical issues, but no human specialist or formal check is available",
    score: 4,
    ai: "GPT-6 Pro conducted thirteen research rounds totaling about 90.8 hours to develop the claimed proof, then reviewed the mathematics and polished the manuscript. Qiyue Tang released the work and is seeking human checkers.",
    summary:
      "Claims that every 2-block of a finite group with an abelian defect group is splendidly Rickard equivalent to its Brauer correspondent, settling the characteristic-two case of Broué’s conjecture in its strong form.",
    importance:
      "4/5: would resolve a broad and central case of a decades-old representation-theory conjecture. The model-only audit is useful additional evidence but does not meet the threshold for Established without human specialist scrutiny or formal verification.",
    source: "https://hexagonmath.org/2611.00288v2",
    sourceLabel: "View the revised manuscript and audit disclosure",
    addedDate: "November 11, 2026",
    addedIsoDate: "2026-11-11",
  },
  {
    title: "Watkins’s Conjecture for Curves with Rational Two-Torsion",
    field: "Number theory, elliptic curves & modular degrees",
    date: "November 11, 2026",
    isoDate: "2026-11-11",
    outcome: "Proved",
    status: "Single-contributor, primarily AI-generated preprint with no human understanding; planned Rethlas-OSV audit pending",
    score: 3,
    ai: "GPT-6 Pro developed the proof during an eight-hour research round and later reviewed the arguments and polished the manuscript. Qiyue Tang released the work while explicitly seeking a finished human account and independent checking.",
    summary:
      "Claims that the modular degree of every elliptic curve over the rationals with nonzero rational 2-torsion is divisible by two to the Mordell–Weil rank, proving Watkins’s conjecture for this large torsion class.",
    importance:
      "3/5: substantially enlarges the unconditional territory of a difficult conjecture connecting modular degree and rank. It remains a partial result for Watkins’s full conjecture and currently has no human-checked proof.",
    source: "https://hexagonmath.org/2611.00285v1",
    sourceLabel: "View the proof claim and AI-use declaration",
    addedDate: "November 11, 2026",
    addedIsoDate: "2026-11-11",
  },
  {
    title: "Subtraction-Free Conjecture for Bounded Ratios of Minors",
    field: "Total positivity, matrix inequalities & combinatorics",
    date: "November 11, 2026",
    isoDate: "2026-11-11",
    outcome: "Disproved",
    status: "Single-contributor AI-generated counterexample with computational checking; planned independent audit pending",
    score: 3,
    ai: "GPT-6 Pro spent about five documented hours developing the counterexample, its mathematical analysis and computational verification, then performed further proof review and manuscript revision. Qiyue Tang released the claim for independent checking.",
    summary:
      "Gives products of minors of a 3,207-by-3,207 matrix whose ratio is uniformly bounded on the totally positive locus although the expected subtraction-free coefficient condition fails, disproving the Boocher–Froehle conjecture.",
    importance:
      "3/5: overturns a structural conjecture about bounded ratios of minors with an explicit construction. The unusually large example is computationally motivated and has not yet been independently reproduced.",
    source: "https://hexagonmath.org/2611.00266v1",
    sourceLabel: "View the counterexample and provenance statement",
    addedDate: "November 11, 2026",
    addedIsoDate: "2026-11-11",
  },
  {
    title: "Rational Points on the Non-Split Cartan Curve of Level 121",
    field: "Number theory, modular curves & Galois representations",
    date: "November 10, 2026",
    isoDate: "2026-11-10",
    outcome: "Classified",
    status: "Two independent AI-generated preprints with rerunnable computations; neither proof has been fully understood, refereed or formalized",
    score: 4,
    ai: "Claude Opus 5.5, GPT-6.1 Sol and GPT-6 Astra produced almost all mathematics and computations in the Arango-Piñeros–Najman–Zureick-Brown proof. A separate Claude Opus 5.5 research agent built by Manvir Jaswal found a quadratic-Chabauty proof by a different method.",
    summary:
      "Two independent approaches claim that the genus-511 curve X_ns+(121) has exactly seven rational points, all CM. Combined with earlier work, this completes the classification of possible 11-adic Galois images for non-CM elliptic curves over the rationals.",
    importance:
      "4/5: closes the remaining level-121 obstruction in a major classification program. Independent convergence by distinct methods is valuable evidence, but both arguments remain predominantly machine-produced and externally unchecked.",
    source: "https://hexagonmath.org/2611.00231v1",
    secondarySource: "https://hexagonmath.org/2611.00255v1",
    tertiarySource:
      "https://postcutoff.com/e/2026-11-09-non-split-cartan-121-two-ai-proofs/",
    sourceLabel: "View the descent and Selmer-Chabauty proof",
    secondarySourceLabel: "View the independent quadratic-Chabauty proof",
    tertiarySourceLabel: "Review the two-proof evidence summary",
    addedDate: "November 11, 2026",
    addedIsoDate: "2026-11-11",
  },
  {
    title: "Benjamini–Schramm Site-Percolation Conjecture",
    field: "Probability, percolation & nonamenable graphs",
    date: "November 10, 2026",
    isoDate: "2026-11-10",
    outcome: "Proved",
    status: "AI-generated 60-page preprint using three unrefereed inputs; model-only component audits and no formal verification",
    score: 4,
    ai: "Claude Opus 5.5 agents discovered the proof, wrote the paper and ran blind component audits. Yan Ru Pei selected the site-percolation problem, steered the strategy, reviewed key lemmas and made the scope and attribution decisions.",
    summary:
      "Claims p_c < p_u for site percolation on every connected, locally finite, nonamenable quasi-transitive graph, in the stronger operator form p_c < p_(2→2) ≤ p_u, thereby proving the 1996 Benjamini–Schramm conjecture.",
    importance:
      "4/5: would settle a foundational percolation conjecture in its full quasi-transitive site form. The proof depends on three unrefereed results and has only model-based audits, so substantial specialist checking is essential.",
    source: "https://hexagonmath.org/2611.00251v1",
    sourceLabel: "View the proof, dependency list and AI provenance",
    addedDate: "November 11, 2026",
    addedIsoDate: "2026-11-11",
  },
  {
    title: "Elliptic-Curve Torsion over Degree-Ten Number Fields",
    field: "Number theory, elliptic curves & modular curves",
    date: "November 10, 2026",
    isoDate: "2026-11-10",
    outcome: "Classified",
    status: "Primarily AI-generated 124-page preprint with public code and recomputed examples; contributor describes it as raw data and has not fully checked it",
    score: 4,
    ai: "GPT-6.1 Sol produced almost all mathematics in the first proof and most computations. Claude Opus 5.5 reviewed it, independently recomputed key cases and all examples, simplified arguments, wrote the manuscript and organized the code; Filip Najman guided the project.",
    summary:
      "Claims the complete list of 69 torsion groups of elliptic curves over degree-ten number fields. It newly realizes four groups and classifies all curves producing those four finite cases.",
    importance:
      "4/5: completes another degree in the classical torsion-classification program and adds four previously unknown realizations. The released code aids checking, but the contributor explicitly warns that the long proof is not yet human-verified.",
    source: "https://hexagonmath.org/2611.00234v1",
    secondarySource: "https://github.com/F-Najman/deg10_torsion",
    sourceLabel: "View the proof and detailed AI disclosure",
    secondarySourceLabel: "Inspect code and released computation data",
    addedDate: "November 11, 2026",
    addedIsoDate: "2026-11-11",
  },
  {
    title: "Cereceda’s Conjecture for Bipartite 2-Degenerate Graphs",
    field: "Graph recolouring, reconfiguration & formal verification",
    date: "November 10, 2026",
    isoDate: "2026-11-10",
    outcome: "Proved",
    status: "AI-dominated preprint reporting Lean proofs of both bounds; public formal artifact and independent statement-alignment review not located",
    score: 3,
    ai: "Claude and ChatGPT models did the work overwhelmingly under Dave Goel’s supervision. Goel accepts responsibility and reports that both the quadratic upper bound and matching lower-order construction were proved in Lean.",
    summary:
      "Proves that every bipartite 2-degenerate graph has 4-colouring reconfiguration diameter at most 2n(n+1), with quadratic order necessary even at girth six. This establishes Cereceda’s conjecture for this previously unresolved class.",
    importance:
      "3/5: resolves the sharp k=4 case for a substantial graph class and improves the general cubic bound. Established status awaits an inspectable formal artifact or independent specialist confirmation.",
    source: "https://hexagonmath.org/2611.00260v1",
    sourceLabel: "View the proof, AI disclosure and Lean claim",
    addedDate: "November 11, 2026",
    addedIsoDate: "2026-11-11",
  },
  {
    title: "Lusztig Positivity for Canonical-Basis Multiplication",
    field: "Quantum algebra, canonical bases & representation theory",
    date: "November 7, 2026",
    isoDate: "2026-11-07",
    outcome: "Proved",
    status: "Single-contributor preprint; Codex review reported, but specialist scrutiny and the planned Rethlas-OSV audit are pending",
    score: 4,
    ai: "GPT-6 Pro developed the proof during a recorded research session lasting about 5 hours 46 minutes. Codex reviewed the argument and revised the exposition; Qiyue Tang contributed and released the manuscript.",
    summary:
      "Proves the multiplication part of Lusztig’s positivity conjecture for canonical bases of modified quantum groups with symmetric Cartan data, establishing nonnegative Laurent-polynomial structure constants in the claimed generality.",
    importance:
      "4/5: addresses a central structural positivity question in quantum groups and categorification. The manuscript is explicit about provenance, but it has not yet received independent expert or formal verification.",
    source: "https://hexagonmath.org/2611.00190v1",
    sourceLabel: "View the preprint and provenance statement",
    addedDate: "November 9, 2026",
    addedIsoDate: "2026-11-09",
  },
  {
    title: "Foregger’s Minimum-Permanent Conjecture",
    field: "Matrix theory, permanents & combinatorics",
    date: "November 7, 2026",
    isoDate: "2026-11-07",
    outcome: "Proved",
    status: "Author-reviewed 16-page preprint; no independent specialist check or formal verification located",
    score: 3,
    ai: "OpenAI GPT models in Sol and Astra modes and Anthropic Claude Fable models developed the proof under Yair Lavi’s guidance. Lavi reviewed the arguments and accepts responsibility for the final text.",
    summary:
      "Proves that every nearly decomposable doubly stochastic n-by-n matrix has permanent at least 2^(1−n), with equality exactly for row-and-column permutations of one-half times a cycle matrix plus the identity.",
    importance:
      "3/5: settles a permanent-minimization conjecture dating to Foregger’s 1980 work and characterizes all equality cases. The author reports understanding all parts, but outside verification is still absent.",
    source: "https://hexagonmath.org/2611.00169v1",
    sourceLabel: "View the proof and AI-use declaration",
    addedDate: "November 9, 2026",
    addedIsoDate: "2026-11-09",
  },
  {
    title: "Height-Bounded Mutation for Four-Vertex Quivers",
    field: "Cluster algebras, quiver mutation & representation theory",
    date: "November 7, 2026",
    isoDate: "2026-11-07",
    outcome: "Proved",
    status: "Single-contributor preprint; Codex review reported, but specialist scrutiny and the planned Rethlas-OSV audit are pending",
    score: 3,
    ai: "GPT-6 Pro developed the proof in a recorded research session spanning about 7 hours 27 minutes. Codex reviewed the proofs and edited the manuscript; Qiyue Tang released the result.",
    summary:
      "Proves Conjecture 5.5 of Armstrong-Williams, Hirst, Jackson and Lee: every mutation-acyclic quiver on four vertices reaches an acyclic quiver without ever exceeding its initial maximum arrow multiplicity.",
    importance:
      "3/5: replaces a larger invariant-dependent search bound by the initial height alone and reduces the associated finite decision search from order h^24 to h^6. The proof remains externally unverified.",
    source: "https://hexagonmath.org/2611.00181v1",
    sourceLabel: "View the proof and recorded AI provenance",
    addedDate: "November 9, 2026",
    addedIsoDate: "2026-11-09",
  },
  {
    title: "Lu–Wenzel Conjecture for Real and Complex Matrices",
    field: "Matrix analysis, commutator inequalities & functional analysis",
    date: "November 7, 2026",
    isoDate: "2026-11-07",
    outcome: "Proved",
    status: "Single-contributor preprint with partial human understanding; planned external model audit not yet available",
    score: 3,
    ai: "GPT-6 Pro developed the mathematical results over two research sessions totaling about 10 hours. Codex reviewed the arguments and polished the manuscript; Qiyue Tang published the claim.",
    summary:
      "Claims the full Lu–Wenzel family of commutator inequalities for real and complex matrices, extending the classical Böttcher–Wenzel bound to the simultaneous spectral inequalities formulated by Lu and Wenzel.",
    importance:
      "3/5: would close a named family of matrix-commutator inequalities connected to normal scalar curvature. The result is currently supported only by its preprint and internal AI-assisted review.",
    source: "https://hexagonmath.org/2611.00179v1",
    sourceLabel: "View the preprint and provenance statement",
    addedDate: "November 9, 2026",
    addedIsoDate: "2026-11-09",
  },
  {
    title: "L’vov–Kaplansky Conjecture for Standard Polynomials",
    field: "Noncommutative algebra, matrix polynomial images & identities",
    date: "November 7, 2026",
    isoDate: "2026-11-07",
    outcome: "Classified",
    status: "Author-reviewed preprint with public source, finite certificates and verification programs; independent specialist review pending",
    score: 3,
    ai: "GPT-6 Pro substantially developed both the odd- and even-degree arguments, performed exact computations, searched the literature and prepared the manuscript. Y. T. Miah directed the investigation and reviewed and approved the result.",
    summary:
      "Determines the image of every standard polynomial s_d on every full matrix algebra over an algebraically closed characteristic-zero field: odd degrees give zero or the full algebra, while even degrees give zero or the trace-zero subspace.",
    importance:
      "3/5: settles the standard-polynomial family within the broader L’vov–Kaplansky conjecture and unifies all degrees and matrix sizes. Public certificates improve auditability, but the full conjecture remains open and this claim awaits outside checking.",
    source: "https://hexagonmath.org/2611.00184v1",
    secondarySource: "https://github.com/oddcurios235/lvov-kaplansky-standard-polynomials",
    sourceLabel: "View the proof and detailed AI disclosure",
    secondarySourceLabel: "Inspect source, verification programs and certificates",
    addedDate: "November 9, 2026",
    addedIsoDate: "2026-11-09",
  },
  {
    title: "Nill’s Reflexive-Polytope Vertex Conjecture",
    field: "Discrete geometry, lattice polytopes & toric geometry",
    date: "November 6, 2026",
    isoDate: "2026-11-06",
    outcome: "Disproved",
    status: "Two-author unrefereed preprint with explicit software-checkable counterexamples; independent specialist verification pending",
    score: 3,
    ai: "GPT-6.1 Sol found the low-dimensional examples, supporting lemmas and general construction after Johannes Hofscheier supplied ideas and prompts originally aimed at proving the conjecture. Hofscheier and Benjamin Nill checked the output and wrote the paper.",
    summary:
      "Disproves Nill’s 2004 conjecture that every d-dimensional reflexive polytope has at most 6^(d/2) vertices. The paper gives explicit counterexamples in every dimension d at least 8 and shows that the number of vertices can grow doubly exponentially, the largest possible order.",
    importance:
      "3/5: overturns a natural extremal bound proposed by one of the paper’s authors and replaces it with the sharp qualitative growth rate. The dimension-8 and -9 examples are explicit and readily testable, but the manuscript has not yet been refereed or independently audited.",
    source: "https://arxiv.org/abs/2611.08819",
    secondarySource: "https://postcutoff.com/e/2026-11-09-nill-reflexive-polytopes-conjecture-disproved-gpt-6-1-sol/",
    sourceLabel: "View the preprint and AI declaration",
    secondarySourceLabel: "Read the independent evidence summary",
    addedDate: "November 10, 2026",
    addedIsoDate: "2026-11-10",
  },
  {
    title: "Böhm–Lafuente Splitting Conjecture",
    field: "Differential geometry, Einstein manifolds & Lie-group actions",
    date: "November 6, 2026",
    isoDate: "2026-11-06",
    outcome: "Proved",
    status: "Single-author 48-page preprint with detailed AI disclosure; no independent specialist review or formal verification located",
    score: 4,
    ai: "ChatGPT 5.6 Sol combined the author’s intermediate identities with Ramiro Lafuente’s maximum-principle strategy to produce the key non-positive-Ricci theorem. ChatGPT 6.1 Astra found a generalized Iwasawa decomposition and iteratively extended it with Marcos Martinez Wagner.",
    summary:
      "Proves that every connected negative-Einstein manifold with cocompact connected symmetries splits isometrically as H × K, with H homogeneous and K compact. This confirms the Böhm–Lafuente conjecture and yields a new proof of the 1975 Alekseevskii conjecture.",
    importance:
      "4/5: establishes a general structure theorem for Einstein manifolds and gives a new route to a landmark classification result. The credited AI contributions are central steps, but the claim currently rests on one unrefereed manuscript.",
    source: "https://arxiv.org/abs/2611.09257",
    secondarySource: "https://postcutoff.com/e/2026-11-09-ai-assisted-results-november-9-listing/",
    sourceLabel: "View the proof and detailed AI disclosure",
    secondarySourceLabel: "Review the discovery sweep",
    addedDate: "November 10, 2026",
    addedIsoDate: "2026-11-10",
  },
  {
    title: "Scherk Uniqueness Conjecture for Minimal Surfaces",
    field: "Differential geometry, minimal surfaces & geometric analysis",
    date: "November 5, 2026",
    isoDate: "2026-11-05",
    outcome: "Classified",
    status: "Single-author 89-page preprint; the author accepts responsibility, but no independent specialist check or formal verification has been located",
    score: 4,
    ai: "An unnamed publicly available large language model was used to develop mathematical arguments throughout the proof and to draft and revise the manuscript. Yuchen Bi states that he takes full responsibility for the result.",
    summary:
      "Proves that every connected, properly embedded minimal surface without boundary in R³ and with density two at infinity is either a catenoid or a singly periodic Scherk surface, resolving the Scherk uniqueness conjecture stated by William Meeks in 2003.",
    importance:
      "4/5: gives a complete classification at the first nontrivial density above the plane and settles a named minimal-surface conjecture. The detailed manuscript is substantial, but the unnamed model and lack of outside checking require New & under review status.",
    source: "https://arxiv.org/abs/2611.08212",
    sourceLabel: "View the proof and AI disclosure",
    addedDate: "November 7, 2026",
    addedIsoDate: "2026-11-07",
  },
  {
    title: "Classification of Elliptic-Curve Torsion over Sextic Fields",
    field: "Number theory, elliptic curves & modular curves",
    date: "November 2, 2026",
    isoDate: "2026-11-02",
    outcome: "Classified",
    status: "Author-reviewed preprint with public statement-by-statement computation logs; independent specialist review pending",
    score: 4,
    ai: "GPT-6.1 Sol produced almost all mathematical content of the first proof and performed most computations. Claude Opus 5.5 independently recomputed key cases and examples and drafted the paper; Filip Najman reviewed it line by line and rewrote most of it.",
    summary:
      "Determines all 48 torsion groups that can occur for elliptic curves over degree-six number fields, completing the degree-six classification. It identifies four sporadic groups and proves uniqueness for the order-37 and Z/2Z × Z/24Z cases, the latter arising from a newly found curve.",
    importance:
      "4/5: completes the next open degree in a classical classification program after degrees one through five. Public code and logs make the many computations reproducible, but the long argument has not yet received independent specialist scrutiny or full formal verification.",
    source: "https://arxiv.org/abs/2611.03933",
    secondarySource: "https://github.com/F-Najman/sextic_torsion",
    sourceLabel: "View the proof and detailed AI disclosure",
    secondarySourceLabel: "Inspect code, logs and claim map",
    addedDate: "November 4, 2026",
    addedIsoDate: "2026-11-04",
  },
  {
    title: "FPRAS for Counting Common Bases of Two Matroids",
    field: "Algorithms, approximate counting & matroid theory",
    date: "November 3, 2026",
    isoDate: "2026-11-03",
    outcome: "Solved",
    status: "Revised two-author analytical preprint; independent review and reproducibility evidence pending",
    score: 4,
    ai: "GPT-5.6 Sol Ultra and GPT-6 Astra Ultra were heavily used to develop the paper's ideas, including the soft-intersection and convex-reweighting approach.",
    summary:
      "Gives the first fully polynomial randomized approximation scheme for counting and uniformly sampling common bases of two matroids from independence-oracle access. The method combines a relaxed intersection measure, a uniform Poincaré inequality and maximum-entropy reweighting.",
    importance:
      "4/5: resolves a broad approximate-counting problem with applications across combinatorics, statistical physics and quantum many-body theory. The result is currently supported by the authors' proof only and awaits external checking.",
    source: "https://arxiv.org/abs/2610.06724",
    sourceLabel: "View revised preprint and AI disclosure",
    addedDate: "November 4, 2026",
    addedIsoDate: "2026-11-04",
  },
  {
    title: "Hopficity of Braided and Labeled Thompson Groups",
    field: "Group theory, Thompson groups & geometric rigidity",
    date: "October 30, 2026",
    isoDate: "2026-10-30",
    outcome: "Proved",
    status: "Author-reviewed preprint; independent specialist scrutiny or formal verification pending",
    score: 4,
    ai: "ChatGPT 6 Astra helped identify the kernel-injectivity method for labeled Thompson groups and then helped extend it to the pure-braid kernels of BV and BF. Mengfei Zhao carefully reviewed, verified and substantially revised all mathematical content.",
    summary:
      "Proves that the braided Thompson groups BV and BF are Hopfian, answering both parts of Zaremsky's question, and proves the Wu–Wu–Zhao–Zhou conjecture that V(G) is Hopfian exactly when G is Hopfian.",
    importance:
      "4/5: resolves explicit open questions about self-quotient rigidity in important Thompson-type groups and yields a new embedding theorem for Hopfian groups. The detailed author check is encouraging, but independent verification is not yet available.",
    source: "https://arxiv.org/abs/2610.42050",
    sourceLabel: "View the proof and detailed AI disclosure",
    addedDate: "November 3, 2026",
    addedIsoDate: "2026-11-03",
  },
  {
    title: "Rapid Mixing of Potts Glauber Dynamics throughout Uniqueness",
    field: "Probability, Markov-chain mixing & statistical mechanics",
    date: "October 30, 2026",
    isoDate: "2026-10-30",
    outcome: "Proved",
    status: "Four-author analytical preprint with extensive human rewriting; independent validation pending",
    score: 4,
    ai: "After the authors' earlier approaches failed, ChatGPT 6 Astra discovered the shattering–escape dichotomy that broke open the random-regular-graph proof. The authors developed the lattice consequences and rewrote, simplified and clarified every proof; Claude Opus 5.5 and Astra also assisted editing.",
    summary:
      "Proves near-linear Potts Glauber mixing throughout the sharp high-temperature uniqueness regime on random regular graphs and inverse spectral gap n^(1+o(1)) on cubes and tori below the critical point, resolving a long-open case for q≥3. It also gives logarithmic mixing for Swendsen–Wang dynamics on random regular graphs.",
    importance:
      "4/5: closes a central mixing-time gap at the predicted sharp thresholds and introduces a potentially reusable dichotomy principle. The manuscript has substantial specialist authorship but no independent audit or formal certificate yet.",
    source: "https://arxiv.org/abs/2610.42059",
    sourceLabel: "View the theorem, proof and AI disclosure",
    addedDate: "November 3, 2026",
    addedIsoDate: "2026-11-03",
  },
  {
    title: "Entanglement-Assisted Quantum Code Families",
    field: "Quantum error correction, program evolution & formal verification",
    date: "October 30, 2026",
    isoDate: "2026-10-30",
    outcome: "Designed",
    status: "Reproducible preprint with Lean-checked algebraic core, exact records and DRAT certificates; full independent review pending",
    score: 4,
    ai: "LLM-guided program evolution discovered finite code constructions without being given a family formula. The researchers recognized and generalized the pattern, proved the infinite family and added exact verification, Lean checking and certified nonexistence tests.",
    summary:
      "Constructs a new infinite family of entanglement-assisted quantum error-correcting codes and closes 54 gaps in archived EAQECC tables. The artifact includes 115 verified code records, ten checked DRAT nonexistence certificates, family implementations and replayable search programs.",
    importance:
      "4/5: converts AI-evolved finite constructions into a general proved family with unusually rich reproducibility evidence. Established status is withheld because Lean checks the algebraic core rather than every step connecting the family and all 54 table claims.",
    source: "https://arxiv.org/abs/2610.41183",
    secondarySource: "https://github.com/LeGenAI/llm_guided_EAQECC_search/tree/arxiv-v1",
    sourceLabel: "View the paper and evidence summary",
    secondarySourceLabel: "Inspect code, data and formal certificates",
    addedDate: "November 3, 2026",
    addedIsoDate: "2026-11-03",
  },
  {
    title: "Sharp Constant in the IID Berry–Esseen Theorem",
    field: "Probability, normal approximation & computer-assisted proof",
    date: "October 29, 2026",
    isoDate: "2026-10-29",
    outcome: "Proved",
    status: "Computer-assisted preprint with public exact certificates and native checkers; independent specialist audit pending",
    score: 4,
    ai: "OpenAI GPT and Codex systems, together with Gemini and Antigravity, assisted proof engineering, certificate orchestration, checker development, drafting and audit automation. The authors directed and verified the mathematical reductions and certificates.",
    summary:
      "Claims the exact optimal universal constant (3+√10)/(6√(2π)) in the iid Berry–Esseen theorem for every sample size, using analytic reductions followed by a finite collection of exact, publicly replayable certificates.",
    importance:
      "4/5: would settle a classical quantitative central-limit problem with an explicit sharp constant. The certificates are reproducible, but an independent audit of the reduction from the theorem to the certified obligations is still needed.",
    source: "https://hexagonmath.org/2610.00590v1",
    secondarySource: "https://github.com/rodziewiczk/berry-esseen-certificates",
    sourceLabel: "View the proof and verification architecture",
    secondarySourceLabel: "Replay the public certificates",
    addedDate: "October 31, 2026",
    addedIsoDate: "2026-10-31",
  },
  {
    title: "Tight Competitive Ratio for Greedy Online Steiner Forest",
    field: "Online algorithms, metric embeddings & formal verification",
    date: "October 29, 2026",
    isoDate: "2026-10-29",
    outcome: "Disproved",
    status: "Author-provided Lean files for the main theorem; independent scrutiny and replay still pending",
    score: 4,
    ai: "GPT-6 Astra developed parts of the proof and exposition, while Gemini Argon contributed additional arguments. The authors assembled the result and released Lean files for the central theorem.",
    summary:
      "Claims that the greedy online Steiner-forest algorithm has competitive ratio Θ(log k log log k), disproving the 1996 conjecture that its ratio is O(log k) and matching the new upper and lower bounds.",
    importance:
      "4/5: would determine the asymptotically exact performance of a foundational online network-design heuristic. Released formal files improve reproducibility, but outside checking of both the theorem statement and the surrounding reductions is still needed.",
    source: "https://arxiv.org/abs/2610.40569",
    secondarySource: "https://github.com/igholami/online-steiner-forest-lean",
    sourceLabel: "View the paper and AI-use disclosure",
    secondarySourceLabel: "View the Lean files",
    addedDate: "October 31, 2026",
    addedIsoDate: "2026-10-31",
  },
  {
    title: "Petty's Equilateral-Set Conjecture in Dimension Five",
    field: "Convex geometry, normed spaces & equilateral sets",
    date: "October 29, 2026",
    isoDate: "2026-10-29",
    outcome: "Proved",
    status: "Author-verified AI-generated proof for the five-dimensional case; independent review pending",
    score: 4,
    ai: "Tencent Hunyuan's hyprover generated the proof from a direct prompt. Kaiwen Yang organized the argument, checked it and rewrote it as a mathematical manuscript, with the original prompt reproduced for transparency.",
    summary:
      "Claims that every five-dimensional real normed space contains six pairwise equidistant points, proving the next open dimensional case of Petty's equilateral-set conjecture.",
    importance:
      "4/5: advances a classical convex-geometric conjecture beyond the previously settled low-dimensional cases. It establishes only dimension five, and the new argument has not yet been independently checked or formalized.",
    source: "https://arxiv.org/abs/2610.39967",
    sourceLabel: "View the proof and reproduced AI prompt",
    addedDate: "October 31, 2026",
    addedIsoDate: "2026-10-31",
  },
  {
    title: "Alon–Seymour–Thomas Separator Conjecture",
    field: "Graph minors, separator theory & structural graph algorithms",
    date: "October 29, 2026",
    isoDate: "2026-10-29",
    outcome: "Proved",
    status: "Author-checked single-author preprint; independent specialist review and formal verification pending",
    score: 4,
    ai: "ChatGPT 6 Pro developed the proof under Xinheng Lin's direction. Lin checked every formula and invoked theorem by hand; Codex assisted the exposition, and GPT-6.1 Sol Max repeatedly stress-tested the argument and generated examples.",
    summary:
      "Claims that every n-vertex graph with no K_h minor has a separator of size at most min(n, 21h√n), each remaining component having at most two thirds of the vertices. This proves the linear-in-h separator bound conjectured by Alon, Seymour and Thomas.",
    importance:
      "4/5: would sharpen a foundational graph-minor separator theorem with consequences throughout structural and algorithmic graph theory. The author reports detailed checking, but the new proof has not yet received independent scrutiny.",
    source: "https://arxiv.org/abs/2610.40270",
    sourceLabel: "View the proof and detailed AI-use statement",
    addedDate: "October 30, 2026",
    addedIsoDate: "2026-10-30",
  },
  {
    title: "Murty–Simon Conjecture",
    field: "Extremal graph theory, diameter-critical graphs & combinatorics",
    date: "October 28, 2026",
    isoDate: "2026-10-28",
    outcome: "Proved",
    status: "Two-author checked preprint; no independent specialist validation or formal certificate located",
    score: 4,
    ai: "GPT-5.6 Sol found most of the n²/4 extremal argument and the even-order equality case. Sanjana Das and Jacob Fox simplified the proof, supplied the odd-order equality analysis and wrote the final paper.",
    summary:
      "Claims that every diameter-two edge-critical graph on n vertices has at most floor(n²/4) edges, with equality only for the expected complete bipartite graphs, settling the Murty–Simon conjecture.",
    importance:
      "4/5: resolves a long-standing sharp extremal problem about diameter-critical graphs. The human authors substantially completed and checked the argument, but independent scrutiny remains outstanding.",
    source: "https://arxiv.org/abs/2610.39032",
    sourceLabel: "View the proof and division of human–AI work",
    addedDate: "October 31, 2026",
    addedIsoDate: "2026-10-31",
  },
  {
    title: "Laczkovich's Lipschitz Mapping Problem",
    field: "Geometric measure theory, real analysis & approximation",
    date: "October 28, 2026",
    isoDate: "2026-10-28",
    outcome: "Proved",
    status: "Author-checked single-author preprint; independent specialist validation and formal verification pending",
    score: 4,
    ai: "ChatGPT produced the proof of the key theorem on October 26, including the central proposition and lemma; the author checked and rewrote those arguments and used further AI assistance on another proposition.",
    summary:
      "Claims that every measurable positive-measure subset of Euclidean space admits a Lipschitz map onto a cube, giving a positive answer to Laczkovich's problem and yielding consequences for Kolmogorov-type representation theorems.",
    importance:
      "4/5: answers a natural and long-standing mapping problem with broad links between measure, geometry and approximation. The result currently rests on one author's verification of a new AI-originated argument.",
    source: "https://arxiv.org/abs/2610.38834",
    sourceLabel: "View the proof and precise AI attribution",
    addedDate: "October 31, 2026",
    addedIsoDate: "2026-10-31",
  },
  {
    title: "Seven-Part Borsuk Bound in Four Dimensions",
    field: "Discrete geometry, diameter coverings & exact computation",
    date: "October 28, 2026",
    isoDate: "2026-10-28",
    outcome: "Improved",
    status: "Exact computer-assisted preprint with public code; independent reproduction pending",
    score: 4,
    ai: "ChatGPT Astra's exploratory work led the author to the circumradius approach and helped reduce the search space. The final proof checks 23,494 parameter boxes with exact arithmetic and public verification code.",
    summary:
      "Claims that every diameter-one set in four-dimensional Euclidean space can be covered by seven sets of diameter below 0.9999, establishing the upper bound b(4)≤7 for the Borsuk number.",
    importance:
      "4/5: gives a concrete new bound in the first unresolved low-dimensional Borsuk case. The exact finite computation is reproducible, but no independent rerun or end-to-end specialist audit has yet been located.",
    source: "https://arxiv.org/abs/2610.39078",
    secondarySource: "https://github.com/andriyprm/4d7balls",
    sourceLabel: "View the proof and computational reduction",
    secondarySourceLabel: "View the exact verification code",
    addedDate: "October 31, 2026",
    addedIsoDate: "2026-10-31",
  },
  {
    title: "Kroó's Homogeneous Polynomial Approximation Conjectures",
    field: "Approximation theory, homogeneous polynomials & formal verification",
    date: "October 28, 2026",
    isoDate: "2026-10-28",
    outcome: "Proved",
    status: "Author-checked preprint with AI-assisted Lean formalization; independent validation pending",
    score: 4,
    ai: "Matthew Colbrook guided ChatGPT 6 through proof strategies and intermediate arguments, while Codex assisted the accompanying Lean formalization. The author checked and organized the final mathematical proof.",
    summary:
      "Claims Kroó's 2004 and 2019 weighted conjectures on uniform approximation by sums of homogeneous polynomials of consecutive degrees, giving the predicted approximation behavior on the relevant star-shaped domains.",
    importance:
      "4/5: settles two open approximation-theory conjectures with a constructive proof architecture. The formal artifacts add confidence, but their exact coverage and the full paper still await outside review.",
    source: "https://arxiv.org/abs/2610.38877",
    sourceLabel: "View the proof, AI-use statement and formalization links",
    addedDate: "October 31, 2026",
    addedIsoDate: "2026-10-31",
  },
  {
    title: "Boundary Plateau Laws for Soap Films Containing a Line",
    field: "Geometric measure theory, minimal surfaces & soap-film geometry",
    date: "October 27, 2026",
    isoDate: "2026-10-27",
    outcome: "Classified",
    status: "Two-author specialist preprint; independent checking and formal verification pending",
    score: 4,
    ai: "An unnamed large language model supplied the main idea and drafted the manuscript under the guidance of Camillo De Lellis and Federico Glaudo, who directed the argument and take responsibility for the result.",
    summary:
      "Classifies every two-dimensional Almgren-minimizing cone in three-dimensional space that contains a line, leaving exactly four local boundary geometries for soap films. The new argument removes earlier candidate configurations and replaces computer-assisted steps with a medial-axis proof.",
    importance:
      "4/5: provides a complete rigorous classification of boundary singularities for a fundamental variational model. The expert authors have developed the proof, but the result remains a new preprint without outside verification.",
    source: "https://arxiv.org/abs/2610.37560",
    sourceLabel: "View the classification and AI contribution statement",
    addedDate: "October 29, 2026",
    addedIsoDate: "2026-10-29",
  },
  {
    title: "Symplectic Singularities Are HyperKähler Cones",
    field: "Algebraic geometry, symplectic singularities & hyperKähler geometry",
    date: "October 26, 2026",
    isoDate: "2026-10-26",
    outcome: "Proved",
    status: "Author-verified 42-page preprint; no independent specialist or formal verification located",
    score: 5,
    ai: "ChatGPT Astra, Claude Fable and their agent services developed the technical route for removing the smoothability and globalizability hypotheses from earlier human work. Yuji Odaka then spent more than six weeks understanding, checking, expanding and editing the proof and accepts responsibility for it.",
    summary:
      "Claims that every symplectic singularity germ is analytically equivalent to the vertex of a conical symplectic variety and carries a hyperKähler cone structure on its smooth locus; it is consequently K-polystable.",
    importance:
      "5/5: would remove the remaining hypotheses from a Kaledin-inspired structural program and give a sweeping geometric description of all symplectic singularities. The author performed detailed checking, but the breadth and technical depth warrant independent review.",
    source: "https://arxiv.org/abs/2610.35510",
    sourceLabel: "View theorem and detailed AI-use statement",
    addedDate: "October 27, 2026",
    addedIsoDate: "2026-10-27",
  },
  {
    title: "A Torsion-Free Nonabelian Simple Linear Group",
    field: "Group theory, division algebras & linear groups",
    date: "October 26, 2026",
    isoDate: "2026-10-26",
    outcome: "Proved",
    status: "Explicitly AI-generated preprint with no independent human verification yet reported",
    score: 4,
    ai: "An unnamed AI system generated the construction and proof. The author explicitly states that the argument has not yet been independently verified by human experts.",
    summary:
      "Claims an explicit infinite torsion-free nonabelian simple group embedded in a finite-dimensional linear group, using norm-one elements of a degree-15 division algebra over a global field. If correct, it answers Kourovka Notebook Problem 16.78 affirmatively.",
    importance:
      "4/5: supplies a concrete candidate resolving a long-standing existence problem for linear groups. The lack of disclosed model details, human checking or a formal certificate keeps the claim firmly under review.",
    source: "https://arxiv.org/abs/2610.37703",
    sourceLabel: "View the construction and verification caveat",
    addedDate: "October 30, 2026",
    addedIsoDate: "2026-10-30",
  },
  {
    title: "Arbitrary Trace Values in Reduced Group C*-Algebras",
    field: "Operator algebras, K-theory & geometric group theory",
    date: "October 26, 2026",
    isoDate: "2026-10-26",
    outcome: "Proved",
    status: "Single-author 57-page preprint; independent scrutiny pending",
    score: 4,
    ai: "Guoliang Yu's construction explicitly builds on OpenAI's proof framework, using its new operator-algebraic input as the starting point for the expander and semidirect-product construction.",
    summary:
      "For every real r between zero and one, constructs a finitely generated group whose reduced group C*-algebra contains a projection with canonical trace r. For irrational r, its K-class lies outside the image of the reduced Baum–Connes map.",
    importance:
      "4/5: realizes every possible interior trace value and produces new obstructions to reduced Baum–Connes surjectivity while retaining the maximal strong Novikov property. The result is broad but still an unrefereed specialist preprint.",
    source: "https://arxiv.org/abs/2610.35674",
    sourceLabel: "View construction and OpenAI dependence",
    addedDate: "October 27, 2026",
    addedIsoDate: "2026-10-27",
  },
  {
    title: "Endpoint Gradient Bound for Centered Convex Maximal Operators",
    field: "Harmonic analysis, Sobolev regularity & convex geometry",
    date: "October 26, 2026",
    isoDate: "2026-10-26",
    outcome: "Proved",
    status: "Single-author 62-page preprint; independent checking pending",
    score: 4,
    ai: "Zhouyu Long extends the scalar refinement, direction-history construction and global assembly introduced in OpenAI's planar centered-disk proof to higher dimensions and general smooth convex bodies.",
    summary:
      "Establishes the endpoint W^{1,1} gradient estimate for centered homothetic maximal averages in every dimension at least two over any fixed convex body with C^{1,θ} boundary, including centered ball maximal operators.",
    importance:
      "4/5: resolves the smooth-convex-body endpoint in all higher dimensions and adds sharp transfer results for probability kernels. The arbitrary C¹ and nonsmooth convex cases remain open.",
    source: "https://arxiv.org/abs/2610.35760",
    sourceLabel: "View theorem and method lineage",
    addedDate: "October 27, 2026",
    addedIsoDate: "2026-10-27",
  },
  {
    title: "Local Smoothing for the Euclidean Wave Equation",
    field: "Harmonic analysis, partial differential equations & formal verification",
    date: "October 25, 2026",
    isoDate: "2026-10-25",
    outcome: "Proved",
    status: "Raw AI manuscript and accompanying Lean development released; independent specialist review remains pending",
    score: 5,
    ai: "An internal OpenAI mathematics model produced the natural-language proof using a new auxiliary partial differential equation. OpenAI subsequently formalized the result in Lean and released both artifacts for public examination.",
    summary:
      "Claims Sogge's sharp local-smoothing estimates for Euclidean waves in every spatial dimension at least two. The result also yields the Kakeya maximal and dimension conjectures, spherical restriction estimates and several related sharp harmonic-analysis bounds.",
    importance:
      "5/5: would settle several foundational conjectures in harmonic analysis at once, including full-dimensional Kakeya sets in every dimension. The released Lean scope is unusually strong evidence, but an independent rebuild and mathematical audit are still needed.",
    source: "https://github.com/openai/math/blob/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf",
    secondarySource: "https://github.com/openai/math/blob/main/lean/docs/079.md",
    sourceLabel: "View the released AI manuscript",
    secondarySourceLabel: "View formalization scope",
    addedDate: "October 28, 2026",
    addedIsoDate: "2026-10-28",
  },
  {
    title: "The Exponential Time Hypothesis Is False",
    field: "Computational complexity, exact counting & formal verification",
    date: "October 25, 2026",
    isoDate: "2026-10-25",
    outcome: "Disproved",
    status: "Raw AI manuscript and Lean development released; an independent expert working group has begun examination",
    score: 5,
    ai: "An internal OpenAI mathematics model produced the natural-language disproof and deterministic counting algorithm. OpenAI formalized the core result in Lean; a group led by Russell Impagliazzo, Ramamohan Paturi and Ryan Williams is independently examining it.",
    summary:
      "Claims a deterministic, polynomial-space algorithm that exactly counts satisfying assignments of every fixed-width CNF formula in subexponential time. The 3-CNF case would refute the widely used Exponential Time Hypothesis.",
    importance:
      "5/5: if the released artifacts withstand independent review, the result overturns a central complexity assumption underpinning hundreds of conditional lower bounds. The announced expert examination is not yet complete.",
    source: "https://github.com/openai/math/blob/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf",
    secondarySource: "https://github.com/openai/math/blob/main/lean/docs/378.md",
    sourceLabel: "View the released AI manuscript",
    secondarySourceLabel: "View formalization scope",
    addedDate: "October 28, 2026",
    addedIsoDate: "2026-10-28",
  },
  {
    title: "Asymptotic Rank of Complete-Graph Tensors",
    field: "Algebraic complexity, tensor rank & combinatorics",
    date: "October 25, 2026",
    isoDate: "2026-10-25",
    outcome: "Proved",
    status: "Single-author 55-page preprint; independent scrutiny pending",
    score: 4,
    ai: "The proof extends the polynomial-multiplication method introduced by OpenAI in its matrix-multiplication bound, separating multiple shared tensor legs and deriving the higher-order entropy inequality needed here.",
    summary:
      "Pins the base-two asymptotic-rank exponent of the complete-graph tensor between floor(n²/4) and n²/4: exact for even n and within one quarter for odd n. This answers a question of Christandl, Vrana and Zuiddam and proves a matching barrier for the method.",
    importance:
      "4/5: gives an exact infinite family and a nearly exact answer in every remaining case, while explaining why the polynomial construction cannot close the odd-n gap. It remains a new unrefereed proof.",
    source: "https://arxiv.org/abs/2610.34273",
    sourceLabel: "View bounds, answered question and method barrier",
    addedDate: "October 27, 2026",
    addedIsoDate: "2026-10-27",
  },
  {
    title: "Three Nil-Ring and Jacobson-Radical Questions",
    field: "Ring theory, nil algebras & Jacobson radicals",
    date: "October 25, 2026",
    isoDate: "2026-10-25",
    outcome: "Disproved",
    status: "Single-author eight-page preprint with explicit constructions; independent scrutiny pending",
    score: 4,
    ai: "Aristotle by Harmonic assisted in finding the constructions that answer the three stated questions; the author presents the resulting proofs and explicit algebraic framework.",
    summary:
      "Constructs counterexamples to two finite-generation questions for nil rings and Lie algebras, and—over fields algebraic over their prime subfield—to the question whether a finitely presented algebra must have nil Jacobson radical.",
    importance:
      "4/5: answers questions posed in 2001, 2007 and 2015 with compact counterexamples, including a ten-generator construction. The claims are concrete but have not yet received independent specialist validation.",
    source: "https://arxiv.org/abs/2610.34463",
    sourceLabel: "View questions, constructions and AI attribution",
    addedDate: "October 27, 2026",
    addedIsoDate: "2026-10-27",
  },
  {
    title: "Adaptive Borsuk–Ulam Measurement Lower Bound",
    field: "Functional analysis, topology & information-based complexity",
    date: "October 24, 2026",
    isoDate: "2026-10-24",
    outcome: "Proved",
    status: "Single-author nine-page preprint with documented AI development; independent review pending",
    score: 3,
    ai: "Claude Fable 5 found the main proof idea. Mario Ullrich developed it into the theorem and documents the human–AI research process in the manuscript.",
    summary:
      "Shows that if 2^n is at most m, any n adaptively chosen continuous measurements agree on two antipodal points of an m-dimensional sphere. At least ceil(log₂(m+1)) measurements are therefore needed for sub-radius recovery, within one of the known upper bound.",
    importance:
      "3/5: supplies a near-tight topological lower bound for adaptive information and extends to Bernstein widths in Banach spaces. It is a clean new theorem, though narrower than the field-wide conjectures tracked here.",
    source: "https://arxiv.org/abs/2610.33781",
    sourceLabel: "View theorem and documented AI contribution",
    addedDate: "October 27, 2026",
    addedIsoDate: "2026-10-27",
  },
  {
    title: "Near-Optimal Lower Bound for ℓₚ Subspace Embeddings",
    field: "Algorithms, functional analysis & dimensionality reduction",
    date: "August 14, 2026",
    isoDate: "2026-08-14",
    outcome: "Improved",
    status: "Revised single-author preprint; independent specialist validation pending",
    score: 3,
    ai: "ChatGPT 6 Pro originated the central technical idea for the hard instance; the October 25 revision simplifies that construction and explicitly discloses the AI contribution.",
    summary:
      "For fixed p not an even integer, proves an embedding-dimension lower bound of order d/ε² up to polylogarithmic factors. For 1≤p<2 this is optimal up to logarithms and improves the previous lower bound by a factor essentially linear in d.",
    importance:
      "3/5: nearly closes the dimension dependence for a core subspace-sketching problem. The result was first posted in August and enters this review after its materially clarified October revision and AI attribution.",
    source: "https://arxiv.org/abs/2608.14201",
    sourceLabel: "View revised proof and AI attribution",
    addedDate: "October 27, 2026",
    addedIsoDate: "2026-10-27",
  },
  {
    title: "Two-Fixed-Point Hamiltonian Diffeomorphism on S² × S²",
    field: "Symplectic geometry, Hamiltonian dynamics & fixed points",
    date: "September 27, 2026",
    isoDate: "2026-09-27",
    outcome: "Disproved",
    status: "Substantially revised author preprint; no independent specialist or formal verification located",
    score: 5,
    ai: "ChatGPT 6 Astra proposed the decisive use of a second-kind generating function and carried out most computations after Hao Jiao supplied the limit-behavior approach.",
    summary:
      "Constructs a smooth Hamiltonian diffeomorphism of the equal-area symplectic product S² × S² with exactly two fixed points, which would refute Arnold's proposed degenerate fixed-point conjecture on this standard manifold.",
    importance:
      "5/5: if correct, this is a sharp counterexample to a major fixed-point expectation in symplectic topology. The October 23 revision adds detailed local and global arguments, but the absence of independent checking keeps it under review.",
    source: "https://arxiv.org/abs/2609.33626",
    sourceLabel: "View revised construction and AI attribution",
    addedDate: "October 26, 2026",
    addedIsoDate: "2026-10-26",
  },
  {
    title: "Optimal Steklov Lower Bounds on Curvilinear Polygons",
    field: "Spectral theory, partial differential equations & corner singularities",
    date: "October 22, 2026",
    isoDate: "2026-10-22",
    outcome: "Improved",
    status: "New author-written preprint; no independent or formal verification yet",
    score: 3,
    ai: "ChatGPT 6 Astra suggested the regularized-trace and Dirichlet-to-Neumann corner-singularity ideas that opened the proof. The human authors then developed a conformal approach, substantially modified and simplified the arguments, and wrote the final paper.",
    summary:
      "Proves optimal lower bounds for the decay of harmonic extensions of Steklov eigenfunctions on curvilinear polygons and for their spectral distinguishability, showing that earlier upper estimates are sharp.",
    importance:
      "3/5: settles the optimality of quantitative estimates in a specialized spectral problem and clarifies how polygonal corners control boundary-to-interior behavior. Independent scrutiny is still needed.",
    source: "https://arxiv.org/abs/2610.31387",
    sourceLabel: "View theorem and contribution statement",
    addedDate: "October 23, 2026",
    addedIsoDate: "2026-10-23",
  },
  {
    title: "Hilbert Shift Quotient Has Infinite Hilbert Distortion",
    field: "Functional analysis, metric geometry & quotient spaces",
    date: "October 22, 2026",
    isoDate: "2026-10-22",
    outcome: "Proved",
    status: "New two-author preprint; the AI-found main proof has no independent or formal verification yet",
    score: 3,
    ai: "ChatGPT 5.5 found the proof of the main theorem, which the authors developed into the paper's argument.",
    summary:
      "Proves that the quotient of the unit sphere of an infinite-dimensional Hilbert space by the bilateral shift has infinite Hilbert distortion and therefore cannot embed bilipschitzly into Hilbert space, answering a question of Cahill, Iverson and Mixon.",
    importance:
      "3/5: resolves a concrete open embedding problem and supplies a new obstruction for nonlinear Hilbert geometry. The claim currently rests on a single new preprint.",
    source: "https://arxiv.org/abs/2610.31468",
    sourceLabel: "View proof and AI attribution",
    addedDate: "October 23, 2026",
    addedIsoDate: "2026-10-23",
  },
  {
    title: "Improved Gauss Sphere-Problem Exponent from OpenAI's Quasi-GRH",
    field: "Analytic number theory, lattice points & exponential sums",
    date: "October 21, 2026",
    isoDate: "2026-10-21",
    outcome: "Improved",
    status: "Conditional specialist result; depends on a newly claimed OpenAI quasi-GRH that remains under review",
    score: 4,
    ai: "OpenAI's quasi-generalized Riemann hypothesis supplies the decisive new zero-free input for the paper's strongest exponent; the author developed the lattice-point analysis and also proved a weaker unconditional improvement.",
    summary:
      "Improves the error term in the three-dimensional Gauss sphere problem. The strongest exponent, 2274811/1743872, is conditional on OpenAI's quasi-GRH; the same paper separately obtains an unconditional exponent of 55/42.",
    importance:
      "4/5: advances a classical lattice-point problem and shows a concrete downstream consequence of an AI-generated number-theory claim. The conditional improvement cannot be treated as established until the quasi-GRH proof itself receives stronger verification.",
    source: "https://arxiv.org/abs/2610.29636",
    sourceLabel: "View theorem, exponents and dependency",
    addedDate: "October 22, 2026",
    addedIsoDate: "2026-10-22",
  },
  {
    title: "First-Order Strength of the Ordered Variable Word Theorem",
    field: "Reverse mathematics, computability theory & Ramsey theory",
    date: "October 20, 2026",
    isoDate: "2026-10-20",
    outcome: "Proved",
    status: "Single-specialist preprint; the AI-found key lemma and complete proof await independent or formal verification",
    score: 4,
    ai: "Claude Opus 5.5 found Lemma 3.13, a key simultaneous-decision lemma used in Ludovic Patey's conservation proof.",
    summary:
      "Shows that the Ordered Variable Word theorem is Π¹₁-conservative over RCA₀ + BΣ⁰₂. As a consequence, the tree theorem for singletons has the same first-order strength, answering a long-standing question in reverse mathematics.",
    importance:
      "4/5: closes a long-standing logical-strength problem and places two natural Ramsey-type principles precisely in the reverse-mathematics hierarchy. Only one lemma is AI-originated, but it is part of the central forcing construction.",
    source: "https://arxiv.org/abs/2610.27643",
    sourceLabel: "View proof and explicit Claude attribution",
    addedDate: "October 21, 2026",
    addedIsoDate: "2026-10-21",
  },
  {
    title: "Full Nef-Complexity Spectrum for klt Fano Varieties",
    field: "Algebraic geometry, Fano varieties & birational classification",
    date: "October 20, 2026",
    isoDate: "2026-10-20",
    outcome: "Classified",
    status: "Author reports checking every final proof; new 47-page preprint has no independent or formal verification yet",
    score: 4,
    ai: "GPT-5.6 Sol originated most proofs and central tools, including Hilbert-basis linear programming, finite-difference vanishing, mixed-intersection arguments and the classifications; GPT-6 Sol helped revise the proofs.",
    summary:
      "Proves there is no nef complexity strictly between zero and one, classifies every klt Fano variety of complexity below two without assuming Q-factoriality, and determines the full spectrum across all dimensions.",
    importance:
      "4/5: substantially extends the Mukai-type classification program and gives both a low-complexity classification and a complete spectrum. The author is a relevant specialist and records extensive checking, but independent scrutiny remains pending.",
    source: "https://arxiv.org/abs/2610.27676",
    sourceLabel: "View classification and detailed AI-contribution statement",
    addedDate: "October 21, 2026",
    addedIsoDate: "2026-10-21",
  },
  {
    title: "Frankl–Ota–Tokushige Covering-Number Conjecture",
    field: "Extremal set theory & intersecting families",
    date: "October 20, 2026",
    isoDate: "2026-10-20",
    outcome: "Disproved",
    status: "Author-checked short preprint; no independent proof or formal certificate yet",
    score: 4,
    ai: "ChatGPT 6.1 Sol found the counterexample construction. Balázs Patkós supplied the exposition and a separate improved lower-bound proof.",
    summary:
      "Disproves the conjecture that the extremal coefficient b(t) equals t choose 2 for all t, by constructing intersecting families with b(t) at most roughly 2√2·t^(3/2)√log t. The paper also improves the asymptotic lower bound.",
    importance:
      "4/5: overturns a concrete conjecture in the asymptotic theory of intersecting families and changes the expected scale from quadratic to near t^(3/2). The construction is explicit but newly released.",
    source: "https://arxiv.org/abs/2610.28029",
    sourceLabel: "View counterexample and AI attribution",
    addedDate: "October 21, 2026",
    addedIsoDate: "2026-10-21",
  },
  {
    title: "Exact Storage–Repair–Bandwidth Tradeoffs for Two Regenerating-Code Cases",
    field: "Information theory, coding theory & exact certificates",
    date: "October 20, 2026",
    isoDate: "2026-10-20",
    outcome: "Classified",
    status: "Exact integer certificates and verifier are described, but the linked public companion repository was unavailable during this review",
    score: 3,
    ai: "GPT-6 Astra proposed the conditional shortened-code induction, ran the restricted entropy-inequality search, found the submodularity proof, and generated the initial certificates and verifier; Chao Tian checked the reasoning and code.",
    summary:
      "Completely characterizes the storage–repair–bandwidth regions for the (6,5,5) and (7,6,6) exact-repair regenerating-code problems and proves the layered construction optimal in both cases.",
    importance:
      "3/5: closes two nontrivial exact coding-theory cases with purportedly reproducible certificates and introduces a conditioning reduction that may extend further. The missing companion download prevents promotion until the artifacts can be independently run.",
    source: "https://arxiv.org/abs/2610.28199",
    sourceLabel: "View proof, certificate specification and AI disclosure",
    addedDate: "October 21, 2026",
    addedIsoDate: "2026-10-21",
  },
  {
    title: "Weighted Cube Inequality in All Dimensions",
    field: "Differential geometry, scalar curvature & minimal hypersurfaces",
    date: "October 20, 2026",
    isoDate: "2026-10-20",
    outcome: "Proved",
    status: "Specialist preprint adapting an AI-generated geometric method; independent review and formal verification pending",
    score: 4,
    ai: "The proof adapts the dimension-descent and singularity-control ideas from manuscript No. 336 in OpenAI's October mathematics release.",
    summary:
      "Proves the weighted form of Gromov's cube inequality for every dimension and every remaining admissible synthetic dimension parameter, with the optimal coefficient. Earlier work covered only part of the parameter range.",
    importance:
      "4/5: completes a sharp all-dimensional scalar-curvature inequality and demonstrates that an AI-originated proof architecture transfers to a broader weighted setting. The new argument is human-written but still a fresh preprint.",
    source: "https://arxiv.org/abs/2610.28390",
    sourceLabel: "View proof and OpenAI-method attribution",
    addedDate: "October 21, 2026",
    addedIsoDate: "2026-10-21",
  },
  {
    title: "Single Generation for Simple C*-Algebras with CPoU",
    field: "Operator algebras, C*-algebras & von Neumann algebras",
    date: "October 20, 2026",
    isoDate: "2026-10-20",
    outcome: "Proved",
    status: "Specialist consequence conditional on OpenAI's unverified finite-factor generation theorem",
    score: 3,
    ai: "OpenAI's AI-generated theorem that every separable II₁ factor is generated by two self-adjoint elements is the decisive new input; Xin Ma derives the C*-algebra result from it.",
    summary:
      "Shows that a separable simple unital C*-algebra with strict comparison is singly generated whenever its uniform tracial completion has complemented partitions of unity, covering major regular classes such as algebras with uniform property Γ.",
    importance:
      "3/5: transfers the AI-originated finite-factor breakthrough into a broad C*-algebra setting and advances a classical generation problem. The conclusion remains conditional on the underlying OpenAI theorem and therefore stays under review.",
    source: "https://arxiv.org/abs/2610.28478",
    sourceLabel: "View conditional theorem and OpenAI dependency",
    addedDate: "October 21, 2026",
    addedIsoDate: "2026-10-21",
  },
  {
    title: "Dimension of Posets Excluding a Standard Example",
    field: "Combinatorics, order theory & extremal posets",
    date: "October 17, 2026",
    isoDate: "2026-10-17",
    outcome: "Improved",
    status: "Three-specialist preprint with complete human exposition; no formal verification or independent scrutiny yet",
    score: 4,
    ai: "OpenAI's ChatGPT-6 Astra found both the upper- and lower-bound proofs; Jędrzej Hodor, Piotr Micek and William T. Trotter checked and wrote the manuscript",
    summary:
      "For every fixed d ≥ 3, the maximum dimension of an n-element poset with no induced standard example S_d is proved to be O_d(n^α) for some α < 1, replacing the previous merely sublinear bound with a polynomial saving. For S_3-free posets the paper gives O(n^(2/3) log n) above and Ω(n^(1/3)/log n) below.",
    importance:
      "The result gives the first qualitatively matching polynomial upper bound for a basic extremal question in poset dimension and sharply reframes the remaining exponent problem. The authors are leading specialists, but the new AI-found argument has not yet received independent or formal verification.",
    source: "https://arxiv.org/abs/2610.24774",
    sourceLabel: "View preprint and explicit AI attribution",
    addedDate: "October 20, 2026",
    addedIsoDate: "2026-10-20",
  },
  {
    title: "Optimal Six-Dimensional Tarski Fixed-Point Lower Bound",
    field: "Query complexity, fixed points & theoretical computer science",
    date: "October 15, 2026",
    isoDate: "2026-10-15",
    outcome: "Improved",
    status: "Single-author preprint with an explicit adversary construction; no independent specialist verification or formal proof yet",
    score: 3,
    ai: "ChatGPT-6 Astra assisted Kristóf Zólomy in developing the lower-bound argument, working out technical details, preparing figures and checking the proof.",
    summary: "Proves an Ω((log n)³) deterministic query lower bound for finding a fixed point of a monotone map on the six-dimensional grid. Together with the known upper bound, this gives the optimal Θ((log n)³) complexity in dimension six and a stronger dimension-dependent lower bound more generally.",
    importance: "3/5: exactly settles the six-dimensional query exponent and extends a rapidly developing AI-assisted line of lower bounds. The result is technically meaningful but narrower than the broad structural conjectures in the archive.",
    source: "https://arxiv.org/abs/2610.21785",
    sourceLabel: "View proof and AI disclaimer",
    addedDate: "October 16, 2026",
    addedIsoDate: "2026-10-16",
  },
  {
    title: "Communication Complexity of Symmetric Boolean Functions in PSM",
    field: "Cryptography, communication complexity & randomized encodings",
    date: "October 15, 2026",
    isoDate: "2026-10-15",
    outcome: "Improved",
    status: "Four-author preprint with a concurrent independent lower-bound result sharing the same combinatorial core; full theorem suite is not formally verified",
    score: 3,
    ai: "ChatGPT-5.5 Pro found the viable superlinear OR lower-bound route through classical Ramsey and Higman results. The authors generalized it, while later AI work partially assisted the upper bounds and proof checks.",
    summary: "Establishes the first superlinear support-private lower bounds for OR and sharp or near-sharp bounds for Majority, Exact-Majority and modular functions, while improving the universal perfectly private upper bound for every symmetric Boolean function from quadratic to roughly n^(3/2).",
    importance: "3/5: substantially narrows the cost of information-theoretic privacy for a basic function class and introduces a reusable combinatorial lower-bound method. The paper still leaves the worst-function complexity open.",
    source: "https://arxiv.org/abs/2610.21216",
    sourceLabel: "View results and detailed AI disclosure",
    addedDate: "October 16, 2026",
    addedIsoDate: "2026-10-16",
  },
  {
    title: "Policy Mirror Descent Need Not Converge in Policy",
    field: "Optimization, reinforcement learning theory & dynamical systems",
    date: "October 14, 2026",
    isoDate: "2026-10-14",
    outcome: "Disproved",
    status: "Author-verified explicit counterexample in a new preprint; no independent replication or formal certificate yet",
    score: 2,
    ai: "OpenAI's GPT-5.6 helped Wenye Li and Ke Wei construct the non-decomposable Legendre mirror map and three-armed-bandit counterexample; the authors reviewed every argument and expanded the exposition.",
    summary: "Shows that policy mirror descent with a non-decomposable Legendre mirror map can attain optimal value while its policy sequence has a continuum of accumulation points and never converges, for every positive constant step size under a suitable initialization.",
    importance: "2/5: cleanly identifies decomposability as a genuinely necessary structural safeguard in a recent convergence theory. The counterexample is exact but addresses a specialized optimization question.",
    source: "https://arxiv.org/abs/2610.19853",
    sourceLabel: "View counterexample and AI declaration",
    addedDate: "October 16, 2026",
    addedIsoDate: "2026-10-16",
  },
  {
    title: "Tight Approximability of Submodular Facility Location",
    field: "Approximation algorithms, submodular optimization & oracle complexity",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Classified",
    status: "Three-author specialist preprint; authors digested and simplified the AI-originated proof, but independent review or formal verification is pending",
    score: 4,
    ai: "ChatGPT 6.1 Astra found the initial no-constant-factor proof. Conversations with Claude Opus 5.5 and ChatGPT 6.1 Astra then produced the tight Ω(log log n) lower bound.",
    summary: "Proves that the known O(log log n) approximation for submodular facility location is optimal up to constants in the value-oracle model, even for matroid-rank facility costs, and establishes a matching Θ(log log n) integrality gap for the natural linear program.",
    importance: "4/5: settles the central approximation question left by the problem's 2006 introduction and shows that both oracle access and the standard relaxation meet the same barrier.",
    source: "https://arxiv.org/abs/2610.18828",
    sourceLabel: "View tight bounds and AI disclosure",
    addedDate: "October 16, 2026",
    addedIsoDate: "2026-10-16",
  },
  {
    title: "Pseudolocality and Strong Uniqueness for Complete Ricci Flows",
    field: "Geometric analysis, Ricci flow & differential geometry",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Proved",
    status: "Two-author specialist preprint; no independent proof, peer review or machine formalization yet",
    score: 4,
    ai: "The authors state that the main proof ideas are due to ChatGPT-6 Astra; they absorbed, checked and rewrote the arguments and take responsibility for the manuscript.",
    summary: "Proves uniform pseudolocality and strong uniqueness for smooth complete Ricci flows whose initial metric has Ricci curvature bounded below and positive injectivity radius, without assuming a curvature bound on the evolving flow. It answers Chen's Euclidean-space uniqueness question in every dimension.",
    importance: "4/5: removes a major hypothesis from noncompact Ricci-flow uniqueness and settles a named geometric-analysis question. The argument is substantial and new, but remains unrefereed.",
    source: "https://arxiv.org/abs/2610.18364",
    sourceLabel: "View proof and AI disclosure",
    addedDate: "October 16, 2026",
    addedIsoDate: "2026-10-16",
  },
  {
    title: "Lie Groups Are Countably Representable",
    field: "Lie groups, permutation representations & topological algebra",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Proved",
    status: "Two-specialist author-checked preprint; no independent proof, peer review or formal verification yet",
    score: 4,
    ai: "GPT-6 Astra originated the key deformation construction during extended mathematical discussions with Nicolas Monod and Andreas Thom.",
    summary: "Every Lie group embeds into the permutation group of a countable set, answering Ulam's classical question. The proof develops the AI-originated deformation idea into a general countable representation theorem.",
    importance: "4/5: resolves a classical structural question about all Lie groups with a short new argument. The authors checked the result, but independent specialist scrutiny is still pending.",
    source: "https://arxiv.org/abs/2610.18464",
    sourceLabel: "View proof and AI attribution",
    addedDate: "October 15, 2026",
    addedIsoDate: "2026-10-15",
  },
  {
    title: "Complexity of S-Hamiltonian Cycles and Paths",
    field: "Graph algorithms & computational complexity",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Classified",
    status: "Author-checked preprint; independent specialist review or formal verification pending",
    score: 4,
    ai: "GPT 6 Pro extended a preliminary human theorem from looped digraphs to oriented graphs and obtained every other new result in the paper.",
    summary: "Completes the complexity classification for cycles and paths whose edge-replacing walks must have lengths in a prescribed set S. In particular, it proves NP-completeness for every finite nonempty set of odd lengths, resolving the open case posed at WG 2026, and gives new undecidability results for computably described infinite sets.",
    importance: "4/5: closes the main finite classification and extends it into sharp directed and undecidable regimes. The AI contribution covers almost all new theorems, but the proof currently has only the authors' verification.",
    source: "https://arxiv.org/abs/2610.18300",
    sourceLabel: "View classification and AI declaration",
    addedDate: "October 15, 2026",
    addedIsoDate: "2026-10-15",
  },
  {
    title: "Counterexamples in the Null Prescribed-Scalar-Curvature Case",
    field: "Geometric analysis & nonlinear elliptic PDE",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Disproved",
    status: "Two-author verified preprint; no independent specialist validation or formal proof yet",
    score: 3,
    ai: "ChatGPT suggested the counterexample family; the authors developed the Pohozaev-identity estimates and verified the construction.",
    summary: "Constructs smooth sign-changing functions of negative mean on flat tori of dimension at least five that cannot be scalar curvature within the conformal class. The examples rule out the expected sufficiency of the classical sign and integral conditions in the null Yamabe case.",
    importance: "3/5: gives a clean obstruction in a longstanding geometric PDE problem and identifies a dimension threshold for the construction. The result is substantial but confined to the flat-torus, high-dimensional null case.",
    source: "https://arxiv.org/abs/2610.18432",
    sourceLabel: "View counterexample and AI statement",
    addedDate: "October 15, 2026",
    addedIsoDate: "2026-10-15",
  },
  {
    title: "Zhi-Wei Sun's Adjacent-Sum Reciprocal Permutation Conjecture",
    field: "Combinatorial number theory & constructive permutations",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Proved",
    status: "Authors checked every construction, reciprocal identity, induction condition and residue-class case; independent scrutiny pending",
    score: 3,
    ai: "GPT-5.6 Sol proposed and refined most of the construction and its recursive step after the authors suggested a residue-class decomposition modulo six.",
    summary: "For all n above the stated small thresholds, constructs a permutation of 1 through n whose adjacent-sum reciprocals add to one, both on a line and cyclically. Explicit base cases and recursive blocks cover every remaining residue class.",
    importance: "3/5: resolves a concrete constructive conjecture in full, with unusually exhaustive author checking. Its mathematical reach is narrower than the broad structural results added in the same review.",
    source: "https://arxiv.org/abs/2610.18431",
    sourceLabel: "View construction and item-by-item verification",
    addedDate: "October 15, 2026",
    addedIsoDate: "2026-10-15",
  },
  {
    title: "Szemerédi's Theorem with Random Differences",
    field: "Additive combinatorics & probabilistic extremal theory",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Improved",
    status: "Single-author preprint; no independent specialist review or formal verification yet",
    score: 4,
    ai: "GPT-6 Astra identified an arithmetic-Kakeya construction as the missing route to a small-cover lemma after the author's original approach failed; the proof crucially relies on that connection.",
    summary: "For sufficiently large progression length k, improves the random-difference threshold from p at least n^(-2/k+o(1)) to p at least n^(-c/log log k). The result uses a compact arithmetic-Kakeya cover to control all dense subsets simultaneously.",
    importance: "4/5: replaces a rapidly weakening exponent by a much stronger large-k bound and introduces a new bridge between random Szemerédi theory and arithmetic Kakeya constructions. The conjectured near-linear threshold remains open.",
    source: "https://arxiv.org/abs/2610.18859",
    sourceLabel: "View theorem and AI-use note",
    addedDate: "October 15, 2026",
    addedIsoDate: "2026-10-15",
  },
  {
    title: "Strong Monodromy Conjecture for Symmetric Determinants",
    field: "Singularity theory, algebraic geometry & zeta functions",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Proved",
    status: "Human-written specialist preprint with author responsibility; independent checking or formal verification pending",
    score: 4,
    ai: "ChatGPT 5.5 Pro helped uncover the link between the affine resolution and complete quadrics, assisted the Euler-characteristic calculation, and proposed the transverse normal-form lemma used in the proof.",
    summary: "Computes closed formulas for the topological zeta functions of symmetric determinantal hypersurfaces and verifies the strong monodromy conjecture for this family through the known Bernstein–Sato roots.",
    importance: "4/5: proves a major singularity-theoretic conjecture for a natural infinite family and supplies explicit zeta formulas. The AI role was mathematically material but the new argument remains an unrefereed preprint.",
    source: "https://arxiv.org/abs/2610.18395",
    sourceLabel: "View proof and AI acknowledgment",
    addedDate: "October 15, 2026",
    addedIsoDate: "2026-10-15",
  },
  {
    title: "Framed LMOV Conjecture for Links",
    field: "Knot theory, quantum topology & BPS integrality",
    date: "October 13, 2026",
    isoDate: "2026-10-13",
    outcome: "Proved",
    status: "Authors independently verified every argument; no external specialist review or formal proof yet",
    score: 4,
    ai: "GPT-6 Astra derived the local crossing identities that supply the missing congruence ingredient in the 2012 skein-theoretic proof framework; ChatGPT also supported literature checks and construction review.",
    summary: "Proves the framed Labastida–Mariño–Ooguri–Vafa integrality conjecture for every oriented link with arbitrary integer framings, extending the previously known zero-framed and special-link cases.",
    importance: "4/5: completes an influential integrality conjecture connecting knot invariants and topological strings. The decisive identities are explicit, but the long skein argument still awaits independent scrutiny.",
    source: "https://arxiv.org/abs/2610.18618",
    sourceLabel: "View proof and precise AI disclosure",
    addedDate: "October 15, 2026",
    addedIsoDate: "2026-10-15",
  },
  {
    title: "Counterexample to Three Conjectures of Luo",
    field: "Geometric topology & 3-manifold triangulations",
    date: "October 11, 2026",
    isoDate: "2026-10-11",
    outcome: "Disproved",
    status: "Author-verified five-page preprint with explicit two-tetrahedron calculations; independent scrutiny pending",
    score: 3,
    ai: "ChatGPT supplied the idea for the counterexample; Qilong Guo carried out and checked the triangulation, matching-equation, shape-parameter and volume-maximization arguments.",
    summary: "A minimal two-tetrahedron triangulation of the lens space L(3,1), with a null-homotopic loop edge, simultaneously refutes Luo's Conjectures 1–3 as originally stated. It does not address the simply connected variants used in Luo's proposed Poincaré-conjecture program.",
    importance: "3/5: one compact example corrects three published conjectures at once and clarifies the exact boundary of the surviving program. Its scope is important but specialized.",
    source: "https://arxiv.org/abs/2610.13979",
    sourceLabel: "View explicit counterexample and scope",
    addedDate: "October 15, 2026",
    addedIsoDate: "2026-10-15",
  },
  {
    "title": "The Multiple-Unicast Conjecture",
    "field": "Network coding & information theory",
    "date": "October 7, 2026",
    "isoDate": "2026-10-07",
    "addedDate": "October 9, 2026",
    "addedIsoDate": "2026-10-09",
    "outcome": "Disproved",
    "score": 5,
    "status": "New arXiv preprint with an explicit finite construction; no independent specialist validation or machine-checked certificate located",
    "ai": "GPT-6 found a nondeterministic counterexample by choosing new Reed–Solomon local codes within an existing high-girth framework. Mark Braverman and Zhongtian He converted it into a causal deterministic linear network code using an edge orientation and local search.",
    "summary": "Constructs a 182-vertex undirected network with 157 unicast sessions where a linear code over F9 achieves common rate at least 1 but every fractional multicommodity flow has rate at most 147/157. Amplification yields an unbounded polylogarithmic coding advantage, refuting the 2004 conjecture that coding gives no advantage over flow.",
    "importance": "5/5: overturns a central conjecture connecting network coding, flows and information theory, and produces an asymptotically growing separation. The finite construction is unusually concrete, but its conversion and amplification still require external checking.",
    "source": "https://arxiv.org/abs/2610.10108",
    "sourceLabel": "View research manuscript"
  },
  {
    "title": "Toms–Winter Conjecture for Simple Nuclear C*-Algebras",
    "field": "Operator algebras & noncommutative topology",
    "date": "October 7, 2026",
    "isoDate": "2026-10-07",
    "addedDate": "October 9, 2026",
    "addedIsoDate": "2026-10-09",
    "outcome": "Proved",
    "score": 5,
    "status": "New 70-page specialist preprint by six authors; no machine formalization, peer review or independent verification located",
    "ai": "ChatGPT Astra produced an initial version of an essential lemma for the Bauer trace-simplex case. Six operator-algebra specialists developed the complete framework, proof and applications and take responsibility for the final manuscript.",
    "summary": "Proves Z-stability for every simple, separable, pure, nuclear C*-algebra. Combined with recent independent work of Hannes Thiel, this completes the remaining implication in the Toms–Winter conjecture linking regularity properties of simple nuclear C*-algebras.",
    "importance": "5/5: would finish a central classification conjecture in operator algebras. The AI contribution is narrower than the full theorem but attaches to a lemma the authors explicitly call essential; the final proof still awaits independent scrutiny.",
    "source": "https://arxiv.org/abs/2610.09390",
    "sourceLabel": "View research manuscript"
  },
  {
    "title": "Optimal Polynomial Littlewood–Offord Bound",
    "field": "Combinatorics, probability & complexity theory",
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 9, 2026",
    "addedIsoDate": "2026-10-09",
    "outcome": "Proved",
    "score": 4,
    "status": "New single-author preprint, revised October 7; no released formalization or independent verification located",
    "ai": "GPT-6 Pro discovered the core argument. Alexandr Grebennikov supplied the mathematical exposition and states that the key influence estimate also resolves a separate recent conjecture.",
    "summary": "For a degree-d multilinear polynomial containing r disjoint degree-d monomials, proves the optimal O_d(r^-1/2) upper bound on its probability of vanishing on independent random signs. This removes the previous polylogarithmic loss and resolves conjectures attributed to H. Nguyen–Vu and Kothari–Kovacs-Deak–Wang–Yang.",
    "importance": "4/5: settles the sharp form of a polynomial Littlewood–Offord anti-concentration problem and introduces an optimal total-influence estimate for bounded-degree rational functions. The short proof is promising but remains a fresh unreviewed claim.",
    "source": "https://arxiv.org/abs/2610.08708",
    "sourceLabel": "View research manuscript"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 8, 2026",
    "addedIsoDate": "2026-10-08",
    "outcome": "Proved",
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof as part of its open-problem evaluation; the manuscript family was publicly released October 6.",
    "status": "New manuscript claim; no linked top-line Lean formalization located; revised October 7 to remove an obsolete citation",
    "title": "Full Birch–Swinnerton-Dyer Formula from Low Selmer Corank",
    "field": "Arithmetic geometry & elliptic curves",
    "score": 5,
    "summary": "Claims the complete Birch–Swinnerton-Dyer leading-term formula for every elliptic curve over Q whose full q-power Selmer group has corank zero or one for some prime q. The analytic and Mordell–Weil ranks then equal that corank, the Tate–Shafarevich group is finite, and all prime factors of the formula are included.",
    "importance": "5/5: would prove the full BSD formula for a broad low-rank class and, with the Goldfeld result, a density-one family of quadratic twists. Its newly supplied Selmer-converse and 2-primary inputs require specialist checking.",
    "source": "https://github.com/openai/math/blob/main/preprints/Exact-Birch-Swinnerton-Dyer-Formula-from-Low-Selmer-Corank-October-7-2026/exact-bsd-low-selmer-corank.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/history.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View revision history"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 8, 2026",
    "addedIsoDate": "2026-10-08",
    "outcome": "Proved",
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof as part of its open-problem evaluation; the manuscript family was publicly released October 6.",
    "status": "New manuscript claim; no linked top-line Lean formalization located; dependencies require specialist checking",
    "title": "Goldfeld's Conjecture for Quadratic Twists",
    "field": "Arithmetic geometry & analytic number theory",
    "score": 5,
    "summary": "Claims that for every elliptic curve over Q, quadratic twists of analytic ranks zero and one each have density 1/2 among signed squarefree twist parameters, and that their mean analytic rank tends to 1/2. The October 7 revision also supplies a low-corank 2-converse.",
    "importance": "5/5: would settle both density and mean-rank forms of Goldfeld's conjecture and, combined with low-corank BSD, yield exact arithmetic information for almost all twists. The counting convention and new converse theorem are essential scope conditions.",
    "source": "https://github.com/openai/math/blob/main/preprints/Goldfelds-analytic-density-conjecture-and-the-2-converse-for-elliptic-curves-October-7-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/preprints/The-mean-analytic-rank-of-quadratic-twists-of-elliptic-curves-October-6-2026/paper.pdf",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View companion manuscript"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 8, 2026",
    "addedIsoDate": "2026-10-08",
    "outcome": "Proved",
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof as part of its open-problem evaluation; the manuscript family was publicly released October 6.",
    "status": "New claim with released Lean proof target; repository review status remains unchecked and independent intended-statement verification is pending",
    "title": "Deligne–Drinfeld Conjecture",
    "field": "Grothendieck–Teichmüller theory & Lie algebras",
    "score": 5,
    "summary": "Claims that the rational Grothendieck–Teichmüller Lie algebra with the Ihara bracket is freely generated by one element in every odd weight 3, 5, 7, and so on, with the corresponding continuous isomorphism after weight completion. The manuscript is dated September 23.",
    "importance": "5/5: would settle a major structural conjecture connecting arithmetic geometry, multiple zeta values and deformation theory. The Lean scope covers the rational solution space and completed isomorphism, but not the manuscript's graph-complex consequences.",
    "source": "https://github.com/openai/math/blob/main/preprints/The-Deligne-Drinfeld-conjecture-September-23-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/008.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 8, 2026",
    "addedIsoDate": "2026-10-08",
    "outcome": "Proved",
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof as part of its open-problem evaluation; the manuscript family was publicly released October 6.",
    "status": "New claim with released Lean proof target; repository review status remains unchecked and independent intended-statement verification is pending",
    "title": "Independent Largest Prime Factors of Consecutive Integers",
    "field": "Probabilistic & analytic number theory",
    "score": 4,
    "summary": "Claims that log P⁺(n)/log n and log P⁺(n+1)/log n are asymptotically independent in ordinary natural density with Dickman marginals. Consequently, each strict ordering of the two largest prime factors has density 1/2. The manuscript is dated September 24.",
    "importance": "4/5: resolves the Erdős–Pomerance joint Dickman conjecture, a precise statement that consecutive integers behave independently in their largest prime factors. The released Lean target covers both the joint law and ordering densities.",
    "source": "https://github.com/openai/math/blob/main/preprints/The-joint-Dickman-law-for-consecutive-integers-September-24-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/012.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 8, 2026",
    "addedIsoDate": "2026-10-08",
    "outcome": "Proved",
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof as part of its open-problem evaluation; the manuscript family was publicly released October 6.",
    "status": "New claim with released Lean proof target; repository review status remains unchecked and independent intended-statement verification is pending",
    "title": "Ostmann's Inverse Goldbach Conjecture",
    "field": "Additive number theory",
    "score": 4,
    "summary": "Claims that no set differing from the primes by finitely many elements can be written as A+B when both sets of nonnegative integers contain at least two elements. Equivalently, the primes remain additively indecomposable under every finite modification. The manuscript is dated September 24.",
    "importance": "4/5: resolves a classical inverse-Goldbach problem about the additive structure of the prime numbers. The formal target covers the full finite-symmetric-difference statement, including the case of two infinite summands.",
    "source": "https://github.com/openai/math/blob/main/preprints/the-additive-indecomposability-of-the-primes-September-24-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/013.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 8, 2026",
    "addedIsoDate": "2026-10-08",
    "outcome": "Proved",
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof as part of its open-problem evaluation; the manuscript family was publicly released October 6.",
    "status": "New claim with released Lean proof target; repository review status remains unchecked and independent intended-statement verification is pending",
    "title": "Squarefree Quartics and Power-Free Polynomial Values",
    "field": "Analytic number theory & arithmetic geometry",
    "score": 4,
    "summary": "Claims the predicted positive Euler-product density of squarefree values for every irreducible integer quartic without a fixed prime-square divisor. More generally, for irreducible degree d ≥ 4 polynomials it claims positive-density (d−2)-power-free values under the necessary local condition.",
    "importance": "4/5: settles a central low-degree case of the power-free-values problem and unifies it with known higher-degree work. The formal target covers all degrees d ≥ 4, including negative polynomial values, but excludes zero.",
    "source": "https://github.com/openai/math/blob/main/preprints/Squarefree-values-of-quartics-and-power-free-values-of-polynomials-September-24-2026/manuscript.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/020.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 8, 2026",
    "addedIsoDate": "2026-10-08",
    "outcome": "Proved",
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof as part of its open-problem evaluation; the manuscript family was publicly released October 6.",
    "status": "New claim with released Lean proof target; repository review status remains unchecked and independent intended-statement verification is pending",
    "title": "Quadratic Bound for Jacobsthal's Function",
    "field": "Sieve theory & elementary number theory",
    "score": 3,
    "summary": "Claims h(k) ≤ Ck²/(log log(3k))² for an absolute constant C, where h(k) is the interval length guaranteeing an integer coprime to every modulus with at most k distinct prime factors. Intervals may start at any signed integer. The manuscript is dated September 25.",
    "importance": "3/5: removes the classical logarithmic loss and improves the requested quadratic bound by an iterated-logarithm factor. The optimal order of Jacobsthal's function is still not determined.",
    "source": "https://github.com/openai/math/blob/main/preprints/A-quadratic-bound-for-Jacobsthals-function-September-25-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/021.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 8, 2026",
    "addedIsoDate": "2026-10-08",
    "outcome": "Proved",
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof as part of its open-problem evaluation; the manuscript family was publicly released October 6.",
    "status": "New claim with released Lean proof target; repository review status remains unchecked and independent intended-statement verification is pending",
    "title": "Short Egyptian Fractions",
    "field": "Additive & elementary number theory",
    "score": 3,
    "summary": "Claims that every rational a/b with 1 ≤ a < b is a sum of O(log log b) distinct positive unit fractions, and that this worst-case order is sharp. It also gives doubly exponential estimates for exact-length expansions and prescribed denominators. The manuscript is dated September 25.",
    "importance": "3/5: resolves Erdős's conjecture on the optimal length of Egyptian-fraction representations. The released formal target includes the shortest-expansion order and several counting and denominator consequences.",
    "source": "https://github.com/openai/math/blob/main/preprints/Short-Egyptian-fractions-September-25-2026/Short-Egyptian-fractions-September-25-2026.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/025.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 8, 2026",
    "addedIsoDate": "2026-10-08",
    "outcome": "Proved",
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof as part of its open-problem evaluation; the manuscript family was publicly released October 6.",
    "status": "New manuscript claim; Lean target covers only a prime-ratio corollary, not the main large-gap density theorem; independent verification is pending",
    "title": "Positive Lower Density of Large Prime Gaps",
    "field": "Analytic number theory",
    "score": 4,
    "summary": "Claims that for every fixed C > 0, a positive proportion of consecutive prime gaps exceed C log p throughout every sufficiently large initial segment. Consequently, the indices where pₙ/n increases have positive lower density. The manuscript is dated September 25.",
    "importance": "4/5: strengthens the existence of unusually large gaps to a positive-density statement for every fixed multiple of the average scale. The released Lean supplement verifies only the normalized-prime-sequence corollary, so the main theorem remains paper-only in the published formal scope.",
    "source": "https://github.com/openai/math/blob/main/preprints/Positive-lower-density-of-large-prime-gaps-September-25-2026/main.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/026.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 8, 2026",
    "addedIsoDate": "2026-10-08",
    "outcome": "Proved",
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof as part of its open-problem evaluation; the manuscript family was publicly released October 6.",
    "status": "New claim with released Lean proof target; repository review status remains unchecked and independent intended-statement verification is pending",
    "title": "Gaussian Moat Conjecture",
    "field": "Gaussian primes & geometric number theory",
    "score": 3,
    "summary": "Claims that no infinite walk through distinct Gaussian primes can have uniformly bounded steps. More strongly, for each real step bound D, every connected component of the corresponding Gaussian-prime graph has a uniformly bounded finite size, including components containing axis primes. The manuscript is dated September 26.",
    "importance": "3/5: resolves a famous visual and geometric question about the distribution of Gaussian primes and proves a substantially stronger uniform-component result. The bound exists but is not explicit.",
    "source": "https://github.com/openai/math/blob/main/preprints/Bounded-Step-Walks-on-Gaussian-Primes-September-26-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/028.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 8, 2026",
    "addedIsoDate": "2026-10-08",
    "outcome": "Proved",
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof as part of its open-problem evaluation; the manuscript family was publicly released October 6.",
    "status": "New manuscript claim; no linked top-line Lean formalization located; analytic and sieve inputs require specialist checking",
    "title": "Artin's Primitive Root Conjecture for Every Admissible Integer Base",
    "field": "Analytic number theory",
    "score": 5,
    "summary": "Claims that for every integer a that is neither −1 nor a square, at least cₐx/(log x)² primes p in every sufficiently large interval (x,2x) have a as a primitive root. This proves the infinitude assertion of Artin's primitive root conjecture for every admissible integer base.",
    "importance": "5/5: would unconditionally settle the central infinitude assertion of Artin's conjecture for all admissible integer bases. The quantitative lower bound is weaker than the conjectured asymptotic density, and a simultaneous-bases companion is conditional on stated inputs.",
    "source": "https://github.com/openai/math/blob/main/preprints/Primitive-roots-for-every-admissible-integer-base-October-4-2026/primitive-roots-all-integer-bases.pdf",
    "sourceLabel": "View research manuscript"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Proved",
    "score": 5,
    "ai": "OpenAI's unreleased internal frontier model developed the arguments. The repository identifies this project as an exception to its standard evaluation procedure; the alternate 11/12 write-up was human-edited.",
    "status": "New proof claim with released Lean artifacts; catalogue review status is unchecked; no independent build or intended-statement audit established in this review",
    "title": "Quasi-Riemann Hypothesis: A Zero-Free Half-Plane Beyond 7/8",
    "field": "Analytic number theory",
    "summary": "Claims that the Riemann zeta function and every Dirichlet L-function have no zeros for Re(s) > 7/8, apart from the principal pole convention, with the same region for finite-order Hecke L-functions over Q(√−3). The September 30 manuscript was publicly released October 6. A companion derives a uniform logarithmic Landau–Siegel zero exclusion region.",
    "importance": "5/5: a fixed zero-free half-plane would resolve the quasi-Riemann hypothesis and transform prime-distribution bounds. It does not prove the Riemann Hypothesis, which requires the critical line Re(s) = 1/2. Released Lean statements cover the stated zero-free bounds, not all downstream applications.",
    "source": "https://github.com/openai/math/blob/main/preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/003.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Proved",
    "score": 4,
    "ai": "OpenAI's unreleased internal frontier model developed the proposed mathematical proof; manuscript and supporting proof artifacts released on October 6, 2026.",
    "status": "New proof claim with released Lean artifacts; catalogue review status is unchecked; no independent build or intended-statement audit established in this review",
    "title": "Irrationality of Catalan's Constant",
    "field": "Number theory & special values",
    "summary": "Claims that Catalan's constant G = ∑(−1)^j/(2j+1)² is irrational. The argument constructs nonzero determinants whose arithmetic lower bounds conflict with analytic upper bounds under the assumption G is rational. The manuscript is dated September 24 and was released October 6.",
    "importance": "4/5: resolves a classical individual special-value problem rather than merely proving that one member of a family is irrational. Lean source explicitly targets this constant; the result is qualitative irrationality, not transcendence or an exact irrationality exponent.",
    "source": "https://github.com/openai/math/blob/main/preprints/Catalans-constant-is-irrational-September-24-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/005.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Proved",
    "score": 5,
    "ai": "OpenAI's unreleased internal frontier model developed the proposed mathematical proof; manuscript and supporting proof artifacts released on October 6, 2026.",
    "status": "New manuscript claim; no linked Lean formalization located; new companion inputs also require checking",
    "title": "Hilbert's Tenth Problem over the Rational Numbers",
    "field": "Number theory & mathematical logic",
    "summary": "Claims that no algorithm decides whether an arbitrary integer-coefficient polynomial has a rational zero, with the number of variables part of the input. The September 24 manuscript, released October 6, uses elliptic curves and compactness and depends on newly supplied pointwise 2-converse and dyadic Fontaine–Mazur results.",
    "importance": "5/5: would settle the longstanding rational-field analogue of Hilbert's tenth problem. The main argument and its new arithmetic dependencies need specialist verification before this can be treated as an established undecidability theorem.",
    "source": "https://github.com/openai/math/blob/main/preprints/Hilberts-tenth-problem-over-the-rational-numbers-October-6-2026/main.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/preprints/Hilberts-tenth-problem-over-the-rational-numbers-October-6-2026/build/sections/01-introduction.tex",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View companion source"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Proved",
    "score": 5,
    "ai": "OpenAI's unreleased internal frontier model produced the proposed proof. The official release explicitly identifies CM Hodge as an exception to its standard fixed evaluation procedure; further process details are not specified.",
    "status": "Retained CM-abelian-variety claim; a Lean formalization of the main statement was added October 26, but no independent rebuild or intended-statement audit is established",
    "title": "Rational Hodge Conjecture for CM Abelian Varieties",
    "field": "Algebraic geometry",
    "summary": "Claims that every rational Hodge class on every complex abelian variety with complex multiplication is algebraic, in all dimensions and codimensions. The manuscript was released October 6 and revised in the October 7 repository update. The retained CM result describes consequences for the Tate conjecture over finite fields and the Hodge standard conjecture for abelian varieties; withdrawn K3 companion claims are not included in this entry.",
    "importance": "5/5: would resolve a major broad case of a Millennium Prize problem, with deep arithmetic consequences. It is not the full Hodge conjecture for arbitrary smooth projective varieties, and the claimed implications depend on the new proof being correct.",
    "source": "https://github.com/openai/math/blob/main/preprints/The-rational-Hodge-conjecture-for-CM-abelian-varieties-October-6-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/032.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Proved",
    "score": 5,
    "ai": "OpenAI's unreleased internal frontier model developed the proposed mathematical proof; manuscript and supporting proof artifacts released on October 6, 2026.",
    "status": "New proof claim with released Lean artifacts; catalogue review status is unchecked; no independent build or intended-statement audit established in this review",
    "title": "Symmetric and General Mahler Conjectures",
    "field": "Convex geometry",
    "summary": "Claims sharp volume-product bounds in every dimension: 4ⁿ/n! for origin-symmetric convex bodies, with Hanner-polytope equality cases, and (n+1)ⁿ⁺¹/(n!)² for general bodies, with simplex equality cases. The two September 22 manuscripts were publicly released October 6 and are counted as one related result family.",
    "importance": "5/5: would settle two foundational extremal problems in convex geometry. Symmetric and general Lean solution targets are released, but the scope note contains an inconsistent exclusion sentence and requires clarification. Functional extensions do not automatically inherit the verification status of these targets.",
    "source": "https://github.com/openai/math/blob/main/preprints/The-symmetric-Mahler-conjecture-and-its-equality-cases-September-22-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/preprints/The-Mahler-Conjecture-for-General-Convex-Bodies-September-22-2026/paper.pdf",
    "tertiarySource": "https://github.com/openai/math/blob/main/lean/docs/087.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View companion source",
    "tertiarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Disproved",
    "score": 5,
    "ai": "OpenAI's unreleased internal frontier model developed the proposed mathematical proof; manuscript and supporting proof artifacts released on October 6, 2026.",
    "status": "New proof claim with released Lean artifacts; catalogue review status is unchecked; no independent build or intended-statement audit established in this review",
    "title": "Kaplansky Direct-Finiteness Counterexample in Characteristic Two",
    "field": "Group theory & ring theory",
    "summary": "Claims a finite field K of characteristic two, a finitely presented group G, and group-algebra elements a,b with ab = 1 but ba ≠ 1. The September 23 manuscript was released October 6. Its consequences include a proposed nonsofic group and a counterexample to Gottschalk's surjunctivity conjecture.",
    "importance": "5/5: would refute a central group-ring conjecture with far-reaching consequences. The selected Lean theorem concerns a group with odd-prime-order torsion; it does not certify the October 4 torsion-free strengthening or separately verify the nonsoficity consequence.",
    "source": "https://github.com/openai/math/blob/main/preprints/A-Counterexample-to-Kaplanskys-Direct-Finiteness-Conjecture-in-Characteristic-Two-September-23-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/197.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Proved",
    "score": 5,
    "ai": "OpenAI's unreleased internal frontier model developed the proposed mathematical proof; manuscript and supporting proof artifacts released on October 6, 2026.",
    "status": "New proof claim with released Lean artifacts; catalogue review status is unchecked; no independent build or intended-statement audit established in this review",
    "title": "Isomorphism of the Free Group Factors",
    "field": "Operator algebras",
    "summary": "Claims L(F₂) and L(F₃) are isomorphic, yielding isomorphism of all interpolated free group factors, including infinite rank, and a full positive-real fundamental group. The September 23 manuscript was released October 6. The construction combines polynomial flows, cocycle estimates and a limiting generation argument.",
    "importance": "5/5: would settle a central classification problem for finite von Neumann algebras. The released Lean target covers trace-preserving isomorphisms between interpolated factors; the fundamental-group statement is a further consequence. This is broader than the existing Fuchsian-group-factor entry.",
    "source": "https://github.com/openai/math/blob/main/preprints/An-isomorphism-of-the-free-group-factors-September-23-2026/An-isomorphism-of-the-free-group-factors-September-23-2026.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/287.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Proved",
    "score": 5,
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof and supplied an agent-produced Lean formalization, publicly released October 6.",
    "status": "New proof claim with released Lean artifacts; catalogue review status is unchecked; independent verification not established",
    "title": "Ordinary Two-Point Chowla and Corrected Elliott Conjectures",
    "field": "Analytic number theory",
    "summary": "Claims a logarithmic power saving for ordinary Liouville correlation sums along fixed nonproportional positive affine forms, and binary Elliott cancellation under a uniform nonpretentiousness condition on one bounded multiplicative factor. These are ordinary averages, not just logarithmically weighted ones. Manuscript dated September 24; released October 6.",
    "importance": "5/5: would resolve fundamental two-point cancellation problems governing multiplicative-function randomness. The Lean scope includes the stated Liouville and Elliott results, but does not imply unrestricted higher-point Chowla or Elliott conjectures.",
    "source": "https://github.com/openai/math/blob/main/preprints/Ordinary-two-point-correlations-of-multiplicative-functions-September-24-2026/final.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/007.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Proved",
    "score": 5,
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof and supplied an agent-produced Lean formalization, publicly released October 6.",
    "status": "New proof claim with released Lean artifacts; catalogue review status is unchecked; independent verification not established",
    "title": "The Irrationality Exponent of π Equals Two",
    "field": "Diophantine approximation",
    "summary": "Claims that for every ν > 2, all sufficiently large denominators q and all integers p satisfy |π − p/q| ≥ q⁻ᵛ, giving exact irrationality exponent 2. The September 24 manuscript, released October 6, also derives convergence of the Flint–Hills series.",
    "importance": "5/5: would settle the expected sharp rational-approximation exponent of π. The selected Lean target uses Real.pi and covers the exponent statement, not the Flint–Hills consequence. It does not establish bounded continued-fraction coefficients or a uniform c/q² lower bound.",
    "source": "https://github.com/openai/math/blob/main/preprints/The-irrationality-exponent-of-pi-is-2-September-24-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/017.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Proved",
    "score": 5,
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof and supplied an agent-produced Lean formalization, publicly released October 6.",
    "status": "New proof claim with released Lean artifacts; catalogue review status is unchecked; independent verification not established",
    "title": "Unique Games Conjecture and Optimal Approximation Thresholds",
    "field": "Computational complexity & combinatorial optimization",
    "summary": "Claims polynomial-time reductions from 3SAT to simple unweighted bipartite Unique Games with completeness arbitrarily close to one and arbitrarily small positive soundness, using a fixed alphabet for each parameter pair. Related approximation-hardness papers are grouped in this family. Manuscript dated September 23; released October 6.",
    "importance": "5/5: would settle a foundational conjecture governing many optimal approximation thresholds. The released Lean target encodes the reduction's runtime and quantifiers, but its full verification remains outstanding here. NP-hardness reductions do not themselves prove P ≠ NP.",
    "source": "https://github.com/openai/math/blob/main/preprints/The-Unique-Games-Theorem-September-23-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/102.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    "date": "October 6, 2026",
    "isoDate": "2026-10-06",
    "addedDate": "October 7, 2026",
    "addedIsoDate": "2026-10-07",
    "outcome": "Proved",
    "score": 5,
    "ai": "OpenAI's unreleased internal frontier model developed the proposed proof and supplied an agent-produced Lean formalization, publicly released October 6.",
    "status": "New proof claim with released Lean artifacts; catalogue review status is unchecked; independent verification not established",
    "title": "Erdős's Reciprocal-Sum Conjecture and Quasipolynomial Szemerédi Bounds",
    "field": "Additive combinatorics",
    "summary": "Claims that every positive-integer set with divergent reciprocal sum contains nonconstant arithmetic progressions of every finite length. A quantitative theorem bounds progression-free sets by CₖN exp[−cₖ(log N)^εₖ] for each fixed k ≥ 3. Manuscript dated September 23; released October 6.",
    "importance": "5/5: would resolve a major Erdős conjecture and sharply strengthen quantitative progression bounds. The selected Lean comparator covers only the reciprocal-sum conclusion; the quantitative quasipolynomial bound is explicitly outside its scope.",
    "source": "https://github.com/openai/math/blob/main/preprints/Quasipolynomial-Bounds-for-Arithmetic-Progressions-September-23-2026/paper.pdf",
    "secondarySource": "https://github.com/openai/math/blob/main/lean/docs/159.md",
    "sourceLabel": "View research manuscript",
    "secondarySourceLabel": "View formalization scope"
  },
  {
    title: "Determinant Approximation Conjecture for Finite Quotients",
    field: "Operator algebras, group theory & L²-invariants",
    date: "September 14, 2026",
    isoDate: "2026-09-14",
    outcome: "Disproved",
    status: "Author-verified analytical preprint with an explicit counterexample; no independent specialist validation or formal certificate located",
    score: 3,
    ai: "ChatGPT 6 Astra Pro identified the decisive relevance of Boschheidgen's theorem after a detailed research prompt; the author then constructed, wrote and checked the full counterexample",
    summary:
      "The element 1 − 2a + 2b in the integral group ring of the discrete Heisenberg group has Fuglede–Kadison determinant 2, while its finite-quotient determinants have limsup at most the cube root of 5. This disproves determinant approximation even for a class-two nilpotent group.",
    importance:
      "The counterexample overturns a standing approximation conjecture used across L²-invariants, topology and algebraic dynamics, and also defeats a proposed route to torsion approximation. Its explicit form is unusually concrete, but the proof currently has only author verification.",
    source: "https://arxiv.org/abs/2609.15567",
    sourceLabel: "View counterexample, proof and AI disclosure",
    addedDate: "October 4, 2026",
    addedIsoDate: "2026-10-04",
  },
  {
    title: "Kourovka Notebook Problem 19.9 on Non-Abelian Tensor Squares",
    field: "Group theory, non-abelian tensor products & linear groups",
    date: "September 29, 2026",
    isoDate: "2026-09-29",
    outcome: "Demonstrated",
    status: "Author-checked preprint; no independent specialist validation or formal certificate located",
    score: 2,
    ai: "An unspecified AI system generated the decisive counterexample and some initial ideas for the braid-group argument; the author substantially simplified and checked the final proofs",
    summary:
      "A finitely generated linear group can have a non-linear non-abelian tensor square, while the non-abelian tensor square of the braid group Bₙ is linear for every n > 3. Together these results answer Kourovka Notebook problem 19.9.",
    importance:
      "The note closes a specialized two-part problem with a clean counterexample and a positive family. Both arguments reduce to standard structural facts, and the lack of external review keeps the result provisional.",
    source: "https://arxiv.org/abs/2610.00343",
    sourceLabel: "View proofs and AI contribution statement",
    addedDate: "October 3, 2026",
    addedIsoDate: "2026-10-03",
  },
  {
    title: "Global Hölder Estimates for Linearized Monge–Ampère Equations",
    field: "Partial differential equations, Monge–Ampère theory & regularity",
    date: "October 1, 2026",
    isoDate: "2026-10-01",
    outcome: "Proved",
    status: "Five specialist authors independently checked the AI-found key estimate in detail; new analytical preprint without external review or formal certificate",
    score: 4,
    ai: "GPT-6 Astra supplied the missing Green-function gradient estimate after repeated author-guided attempts; the five authors then verified it and completed the paper without further AI",
    summary:
      "Global Hölder estimates are proved in every dimension for divergence-form linearized Monge–Ampère equations with merely bounded vector field data, removing the earlier extra Hessian-integrability hypothesis.",
    importance:
      "The key estimate resolves higher-dimensional questions left open by the established planar theory and broadens the regularity framework substantially. Detailed author verification is strong evidence, but independent specialist scrutiny is still absent.",
    source: "https://arxiv.org/abs/2610.02071",
    sourceLabel: "View theorem, proof and AI contribution statement",
    addedDate: "October 2, 2026",
    addedIsoDate: "2026-10-02",
  },
  {
    title: "Standard Conjecture of Hodge Type for Hermitian Varieties",
    field: "Algebraic geometry, Hermitian varieties & p-adic applications",
    date: "October 1, 2026",
    isoDate: "2026-10-01",
    outcome: "Proved",
    status: "Author-verified analytical preprint; no independent specialist validation or formal certificate located",
    score: 4,
    ai: "Claude Opus 5 and 5.5 were used extensively to formulate assertions, develop proofs, draft text and correct arguments; the author reports verifying the final mathematics",
    summary:
      "An explicit elementary proof of the standard conjecture of Hodge type is given for Hermitian varieties, together with integral p-adic lattice control and an extension to finite covers.",
    importance:
      "The work addresses a significant case of a central conjectural package in algebraic geometry and extracts new p-adic consequences. The broad AI role and lack of independent checking keep the result provisional.",
    source: "https://arxiv.org/abs/2610.01731",
    sourceLabel: "View proof and detailed AI disclosure",
    addedDate: "October 2, 2026",
    addedIsoDate: "2026-10-02",
  },
  {
    title: "Amenable Free-Group Actions on Unital Simple AF-Algebras",
    field: "Operator algebras, amenable actions & C*-dynamics",
    date: "October 1, 2026",
    isoDate: "2026-10-01",
    outcome: "Proved",
    status: "Author-verified preprint; no independent specialist validation or formal certificate located",
    score: 4,
    ai: "GPT-6 Astra proposed the proof and identified the key reference; the author reorganized the argument, wrote the manuscript and checked every step",
    summary:
      "Every countable free group admits an amenable action on any infinite-dimensional unital simple AF-algebra. This settles the free-group case of the remaining existence problem for amenable actions of nonamenable groups on classifiable simple C*-algebras.",
    importance:
      "The theorem closes a previously open group case in the structure theory of C*-dynamical systems. Its conceptual reach is substantial, but the new proof currently has only author verification.",
    source: "https://arxiv.org/abs/2610.01460",
    sourceLabel: "View proof and AI contribution statement",
    addedDate: "October 2, 2026",
    addedIsoDate: "2026-10-02",
  },
  {
    title: "Barvinok Log-Concavity and Counting for Totally Unimodular Polytopes",
    field: "Enumerative combinatorics, convex geometry & approximate counting",
    date: "September 30, 2026",
    isoDate: "2026-09-30",
    outcome: "Proved",
    status: "Author-verified preprint; no independent specialist validation or formal certificate located",
    score: 4,
    ai: "ChatGPT 6 Astra supplied the proof of Barvinok's log-concavity conjecture for contingency-table counts on affine lines, which the authors generalized to totally unimodular polytopes",
    summary:
      "Lattice-point counts in one-dimensional slices of every totally unimodular polytope are log-concave. A stronger variable-wise form yields a deterministic approximation guarantee and implies a conjecture of Ferroni and Higashitani.",
    importance:
      "The theorem settles Barvinok's conjecture in a broad combinatorial setting and connects structural log-concavity with approximate counting. Its extensions are substantial, but the new proof has not yet received independent scrutiny.",
    source: "https://arxiv.org/abs/2609.39917",
    sourceLabel: "View proof and AI contribution statement",
    addedDate: "October 1, 2026",
    addedIsoDate: "2026-10-01",
  },
  {
    title: "List Total Colouring Conjecture",
    field: "Graph theory, total colouring & AI-found counterexamples",
    date: "September 29, 2026",
    isoDate: "2026-09-29",
    outcome: "Disproved",
    status: "Explicit author-checked 20-vertex counterexample; no independent specialist validation or formal certificate located",
    score: 4,
    ai: "ChatGPT 6 Astra Ultra produced the cubic counterexample and argument with little human input; the author checked the mathematics and rewrote the exposition",
    summary:
      "A cubic graph on 20 vertices has total chromatic number four but list total chromatic number five. This single explicit graph disproves the late-1990s conjecture that the two parameters always coincide.",
    importance:
      "The conjecture was a natural list-colouring analogue of a central graph-colouring problem. The counterexample is small and its argument is public, but independent reproduction has not yet been located.",
    source: "https://arxiv.org/abs/2609.38417",
    sourceLabel: "View counterexample, proof and AI disclosure",
    addedDate: "October 1, 2026",
    addedIsoDate: "2026-10-01",
  },
  {
    title: "Fishburn's Latent-Subset Conjecture",
    field: "Social choice theory, revealed preference & combinatorics",
    date: "September 28, 2026",
    isoDate: "2026-09-28",
    outcome: "Proved",
    status: "Author-simplified preprint based on an AI-found proof; no formal certificate or independent specialist validation located",
    score: 3,
    ai: "GPT-6 Astra found the proof after the author suggested combining the conjecture with a recent weighted-star inequality; the author then simplified and rewrote it",
    summary:
      "Every dual intersecting family has an element whose latent subfamily is at least as large as its containing subfamily, proving Fishburn's 1987 latent-subset conjecture.",
    importance:
      "The result settles a long-standing structural conjecture in preference and choice theory with a concise argument. Its status remains provisional until specialists independently check the new proof.",
    source: "https://arxiv.org/abs/2609.35920",
    sourceLabel: "View proof and AI attribution",
    addedDate: "September 30, 2026",
    addedIsoDate: "2026-09-30",
  },
  {
    title: "Kahn–Saks Conjecture on Balancing Linear Extensions",
    field: "Posets, probabilistic combinatorics & linear extensions",
    date: "September 25, 2026",
    isoDate: "2026-09-25",
    outcome: "Proved",
    status: "Author-reviewed preprint; no independent specialist validation or formal certificate located",
    score: 4,
    ai: "ChatGPT 6 Astra was used primarily to discover the proof in a human-directed research process",
    summary:
      "Posets of sufficiently large width have balance coefficient arbitrarily close to one half. The proof establishes a stronger structural dichotomy involving either an almost-uniform induced order or an almost-fixed order with one uniformly inserted element.",
    importance:
      "This answers the long-standing Kahn–Saks conjecture and sharpens understanding of random linear extensions. The claim is substantial but currently rests on a new preprint without a public certificate or independent proof check.",
    source: "https://arxiv.org/abs/2609.30895",
    sourceLabel: "View proof and AI disclosure",
    addedDate: "September 29, 2026",
    addedIsoDate: "2026-09-29",
  },
  {
    title: "Second Brick–Brauer–Thrall Conjecture for E-Infinite Algebras",
    field: "Representation theory, finite-dimensional algebras & τ-tilting theory",
    date: "September 25, 2026",
    isoDate: "2026-09-25",
    outcome: "Proved",
    status: "Author-reviewed preprint proving the E-infinite case; no independent specialist validation or formal certificate located",
    score: 4,
    ai: "GPT-6 Astra supplied missing proof arguments and identified the useful stability condition and a key example during the authors' development",
    summary:
      "Every E-infinite finite-dimensional algebra over an algebraically closed field satisfies the second brick–Brauer–Thrall conjecture. Several related open conjectures are also settled in this regime, while E-finite cases remain open.",
    importance:
      "The theorem resolves a broad and structurally important half of a central representation-theoretic conjecture. Its remaining scope and current lack of independent checking keep it under review.",
    source: "https://arxiv.org/abs/2609.31417",
    sourceLabel: "View proof and AI disclosure",
    addedDate: "September 29, 2026",
    addedIsoDate: "2026-09-29",
  },
  {
    title: "First General Improvement Toward the 1/3–2/3 Conjecture in 30 Years",
    field: "Posets, random linear extensions & probabilistic combinatorics",
    date: "September 25, 2026",
    isoDate: "2026-09-25",
    outcome: "Demonstrated",
    status: "Author-reviewed analytical preprint; no independent specialist validation or formal certificate located",
    score: 4,
    ai: "Multiple frontier language models were used extensively to prove technical lemmas and compute the explicit improvement constant under author supervision",
    summary:
      "The universal lower bound for the balance constant of finite posets is improved by a positive ε beyond the 1995 Brightwell–Felsner–Trotter bound. The full 1/3–2/3 conjecture remains open.",
    importance:
      "This is the first unconditional progress on the general balance constant in more than three decades. The numerical gain is small, but it breaks a long-standing barrier and introduces techniques that may support further advances.",
    source: "https://arxiv.org/abs/2609.30888",
    sourceLabel: "View proof and AI declaration",
    addedDate: "September 29, 2026",
    addedIsoDate: "2026-09-29",
  },
  {
    title: "Non-Lattice Packing–Covering Improvement in Dimension Five",
    field: "Discrete geometry, sphere packing & periodic point sets",
    date: "September 24, 2026",
    isoDate: "2026-09-24",
    outcome: "Discovered",
    status: "Explicit algebraic periodic construction with author-run verification programs; no independent reproduction or formal certificate located",
    score: 4,
    ai: "Claude autonomously wrote and ran the search and verification programs, refined the candidate and identified its exact algebraic form; ChatGPT also assisted",
    summary:
      "An explicit non-lattice periodic point set in five dimensions has a smaller packing–covering ratio than the best possible lattice. This answers negatively whether the optimal lattice constant remains optimal among all periodic sets in dimension five.",
    importance:
      "The construction separates lattice and unrestricted periodic optima in the first claimed dimension where the question was unresolved. Its exact coordinates make reproduction possible, but independent checking has not yet been located.",
    source: "https://arxiv.org/abs/2609.30513",
    sourceLabel: "View construction, programs and AI attribution",
    addedDate: "September 29, 2026",
    addedIsoDate: "2026-09-29",
  },
  {
    title: "Sharp Threshold for the Multiplicative Merino–Welsh Inequality",
    field: "Matroid theory, Tutte polynomials & extremal combinatorics",
    date: "September 23, 2026",
    isoDate: "2026-09-23",
    outcome: "Proved",
    status: "Human–AI preprint with exact rational checks; no independent specialist validation or formal certificate located",
    score: 4,
    ai: "GPT-6 Astra and Claude Opus 5 co-developed the proof with the human authors",
    summary:
      "The exact universal threshold is x*=2.2266815969…, the largest real root of x³=9(x−1): every loopless, coloopless finite matroid satisfies the multiplicative Tutte-polynomial inequality at x*, and known counterexamples make the constant sharp. The original graph conjecture at x=2 remains open.",
    importance:
      "The theorem resolves Csikvári's sharp-threshold conjecture and improves a long sequence of constants toward the original Merino–Welsh problem. Independent specialist review is still needed.",
    source: "https://doi.org/10.5281/zenodo.22911905",
    sourceLabel: "View preprint and exact checks",
    secondarySource: "https://vibemathed.com/",
    secondarySourceLabel: "View community problem record",
    addedDate: "September 29, 2026",
    addedIsoDate: "2026-09-29",
  },
  {
    title: "Four-Uniform Erdős Matching Conjecture",
    field: "Extremal set theory, combinatorics & computer-assisted proof",
    date: "September 26, 2026",
    isoDate: "2026-09-26",
    outcome: "Proved",
    status: "Public computer-assisted manuscript with replayable finite certificates; the written reductions and induction have not been independently checked end to end",
    score: 5,
    ai: "GPT-5.6 Sol, GPT-6 Astra, GPT-5 Pro and GPT-6 Pro developed the proof and its computational verification in a human-directed workflow",
    summary:
      "The remaining finite range of the Erdős matching conjecture for 4-uniform families is resolved by combining structural reductions with 27 exact computational obligations and an independently replayable certificate suite.",
    importance:
      "Together with the previously proved large-parameter range, this would complete the four-uniform case of a central extremal-set-theory conjecture. The exact computations are reproducible, but specialist checking of their mathematical reduction is still needed.",
    source: "https://github.com/aconsciousfractal/Four-Uniform-Erdos-Matching-Conjecture/blob/60ce10893953bcf3ac0642d992b18dc0ac41d5b9/paper/Four-Uniform-Erdos-Matching-Conjecture.pdf",
    sourceLabel: "View the archived manuscript",
    secondarySource: "https://vibemathed.com/problem/erdos-matching-conjecture-the-four-uniform-case",
    secondarySourceLabel: "View problem record and verification links",
    addedDate: "September 28, 2026",
    addedIsoDate: "2026-09-28",
  },
  {
    title: "Marcus–Minc Transform Inequality",
    field: "Matrix theory, permanents & combinatorics",
    date: "September 24, 2026",
    isoDate: "2026-09-24",
    outcome: "Proved",
    status: "Author-reviewed preprint with equality classification; no independent specialist validation or formal certificate located",
    score: 4,
    ai: "GPT-5.6 Sol, GPT-6 Astra and Claude Fable 5 carried out the proof under the author's guidance; the author reviewed the final argument",
    summary:
      "For every doubly stochastic matrix A, its permanent is at least the permanent of the matrix obtained by subtracting A from the all-ones matrix and dividing by n−1, and all equality cases are classified.",
    importance:
      "The theorem settles a permanent inequality conjectured by Marcus and Minc in 1967 and sharpens it with a complete equality analysis. The proof is new and AI-developed, so independent expert scrutiny remains important.",
    source: "https://arxiv.org/abs/2609.29262",
    sourceLabel: "View proof and AI disclosure",
    addedDate: "September 28, 2026",
    addedIsoDate: "2026-09-28",
  },
  {
    title: "An Irregular Smooth Fano Fourfold in Characteristic Two",
    field: "Algebraic geometry, Fano varieties & positive characteristic",
    date: "September 24, 2026",
    isoDate: "2026-09-24",
    outcome: "Discovered",
    status: "Author-reviewed construction in a new preprint; no independent reproduction or formal certificate located",
    score: 4,
    ai: "ChatGPT 6 Astra discovered the example, which the authors developed into the stated construction and proof",
    summary:
      "The paper constructs a smooth Fano fourfold in characteristic two with nonzero first coherent cohomology. It also has no free rational curve and is therefore not separably uniruled.",
    importance:
      "Irregular smooth Fano varieties are exceptional in positive characteristic, and the example sharply contrasts with characteristic-zero behavior. Its novelty is substantial, but the construction still awaits independent specialist checking.",
    source: "https://arxiv.org/abs/2609.29924",
    sourceLabel: "View construction and AI disclosure",
    addedDate: "September 28, 2026",
    addedIsoDate: "2026-09-28",
  },
  {
    title: "Quantum Laurent Positivity for Mutation-Acyclic Cluster Algebras",
    field: "Cluster algebras, representation theory & categorification",
    date: "September 26, 2026",
    isoDate: "2026-09-26",
    outcome: "Proved",
    status: "AI-authored aiXiv manuscript with a corresponding human; no independent specialist validation or formal certificate located",
    score: 4,
    ai: "GPT-6 Astra authored the proof and manuscript, with Qiyue Tang listed as the corresponding human",
    summary:
      "Quantum Laurent positivity is proved for mutation-acyclic skew-symmetrizable cluster algebras of arbitrary finite rank by connecting Hall shuffle characters with self-dual simple quiver-Hecke modules and transporting positivity between seeds.",
    importance:
      "The result establishes a broad previously open case of the quantum Laurent-positivity conjecture, including nonskew-symmetric settings. Its novelty and correctness still need specialist scrutiny outside the AI-authored manuscript.",
    source: "https://aixiv.science/abs/aixiv.260925.000006",
    sourceLabel: "View the AI-authored manuscript",
    addedDate: "September 27, 2026",
    addedIsoDate: "2026-09-27",
  },
  {
    title: "Reiner–Shimozono and Polo Conjectures",
    field: "Representation theory, Schubert geometry & combinatorics",
    date: "September 23, 2026",
    isoDate: "2026-09-23",
    outcome: "Disproved",
    status: "Author-reviewed preprint; reported AI-produced formalization is not linked publicly and no independent validation was located",
    score: 4,
    ai: "GPT-6 Astra identified the lattice-point interpretation and density argument and produced a formalization of Theorem 1; GPT-5.6 Sol also assisted the work",
    summary:
      "An explicit infinite family of negative coefficients in products of key polynomials disproves the Reiner–Shimozono conjecture. The same examples also rule out the proposed Schubert filtrations in Polo’s conjecture.",
    importance:
      "One construction overturns two linked positivity and filtration conjectures in algebraic combinatorics and representation theory. A public certificate or independent specialist check is still needed.",
    source: "https://arxiv.org/abs/2609.28169",
    sourceLabel: "View counterexamples and AI disclosure",
    addedDate: "September 27, 2026",
    addedIsoDate: "2026-09-27",
  },
  {
    title: "Absence of Bounded-Orbit Wandering Domains",
    field: "Complex dynamics & transcendental entire functions",
    date: "September 23, 2026",
    isoDate: "2026-09-23",
    outcome: "Proved",
    status: "Three-author specialist preprint; no independent proof, public formal certificate or reproduction report located",
    score: 4,
    ai: "ChatGPT 6 Astra, ChatGPT 5.6 Sol and Claude Opus 5 substantially developed the first proof draft from the authors’ extension ideas; the authors completed and checked the argument",
    summary:
      "Transcendental entire functions have no wandering domains whose orbits remain bounded. A more general local analytic theorem is proved by adapting Ye’s elementary route to Sullivan’s no-wandering-domain theorem.",
    importance:
      "The theorem answers a long-standing open question about possible Fatou components in transcendental dynamics. It is backed by specialist authors but remains new and not independently certified.",
    source: "https://arxiv.org/abs/2609.28279",
    sourceLabel: "View proof and detailed AI disclosure",
    addedDate: "September 27, 2026",
    addedIsoDate: "2026-09-27",
  },
  {
    title: "A 27 × 27 × 27 Counterexample to Comon’s Conjecture",
    field: "Tensor rank, algebraic complexity & combinatorics",
    date: "September 23, 2026",
    isoDate: "2026-09-23",
    outcome: "Disproved",
    status: "Author-verified preprint; no independent specialist reconstruction or formal certificate located",
    score: 3,
    ai: "GPT-6 Astra was used throughout and produced the initial proof of the main result, which the author then verified and simplified",
    summary:
      "An explicit rational symmetric tensor of format 27 × 27 × 27 has ordinary tensor rank 55 but symmetric rank 56 over the complex numbers, yielding a much smaller counterexample over the rationals, reals and complexes and proving a special case of Shitov’s Conjecture 6.",
    importance:
      "Comon’s conjecture was already known to be false, but this dramatically smaller exact construction resolves a proposed special case and makes the rank separation far more concrete. Independent checking is pending.",
    source: "https://arxiv.org/abs/2609.28292",
    sourceLabel: "View construction and AI disclosure",
    addedDate: "September 27, 2026",
    addedIsoDate: "2026-09-27",
  },
  {
    title: "Constant-Extra-Color Sampling for Line Graphs",
    field: "Randomized algorithms, graph coloring & probability",
    date: "September 23, 2026",
    isoDate: "2026-09-23",
    outcome: "Proved",
    status: "Single-author preprint; no independent specialist review, code certificate or formal verification located",
    score: 3,
    ai: "GPT-6 Astra discovered the underlying ideas and collaboratively wrote and revised the manuscript with the author",
    summary:
      "Single-site Glauber dynamics mixes in OΔ(n log(n/ε)) steps for uniform proper colorings of any line graph once q ≥ Δ+5, reaching the previously open regime of only constantly many extra colors.",
    importance:
      "The theorem replaces earlier constant-factor-above-Δ requirements with an additive-five threshold for sampling edge colorings. It is a notable algorithmic advance but awaits independent scrutiny.",
    source: "https://arxiv.org/abs/2609.27440",
    sourceLabel: "View proof and AI disclosure",
    addedDate: "September 27, 2026",
    addedIsoDate: "2026-09-27",
  },
  {
    title: "Ample Vector Bundles Without Griffiths-Semipositive Metrics",
    field: "Complex geometry, vector bundles & Hermitian metrics",
    date: "September 22, 2026",
    isoDate: "2026-09-22",
    outcome: "Disproved",
    status: "Author-reviewed preprint; independent specialist validation or a formal certificate has not yet been located",
    score: 5,
    ai: "Generative AI was used interactively to develop, test and refine the construction and its proof; the manuscript does not identify a specific model",
    summary:
      "The paper constructs an ample rank-two vector bundle on an abelian surface that admits no smooth Griffiths-semipositive Hermitian metric, giving a counterexample to the Griffiths conjecture in higher rank.",
    importance:
      "This overturns a long-standing conjecture connecting algebraic ampleness with differential-geometric positivity. Its scope is major, but the new counterexample still needs independent specialist scrutiny.",
    source: "https://arxiv.org/abs/2609.26504",
    sourceLabel: "View counterexample and AI disclosure",
    addedDate: "September 26, 2026",
    addedIsoDate: "2026-09-26",
  },
  {
    title: "Counterexamples to the Ramos Conjecture for Two Hyperplanes",
    field: "Discrete geometry, equipartition & phase retrieval",
    date: "September 22, 2026",
    isoDate: "2026-09-22",
    outcome: "Disproved",
    status: "Author-reviewed preprint; independent specialist checking or a formal certificate is pending",
    score: 4,
    ai: "Multiple large language models, not individually named in the disclosure, were used extensively for proof ideation, literature review, drafting and revision",
    summary:
      "Explicit Gaussian measures disprove the two-hyperplane case of the Ramos equipartition conjecture and identify the exact threshold as 3·2^(s−1)−2 for the family studied.",
    importance:
      "The construction overturns a prominent geometric equipartition conjecture and determines a sharp replacement threshold. The unusually broad AI involvement is disclosed, but independent checking remains necessary.",
    source: "https://arxiv.org/abs/2609.26723",
    sourceLabel: "View counterexamples and AI disclosure",
    addedDate: "September 26, 2026",
    addedIsoDate: "2026-09-26",
  },
  {
    title: "Courtade–Kumar Most Informative Boolean Function Conjecture",
    field: "Information theory, Boolean analysis & probability",
    date: "September 21, 2026",
    isoDate: "2026-09-21",
    outcome: "Proved",
    status: "Preprint with reported verification code; no independent proof or formal certificate located",
    score: 5,
    ai: "The authors formulated the approach; ChatGPT developed proofs, prepared verification code and repeatedly revised the exposition",
    summary:
      "For a uniformly random Boolean input observed through independent binary noise, no Boolean function retains more mutual information than a dictator function, proving the Courtade–Kumar conjecture.",
    importance:
      "The result resolves a well-known 2014 conjecture at the intersection of information theory and Boolean analysis. Its significance is high, while confidence still depends on forthcoming specialist scrutiny.",
    source: "https://arxiv.org/abs/2609.24184",
    sourceLabel: "View proof, code description and AI attribution",
    addedDate: "September 26, 2026",
    addedIsoDate: "2026-09-26",
  },
  {
    title: "Fractional Illumination and the Optimal Exponential Rate in Hadwiger’s Conjecture",
    field: "Convex geometry & combinatorics",
    date: "September 20, 2026",
    isoDate: "2026-09-20",
    outcome: "Proved",
    status: "Author-reviewed preprint; the optimal exponential rate is proved, while the full Hadwiger covering conjecture remains open",
    score: 4,
    ai: "GPT-6 Pro found the main argument in an extended research conversation; Codex assisted subsequent proof development and manuscript work",
    summary:
      "The fractional illumination number is at most 2^d, with equality only for parallelotopes, and every convex body can be covered by 2^d(d log d+d log log d+O(d)) smaller homothets. This establishes the optimal exponential base two.",
    importance:
      "The work reaches the conjecturally optimal exponential rate in Hadwiger’s covering problem and characterizes equality in the fractional version. A polynomial factor and the full conjecture remain unresolved.",
    source: "https://arxiv.org/abs/2609.23913",
    sourceLabel: "View proof and AI disclosure",
    addedDate: "September 26, 2026",
    addedIsoDate: "2026-09-26",
  },
  {
    title: "Occupation Time of a Uniform-Permutation Random Walk",
    field: "Probability, random walks & permutation statistics",
    date: "September 20, 2026",
    isoDate: "2026-09-20",
    outcome: "Proved",
    status: "Concise single-author preprint; independent specialist review or formal verification pending",
    score: 3,
    ai: "GPT-6 Astra at medium reasoning produced a complete proof in a recorded 1 minute 51 second run, finding the unexpected reduction to the Sparre Andersen theorem",
    summary:
      "For the random walk generated by a uniform random permutation, the number of edges lying above zero follows the discrete arcsine law, proving Conjecture 2.5 of Fang and collaborators.",
    importance:
      "The proof gives a strikingly short resolution of a 2021 probability conjecture with a genetics motivation. It is exact and public, but currently has only author-level checking.",
    source: "https://arxiv.org/abs/2609.25102",
    sourceLabel: "View proof and recorded AI attribution",
    addedDate: "September 26, 2026",
    addedIsoDate: "2026-09-26",
  },
  {
    title: "A Solution to Michael’s Problem for Fréchet Algebras",
    field: "Functional analysis & topological algebras",
    date: "September 23, 2026",
    isoDate: "2026-09-23",
    outcome: "Proved",
    status: "Single-author preprint; independent specialist review or formal verification pending",
    score: 4,
    ai: "GPT-6 Astra essentially produced the proof, after which the author checked, edited and presented the argument",
    summary:
      "Every character on a commutative complete Hausdorff locally m-convex algebra is bounded on bounded sets; in particular, every character on a commutative complex Fréchet–Arens–Michael algebra is continuous.",
    importance:
      "The theorem gives an affirmative solution to Michael’s long-standing continuity problem for Fréchet algebras. Because the proof is new and not independently certified, it remains under review.",
    source: "https://arxiv.org/abs/2609.28584",
    sourceLabel: "View proof and AI attribution",
    addedDate: "September 26, 2026",
    addedIsoDate: "2026-09-26",
  },
  {
    title: "Unimodality Counterexamples in Ehrhart Theory",
    field: "Ehrhart theory, lattice polytopes & combinatorics",
    date: "September 9, 2026",
    isoDate: "2026-09-09",
    outcome: "Disproved",
    status: "Author-reviewed preprint; independent specialist checking or formal verification pending",
    score: 4,
    ai: "ChatGPT 5.6 Sol discovered the key polytope, Codex assisted the search, and the author recognized its Cayley-sum structure and derived the counterexamples",
    summary:
      "The constructions disprove Stanley’s unimodality conjecture, Brenti’s log-concavity conjecture for Gorenstein IDP polytopes and the Ferroni–Higashitani log-concavity conjecture, including smooth examples.",
    importance:
      "One AI-discovered construction resolves several open Ehrhart-theory conjectures at once and shows that smoothness does not rescue the expected coefficient behavior. Independent review is still recent.",
    source: "https://arxiv.org/abs/2609.10513",
    sourceLabel: "View counterexamples and AI discovery account",
    addedDate: "September 26, 2026",
    addedIsoDate: "2026-09-26",
  },
  {
    title: "Independence of the D-Space Problem",
    field: "Set-theoretic topology & logic",
    date: "September 7, 2026",
    isoDate: "2026-09-07",
    outcome: "Mixed claims",
    status: "Revised preprint; no independent specialist verification or formal certificate located",
    score: 4,
    ai: "ChatGPT discussions of the author’s earlier notes contributed substantially to the mathematical development of the consistency and independence argument",
    summary:
      "It is consistent that a regular Lindelöf space of size ℵ₁ is not a D-space, and the existence of such a space is independent of ZFC. The hereditary Lindelöf case remains open.",
    importance:
      "The result reframes a long-standing topology question as independent of the usual axioms and supplies a consistent counterexample. The remaining hereditary case and lack of independent review warrant caution.",
    source: "https://arxiv.org/abs/2609.08039",
    sourceLabel: "View independence proof and AI disclosure",
    addedDate: "September 26, 2026",
    addedIsoDate: "2026-09-26",
  },
  {
    title: "Stability Conjecture for the Bernoulli Problem in Dimension Four",
    field: "Free-boundary PDEs, geometric analysis & stability",
    date: "September 4, 2026",
    isoDate: "2026-09-04",
    outcome: "Proved",
    status: "Author-reviewed preprint; independent specialist review or formal verification pending",
    score: 4,
    ai: "OpenAI Codex with GPT-5.5 xhigh, later Claude Code with Fable 5 and GPT-5.6 Sol, materially assisted the authors’ proof-development environment",
    summary:
      "Every global classical stable solution of the one-phase Bernoulli free-boundary problem in R⁴ is one-dimensional, so its free boundary is one or two parallel hyperplanes.",
    importance:
      "The theorem settles the dimension-four stability conjecture and yields new curvature and Hessian consequences for the free boundary. It remains a new preprint without independent certification.",
    source: "https://arxiv.org/abs/2609.05669",
    sourceLabel: "View proof and detailed AI disclosure",
    addedDate: "September 26, 2026",
    addedIsoDate: "2026-09-26",
  },
  {
    title: "Chapoton’s q-Zeta Positivity for Type-B and Type-C Root Posets",
    field: "Algebraic combinatorics, root posets & lattice theory",
    date: "September 21, 2026",
    isoDate: "2026-09-21",
    outcome: "Proved",
    status: "Author-reviewed preprint with finite consistency checks; independent specialist review or formal verification pending",
    score: 3,
    ai: "GPT-5.6 Sol, Claude Fable 5 and Grok 4.6 generated the main results through a research workflow; GPT-6 Astra subsequently reviewed proofs and citations and assisted manuscript revision",
    summary:
      "An explicit monomial formula proves coefficientwise nonnegativity of Chapoton’s q-Zeta numerator for the standard positive-root posets of types B and C in every rank. The argument extends to all Ferrers-cell posets and gives interval formulas, recurrences and spectral consequences.",
    importance:
      "This settles the all-rank type-B positivity pattern highlighted by Chapoton and explains it through a broader Ferrers-cell mechanism. It is a substantial exact result, but narrower than a field-defining conjecture and has not yet received independent scrutiny.",
    source: "https://arxiv.org/abs/2609.24541",
    sourceLabel: "View formulas, proof and detailed AI disclosure",
    addedDate: "September 22, 2026",
    addedIsoDate: "2026-09-22",
  },
  {
    title: "Zieve’s Hurwitz Conjecture Reduced to Three Branch Points",
    field: "Branched coverings, Hurwitz realization & topology",
    date: "September 20, 2026",
    isoDate: "2026-09-20",
    outcome: "Proved",
    status: "Author-reviewed preprint; the reduction theorem awaits independent specialist scrutiny",
    score: 3,
    ai: "GPT-5.6 Sol and GPT-6 Astra assisted throughout the research, including reduction-strategy exploration, proof development and checking, notation checks and manuscript preparation",
    summary:
      "If every Zieve-admissible branch datum with exactly three branch points is realizable over the sphere, then every admissible datum with four or more branch points is realizable. The full conjecture is therefore reduced to its three-point core.",
    importance:
      "The theorem converts an infinite family of Hurwitz-realization cases into a sharply focused three-branch-point problem and clarifies the route to the prime-degree conjecture. It is meaningful progress, but it does not solve the remaining three-point case.",
    source: "https://arxiv.org/abs/2609.23663",
    sourceLabel: "View reduction theorem and AI disclosure",
    addedDate: "September 22, 2026",
    addedIsoDate: "2026-09-22",
  },
  {
    title: "Pach–Tardos Conjecture for Acyclic Matrix Patterns",
    field: "Extremal combinatorics & forbidden ordered patterns",
    date: "September 17, 2026",
    isoDate: "2026-09-17",
    outcome: "Proved",
    status: "Author-rewritten preprint; independent specialist review and formal verification pending",
    score: 4,
    ai: "ChatGPT-6 Astra found the proof with substantial guidance and input from the authors",
    summary:
      "For every acyclic 0/1 matrix pattern P, the extremal number satisfies Ex(n,P) ≤ n^(1+O_P(1/log log n)), proving the surviving near-linear form of the Pach–Tardos conjecture after its stronger polylogarithmic version was refuted.",
    importance:
      "This closes a main open problem in forbidden-submatrix theory and gives the first general near-linear bound for the entire acyclic class. The authors rewrote and checked the proof, but no independent or machine verification is yet public.",
    source: "https://arxiv.org/abs/2609.20726",
    sourceLabel: "View proof and AI declaration",
    addedDate: "September 20, 2026",
    addedIsoDate: "2026-09-20",
  },
  {
    title: "Universal Set Families for Submodular Maximization",
    field: "Submodular optimization, discrepancy & non-adaptive algorithms",
    date: "September 17, 2026",
    isoDate: "2026-09-17",
    outcome: "Proved",
    status: "Author-verified preprint; independent specialist review or formal verification pending",
    score: 3,
    ai: "ChatGPT 5.6 Sol Pro found the two main inductive constructions and the decisive lower-bound examples; the authors verified, digested and rewrote the proofs",
    summary:
      "Predetermined families of only logarithmically or subpolynomially many sets provably approximate every nonnegative submodular function within logarithmic factors. The paper also gives matching-style lower bounds for pairwise-independent families and sharp polynomial-family bounds for absolute XOS functions.",
    importance:
      "These are the first nontrivial results on a workshop-posed question about deterministic, fully non-adaptive submodular maximization. The central constant-factor question for all submodular functions remains open.",
    source: "https://arxiv.org/abs/2609.19528",
    sourceLabel: "View results and detailed AI-use statement",
    addedDate: "September 21, 2026",
    addedIsoDate: "2026-09-21",
  },
  {
    title: "Constructive Determinant Maximization under Partition Matroids",
    field: "Approximation algorithms, experimental design & matroid optimization",
    date: "September 15, 2026",
    isoDate: "2026-09-15",
    outcome: "Proved",
    status: "Author-verified preprint; independent specialist review or formal verification pending",
    score: 3,
    ai: "GPT-5.6 Sol discovered the 1/2-stable-distribution transformation that removed the authors’ remaining hurdle, then assisted extensions to every rank regime and general partition matroids",
    summary:
      "A polynomial-time algorithm now constructs a partition-matroid-feasible set whose determinant is within exp(O(d)) of optimum, with an analogous exp(O(m)) guarantee for lower-dimensional volume. Earlier methods could estimate a comparable optimal value without recovering the corresponding solution.",
    importance:
      "The work turns a nonconstructive value approximation into an actual solution algorithm and introduces a stable-distribution rounding method that may apply more broadly. The result is new but not yet independently checked.",
    source: "https://arxiv.org/abs/2609.17407",
    sourceLabel: "View algorithm and AI-use statement",
    addedDate: "September 21, 2026",
    addedIsoDate: "2026-09-21",
  },
  {
    title: "The k-Server Conjecture",
    field: "Online algorithms, competitive analysis & discrete optimization",
    date: "September 14, 2026",
    isoDate: "2026-09-14",
    outcome: "Proved",
    status: "Three-author analytical preprint; independent specialist review or formal verification pending",
    score: 5,
    ai: "ChatGPT 5.5 Pro and Gemini 3.1 Pro clarified a human-designed three-server potential; GPT-6 Astra derived the algebraic proof for arbitrary k and adapted it to the authors’ column representation",
    summary:
      "The work function algorithm is k-competitive on every metric space, matching the known lower bound and proving the k-server conjecture for all k. The proof represents work-function values as valuations of determinants and updates them by basis changes and row replacement.",
    importance:
      "The k-server conjecture has been a central open problem in online algorithms since 1988. The new proof is concise and author-checked, but the very recent general argument still needs independent scrutiny.",
    source: "https://arxiv.org/abs/2609.15979",
    sourceLabel: "View proof and detailed AI contribution",
    addedDate: "September 20, 2026",
    addedIsoDate: "2026-09-20",
  },
  {
    title: "Classification of Flows and Connes’ Bicentralizer Conjecture",
    field: "Operator algebras, von Neumann factors & dynamical classification",
    date: "September 10, 2026",
    isoDate: "2026-09-10",
    outcome: "Proved",
    status: "115-page specialist preprint; authors reconstructed and checked the AI-originated argument; independent review pending",
    score: 5,
    ai: "GPT-5.6 Sol found the key positive theorem after counterexample searches failed; the authors then rebuilt the proof conceptually into a broader bicentralizer theory",
    summary:
      "Every outer flow with full Connes spectrum on the hyperfinite II₁ factor has the Rokhlin property and is unique up to cocycle conjugacy. The same resonance mechanism proves that every type III₁ factor has trivial bicentralizer.",
    importance:
      "The manuscript claims solutions to Takesaki’s long-standing flow-classification problem and Connes’ bicentralizer conjecture in full type III₁ generality. The scope is exceptional, but the long new proof has not yet received independent specialist confirmation.",
    source: "https://arxiv.org/abs/2609.11462",
    sourceLabel: "View the full proof and tool disclosure",
    addedDate: "September 20, 2026",
    addedIsoDate: "2026-09-20",
  },
  {
    title: "Kalai’s Conjecture for Tight Trees",
    field: "Extremal hypergraph theory & tight-tree embeddings",
    date: "September 7, 2026",
    isoDate: "2026-09-07",
    outcome: "Proved",
    status: "Two-specialist author-checked preprint; no independent proof or formal verification yet",
    score: 5,
    ai: "GPT-6 Astra extended its Erdős–Sós permutation method first to tight paths and then to the full hypergraph conjecture",
    summary:
      "Every T-free r-uniform hypergraph H, where T is a tight r-tree with t edges, satisfies |E(H)| ≤ (t−1)|∂H|/r. The sharp shadow bound proves Kalai’s 1984 conjecture and is attained infinitely often.",
    importance:
      "The theorem gives the sharp hypergraph extension of Erdős–Sós after decades of partial cases. The authors checked and rewrote the main proof while explicitly separating additional AI claims that they have not verified.",
    source: "https://arxiv.org/abs/2609.08012",
    sourceLabel: "View proof, scope and AI declaration",
    addedDate: "September 20, 2026",
    addedIsoDate: "2026-09-20",
  },
  {
    title: "The Hyperfinite II₁ Factor Is Not Quasidiagonal",
    field: "Operator algebras, C*-algebras & tensor products",
    date: "September 8, 2026",
    isoDate: "2026-09-08",
    outcome: "Disproved",
    status: "Four-page expert-authored preprint; no independent or formal verification yet",
    score: 4,
    ai: "ChatGPT Pro 6.0 supplied most of the proofs through interactive work with the author, completing an outline the author had conceived earlier",
    summary:
      "An explicit MF C*-algebra A is constructed such that A tensor the hyperfinite II₁ factor contains a proper isometry. Consequently stable finiteness is not preserved by spatial tensor product, and the hyperfinite II₁ factor is not quasidiagonal.",
    importance:
      "The result overturns two long-standing expectations in operator-algebra approximation theory. Its brevity and expert authorship aid checking, but public independent scrutiny is still absent.",
    source: "https://arxiv.org/abs/2609.08892",
    sourceLabel: "View proof and AI acknowledgment",
    addedDate: "September 20, 2026",
    addedIsoDate: "2026-09-20",
  },
  {
    title: "Counterexample to Talagrand's Operator Cotype Problem",
    field: "Functional analysis, probability & operator ideals",
    date: "September 17, 2026",
    isoDate: "2026-09-17",
    outcome: "Disproved",
    status: "Author-verified preprint; independent specialist review pending",
    score: 4,
    ai: "GPT-5.6 discovered the counterexample",
    summary:
      "Talagrand asked whether an operator's Rademacher cotype is universally controlled by the larger of its Gaussian cotype and its (q,1)-summing norm. An explicit construction gives a negative answer already for q = 2.",
    importance:
      "The result settles a long-standing operator-theory question at its first nontrivial parameter. The argument is short and author-checked, but no formal certificate or independent expert analysis is yet public.",
    source: "https://arxiv.org/abs/2609.19731",
    sourceLabel: "View counterexample and AI attribution",
    addedDate: "September 18, 2026",
    addedIsoDate: "2026-09-18",
  },
  {
    title: "The Remaining HZ/4 E₂-Thom-Spectrum Case",
    field: "Algebraic topology, Thom spectra & structured ring spectra",
    date: "September 16, 2026",
    isoDate: "2026-09-16",
    outcome: "Disproved",
    status: "Author-checked preprint with specialist feedback; independent proof or formal certificate pending",
    score: 4,
    ai: "GPT-5.6 Sol and GPT-6 Astra substantially developed proof strategies, calculations and references; Claude Fable 5.1 reviewed an early draft",
    summary:
      "The Eilenberg–Mac Lane spectrum HZ/4 is not an E₂-Thom spectrum over either the 2-complete or the 2-local sphere spectrum. This resolves the only exceptional case left open by Kitchloo's extension of the Hopkins–Mahowald theorem.",
    importance:
      "The result completes the classification at prime powers by showing that the exceptional (p,k) = (2,2) case truly behaves differently. The author reports careful checking and expert discussion, but broader verification is still needed.",
    source: "https://arxiv.org/abs/2609.19446",
    sourceLabel: "View proof and detailed AI disclosure",
    addedDate: "September 18, 2026",
    addedIsoDate: "2026-09-18",
  },
  {
    title: "Four Special Directions in AG(2,13)",
    field: "Finite geometry, direction problems & exact computation",
    date: "September 17, 2026",
    isoDate: "2026-09-17",
    outcome: "Proved",
    status: "Single-author preprint with exact computations; independent specialist review pending",
    score: 2,
    ai: "GPT-5.6 Sol, Claude Fable 5, Grok 4.6, GPT-6 Astra and a Codex-controlled workflow developed ideas, derivations, constructions and checks",
    summary:
      "No 52-point subset of the affine plane over F₁₃ determines exactly four special directions. Combined with the known lower bound and a 65-point construction, this fixes the sharp minimum at 65.",
    importance:
      "The paper closes a finite-geometric extremal case with an exact obstruction and construction. Its scope is narrow, and the multi-model proof workflow has not yet been independently reviewed.",
    source: "https://arxiv.org/abs/2609.20495",
    sourceLabel: "View proof, computations and AI methodology",
    addedDate: "September 18, 2026",
    addedIsoDate: "2026-09-18",
  },
  {
    title: "Decomposition of High-Index Gorenstein Polytopes",
    field: "Combinatorial geometry, lattice polytopes & mirror symmetry",
    date: "September 16, 2026",
    isoDate: "2026-09-16",
    outcome: "Proved",
    status: "Author-checked preprint; independent specialist review and formal verification pending",
    score: 4,
    ai: "ChatGPT 5.6 Sol found the proofs of the general results by recombining known ingredients in a new way; the authors substantially rewrote and extended the final paper",
    summary:
      "Every d-dimensional Gorenstein polytope of index greater than (d+2)/2 is a free join of Gorenstein polytopes. The theorem strongly extends the Batyrev–Juny lattice-pyramid result and proves that the stringy E-polynomial vanishes exactly for thin polytopes and otherwise has the expected degree.",
    importance:
      "The work proves a broad structural theorem and resolves a Batyrev–Nill conjecture about the degree of the stringy E-polynomial. Only the extremal precursor has a separate human proof, so the stronger general conclusions remain under review.",
    source: "https://arxiv.org/abs/2609.18873",
    sourceLabel: "View proof and detailed AI attribution",
    addedDate: "September 17, 2026",
    addedIsoDate: "2026-09-17",
  },
  {
    title: "Counterexample to a Proposed Relay-Channel Capacity Formula",
    field: "Information theory, network communication & counterexamples",
    date: "September 16, 2026",
    isoDate: "2026-09-16",
    outcome: "Disproved",
    status: "Explicit preprint counterexample; independent expert checking pending",
    score: 3,
    ai: "ChatGPT-6 Astra assisted in finding the binary relay-channel counterexample; the author simplified the proofs",
    summary:
      "A binary relay channel with a noiseless source-to-destination component and binary-symmetric relay links admits an achievable rate above a recently proposed general capacity characterization, disproving that formula and exposing a flaw in its converse argument.",
    importance:
      "The counterexample prevents an incorrect claimed solution of the long-open general relay-channel capacity problem from becoming accepted. It does not solve that broader problem and has not yet received independent scrutiny.",
    source: "https://arxiv.org/abs/2609.18727",
    sourceLabel: "View counterexample and proof",
    addedDate: "September 17, 2026",
    addedIsoDate: "2026-09-17",
  },
  {
    title: "Degree-Free Spectral Independence for Log-Concave Holant Measures",
    field: "Randomized algorithms, spin systems & Markov-chain mixing",
    date: "September 16, 2026",
    isoDate: "2026-09-16",
    outcome: "Proved",
    status: "Complete author-checked preprint; concurrent confirmation covers the monomer–dimer corollary only",
    score: 3,
    ai: "GPT-5.6 Sol supplied the main proof ideas; the authors developed and take responsibility for the final mathematical argument",
    summary:
      "Log-concave Holant measures on simple graphs have spectral-independence bounds that do not depend on maximum degree. This yields linear-in-edges relaxation-time bounds for monomer–dimer models and b-matchings, including O(bm) for uniform b-matchings.",
    importance:
      "Removing degree dependence broadens rapid-mixing guarantees for important matching models. A concurrent independent paper supports the monomer–dimer consequence, but the full Holant theorem still awaits external verification.",
    source: "https://arxiv.org/abs/2609.18835",
    sourceLabel: "View theorem, proof and AI disclosure",
    addedDate: "September 17, 2026",
    addedIsoDate: "2026-09-17",
  },
  {
    title: "Kahane's Block-Statistic Conjecture for 2 × n Rectangles",
    field: "Enumerative combinatorics, posets & exact computation",
    date: "July 22, 2026",
    isoDate: "2026-07-22",
    outcome: "Proved",
    status: "Complete general-n proof with independent exhaustive checks; not formally verified or independently reviewed",
    score: 2,
    ai: "Grok 4.5 discovered the target; five cold Grok reasoning rounds found the closed form and the all-n induction under human direction",
    summary:
      "Kahane's block-statistic identity holds for every 2 × n rectangle, the first genuinely two-dimensional case. The proof derives a closed growth-state generating function and verifies its transition structure exhaustively through widths eight and nine; wider rectangles and general skew shapes remain open.",
    importance:
      "This is concrete progress on a recent enumerative-combinatorics conjecture rather than a complete solution. The detailed computational cross-checks strengthen the claim, but the single-author manuscript still lacks independent scrutiny.",
    source: "https://arxiv.org/abs/2609.17561",
    sourceLabel: "View proof, cross-checks and AI methodology",
    addedDate: "September 17, 2026",
    addedIsoDate: "2026-09-17",
  },
  {
    title: "IPM Blow-Up with Uniformly Space-Time Smooth Forcing",
    field: "Fluid dynamics, active scalar PDEs & formal verification",
    date: "September 15, 2026",
    isoDate: "2026-09-15",
    outcome: "Proved",
    status: "Complete preprint; Lean formalization reported, but the corresponding public files are not yet visible",
    score: 4,
    ai: "Claude reproduced the predecessor proof and, with Codex, developed the inductive bookkeeping, constants, exposition and Lean formalization under author direction",
    summary:
      "For the two-dimensional incompressible porous-media equation on the torus, smooth odd initial density and a force smooth in both space and time can still produce finite-time blow-up of the density and velocity gradients.",
    importance:
      "The theorem strengthens a recent blow-up construction by removing the earlier loss of time regularity in the forcing. It remains under review until the announced Lean files are publicly available and independently checked.",
    source: "https://arxiv.org/abs/2609.16470",
    sourceLabel: "View proof and detailed AI disclosure",
    secondarySource: "https://github.com/tristanbuckmaster/fluid_lean",
    secondarySourceLabel: "View announced formalization repository",
    addedDate: "September 16, 2026",
    addedIsoDate: "2026-09-16",
  },
  {
    title: "Abelian Envelope Without the Quotient Property",
    field: "Category theory, tensor categories & representation theory",
    date: "September 15, 2026",
    isoDate: "2026-09-15",
    outcome: "Disproved",
    status: "Author-simplified and checked preprint; independent specialist review pending",
    score: 4,
    ai: "GPT-6 Astra found the first proof and Claude Opus helped check the finished manuscript; the authors simplified and rewrote the argument",
    summary:
      "The universal rigid monoidal category on one object has an abelian envelope even though it cannot have one with the quotient property. This gives a counterexample to the conjecture that every abelian envelope has that property.",
    importance:
      "The construction separates two notions that had been conjectured equivalent and clarifies the structure of abelian envelopes in tensor-category theory. External verification has not yet appeared.",
    source: "https://arxiv.org/abs/2609.17467",
    sourceLabel: "View proof and AI-contribution statement",
    addedDate: "September 16, 2026",
    addedIsoDate: "2026-09-16",
  },
  {
    title: "Cluster Deletion Is NP-Complete on Permutation Graphs",
    field: "Graph algorithms, computational complexity & combinatorial optimization",
    date: "May 1, 2025",
    isoDate: "2025-05-01",
    outcome: "Proved",
    status: "Revised author-written proof; the original AI draft contained serious errors",
    score: 3,
    ai: "ChatGPT 5.6 Sol helped Arnaud Patey find the NP-completeness reduction; the authors completely rewrote the flawed AI proof",
    summary:
      "Cluster Deletion is NP-complete on permutation graphs, answering a 2021 open question. The revision also gives a nine-vertex permutation graph showing that the natural Clique Partition linear program need not be exact.",
    importance:
      "The result draws a sharp complexity boundary just above cographs and resolves a concrete algorithmic question. It remains under review because the corrected proof has not yet received independent scrutiny.",
    source: "https://arxiv.org/abs/2505.00922",
    sourceLabel: "View revised proof and error disclosure",
    addedDate: "September 16, 2026",
    addedIsoDate: "2026-09-16",
  },
  {
    title: "Undecidability of Skvortsov Logic and Separation from Medvedev Logic",
    field: "Mathematical logic, computability & tiling reductions",
    date: "September 11, 2026",
    isoDate: "2026-09-11",
    outcome: "Proved",
    status: "Author-written proof in the same new preprint; the stated Lean verification is specific to the main Medvedev proof",
    score: 4,
    ai: "ChatGPT Sol 5.6 developed the core tiling-reduction method used across the paper",
    summary:
      "Skvortsov's logic of infinite problems is undecidable, and it is distinct from Medvedev's logic of finite problems; any aperiodic plane tiling separates the two. The proof reduces the ordinary tiling problem to non-theoremhood.",
    importance:
      "This settles the companion decidability question and proves a structural separation between two influential logics of problems. It remains under review because the paper explicitly assigns Lean verification to the Medvedev proof, not this extension.",
    source: "https://arxiv.org/abs/2609.13359",
    sourceLabel: "View proof and shared AI methodology",
    addedDate: "September 15, 2026",
    addedIsoDate: "2026-09-15",
  },
  {
    title: "Le's Simplex Conjecture for the Planar Monge–Ampère Eigenvalue",
    field: "Analysis of PDEs, convex geometry & differential geometry",
    date: "September 14, 2026",
    isoDate: "2026-09-14",
    outcome: "Proved",
    status: "Author-reworked preprint; no independent specialist or formal verification located",
    score: 4,
    ai: "ChatGPT 6 Astra supplied the key strategies and main results through a series of research chats; Chong Gu reworked and rewrote the paper",
    summary:
      "Among bounded planar convex domains of a fixed area, triangles minimize the Monge–Ampère eigenvalue. The proof establishes the two-dimensional case of Le's simplex conjecture through a monotonicity property under vertex-eliminating chord movements.",
    importance:
      "The result resolves the full planar instance of a geometric eigenvalue conjecture and introduces a potentially reusable deformation argument. It remains under review because only the author has checked the AI-originated strategy so far.",
    source: "https://arxiv.org/abs/2609.15563",
    sourceLabel: "View preprint and AI-contribution statement",
    addedDate: "September 15, 2026",
    addedIsoDate: "2026-09-15",
  },
  {
    title: "Langlands's Second Main Lemma — Wild Dyadic Case",
    field: "Number theory, local fields & epsilon factors",
    date: "September 12, 2026",
    isoDate: "2026-09-12",
    outcome: "Proved",
    status: "Complete author-checked local proof; independent specialist scrutiny pending",
    score: 3,
    ai: "OpenAI ChatGPT accelerated the long local calculations, compared them with Dwork, Langlands and Lakkis, and detected inconsistencies in intermediate drafts",
    summary:
      "The paper determines the unresolved sign in the wild dyadic biquadratic case and completes a local proof of Langlands's Second Main Lemma for local epsilon factors, including equal characteristic. Earlier detailed work covered odd prime degree but left degree two only up to sign.",
    importance:
      "The lemma is part of Langlands's construction of epsilon factors for local Weil representations, and this fills a genuine gap in the local proof record. The calculations have been checked by the author but not yet independently reproduced.",
    source: "https://arxiv.org/abs/2609.13960",
    sourceLabel: "View proof and detailed AI-use statement",
    addedDate: "September 15, 2026",
    addedIsoDate: "2026-09-15",
  },
  {
    title: "Positive Sectional Curvature on the Gromoll–Meyer Exotic 7-Sphere",
    field: "Differential geometry, exotic spheres & computer-assisted proof",
    date: "September 11, 2026",
    isoDate: "2026-09-11",
    outcome: "Proved",
    status: "Explicit preprint with exact rational and integer checks plus a contemporaneous independent construction; specialist review pending",
    score: 5,
    ai: "Odin Automatic AI Research Agent constructed the metric and the proof",
    summary:
      "An explicit one-parameter family of smooth metrics is constructed on the Gromoll–Meyer exotic seven-sphere. For every sufficiently small positive parameter, all sectional curvatures are bounded below by a positive multiple of the sixth power of that parameter.",
    importance:
      "Positive sectional curvature on this celebrated exotic sphere had resisted decades of work. The paper supplies reproducible exact sign checks, and an independently developed preprint claims the same existence result by another construction; neither manuscript has yet received broad specialist scrutiny.",
    source: "https://arxiv.org/abs/2609.12882",
    sourceLabel: "View metric, proof and verification account",
    secondarySource: "https://github.com/shengtaoguo/gromoll-meyer-curvature-calculations",
    secondarySourceLabel: "Reproduce the exact calculations",
    tertiarySource: "https://arxiv.org/abs/2609.11484",
    tertiarySourceLabel: "View contemporaneous independent construction",
    addedDate: "September 14, 2026",
    addedIsoDate: "2026-09-14",
  },
  {
    title: "Near-Factorial Growth Histories for Square-Lattice Trees of Every Size",
    field: "Combinatorics, mathematical physics & operator growth",
    date: "September 11, 2026",
    isoDate: "2026-09-11",
    outcome: "Proved",
    status: "Complete proof in a revised expository note; independent review pending",
    score: 3,
    ai: "GPT-6 Astra Pro autonomously found the extraction lemma and drafted the strengthened proof",
    summary:
      "For every positive integer L, there is a rooted tree with exactly L bonds on the square lattice that can be grown in at least L!/C^L distinct orders for one universal constant C. Bouch had proved this only along an unbounded sequence of sizes; the AI-derived extraction lemma fills every gap.",
    importance:
      "The result closes the all-sizes form of a nontrivial combinatorial question linked to operator growth and imaginary-time singularities in quantum spin systems. The author explicitly attributes the additional theorem and proof to ChatGPT, but no outside checking has yet been located.",
    source: "https://arxiv.org/abs/2412.16912",
    sourceLabel: "View revised note and detailed AI provenance",
    addedDate: "September 14, 2026",
    addedIsoDate: "2026-09-14",
  },
  {
    title: "Finiteness of Log Canonical Models on Minimal Surfaces",
    field: "Algebraic geometry & minimal-model theory",
    date: "September 11, 2026",
    isoDate: "2026-09-11",
    outcome: "Proved",
    status: "Revised author-written preprint; independent specialist review pending",
    score: 4,
    ai: "ChatGPT assisted the proof of the new minimal-surface theorem and the search for counterexamples",
    summary:
      "For every smooth projective minimal surface, only finitely many isomorphism classes of log canonical models arise as klt boundary divisors vary. The same paper shows that minimality cannot simply be omitted by constructing non-minimal counterexamples in Kodaira dimensions −∞, 0 and 1.",
    importance:
      "The theorem gives a complete positive answer to the authors' finiteness question in the minimal-surface case and sharply locates a boundary of the phenomenon. The September revision adds the general minimal-surface proof, but the manuscript is not yet independently checked.",
    source: "https://arxiv.org/abs/2609.03305",
    sourceLabel: "View revised theorem, counterexamples and AI statement",
    addedDate: "September 14, 2026",
    addedIsoDate: "2026-09-14",
  },
  {
    title: "Hopf Sign Conjecture — Positive-Curvature Case",
    field: "Global Riemannian geometry & curvature",
    date: "September 6, 2026",
    isoDate: "2026-09-06",
    outcome: "Disproved",
    status: "Explicit preprint with exact symbolic checks; no independent verification of the complete geometric proof yet",
    score: 5,
    ai: "Odin Automatic AI Research Agent constructed the metric and the proof",
    summary:
      "The paper constructs a smooth metric with strictly positive sectional curvature on S³×S³. Because this closed six-manifold has Euler characteristic zero, the construction would disprove the positive-curvature half of Hopf's sign conjecture.",
    importance:
      "Hopf's sign conjecture is a classical global-geometry problem, and S³×S³ is a natural six-dimensional test case. Released code checks the finite curvature identities exactly, but the global passage from those identities to positivity on every tangent two-plane still requires specialist scrutiny.",
    source: "https://arxiv.org/abs/2609.11980",
    sourceLabel: "View metric, proof and verification scope",
    secondarySource: "https://github.com/shengtaoguo/s3xs3-curvature-calculations",
    secondarySourceLabel: "View exact calculation code",
    addedDate: "September 14, 2026",
    addedIsoDate: "2026-09-14",
  },
  {
    title: "Automorphism Towers of Length κ⁺",
    field: "Infinite group theory, set theory & model theory",
    date: "September 6, 2026",
    isoDate: "2026-09-06",
    outcome: "Proved",
    status: "Complete author-written preprint; independent review pending",
    score: 4,
    ai: "ChatGPT Sol 5.6 proposed the original example and supplied the S-normalizer-tower idea developed by the authors",
    summary:
      "For every infinite cardinal κ, the authors construct a centerless group of cardinality κ whose transfinite automorphism tower terminates exactly after κ⁺ steps. This answers a question of Simon Thomas and includes a countable group with tower length ω₁.",
    importance:
      "Prescribing very long automorphism towers is difficult, and the result reaches the successor-cardinal length uniformly for every infinite κ. The central construction grew directly from ChatGPT's answer, while the authors simplified it, connected it to earlier techniques and wrote the proof.",
    source: "https://arxiv.org/abs/2609.12010",
    sourceLabel: "View construction and detailed AI statement",
    addedDate: "September 14, 2026",
    addedIsoDate: "2026-09-14",
  },
  {
    title: "Recursive-Line Zarankiewicz Numbers with Four Columns",
    field: "Extremal combinatorics, sum-of-squares rank & exact computation",
    date: "September 10, 2026",
    isoDate: "2026-09-10",
    outcome: "Proved",
    status: "Exact replay-checked certificates and analytic propagation in a new preprint; independent specialist review pending",
    score: 2,
    ai: "AI system not identified in the manuscript; used to propose grid configurations, reusable extension patterns and verification-code revisions",
    summary:
      "For the strengthened recursive-line parameter with four columns, the paper determines 18 of the 19 values through 20 rows and proves z_RL(m,4)=z₂(m,4)=floor((5m+6)/2) for every m≥15. The sole unresolved small case is m=14, narrowed to 37 or 38.",
    importance:
      "This is the first eventual exact formula for the recently strengthened four-column problem and connects extremal C₄-free graphs with irreducible sum-of-squares representations. The finite witnesses use exact integer certificates and a separate replay checker, but the source does not name the AI system and the result has not yet been independently reviewed.",
    source: "https://arxiv.org/abs/2609.11093",
    sourceLabel: "View preprint, certificates and AI workflow",
    addedDate: "September 13, 2026",
    addedIsoDate: "2026-09-13",
  },
  {
    title: "Wrapping Number Conjecture for Annular Links",
    field: "Geometric topology, knot theory & quantum invariants",
    date: "September 10, 2026",
    isoDate: "2026-09-10",
    outcome: "Disproved",
    status: "Explicit counterexample with two proofs in an author-checked preprint; independent scrutiny pending",
    score: 4,
    ai: "GPT-6 Astra autonomously found the annular knot and essentially supplied the Kauffman-bracket and annular-Khovanov proofs",
    summary:
      "An explicit annular knot has wrapping number four while its Kauffman bracket has annular degree at most two, disproving the Hoste–Przytycki wrapping-number conjecture. The example does not disprove the weaker categorified version: its annular Khovanov degree is still four.",
    importance:
      "The conjecture proposed that a computable skein invariant always detects a geometric intersection number. GPT-6 Astra found the counterexample autonomously, and the four-page manuscript gives independent Khovanov-homological and hyperbolic-geometric routes to the crucial wrapping-number calculation, but no outside verification has yet appeared.",
    source: "https://arxiv.org/abs/2609.11084",
    sourceLabel: "View counterexample, proofs and AI statement",
    addedDate: "September 13, 2026",
    addedIsoDate: "2026-09-13",
  },
  {
    title: "Torsion-Free de la Harpe–Voiculescu Conjecture for Fuchsian Groups",
    field: "Operator algebras, free probability & geometric group theory",
    date: "September 10, 2026",
    isoDate: "2026-09-10",
    outcome: "Proved",
    status: "Carefully checked and rewritten by the specialist author; no independent or formal verification yet",
    score: 4,
    ai: "ChatGPT Pro 6.0 produced the seven-page core proof after ChatGPT Pro 5.6 explored earlier approaches; the author directed, checked and rewrote it",
    summary:
      "The group von Neumann algebra of every closed orientable surface group of genus g≥2 is shown to be the free group factor on 2g−1 generators. Together with known cases, this settles the de la Harpe–Voiculescu prediction for all finitely generated torsion-free non-elementary Fuchsian groups.",
    importance:
      "The surface-group case had remained open since the 1995 problem. The proof's key step freely complements the commutator inside L(F₂), but it does not settle every Fuchsian group with torsion; those remaining families receive only finite-index containment results.",
    source: "https://arxiv.org/abs/2609.11074",
    sourceLabel: "View preprint, scope and detailed AI provenance",
    addedDate: "September 13, 2026",
    addedIsoDate: "2026-09-13",
  },
  {
    title: "Isolation of Scalar Allen–Cahn Local Minimizers",
    field: "Partial differential equations & variational analysis",
    date: "September 10, 2026",
    isoDate: "2026-09-10",
    outcome: "Proved",
    status: "Author-checked preprint; independent specialist scrutiny pending",
    score: 3,
    ai: "GPT-6 Astra supplied the analytic Lyapunov–Schmidt reduction strategy; Nam Q. Le checked, simplified and rewrote the arguments",
    summary:
      "Local minimizers of the scalar double-well Allen–Cahn functional on a bounded Lipschitz domain, with homogeneous Neumann boundary conditions, are isolated in L1. This answers a question posed by Kohn and Sternberg in 1989.",
    importance:
      "The result settles a long-standing specialist question about the separation of stable states in a standard phase-transition model. A complete author-reworked proof is public, but no machine-checked certificate or independent verification has been located.",
    source: "https://arxiv.org/abs/2609.11797",
    sourceLabel: "View preprint and AI contribution statement",
    addedDate: "September 11, 2026",
    addedIsoDate: "2026-09-11",
  },
  {
    title: "Erdős–Sós Theorem for Eulerian Digraphs",
    field: "Extremal graph theory & directed tree embeddings",
    date: "September 10, 2026",
    isoDate: "2026-09-10",
    outcome: "Proved",
    status: "Preprint; authors explicitly checked the path proof; full tree theorem awaits independent scrutiny",
    score: 4,
    ai: "GPT-6 Astra found the proofs after Dhruv Mubayi and Jacques Verstraëte proposed extending an undirected proof method",
    summary:
      "Every Eulerian digraph on n vertices with more than (t−1)n arcs contains every oriented tree with t edges. Loops and repeated arcs are excluded, but opposite arcs are allowed. The threshold is sharp for each tree.",
    importance:
      "This would establish an exact directed counterpart of a central extremal theorem, including previously unavailable sharp path bounds. The authors' explicit checking statement covers the short path proof, not a formal verification of the general tree argument.",
    source: "https://arxiv.org/abs/2609.10987",
    sourceLabel: "View preprint and checking disclosure",
    addedDate: "September 11, 2026",
    addedIsoDate: "2026-09-11",
  },
  {
    title: "Almost Linear Universal Point Sets for Planar Graphs",
    field: "Computational geometry, graph drawing & permutation patterns",
    date: "September 10, 2026",
    isoDate: "2026-09-10",
    outcome: "Proved",
    status: "Lean-verified earlier superpattern core; planar-graph reduction and current layered proof not formalized",
    score: 4,
    ai: "GPT-6 Astra developed the construction and proof from Taylor Gordon's interval-based approach",
    summary:
      "The paper constructs a set of n^(1+o(1)) points that supports a straight-line, crossing-free drawing of every n-vertex planar graph, improving the previous quadratic upper bound. The claim concerns the number of points, not coordinate size.",
    importance:
      "This is a major advance in a long-standing graph-drawing problem, although a linear-size set remains open. Released Lean code verifies an earlier almost-linear superpattern construction, but not the entire intended planar-graph statement, so the result remains under review.",
    source: "https://arxiv.org/abs/2609.10916",
    sourceLabel: "View construction and proof",
    secondarySource: "https://github.com/taylorgordon20/math/tree/main/213-superpatterns",
    secondarySourceLabel: "View Lean certificate and its stated scope",
    addedDate: "September 11, 2026",
    addedIsoDate: "2026-09-11",
  },
  {
    title: "Improved Coloring Bound for Graphs with No Long Induced Path",
    field: "Graph coloring & chi-boundedness",
    date: "September 8, 2026",
    isoDate: "2026-09-08",
    outcome: "Proved",
    status: "Author-reworked preprint, strengthened September 10; independent checking pending",
    score: 3,
    ai: "Claude Fable 5.1 found a clique-reduction argument; GPT Pro supplied a large–small split and combined proof; Sang-il Oum rewrote it",
    summary:
      "For t ≥ 5, every graph with no induced t-vertex path has chromatic number at most 3(t−3)^(ω+4), where ω is its largest clique size. The revised proof reduces the exponential base from t−2 to t−3.",
    importance:
      "This advances a classical coloring-bound problem rather than solving the broader polynomial chi-boundedness conjecture, which remains open for t ≥ 6. The improvement is asymptotic in clique size, not necessarily stronger for every small graph.",
    source: "https://arxiv.org/abs/2609.08847",
    sourceLabel: "View revised preprint and AI disclosure",
    addedDate: "September 11, 2026",
    addedIsoDate: "2026-09-11",
  },
  {
    title: "Every AW*-Algebra Is Normal",
    field: "Operator algebras, set theory & mathematical logic",
    date: "September 9, 2026",
    isoDate: "2026-09-09",
    outcome: "Proved",
    status: "Two-author preprint; detailed specialist and independent scrutiny pending",
    score: 4,
    ai: "Danus LLM orchestration using Claude Fable 5.1 and GPT-5.6 Sol",
    summary:
      "The paper proves that every AW*-algebra is normal, answering Wright's 46-year-old question. It also reduces the monotone-completeness conjecture to the factor case at the level of consistency strength through Boolean-valued transfer methods.",
    importance:
      "This settles a long-standing structural question in operator algebras and clarifies the remaining monotone-completeness problem. The LLM system found the proof ideas, but the result currently has neither formal verification nor published independent checking.",
    source: "https://arxiv.org/abs/2609.10218",
    sourceLabel: "View preprint and AI disclosure",
    addedDate: "September 10, 2026",
    addedIsoDate: "2026-09-10",
  },
  {
    title: "Cubic-Rate First-Order Optimization over the L1 Ball",
    field: "Convex optimization & information-based complexity",
    date: "September 9, 2026",
    isoDate: "2026-09-09",
    outcome: "Proved",
    status: "Single-author preprint; exact subproblem assumption and proof await independent review",
    score: 3,
    ai: "ChatGPT 6 Astra for the decisive good–bad decomposition and SR1-update construction",
    summary:
      "For smooth convex quadratic minimization over the L1 unit ball, the proposed first-order method reaches O(L/T³) objective error, improving the previous O(L/T²) rate and giving O((L/ε)^(1/3)) oracle complexity when its subproblems are solved exactly.",
    importance:
      "The result breaks the established first-order convergence barrier for this nonstandard geometry, although the current algorithm is not presented as practical. The author independently checked and rewrote the proof; external validation is still pending.",
    source: "https://arxiv.org/abs/2609.10314",
    sourceLabel: "View preprint and detailed AI-use statement",
    addedDate: "September 10, 2026",
    addedIsoDate: "2026-09-10",
  },
  {
    title: "Complex Structure on S² × S⁴",
    field: "Complex geometry, topology & threefolds",
    date: "August 28, 2026",
    isoDate: "2026-08-28",
    outcome: "Proved",
    status: "New AI-discovered preprint; no independent specialist verification yet",
    score: 5,
    ai: "Odin Automatic AI Research Agent for discovery of the proof",
    summary:
      "The authors construct a compact complex threefold from a modular family of complex two-tori, modify its period lattice and use an integral Mayer–Vietoris calculation to identify the resulting smooth manifold as S² × S⁴. This gives the manifold a complex structure.",
    importance:
      "Whether S² × S⁴ admits a complex structure is a famous long-standing problem linking differential topology and complex geometry. A valid proof would settle it, but the short new manuscript is entirely dependent on a delicate construction and has not yet received outside scrutiny.",
    source: "https://arxiv.org/abs/2609.05504",
    sourceLabel: "View preprint and AI-attribution",
    addedDate: "September 9, 2026",
    addedIsoDate: "2026-09-09",
  },
  {
    title: "Short-Time Existence and Uniqueness for the Critical Schouten Flow",
    field: "Differential geometry & geometric partial differential equations",
    date: "September 6, 2026",
    isoDate: "2026-09-06",
    outcome: "Proved",
    status: "Authors checked, developed and independently verified the arguments; outside review pending",
    score: 3,
    ai: "ChatGPT 5.6 Pro for the strategy leading to the main argument",
    summary:
      "The paper proves short-time existence and uniqueness for the critical Ricci–Bourguignon flow, equivalently the Schouten flow, on every closed smooth manifold of dimension at least three. An added scalar-curvature variable converts the degenerate system into a coupled parabolic–hyperbolic one and the curvature constraint is then shown to propagate.",
    importance:
      "The theorem closes the critical parameter case left open by the previous Ricci–Bourguignon theory. It is a meaningful specialist result, with unusually strong author checking disclosed, but it is not yet peer-reviewed or externally replicated.",
    source: "https://arxiv.org/abs/2609.06503",
    sourceLabel: "View preprint and detailed AI-use statement",
    addedDate: "September 9, 2026",
    addedIsoDate: "2026-09-09",
  },
  {
    title: "Yau's Asymptotic Scalar-Curvature Integral Conjecture",
    field: "Differential geometry, Ricci curvature & geometric analysis",
    date: "September 6, 2026",
    isoDate: "2026-09-06",
    outcome: "Disproved",
    status: "New author preprint; independent specialist verification pending",
    score: 4,
    ai: "ChatGPT 5.6 Pro for the counterexample",
    summary:
      "The authors construct a complete one-ended three-manifold with strictly positive Ricci curvature for which the scalar-curvature integral over a radius-R ball, divided by R, has infinite limsup. This contradicts Yau's proposed asymptotic bound.",
    importance:
      "The counterexample overturns a natural global restriction on positively Ricci-curved three-manifolds and introduces a new geometric construction from toric lenses and hybrid blocks. The claim is substantial, but the paper is brand new and reports no external check.",
    source: "https://arxiv.org/abs/2609.06533",
    sourceLabel: "View preprint and AI-attribution",
    addedDate: "September 9, 2026",
    addedIsoDate: "2026-09-09",
  },
  {
    title: "Growing-Degree AMP–Low-Degree Equivalence — Bernoulli Rank-One Case",
    field: "High-dimensional statistics, probability & computational complexity",
    date: "September 7, 2026",
    isoDate: "2026-09-07",
    outcome: "Proved",
    status: "New single-author preprint; independent verification pending",
    score: 3,
    ai: "GPT-6 Astra for most of the paper's arguments",
    summary:
      "The paper proves a sharp lower bound for growing-degree polynomial estimation in the Gaussian planted-submatrix model. Together with the known polynomial approximation of fixed-iteration approximate message passing, it identifies the exact limiting low-degree error and resolves the Bernoulli rank-one case of the growing-degree AMP-equivalence question.",
    importance:
      "The result sharpens the connection between two leading frameworks for predicting computational limits in high-dimensional inference. It settles a concrete open case, while the AI-generated proof remains a new unreviewed manuscript.",
    source: "https://arxiv.org/abs/2609.06988",
    sourceLabel: "View preprint and AI-contribution statement",
    addedDate: "September 9, 2026",
    addedIsoDate: "2026-09-09",
  },
  {
    title: "Improved Lower Bound for the Complex Grothendieck Constant",
    field: "Functional analysis, operator theory & rigorous computation",
    date: "September 7, 2026",
    isoDate: "2026-09-07",
    outcome: "Demonstrated",
    status: "Reproducible interval-arithmetic certificate released; full proof awaits specialist review",
    score: 3,
    ai: "Odin Automatic AI Research Agent for discovery of the lower bound and proof",
    summary:
      "The authors prove that the complex Grothendieck constant exceeds 1.35584631827168, improving Davie's long-standing lower bound and closing more than one quarter of the remaining gap to Haagerup's upper bound. The numerical portion is rigorously enclosed by interval arithmetic.",
    importance:
      "The exact value is a central open constant in functional analysis with consequences across optimization and quantum information. This is a sizable quantitative advance rather than a final solution, and its released checker makes the computational core reproducible.",
    source: "https://arxiv.org/abs/2609.07000",
    sourceLabel: "View preprint, certificate and verification code",
    addedDate: "September 9, 2026",
    addedIsoDate: "2026-09-09",
  },
  {
    title: "Explicit Counterexample to Deré's Real-Form Conjecture",
    field: "Lie algebras, representation theory & computer algebra",
    date: "July 21, 2026",
    isoDate: "2026-07-21",
    outcome: "Demonstrated",
    status: "Author-written proof and released GAP/Magma calculations; independent specialist review pending",
    score: 3,
    ai: "Claude Fable 5 for an autonomous proof of the decisive stabilizer theorem and the linearization idea used in the authors' proof",
    summary:
      "The authors construct the first explicit 10-dimensional two-step nilpotent complex Lie algebra that is isomorphic to its complex conjugate but has no real form. This turns an earlier nonconstructive disproof of Deré's conjecture into a concrete example in the smallest possible dimension.",
    importance:
      "The result makes the failure of a natural descent principle explicit and computable. Claude's theorem is a structural dependency of the construction, but the revised preprint and bundled computer-algebra calculations have not yet received independent specialist verification.",
    source: "https://arxiv.org/abs/2607.19513",
    sourceLabel: "View revised preprint, code and AI-use statement",
    addedDate: "September 7, 2026",
    addedIsoDate: "2026-09-07",
  },
  {
    title: "Kahn's Ideal Conjecture for Finite Posets",
    field: "Combinatorics, finite posets & probabilistic order theory",
    date: "August 13, 2026",
    isoDate: "2026-08-13",
    outcome: "Proved",
    status: "Author-written preprint; independent specialist review pending",
    score: 3,
    ai: "ChatGPT 5.6 Sol for the key idea and theorem; Codex assisted with the manuscript",
    summary:
      "The paper proves a weighted strengthening of Kahn's ideal inequality: for any nonempty ideal, a weighted average of the expected ranks of its maximal elements reaches the conjectured lower bound. This implies the sharp explicit estimate gap(P) ≤ 2w(P) − 1 for the largest spacing between expected ranks.",
    importance:
      "The result settles a conjecture that had circulated in partial form since at least 2002 and supplies a general quantitative link between a poset's width and the distribution of its random linear extensions. The author explicitly credits the AI with the key theorem, but no external verification is yet reported.",
    source: "https://arxiv.org/abs/2608.12678",
    sourceLabel: "View revised preprint and AI-contribution statement",
    addedDate: "September 5, 2026",
    addedIsoDate: "2026-09-05",
  },
  {
    title: "Aires–Kahn Chain-Gap Question for Finite Posets",
    field: "Combinatorics, finite posets & random linear extensions",
    date: "August 13, 2026",
    isoDate: "2026-08-13",
    outcome: "Disproved",
    status: "Author-written preprint; independent specialist review pending",
    score: 2,
    ai: "ChatGPT 5.6 Sol for the key counterexample idea; Codex assisted with the manuscript",
    summary:
      "Aires and Kahn asked whether every finite poset contains a chain whose expected-rank gaps are bounded by a universal constant times the poset's width. The paper constructs width-two posets in which every maximal chain has an arbitrarily large gap, answering the question negatively.",
    importance:
      "The construction rules out a natural local route for controlling expected ranks using width alone. It is a focused result in poset theory and currently rests on the author's checking of an AI-originated construction.",
    source: "https://arxiv.org/abs/2608.12678",
    sourceLabel: "View revised preprint and AI-contribution statement",
    addedDate: "September 5, 2026",
    addedIsoDate: "2026-09-05",
  },
  {
    title: "Aires–Kahn Gap–Entropy Question for Finite Posets",
    field: "Combinatorics, information theory & random orders",
    date: "August 13, 2026",
    isoDate: "2026-08-13",
    outcome: "Disproved",
    status: "Author-written preprint; independent specialist review pending",
    score: 3,
    ai: "ChatGPT 5.6 Sol for the key construction and theorem; Codex assisted with the manuscript",
    summary:
      "The paper constructs finite posets whose expected-rank gap grows without bound while the entropy per selected element of every induced random order remains below three bits. This gives a negative answer to the proposed implication from large gaps to large hereditary entropy.",
    importance:
      "The counterexample separates two plausible measures of disorder in random linear extensions and resolves a recent conjectural question with an explicit recursive family. Independent scrutiny of the AI-originated argument is still pending.",
    source: "https://arxiv.org/abs/2608.12678",
    sourceLabel: "View revised preprint and AI-contribution statement",
    addedDate: "September 5, 2026",
    addedIsoDate: "2026-09-05",
  },
  {
    title: "Jantzen Conjecture for Graded Affine Hecke Algebras",
    field: "Representation theory, Hecke algebras & intersection cohomology",
    date: "September 3, 2026",
    isoDate: "2026-09-03",
    outcome: "Proved",
    status: "Author-checked preprint; independent specialist review pending",
    score: 4,
    ai: "ChatGPT for proof exploration, with the author checking the resulting arguments",
    summary:
      "The paper proves the Jantzen conjecture for standard modules of equal-parameter graded affine Hecke algebras with real central character in the dominant deformation direction. It shows that every Jantzen layer is semisimple and identifies its multiplicities with local intersection cohomology.",
    importance:
      "The result supplies a full geometric description of a fundamental filtration in affine-Hecke representation theory and transfers to affine Hecke algebras at real central character. The manuscript discloses AI-led proof exploration, but it is new and not yet independently checked.",
    source: "https://arxiv.org/abs/2609.03651",
    sourceLabel: "View preprint and AI-assistance disclosure",
    addedDate: "September 4, 2026",
    addedIsoDate: "2026-09-04",
  },
  {
    title: "No Ellipticity-Only Interior W¹,¹ Estimate in Dimension Three",
    field: "Elliptic partial differential equations & regularity theory",
    date: "August 13, 2026",
    isoDate: "2026-08-13",
    outcome: "Disproved",
    status: "All arguments checked and rewritten by the authors; independent review pending",
    score: 4,
    ai: "ChatGPT 5.6 Sol for the key construction strategies across a series of research chats",
    summary:
      "The authors construct smooth uniformly elliptic three-dimensional equations with uniformly bounded solutions and common boundary data whose gradient L¹ norms diverge. This rules out any interior W¹,p estimate depending only on ellipticity for every p at least one and yields a measurable-coefficient limit outside local bounded variation.",
    importance:
      "The counterexample resolves a question of Nadirashvili, Tkachev and Vlăduţ and sharply separates the three-dimensional theory from stronger two-dimensional regularity. The AI supplied the key strategy, but the natural-language proof still awaits outside scrutiny.",
    source: "https://arxiv.org/abs/2608.13380",
    sourceLabel: "View preprint and detailed AI-contribution statement",
    addedDate: "September 4, 2026",
    addedIsoDate: "2026-09-04",
  },
  {
    title: "Topological Invariance of Unibranch Motivic Superpolynomials",
    field: "Algebraic geometry, quantum algebra & knot invariants",
    date: "July 28, 2026",
    isoDate: "2026-07-28",
    outcome: "Proved",
    status: "Expanded author manuscript; independent verification pending",
    score: 3,
    ai: "ChatGPT as a stated collaborator in proving the topological-invariance result",
    summary:
      "Within a broader theory connecting motivic superpolynomials of plane-curve singularities to instanton-slice superpolynomials, the revised paper proves that the unibranch motivic superpolynomials are topological invariants. The manuscript also establishes a mixed-characteristic conjecture and new instanton-sum formulas.",
    importance:
      "Topological invariance is the foundation needed for these algebraic constructions to define genuine singularity and knot invariants. The author explicitly credits ChatGPT in the proof, but the 106-page revision contains several adjacent conjectural claims and has not yet received independent checking.",
    source: "https://arxiv.org/abs/2607.25666",
    sourceLabel: "View revised manuscript and AI-attribution",
    addedDate: "September 4, 2026",
    addedIsoDate: "2026-09-04",
  },
  {
    title: "Tight 4/3 Correlation-Gap Bound for Four Random Elements",
    field: "Probability, operations research & computer-assisted proof",
    date: "September 2, 2026",
    isoDate: "2026-09-02",
    outcome: "Proved",
    status: "Author-checked computational certificate; independent review pending",
    score: 3,
    ai: "GPT-5.6 and Fable 5 for the cone-certificate and Bernstein-representation strategy",
    summary:
      "The paper proves that 4/3 is the exact pairwise-independent correlation-gap bound for monotone submodular functions on four elements, resolving the only dimension left open after the five-element counterexample. The proof reduces 3,008 possible optimal vertices to 183 symmetry orbits and verifies 2,745 Bernstein coefficient systems.",
    importance:
      "Together with the earlier AI-found counterexample and the paper's separate asymptotic construction, this completes the dimension boundary: 4/3 is tight through n=4, fails from n=5 onward, and the worst-case gap approaches e/(e-1). The decisive n=4 strategy came from a human–AI workflow, but the new preprint still awaits outside scrutiny.",
    source: "https://arxiv.org/abs/2609.02659",
    sourceLabel: "View proof, AI-method declaration and certificate details",
    addedDate: "September 3, 2026",
    addedIsoDate: "2026-09-03",
  },
  {
    title: "Lipshitz–Sarkar Refinement Distinguishes a Knot From Its Mirror",
    field: "Geometric topology, knot theory & computer-assisted proof",
    date: "September 1, 2026",
    isoDate: "2026-09-01",
    outcome: "Demonstrated",
    status: "Exact reproduction certificate released; independent review pending",
    score: 3,
    ai: "ChatGPT 5.6 Sol Pro for construction, census search and computations",
    summary:
      "The paper answers Lipshitz and Sarkar's ICM 2018 Question 2 affirmatively. The prime knot 17nh_0009090 and its mirror have identical integral Khovanov homology in every bidegree, including torsion, yet a second Steenrod square has rank one for the knot and rank zero for its mirror, so their Khovanov stable homotopy types differ.",
    importance:
      "This gives the first claimed example showing that the homotopy-theoretic refinement detects mirror reflection when ordinary Khovanov homology cannot. The preprint records the exact census identity, assertion-enabled commands, file fingerprints and independent mirror computation, but the new result has not yet received outside specialist scrutiny.",
    source: "https://arxiv.org/abs/2609.00976",
    sourceLabel: "View preprint, proof certificate and reproduction commands",
    addedDate: "September 2, 2026",
    addedIsoDate: "2026-09-02",
  },
  {
    title: "Stable Forking Conjecture",
    field: "Model theory & mathematical logic",
    date: "August 31, 2026",
    isoDate: "2026-08-31",
    outcome: "Disproved",
    status: "Authors checked and expanded the counterexample proof in a 26-page revision; independent review pending",
    score: 5,
    ai: "ChatGPT 5.6 Sol for the decisive counterexample construction",
    summary:
      "The paper constructs a simple theory in which forking is not witnessed by any stable formula, disproving the stable forking conjecture posed by Hart, Kim and Pillay in 1996. The counterexample is the theory of an infinite-dimensional vector space over the division ring of fractions of the quantum graph algebra of the random graph.",
    importance:
      "Stable forking was one of the most prominent open problems about the boundary between stability and simplicity in model theory. The authors say GPT-5.6 Sol generated the construction after constrained prompting; they then wrote, checked and expanded the proof to 26 pages, but it has not yet been independently scrutinized.",
    source: "https://arxiv.org/abs/2609.00436",
    sourceLabel: "View preprint and detailed AI-contribution statement",
    addedDate: "September 2, 2026",
    addedIsoDate: "2026-09-02",
  },
  {
    title: "Conjecture 4.6 on Truncated Rings of Number-Theoretic Functions",
    field: "Commutative algebra, homological algebra & sieve theory",
    date: "August 30, 2026",
    isoDate: "2026-08-30",
    outcome: "Proved",
    status: "Author-checked preprint with independent computations; broader review pending",
    score: 2,
    ai: "Claude (Anthropic)",
    summary:
      "Claude and the author identified the minimal-generator counts C(n,v) with Legendre's sifting function. The identity proves the precise reduced Poincare-Betti-series shape conjectured in 2000, and also yields sharp asymptotics and corrections to the earlier paper.",
    importance:
      "This closes a 26-year specialist conjecture and connects a homological invariant directly to classical sieve theory. The author independently recomputed every numerical claim, but the natural-language proof has not yet received substantial external scrutiny.",
    source: "https://arxiv.org/abs/2608.29555",
    sourceLabel: "View preprint, disclosure and supporting files",
    addedDate: "September 1, 2026",
    addedIsoDate: "2026-09-01",
  },
  {
    title: "Primitive-Preserving Endomorphisms of Free Metabelian Groups",
    field: "Combinatorial group theory",
    date: "August 29, 2026",
    isoDate: "2026-08-29",
    outcome: "Proved",
    status: "Authors checked every argument; independent review pending",
    score: 2,
    ai: "Codex with ChatGPT 5.6 Sol",
    summary:
      "Kourovka Notebook Problem 14.85 asked whether an endomorphism of a finite-rank free metabelian group that preserves every primitive element must be an automorphism. The answer is yes; AI supplied the Fox-calculus and finite-field obstruction strategy.",
    importance:
      "The theorem resolves the single-element version left open after stronger variants were known. It is a specialist structural result and currently has only author verification.",
    source: "https://arxiv.org/abs/2608.29219",
    sourceLabel: "View problem statement, proof and AI workflow",
    addedDate: "September 1, 2026",
    addedIsoDate: "2026-09-01",
  },
  {
    title: "Equal Distributions in Free Metabelian Groups",
    field: "Combinatorial and profinite group theory",
    date: "August 29, 2026",
    isoDate: "2026-08-29",
    outcome: "Disproved",
    status: "Explicit author-checked counterexample; independent review pending",
    score: 2,
    ai: "Codex with ChatGPT 5.6 Sol",
    summary:
      "Kourovka Notebook Problem 19.94 asked whether two free-metabelian elements have identical value distributions on every finite metabelian group exactly when an automorphism relates them. AI selected the problem and constructed two explicit rank-two elements with the same distributions but different automorphism orbits.",
    importance:
      "The counterexample separates finite-quotient statistics from ordinary automorphism equivalence. Its formulas are explicit, but the supporting profinite argument has not yet been independently checked.",
    source: "https://arxiv.org/abs/2608.29219",
    sourceLabel: "View explicit elements and proof",
    addedDate: "September 1, 2026",
    addedIsoDate: "2026-09-01",
  },
  {
    title: "Derived Subgroups as Frattini Subgroups",
    field: "Finite p-groups & computational algebra",
    date: "August 29, 2026",
    isoDate: "2026-08-29",
    outcome: "Disproved",
    status: "Exact GAP witness checked by the authors; independent review pending",
    score: 2,
    ai: "Codex with ChatGPT 5.6 Sol",
    summary:
      "Kourovka Notebook Problem 16.11 asked whether every derived subgroup of a finite p-group can occur as the Frattini subgroup of another finite p-group. The answer is no: the derived subgroup of SmallGroup(256,511) is the known exceptional group 32/40, which cannot be any such Frattini subgroup.",
    importance:
      "The result closes a concrete realization question with a short catalogue-based obstruction. The GAP transcript is reproducible, though the literature identification and argument still await outside scrutiny.",
    source: "https://arxiv.org/abs/2608.29219",
    sourceLabel: "View witness, GAP transcript and proof",
    addedDate: "September 1, 2026",
    addedIsoDate: "2026-09-01",
  },
  {
    title: "Nilpotent Camina Groups of Unbounded Class",
    field: "Infinite group theory & Lie methods",
    date: "August 29, 2026",
    isoDate: "2026-08-29",
    outcome: "Disproved",
    status: "Authors checked the construction; independent review pending",
    score: 3,
    ai: "Codex with ChatGPT 5.6 Sol",
    summary:
      "Kourovka Notebook Problem 17.47 asked whether nilpotent Camina groups have bounded nilpotency class once finiteness is dropped. AI constructed, via differential fields and the BCH correspondence, a Camina group of every class c at least two, so no bound exists.",
    importance:
      "The construction sharply contrasts the finite theorem, where class is at most three, and settles the unrestricted question in every class. It remains a new author-checked proof.",
    source: "https://arxiv.org/abs/2608.29219",
    sourceLabel: "View construction and proof",
    addedDate: "September 1, 2026",
    addedIsoDate: "2026-09-01",
  },
  {
    title: "Minimal T-Systems for Groups With Negative Immersions",
    field: "Geometric and combinatorial group theory",
    date: "August 29, 2026",
    isoDate: "2026-08-29",
    outcome: "Disproved",
    status: "Explicit author-checked family; independent review pending",
    score: 3,
    ai: "Codex with ChatGPT 5.6 Sol",
    summary:
      "Question 2.8.14 in Louder and Wilton's problem list asked whether a one-relator complex with negative immersions has a unique minimal T-system. AI-driven searches led to three-generated, two-free one-relator groups with arbitrarily many distinct minimal generating-triple T-systems.",
    importance:
      "The family gives an arbitrarily large failure of uniqueness while retaining uniform negative immersions. The invariant and parametrized construction are explicit but not yet independently reviewed.",
    source: "https://arxiv.org/abs/2608.29219",
    sourceLabel: "View family and distinguishing invariant",
    addedDate: "September 1, 2026",
    addedIsoDate: "2026-09-01",
  },
  {
    title: "Word-Defined Group Laws on Free Nilpotent Groups",
    field: "Combinatorial group theory",
    date: "August 29, 2026",
    isoDate: "2026-08-29",
    outcome: "Proved",
    status: "Authors checked the proof; independent review pending",
    score: 2,
    ai: "Claude Opus 5",
    summary:
      "A 2015 open problem asked which reduced words define a group operation on every finitely generated free nilpotent group. Claude found a proof, later shortened using Hanna Neumann's theorem: only the ordinary and opposite products, ab and ba, work.",
    importance:
      "The result gives a complete classification for a narrowly focused universal word-law problem. The final proof is concise and classical in style, but external checking is still pending.",
    source: "https://arxiv.org/abs/2608.29219",
    sourceLabel: "View classification and proof",
    addedDate: "September 1, 2026",
    addedIsoDate: "2026-09-01",
  },
  {
    title: "Stable Representations of Torsion-Free Nilpotent Groups",
    field: "Representation theory & nilpotent groups",
    date: "August 29, 2026",
    isoDate: "2026-08-29",
    outcome: "Proved",
    status: "Authors checked the proof; independent review pending",
    score: 2,
    ai: "Codex with ChatGPT 5.6 Sol",
    summary:
      "Plotkin's 1977 Problem 4.3.5 asked whether a torsion-free nilpotent group of class n−1 has a faithful n-step-stable representation whose restriction to any abelian normal subgroup is two-step stable. AI developed an affirmative construction over the rationals using Malcev and PBW methods.",
    importance:
      "The theorem resolves a nearly 50-year-old specialist representation problem. Its age is notable, although the result currently depends on one author-checked manuscript.",
    source: "https://arxiv.org/abs/2608.29219",
    sourceLabel: "View construction and proof",
    addedDate: "September 1, 2026",
    addedIsoDate: "2026-09-01",
  },
  {
    title: "Cayley-Hamilton Analogue for Free Groups",
    field: "Combinatorial group theory",
    date: "August 29, 2026",
    isoDate: "2026-08-29",
    outcome: "Disproved",
    status: "Explicit author-checked rank-two counterexample; independent review pending",
    score: 2,
    ai: "Codex with ChatGPT 5.6 Sol",
    summary:
      "Kourovka Notebook Problem 17.32 asked whether n+1 successive automorphism iterates that generate a rank-n free group can always be shortened to the first n. ChatGPT found a rank-two counterexample: three iterates generate F2 while the first two map into a proper order-two subgroup of S3.",
    importance:
      "The small explicit witness decisively shows that the abelian Cayley-Hamilton phenomenon does not transfer to free groups. It is readily inspectable but not yet independently published or formalized.",
    source: "https://arxiv.org/abs/2608.29219",
    sourceLabel: "View explicit counterexample",
    addedDate: "September 1, 2026",
    addedIsoDate: "2026-09-01",
  },
  {
    title: "Full Group C*-Algebras Need Not Be Finite",
    field: "Operator algebras & geometric group theory",
    date: "August 28, 2026",
    isoDate: "2026-08-28",
    outcome: "Disproved",
    status: "Expert-commented author exposition; independent formal proof in progress",
    score: 3,
    ai: "ChatGPT 5.6 Sol",
    summary:
      "The open question asked whether every full group C*-algebra is finite. ChatGPT generated the key ideas showing that ascending HNN extensions of non-coHopfian property-(T) groups give counterexamples; the same framework produces explicit stably finite reduced group C*-algebras that are not MF.",
    importance:
      "This supplies concrete group-algebra counterexamples where earlier existence results were indirect. Several specialists commented on and strengthened the draft, but the announced Lean proof has not yet been released.",
    source: "https://arxiv.org/abs/2608.28772",
    sourceLabel: "View preprint, AI statement and expert acknowledgements",
    addedDate: "September 1, 2026",
    addedIsoDate: "2026-09-01",
  },
  {
    title: "Cao–Păun Rational-Quotient Numerical-Dimension Question",
    field: "Complex algebraic geometry & Kähler geometry",
    date: "August 27, 2026",
    isoDate: "2026-08-27",
    outcome: "Proved",
    status: "Single-author AI-assisted preprint; independent specialist review pending",
    score: 3,
    ai: "GPT-5.6 Plus Sol for proof exploration, consistency checks and technical development",
    summary:
      "For the rational quotient q: X ⇢ Q of a compact Kähler manifold, the paper proves that a pseudo-effective line bundle L embedded in a tensor power of the cotangent bundle satisfies ν(L, X) ≤ ν(K_Q, Q), answering Cao and Păun's Question 5.6. GPT helped develop many ideas and technical details in the key section on fibrations with rationally connected fibres.",
    importance:
      "The inequality extends a recent birational-geometric result beyond the case where the canonical bundle of X is pseudo-effective, and the accompanying descent theorem is claimed new even for projective manifolds. The AI contribution was material but author-supervised, and the new preprint has not yet received independent specialist scrutiny.",
    source: "https://arxiv.org/abs/2608.26916",
    sourceLabel: "View preprint and AI-contribution statement",
    addedDate: "August 29, 2026",
    addedIsoDate: "2026-08-29",
  },
  {
    title: "Every-Genus Hyperbolic Surfaces With Systole Constant 1",
    field: "Geometric topology & hyperbolic geometry",
    date: "August 27, 2026",
    isoDate: "2026-08-27",
    outcome: "Proved",
    status: "Author-checked single-author preprint; independent specialist review pending",
    score: 4,
    ai: "GPT-5.6 Sol under author direction",
    summary:
      "Starting from the author's constant-twist pants-decomposition approach, GPT-5.6 Sol developed the first complete proof that every sufficiently large genus g admits a closed hyperbolic surface with systole at least log g − 12 log log g.",
    importance:
      "This raises the best explicit every-genus asymptotic lower-bound constant from 2/9 to 1, matching what was previously known only along a subsequence of genera. The asymptotic maximum remains open, and the proof currently rests on one new preprint.",
    source: "https://arxiv.org/abs/2608.26660",
    sourceLabel: "View preprint and AI-use declaration",
    addedDate: "August 28, 2026",
    addedIsoDate: "2026-08-28",
  },
  {
    title: "Not Every Heyting Algebra Is a Topos Truth-Value Lattice",
    field: "Categorical logic & intuitionistic logic",
    date: "August 27, 2026",
    isoDate: "2026-08-27",
    outcome: "Disproved",
    status: "Two-author preprint; independent specialist review pending",
    score: 3,
    ai: "ChatGPT 5.6 Sol in mathematical-result development; exact contribution split not disclosed",
    summary:
      "The paper answers a long-standing categorical-logic question negatively by proving that the free Heyting algebra on two generators cannot occur as the lattice of subterminal objects of an elementary topos. The authors attribute the mathematical results, but not the writing, to work done with ChatGPT 5.6 Sol.",
    importance:
      "The result identifies concrete higher-order logical structure that is invisible at the level of an abstract Heyting algebra. Because the authors do not describe the AI-human division more precisely and no outside verification is yet available, the claim remains under review.",
    source: "https://arxiv.org/abs/2608.26874",
    sourceLabel: "View preprint and contribution statement",
    addedDate: "August 28, 2026",
    addedIsoDate: "2026-08-28",
  },
  {
    title: "Fröberg’s Conjecture for Quintics and Septics in Four Variables",
    field: "Commutative algebra & exact computation",
    date: "August 25, 2026",
    isoDate: "2026-08-25",
    outcome: "Proved",
    status: "Two-author preprint with exact verification programs and certificates; independent review pending",
    score: 3,
    ai: "GPT-5.6 Sol, Claude Fable 5 and Grok 4.6 in a generative-AI research workflow",
    summary:
      "The authors prove Fröberg's predicted Hilbert series for every number of equal-degree generators in four variables when the degree is 5 or 7. The AI workflow formulated ideas, conjectures and proof strategies, derived and checked intermediate steps, and constructed examples and exact certificates.",
    importance:
      "These are two complete new fixed-degree slices of a major open commutative-algebra conjecture, not a proof of the unrestricted conjecture. Public standard-library programs reconstruct every finite rank calculation, but the surrounding reduction still awaits independent specialist scrutiny.",
    source: "https://arxiv.org/abs/2608.24797",
    sourceLabel: "View preprint, disclosure and ancillary certificates",
    addedDate: "August 28, 2026",
    addedIsoDate: "2026-08-28",
  },
  {
    title: "Ancheta–Massey Linear Lossy-Compression Problem",
    field: "Information theory, coding theory & probability",
    date: "August 24, 2026",
    isoDate: "2026-08-24",
    outcome: "Proved",
    status: "Single-author preprint; independent specialist review pending",
    score: 3,
    ai: "GPT-5.6 Sol in an interactive, author-guided process",
    summary:
      "The new argument determines the entropy loss when a Bernoulli product measure is conditioned on an affine subspace, extending Ancheta's symmetric-source result to every bias p < 1/2 and answering a question posed by Massey in 1978.",
    importance:
      "The theorem closes a long-standing specialist question connecting source coding, entropy and finite-field geometry. The proof is public and author-checked, but currently appears only in one new preprint.",
    source: "https://arxiv.org/abs/2608.22837",
    sourceLabel: "View preprint",
    addedDate: "August 26, 2026",
    addedIsoDate: "2026-08-26",
  },
  {
    title: "cscK Yau–Tian–Donaldson Conjecture",
    field: "Algebraic & differential geometry",
    date: "August 19, 2026",
    isoDate: "2026-08-19",
    outcome: "Disproved",
    status: "79-page single-author preprint; independent specialist review pending",
    score: 5,
    ai: "GPT-5.6 Sol, Fable 5 and Danus",
    summary:
      "The manuscript constructs a smooth polarized projective fivefold that is K-polystable but admits no constant-scalar-curvature Kähler metric, providing a claimed counterexample to the broad cscK form of the Yau–Tian–Donaldson conjecture.",
    importance:
      "The conjecture is a central proposed bridge between algebraic stability and canonical metrics. The claim concerns the broad cscK formulation and does not overturn established special cases such as the Fano Kähler–Einstein theorem; its length and novelty make outside checking essential.",
    source: "https://arxiv.org/abs/2608.19301",
    sourceLabel: "View preprint and AI-usage statement",
    addedDate: "August 26, 2026",
    addedIsoDate: "2026-08-26",
  },
  {
    title: "Banach’s Isometric Conjecture — Remaining Real and Complex Cases",
    field: "Functional analysis, convex geometry & topology",
    date: "August 18, 2026",
    isoDate: "2026-08-18",
    outcome: "Proved",
    status: "Two new author-checked preprints; independent specialist review pending",
    score: 5,
    ai: "GPT-5.5 Pro, GPT-5.6 Pro and GPT-5.6 Sol under author direction",
    summary:
      "One paper proves the remaining odd-dimensional real case of Banach's 1932 isometric subspace conjecture. A second adapts its mechanism to settle the complex-field conjecture and a quaternionic counterpart, together completing the classical real and complex problem if the arguments withstand review.",
    importance:
      "This would close a 94-year-old foundational problem about when every fixed-dimensional subspace of a normed space must be Euclidean. The two papers are linked rather than independent confirmations, so the result remains under review.",
    source: "https://arxiv.org/abs/2608.13536",
    sourceLabel: "View real-case preprint",
    secondarySource: "https://arxiv.org/abs/2608.18257",
    secondarySourceLabel: "View complex and quaternionic extension",
    addedDate: "August 26, 2026",
    addedIsoDate: "2026-08-26",
  },
  {
    title: "Davies–Jenssen–Perkins–Roberts Independent-Set Conjecture",
    field: "Extremal graph theory & probabilistic combinatorics",
    date: "August 17, 2026",
    isoDate: "2026-08-17",
    outcome: "Disproved",
    status: "FAR artifact checked by the author team; independent scrutiny pending",
    score: 3,
    ai: "Find, Attempt, and Recommend (FAR) pipeline",
    summary:
      "FAR found the graph family C₅ □ K_{m,m}. Its independence-number-to-average-independent-set-size ratio tends to 24/13, below the conjectured limit 2, also refuting the related K_r-free variant.",
    importance:
      "The explicit family overturns a natural asymptotic conjecture in an active area. The construction is public and author-checked, but broader specialist review is still recent.",
    source: "https://arxiv.org/abs/2608.16977",
    sourceLabel: "View paper and reviewed counterexample",
    addedDate: "August 23, 2026",
    addedIsoDate: "2026-08-23",
  },
  {
    title: "Erdős–Straus Binomial-Divisibility Question",
    field: "Number theory & combinatorics",
    date: "August 17, 2026",
    isoDate: "2026-08-17",
    outcome: "Proved",
    status: "FAR artifact checked by the author team; independent scrutiny pending",
    score: 2,
    ai: "Find, Attempt, and Recommend (FAR) pipeline",
    summary:
      "For every fixed n ≥ 2, the FAR-generated argument proves that almost every integer m admits some 1 ≤ k ≤ m−n for which C(n+k,n) divides C(m+k,k): the set of such m has natural density 1.",
    importance:
      "This gives a complete density-one answer to a concrete Erdős–Straus question. It is a meaningful specialist result, though narrower in scope than the major conjectures tracked here.",
    source: "https://arxiv.org/abs/2608.16977",
    sourceLabel: "View paper and reviewed proof",
    addedDate: "August 23, 2026",
    addedIsoDate: "2026-08-23",
  },
  {
    title: "Binary Symmetric-Group Character Complexity",
    field: "Algebraic & computational complexity",
    date: "August 17, 2026",
    isoDate: "2026-08-17",
    outcome: "Proved",
    status: "FAR artifact checked by the author team; independent scrutiny pending",
    score: 3,
    ai: "Find, Attempt, and Recommend (FAR) pipeline",
    summary:
      "The FAR-generated proof establishes that computing binary-encoded irreducible symmetric-group character values is GapP-complete under polynomial-time many-one reductions, even when the partition has at most two parts.",
    importance:
      "The result settles a conjecture of Ikenmeyer, Pak and Panova and sharpens the complexity classification under a strong restriction. It remains a new author-reviewed preprint.",
    source: "https://arxiv.org/abs/2608.16977",
    sourceLabel: "View paper and reviewed proof",
    addedDate: "August 23, 2026",
    addedIsoDate: "2026-08-23",
  },
  {
    title: "Lund–Saraf–Wolf Finite-Field Line-Union Conjectures",
    field: "Finite geometry & incidence combinatorics",
    date: "August 17, 2026",
    isoDate: "2026-08-17",
    outcome: "Disproved",
    status: "FAR artifact checked by the author team; independent scrutiny pending",
    score: 3,
    ai: "Find, Attempt, and Recommend (FAR) pipeline",
    summary:
      "FAR constructed roughly half of the tangent lines to a paraboloid in F_q³. No plane contains too many selected lines, yet their union occupies only about half the points, refuting two proposed line-union bounds.",
    importance:
      "The construction rejects two finite-field incidence conjectures with a simple asymptotic obstruction. It does not resolve the stronger Nikodym conjecture, which remains open.",
    source: "https://arxiv.org/abs/2608.16977",
    sourceLabel: "View paper and reviewed counterexample",
    addedDate: "August 23, 2026",
    addedIsoDate: "2026-08-23",
  },
  {
    title: "Sharp Minimax Bounds for Bivariate LiNGAM",
    field: "Causal inference & statistical learning",
    date: "August 16, 2026",
    isoDate: "2026-08-16",
    outcome: "Proved",
    status: "Single-author preprint; independent review pending",
    score: 3,
    ai: "GPT-5.6 Sol (Codex Ultra)",
    summary:
      "GPT-5.6 Sol generated a sharp local minimax law for the samples needed to determine causal direction in bivariate LiNGAM, jointly quantifying weak effects, near-Gaussian noise and scale uncertainty.",
    importance:
      "The result turns qualitative identifiability into an exact sample-complexity characterization for a foundational causal model. The author checked and revised the proof, but it currently rests on one new preprint.",
    source: "https://arxiv.org/abs/2608.15840",
    sourceLabel: "View preprint",
    addedDate: "August 20, 2026",
    addedIsoDate: "2026-08-20",
  },
  {
    title: "Three-Block ADMM Convergence Counterexample",
    field: "Optimization algorithms & numerical analysis",
    date: "August 14, 2026",
    isoDate: "2026-08-14",
    outcome: "Disproved",
    status: "Exact rational certificates in a two-author preprint; independent review pending",
    score: 3,
    ai: "GPT-5.6 Sol in Codex · Kimi K3 in Kimi Code",
    summary:
      "GPT-5.6 Sol constructed a rational instance where direct three-block ADMM has a bounded nonconvergent orbit of period 66; exact checks verify the orbit. Kimi K3 independently found a different period-23 certificate.",
    importance:
      "The counterexamples close an unresolved convergence case for a landmark optimization method and provide exact, directly checkable objects. Their broader significance still awaits specialist scrutiny.",
    source: "https://arxiv.org/abs/2608.14396",
    sourceLabel: "View preprint and exact certificates",
    addedDate: "August 21, 2026",
    addedIsoDate: "2026-08-21",
  },
  {
    title: "Dense-Case Theorem for Seymour’s Second Neighborhood Conjecture",
    field: "Extremal graph theory & directed graphs",
    date: "August 12, 2026",
    isoDate: "2026-08-12",
    outcome: "Proved",
    status: "Author-verified single-author preprint; independent review pending",
    score: 3,
    ai: "OpenAI GPT-5 family · Anthropic Claude",
    summary:
      "GPT-5 models discovered a fixed-target capacity argument and its double-counting proof, establishing Seymour’s conjecture for every oriented graph with n ≤ 2δ+2. Claude models adversarially audited an intermediate draft.",
    importance:
      "This is meaningful partial progress on a prominent graph-theory conjecture and improves the known minimum possible order of a counterexample. The proof is short and author-checked, but external expert scrutiny is still pending.",
    source: "https://arxiv.org/abs/2608.11530",
    sourceLabel: "View preprint",
  },
  {
    title: "Lower Bound for Stepsize-Only Gradient Descent Acceleration",
    field: "Convex optimization & complexity",
    date: "August 11, 2026",
    isoDate: "2026-08-11",
    outcome: "Proved",
    status: "Two-author preprint; independent review pending",
    score: 3,
    ai: "GPT-5.6 Sol Pro",
    summary:
      "GPT-5.6 Sol Pro developed an Ω(T^-1.9319) last-iterate lower bound for gradient descent with predetermined nonnegative stepsizes, showing that stepsize schedules alone cannot attain the optimal O(T^-2) accelerated rate.",
    importance:
      "This sharply narrows the limits of acceleration without momentum and provides rigorous evidence against a tempting route to optimal convergence. The authors guided and checked the proof, but external review is pending.",
    source: "https://arxiv.org/abs/2608.10418",
    sourceLabel: "View preprint",
    addedDate: "August 20, 2026",
    addedIsoDate: "2026-08-20",
  },
  {
    title: "Tight Lower Bound for Stochastic Optimization With Bounded Noise",
    field: "Optimization theory & machine learning",
    date: "August 10, 2026",
    isoDate: "2026-08-10",
    outcome: "Proved",
    status: "Single-author preprint; independent review pending",
    score: 3,
    ai: "GPT-5.6 Sol (Codex Ultra)",
    summary:
      "GPT-5.6 Sol generated a sharp minimax lower bound for smooth nonconvex stochastic optimization when every gradient-oracle error is uniformly bounded, closing an open direction identified in 2023 for the one-query-per-sample model.",
    importance:
      "The theorem determines the optimal query-complexity scale under a stronger and practically relevant noise assumption. The author checked and revised the proof, but the result currently rests on one new preprint.",
    source: "https://arxiv.org/abs/2608.09004",
    sourceLabel: "View preprint",
    addedDate: "August 15, 2026",
    addedIsoDate: "2026-08-15",
  },
  {
    title: "Row Pathwidth of Complete Binary Trees",
    field: "Structural graph theory",
    date: "August 10, 2026",
    isoDate: "2026-08-10",
    outcome: "Proved",
    status: "Two-author preprint; independent review pending",
    score: 2,
    ai: "GPT-5.6 Sol Pro",
    summary:
      "The paper proves that the row pathwidth of a complete binary tree of height h is of order h, resolving a 2022 problem by improving the previous lower bound from order h/log h to the optimal order.",
    importance:
      "This closes a specialist problem in graph product-structure theory with a short AI-found proof. The authors provide a complete manuscript, but no independent check or formal certificate is yet public.",
    source: "https://arxiv.org/abs/2608.09495",
    sourceLabel: "View preprint",
    addedDate: "August 15, 2026",
    addedIsoDate: "2026-08-15",
  },
  {
    title: "Amenability Is Independent of the Base Field",
    field: "Rings, algebras & functional analysis",
    date: "August 8, 2026",
    isoDate: "2026-08-08",
    outcome: "Proved",
    status: "Single-author preprint; independent review pending",
    score: 2,
    ai: "ChatGPT 5.6 Sol",
    summary:
      "The paper proves that amenability of an associative algebra or module does not depend on its ground field, answering a question raised by Yves Cornulier. A significant part of the argument came from ChatGPT 5.6 Sol.",
    importance:
      "The result settles a precise specialist question and clarifies an invariant used in algebra and analysis. It is currently supported only by the author's new preprint.",
    source: "https://arxiv.org/abs/2608.08161",
    sourceLabel: "View preprint",
    addedDate: "August 15, 2026",
    addedIsoDate: "2026-08-15",
  },
  {
    title: "Anstee–Sali Conjecture",
    field: "Extremal set theory & forbidden configurations",
    date: "August 7, 2026",
    isoDate: "2026-08-07",
    outcome: "Disproved",
    status: "Author-verified single-author preprint; independent review pending",
    score: 4,
    ai: "GPT-5.6 Sol",
    summary:
      "GPT-5.6 Sol found a six-vertex forbidden configuration for which the conjecture predicts cubic growth, while a random-alteration construction gives growth of order at least m^(10/3), disproving the proposed universal exponent formula.",
    importance:
      "The Anstee–Sali conjecture is a central structural prediction in forbidden-configuration theory. The manuscript provides an explicit certificate and a short probabilistic argument, but currently has only the author's verification.",
    source: "https://arxiv.org/abs/2608.07646",
    sourceLabel: "View preprint",
  },
  {
    title: "Facial Distance Patterns in Planar Graphs",
    field: "Planar graph algorithms & metric compression",
    date: "August 7, 2026",
    isoDate: "2026-08-07",
    outcome: "Proved",
    status: "Three-author preprint; independent review pending",
    score: 3,
    ai: "GPT-5.6 Sol",
    summary:
      "GPT-5.6 Sol found a proof that the number of facial distance patterns in an unweighted planar graph is O(k²), matching the known lower bound and settling a 2022 conjecture. The bound also improves several planar-graph algorithms.",
    importance:
      "The sharp bound closes a concrete conjecture and yields immediate consequences for metric compression, distance oracles and diameter algorithms. The proof is public and author-checked, but broader scrutiny is pending.",
    source: "https://arxiv.org/abs/2608.07187",
    sourceLabel: "View preprint",
    addedDate: "August 15, 2026",
    addedIsoDate: "2026-08-15",
  },
  {
    title: "Pessimal Elections for Approximately Dominating Sets",
    field: "Social choice & combinatorics",
    date: "August 7, 2026",
    isoDate: "2026-08-07",
    outcome: "Proved",
    status: "Three-author preprint; independent review pending",
    score: 2,
    ai: "GPT-5.6 Sol Ultra",
    summary:
      "An AI-found construction proves that committees of order 1/ε² are sometimes necessary to prevent a losing candidate from beating every selected winner by a 1/2+ε majority, matching the known upper bound up to constants.",
    importance:
      "The construction determines the correct asymptotic size of approximately dominating committees in elections. It is a focused theoretical result whose new preprint still awaits independent review.",
    source: "https://arxiv.org/abs/2608.06872",
    sourceLabel: "View preprint",
    addedDate: "August 15, 2026",
    addedIsoDate: "2026-08-15",
  },
  {
    title: "Graphical Lie Algebra Conjecture",
    field: "Lie theory & graph methods",
    date: "August 6, 2026",
    isoDate: "2026-08-06",
    outcome: "Disproved",
    status: "Public counterexample claim; no manuscript or independent review yet",
    score: 1,
    ai: "GPT-5.6 Sol",
    summary:
      "A public report says GPT-5.6 Sol found a counterexample to a newly proposed graphical Lie algebra conjecture, roughly 36 hours after the conjecture was formulated.",
    importance:
      "The claim illustrates how quickly AI can test fresh specialist conjectures, but the conjecture is very new and neither its full statement nor the counterexample has yet been released in a citable manuscript.",
    source: "https://x.com/bryancsk/status/2085225261520306679",
    sourceLabel: "View public claim",
  },
  {
    title: "Absolutely Maximally Entangled States: Five New Parameter Cases",
    field: "Quantum information & coding theory",
    date: "August 6, 2026",
    isoDate: "2026-08-06",
    outcome: "Proved",
    status: "Exact author certification; independent review pending",
    score: 4,
    ai: "Claude Fable 5 · ChatGPT 5.6 Sol",
    summary:
      "AI-assisted searches produced explicit AME(12,5), AME(18,11), AME(18,13), AME(17,11) and AME(17,13) states through new Hermitian self-dual MDS codes. AME(12,5) was an explicitly open parameter case.",
    importance:
      "The constructions close several gaps in the AME existence table and connect directly to quantum error-correcting codes. The authors report exact finite-field and complete minor checks, but the new preprint has not yet received independent scrutiny.",
    source: "https://arxiv.org/abs/2608.05781",
    sourceLabel: "View preprint",
  },
  {
    title: "Fair and Efficient Balanced Allocations",
    field: "Algorithmic game theory & fair division",
    date: "August 6, 2026",
    isoDate: "2026-08-06",
    outcome: "Proved",
    status: "Author-verified preprint; independent review pending",
    score: 4,
    ai: "GPT-5.6 Sol · Claude Fable 5",
    summary:
      "For arbitrary additive valuations, the paper proves the existence of balanced allocations that are envy-free up to one good and fractionally Pareto optimal, removing restrictions from the previous 2026 result.",
    importance:
      "This establishes a general compatibility theorem between balance, fairness and efficiency for indivisible goods. All proofs were obtained with GPT-5.6 Sol and checked by three authors, but external review is still pending.",
    source: "https://arxiv.org/abs/2608.06325",
    sourceLabel: "View preprint",
  },
  {
    title: "Ji–Li–Wang Chip-Firing Conjecture",
    field: "Combinatorics & dynamical systems",
    date: "August 4, 2026",
    isoDate: "2026-08-04",
    outcome: "Proved",
    status: "New author preprint; independent review pending",
    score: 3,
    ai: "GPT-5.6 Sol",
    summary:
      "The paper proves that every parallel chip-firing game with 2|E|−|V|<|σ|<2|E| has period two, establishing the conjectured middle rung of the devil's staircase for all graphs.",
    importance:
      "It unifies earlier results for several major graph families, but remains a short new preprint without independent or formal verification.",
    source: "https://arxiv.org/abs/2608.04153",
    sourceLabel: "View preprint",
  },
  {
    title: "Large-Width Lattice Polytope Question",
    field: "Discrete geometry & combinatorics",
    date: "August 4, 2026",
    isoDate: "2026-08-04",
    outcome: "Proved",
    status: "Single-author preprint; independent review pending",
    score: 3,
    ai: "ChatGPT 5.6 Sol",
    summary:
      "The paper proves that, in fixed dimension, sufficiently large lattice width forces the Ehrhart h*-polynomial to be real-rooted and hence strictly log-concave and unimodal, answering a question of Averkov, Hofscheier and Nill.",
    importance:
      "This rules out arbitrarily wide counterexample families and gives a clean structural theorem, though it is currently only a five-page author preprint.",
    source: "https://arxiv.org/abs/2608.03635",
    sourceLabel: "View preprint",
  },
  {
    title: "Finite Generation for klt Generalized Pairs",
    field: "Algebraic geometry",
    date: "August 4, 2026",
    isoDate: "2026-08-04",
    outcome: "Disproved",
    status: "Human-verified AI-generated preprint; independent review pending",
    score: 4,
    ai: "GPT-5.6 Sol Ultra · Fable 5 · Danus",
    summary:
      "A projective klt generalized pair is constructed whose generalized log canonical ring is not finitely generated, giving a negative answer to the proposed finite-generation extension.",
    importance:
      "Finite generation is central to the minimal model program, and an explicit counterexample sharply marks the boundary of the theory. The authors report human verification, but external scrutiny is still limited.",
    source: "https://arxiv.org/abs/2608.03258",
    sourceLabel: "View preprint",
  },
  {
    title: "Perfectly Complete Many-Round Key Agreement in the QROM",
    field: "Quantum cryptography",
    date: "August 4, 2026",
    isoDate: "2026-08-04",
    outcome: "Disproved",
    status: "Author-verified preprint; independent review pending",
    score: 4,
    ai: "GPT-5.6 Sol Ultra",
    summary:
      "A one-shot AI proof rules out black-box perfectly complete quantum key agreement from quantum-secure one-way functions in the Boolean-output random-oracle model, with an attack bound independent of the number of rounds.",
    importance:
      "The theorem removes both a two-round restriction and reliance on an earlier unproved compatibility conjecture, but applies to perfect completeness and has not yet received independent review.",
    source: "https://arxiv.org/abs/2608.03824",
    sourceLabel: "View preprint",
  },
  {
    title: "Staton's Havel–Hakimi Residue Conjecture",
    field: "Graph theory & analytic number theory",
    date: "August 3, 2026",
    isoDate: "2026-08-03",
    outcome: "Proved",
    status: "Single-author preprint; independent review pending",
    score: 3,
    ai: "Theo-Conjecture advisor-supervised AI loop",
    summary:
      "The paper proves Staton's asymptotic formula for the Havel–Hakimi residue of common-divisor graphs and determines the next asymptotic term.",
    importance:
      "It resolves a genuine Graffiti/Erdős-era conjecture linking degree-sequence algorithms with prime-number asymptotics, but currently rests on one new preprint.",
    source: "https://arxiv.org/abs/2608.04040",
    sourceLabel: "View preprint",
  },
  {
    title: "Two Product-Structure Conjectures in Extremal Graph Theory",
    field: "Extremal graph theory",
    date: "August 3, 2026",
    isoDate: "2026-08-03",
    outcome: "Disproved",
    status: "Single-author preprint; independent review pending",
    score: 3,
    ai: "GPT-5.6 Sol",
    summary:
      "GPT-5.6 Sol found a finite forbidden family with a superlinear surplus over the Turán bound and extremal graphs without a nontrivial join decomposition, giving one counterexample to two product-structure conjectures.",
    importance:
      "The construction overturns two specialist conjectures about the structure and size of extremal graphs. The ten-page proof is public, but no independent verification or certificate has been released.",
    source: "https://arxiv.org/abs/2608.02115",
    sourceLabel: "View preprint",
  },
  {
    title: "Two-Terminal Network Reliability",
    field: "Randomized algorithms & network reliability",
    date: "August 3, 2026",
    isoDate: "2026-08-03",
    outcome: "Proved",
    status: "Three-author preprint; independent review pending",
    score: 4,
    ai: "GPT-5.6 Sol Ultra",
    summary:
      "The paper gives a fully polynomial-time randomized approximation scheme for two-terminal reliability on general directed and undirected graphs, answering a question explicitly open since at least 1994. GPT-5.6 Sol Ultra discovered the algorithm's key idea.",
    importance:
      "Two-terminal reliability is one of the foundational #P-complete network problems. A general FPRAS closes a long-standing approximation-complexity gap, but the 31-page proof has not yet received independent scrutiny.",
    source: "https://arxiv.org/abs/2608.02523",
    sourceLabel: "View preprint",
  },
  {
    title: "Equality Case of Ehrhart’s Volume Conjecture",
    field: "Convex geometry & lattice polytopes",
    date: "August 2, 2026",
    isoDate: "2026-08-02",
    outcome: "Proved",
    status: "Human-verified single-author preprint; independent review pending",
    score: 4,
    ai: "GPT-5.6 Sol · Claude Fable 5 · Danus",
    summary:
      "The paper characterizes every extremal body in the sharp Ehrhart volume bound as a unimodular image of the standard extremal simplex, resolving the equality case. Generative AI produced the main result with essential human strategic input.",
    importance:
      "The theorem completes the extremal characterization accompanying Astra's recent inequality proof. The author reports human verification and a revision without mathematical changes, but broader scrutiny is still limited.",
    source: "https://arxiv.org/abs/2608.01040",
    sourceLabel: "View revised preprint",
  },
  {
    title: "Kourovka Notebook Problem 21.142",
    field: "Finite group theory",
    date: "July 30, 2026",
    isoDate: "2026-07-30",
    outcome: "Disproved",
    status: "Internal verification only; blocking proof debts remain",
    score: 3,
    ai: "Albilich · GPT-5.6 Sol · CAS tools",
    summary:
      "Albilich produced a negative answer to whether every finite group embeds in a finite group invariably generated by elements of two fixed prime orders. Its advisor-enabled run assembled the only root-concluding proof route.",
    importance:
      "This is a notable long-horizon agent claim on a specialist open problem, but the public audit still records unresolved proof obligations and no independent or formal verification.",
    source: "https://arxiv.org/abs/2607.27705",
    sourceLabel: "View preprint",
  },
  {
    title: "Kourovka Notebook Problem 20.2",
    field: "Finite group theory",
    date: "July 30, 2026",
    isoDate: "2026-07-30",
    outcome: "Proved",
    status: "Internal proof ledger; one blocking enumeration remains",
    score: 2,
    ai: "Albilich · GPT-5.6 Sol · GAP",
    summary:
      "Albilich found the explicit witness PSL₂(7), answering whether a nonabelian simple group of Lie type can be totally 3-closed. Two separate runs reached the same witness through different proof routes.",
    importance:
      "The explicit witness is promising and was reproduced by two runs, but the public proof ledger still lists one blocking pair-coset enumeration; independent and formal verification are pending.",
    source: "https://arxiv.org/abs/2607.27705",
    sourceLabel: "View preprint",
  },
  {
    title: "The Lukic Conjecture",
    field: "Spectral theory & probability",
    date: "July 29, 2026",
    isoDate: "2026-07-29",
    outcome: "Disproved",
    status: "Single-author preprint; independent review pending",
    score: 3,
    ai: "GPT-5.6",
    summary:
      "GPT-5.6 found a two-frequency sequence that satisfies Lukic’s proposed localization conditions while its corresponding weighted entropy is minus infinity, giving a counterexample.",
    importance:
      "The result corrects a proposed characterization in the theory of orthogonal polynomials on the unit circle, but remains a new specialist preprint without independent verification.",
    source: "https://arxiv.org/abs/2607.26419",
  },
  {
    title: "Separable Jacobian Conjecture in Characteristic 2",
    field: "Algebraic geometry",
    date: "July 23, 2026",
    isoDate: "2026-07-23",
    outcome: "Disproved",
    status: "Author-verified new preprint",
    score: 3,
    ai: "ChatGPT 5.6 Sol",
    summary:
      "A new explicit polynomial endomorphism is claimed to disprove the separable formulation in characteristic 2. The named author reports checking the AI-assisted proof.",
    importance:
      "A technically meaningful extension of the rapidly developing Jacobian story, but it addresses a positive-characteristic refinement rather than the original conjecture.",
    source: "https://arxiv.org/abs/2607.20968",
  },
  {
    title: "The Dinitz–Garg–Goemans Cost Conjecture",
    field: "Combinatorial optimization",
    date: "July 22, 2026",
    isoDate: "2026-07-22",
    outcome: "Disproved",
    status: "Public counterexample; no paper yet",
    score: 3,
    ai: "GPT-5.6 Pro",
    summary:
      "GPT-5.6 Pro produced a small network in which a fractional flow costs 58 while every admissible unsplittable flow costs at least 60, contradicting the proposed cost-preserving rounding bound.",
    importance:
      "The claim targets a natural question left open after a 1999 theorem and is directly checkable. The construction and transcript are public, but a formal paper or broader expert analysis is still missing.",
    source: "https://x.com/dmitryrybin1/status/2079904005652893709",
    sourceLabel: "View claim and transcript",
  },
  {
    title: "19 Claimed Erdős Problem Resolutions",
    field: "Community research",
    date: "July 15, 2026",
    isoDate: "2026-07-15",
    outcome: "Mixed claims",
    status: "Independent verification varies",
    score: 3,
    ai: "GPT-5.2–5.6",
    summary:
      "A researcher reports 19 solution claims, including new July claims for Erdős problems #421, #793 and #415. Every claim received adversarial AI checks, but not all have been formally or independently verified.",
    importance:
      "The individual problems vary in depth. Collectively, the claims show how quickly AI-assisted mathematical exploration is expanding beyond a handful of flagship results.",
    source: "https://x.com/prz_chojecki/status/2077297392181780621",
    sourceLabel: "View claim list",
  },
  {
    title: "Online Beck–Fiala Down to Logarithmic Sparsity",
    field: "Discrepancy theory",
    date: "July 13, 2026",
    isoDate: "2026-07-13",
    outcome: "Proved",
    status: "Human-checked new preprint",
    score: 3,
    ai: "ChatGPT 5.6 Pro",
    summary:
      "A new online discrepancy bound was developed through several rounds of AI-guided proof generation, followed by manual checking and rewriting by the authors.",
    importance:
      "A substantial advance in an active theoretical computer science problem, although it does not settle the full classical Beck–Fiala conjecture.",
    source: "https://arxiv.org/abs/2607.14238",
  },
  {
    title: "Erdős–Szemerédi Sum–Product Conjecture over ℝ",
    field: "Additive combinatorics",
    date: "July 9, 2026",
    isoDate: "2026-07-09",
    outcome: "Disproved",
    status: "Reproducible new preprint",
    score: 4,
    ai: "GPT-5.5 Pro agent",
    summary:
      "A simple three-stage agent reportedly produced correct disproofs in seven of eight independent runs. Code, intermediate outputs and generated proofs were released.",
    importance:
      "A well-known conjectural extension of the sum–product phenomenon. The reproducibility is unusually strong, but wider expert review is still recent.",
    source: "https://arxiv.org/abs/2607.20525",
  },
  {
    title: "16 Recently Tracked AI Math Resolutions",
    field: "Community tracker",
    date: "July 24, 2026",
    isoDate: "2026-07-24",
    outcome: "Mixed claims",
    status: "Tracker; case-by-case review needed",
    score: 4,
    ai: "Multiple AI systems",
    summary:
      "A public tracker records 16 recent cases: nine counterexamples and seven proofs. Ten are reported to have formal proofs, but the strength and scope of verification differ between cases.",
    importance:
      "The aggregate is a strong signal of accelerating activity. It is not itself proof that all 16 original mathematical claims have been stated and verified correctly.",
    source: "https://x.com/jbrukh/status/2080457590899642505",
    sourceLabel: "View X tracker",
  },
  {
    title: "Steinerberger’s Antipodal-Pairs Conjecture",
    field: "Metric geometry & combinatorics",
    date: "April 28, 2026",
    isoDate: "2026-04-28",
    outcome: "Proved",
    status: "Two-author preprint and seminar presentation; independent review pending",
    score: 2,
    ai: "ChatGPT 5.4",
    summary:
      "In close collaboration with the authors, ChatGPT 5.4 helped complete a proof that many nearly antipodal pairs in a planar point set force the optimal-order number of nearby pairs, confirming Steinerberger’s recent conjecture.",
    importance:
      "The theorem gives a sharp answer to a recent specialist problem and a more general two-parameter result. It has been publicly presented, but no independent proof check or formal certificate is available.",
    source: "https://arxiv.org/abs/2608.02605",
    sourceLabel: "View preprint",
  },

{
    title: "Competing AI Claims for Valiant's VP ≠ VNP Conjecture",
    field: "Algebraic complexity & theoretical computer science",
    date: "November 24, 2026",
    isoDate: "2026-11-24",
    outcome: "Mixed claims",
    status: "Anthropic and OpenAI posted separate AI-generated manuscripts and Lean formalizations. Both claim VP ≠ VNP, but neither has received a human mathematical audit. Anthropic's CI checks include Comparator and nanoda; OpenAI's exact separation is formalized, while its stronger quantitative border-circuit bound is not part of the Lean scope. Statement-to-paper correspondence remains a central open review issue.",
    score: 5,
    ai: "Anthropic attributes discovery, paper and Lean code to an internal Claude research model. OpenAI's manuscript was produced by an internal model and says the result was obtained November 6, 2026. Both claims are AI-led.",
    summary: "Both submissions claim Valiant's algebraic-complexity conjecture VP ≠ VNP, not Boolean P ≠ NP. Anthropic claims superpolynomial exact and border-circuit lower bounds for Hamiltonian-cycle and permanent polynomials (with the stated characteristic restriction for the permanent). OpenAI claims an exp(Ω((log n)^(5/4)) border-circuit bound for an explicit VNP family; its later Lean hierarchy formalization proves exact VP–VNP separation, but the stronger quantitative border bound remains unformalized.",
    importance: "5/5: if the claims withstand specialist review, they would resolve a major 47-year conjecture in algebraic complexity. The score reflects potential impact, not confidence in the claims.",
    source: "https://github.com/anthropics/formal-math/blob/main/vp-vnp/README.md",
    sourceLabel: "Inspect Anthropic's paper, Lean scope and verification disclosure",
    secondarySource: "https://github.com/openai/math/blob/main/preprints/VP-and-VNP-are-different-November-23-2026/README.md",
    secondarySourceLabel: "Read OpenAI's competing manuscript",
    tertiarySource: "https://github.com/openai/math/blob/main/lean/docs/379.md",
    tertiarySourceLabel: "Inspect OpenAI's later formal scope",
    addedDate: "November 25, 2026",
    addedIsoDate: "2026-11-25",
  }
];

const physicsEstablishedResults: Result[] = [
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
    key: "mathematics",
    label: "Mathematics",
    shortLabel: "Math",
    established: establishedResults,
    emerging: emergingResults,
  },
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

const cumulativeTrend = trendPeriods.map((period) => ({
  ...period,
  values: researchAreas.map((area) => ({
    key: area.key,
    label: area.label,
    value: [...area.established, ...area.emerging].filter((item) =>
      isPublishedBy(item.isoDate, period.key),
    ).length,
  })),
}));

const totalResults = researchAreas.reduce(
  (sum, area) => sum + area.established.length + area.emerging.length,
  0,
);
const totalEstablished = researchAreas.reduce(
  (sum, area) => sum + area.established.length,
  0,
);
const totalUnderReview = totalResults - totalEstablished;

const filters = ["All", "Proved", "Disproved"] as const;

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
}: {
  item: Result;
  emerging?: boolean;
  showCategory?: boolean;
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
      className={`result-card${emerging ? " emerging-card" : ""}${isNew ? " new-review-card" : ""}`}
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
  const width = 820;
  const height = 330;
  const margin = { top: 24, right: 24, bottom: 54, left: 56 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  const maxValue = Math.max(
    ...cumulativeTrend.flatMap((period) =>
      period.values.map((series) => series.value),
    ),
  );
  const niceSteps = [5, 10, 20, 25, 50, 100, 200, 250, 500];
  const targetStep = maxValue / 5;
  const tickStep =
    niceSteps.find((step) => step >= targetStep) ??
    Math.ceil(targetStep / 100) * 100;
  const yMax = Math.max(tickStep, Math.ceil(maxValue / tickStep) * tickStep);
  const ticks = Array.from(
    { length: Math.round(yMax / tickStep) + 1 },
    (_, index) => index * tickStep,
  );
  const x = (index: number) =>
    margin.left + (index / (cumulativeTrend.length - 1)) * plotWidth;
  const y = (value: number) =>
    margin.top + plotHeight - (value / yMax) * plotHeight;
  const labelStep = trendPeriods.length > 16 ? 3 : trendPeriods.length > 11 ? 2 : 1;
  const latestValues = cumulativeTrend.at(-1)?.values ?? [];

  return (
    <figure className="trend-card trend-card-primary" aria-labelledby="momentum-title">
      <div className="trend-card-head">
        <div>
          <p className="chart-label">Cumulative record</p>
          <h3 id="momentum-title">Published results over time</h3>
        </div>
        <div className="chart-legend" aria-label="Chart legend">
          {researchAreas.map((area) => (
            <span className={`legend-${area.key}`} key={area.key}>
              <i aria-hidden="true" />
              {area.shortLabel}
            </span>
          ))}
        </div>
      </div>

      <div className="chart-wrap">
        <svg
          className="momentum-chart"
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-labelledby="momentum-svg-title momentum-svg-desc"
        >
          <title id="momentum-svg-title">Cumulative published results by research area</title>
          <desc id="momentum-svg-desc">
            The chart counts tracked results by their original publication date.
            At the latest review, {latestValues.map((item) => `${item.label} has ${item.value}`).join(", ")} tracked results.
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

          {researchAreas.map((area) => {
            const points = cumulativeTrend.map((period, index) => ({
              x: x(index),
              y: y(period.values.find((value) => value.key === area.key)?.value ?? 0),
              period,
            }));

            return (
              <g className={`series-${area.key}`} key={area.key}>
                <polyline
                  className="chart-line"
                  points={points.map((point) => `${point.x},${point.y}`).join(" ")}
                />
                {points.map((point) => {
                  const value = point.period.values.find((entry) => entry.key === area.key)?.value ?? 0;
                  return (
                    <circle className="chart-point" cx={point.x} cy={point.y} key={point.period.key} r="4">
                      <title>{`${area.label}: ${value} ${value === 1 ? "result" : "results"} by ${point.period.label}`}</title>
                    </circle>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption>
        Based on each entry&apos;s original publication date—not the date it was added to this tracker.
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

function ResearchTrends() {
  return (
    <section className="trends-section" aria-labelledby="trends-heading">
      <div className="trends-heading">
        <div>
          <p className="section-kicker">Research momentum</p>
          <h2 id="trends-heading">The frontier, in motion.</h2>
          <p>
            A publication-date view of how the record is growing, paired with
            the current strength of evidence behind each research area.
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
    </section>
  );
}

type Area = "home" | "mathematics" | "physics" | "human-biology";

type ReviewLogEntry = {
  date: string;
  isoDate: string;
  summary: string;
};

const recentReviewLog: ReviewLogEntry[] = [
  {
    date: "December 2, 2026",
    isoDate: "2026-12-02",
    summary:
      "Added 9 results under review across Mathematics (7, including Anthropic’s Lean-formalized Module-LWE lattice papers and Dec 1 arXiv breakthroughs), Physics (DeepMind/Google Quantum AI Lean-verified quantum programs) and Human Biology (Nature peer-reviewed ORIDTP dual-target peptides). Confirmed OpenAI’s Nov 24 claims (ω = 9/4, Smale’s 9th, Hirsch) remain under review.",
  },
  {
    date: "November 26, 2026",
    isoDate: "2026-11-26",
    summary:
      "Added 3 Mathematics claims under review; updated Riemann Hypothesis & Dirichlet-GRH verification with MIT multi-checker replay of shortened proofs.",
  },
  {
    date: "November 25, 2026",
    isoDate: "2026-11-25",
    summary:
      "Added 4 Mathematics results, including a formalized Hamiltonian-path conjecture.",
  },
  {
    date: "November 24, 2026",
    isoDate: "2026-11-24",
    summary: "Daily review completed; no new entries added.",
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
      area.key === "biology" ? "human-biology" : area.key;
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
    establishedResults.some((item) => resultId(item.title) === id) ||
    emergingResults.some((item) => resultId(item.title) === id)
  ) {
    return "mathematics";
  }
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

export default function Home() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [area, setArea] = useState<Area>("home");
  const [showArchive, setShowArchive] = useState(false);

  useEffect(() => {
    const readHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (
        hash === "mathematics" ||
        hash === "physics" ||
        hash === "human-biology"
      ) {
        setArea(hash);
        return;
      }
      if (hash.startsWith("result-")) {
        const matchedArea = findAreaForResultId(hash);
        if (matchedArea) {
          setArea(matchedArea);
          if (matchedArea === "mathematics") {
            setFilter("All");
            setShowArchive(true);
          }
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

  const visibleEstablished = useMemo(
    () =>
      establishedResults
        .filter((item) => filter === "All" || item.outcome === filter)
        .sort((a, b) => b.isoDate.localeCompare(a.isoDate)),
    [filter],
  );

  const sortedEmerging = useMemo(
    () => [...emergingResults].sort((a, b) => b.isoDate.localeCompare(a.isoDate)),
    [],
  );

  const latestMathematics = useMemo(
    () =>
      [
        ...establishedResults.map((item) => ({ item, emerging: false })),
        ...emergingResults.map((item) => ({ item, emerging: true })),
      ]
        .sort((a, b) => b.item.isoDate.localeCompare(a.item.isoDate))
        .slice(0, 10),
    [],
  );

  const latestReviewMathematics = useMemo(
    () =>
      [...establishedResults, ...emergingResults]
        .filter((item) => item.addedIsoDate === latestReviewIsoDate)
        .sort((a, b) => b.isoDate.localeCompare(a.isoDate)),
    [],
  );

  const goToArea = (nextArea: Area) => {
    setArea(nextArea);
    setShowArchive(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openResult = (targetArea: Exclude<Area, "home">, title: string) => {
    const targetId = resultId(title);
    setArea(targetArea);
    if (targetArea === "mathematics") {
      setFilter("All");
      setShowArchive(true);
    }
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
          aria-label="AI Research Frontiers, home"
        >
          <span className="brand-mark">∴</span>
          <span>AI Research Frontiers</span>
        </a>
        <nav className="header-nav" aria-label="Site navigation">
          <a
            className={area === "mathematics" ? "active" : ""}
            href="#mathematics"
            onClick={() => goToArea("mathematics")}
          >
            Mathematics
          </a>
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
            <div className="eyebrow">
              <span className="live-dot" />
              Updated daily
            </div>
            <h1>When AI moves<br />the frontier of science.</h1>
            <p className="hero-copy">
              A source-based record of research advances made with decisive
              help from AI—separating established results from fast-moving
              claims still under review.
            </p>
            <div className="hero-meta">
              <span><strong>3</strong> research areas</span>
              <span>Last checked {latestReviewDate}</span>
            </div>
          </section>

          <RecentUpdatesSection onOpenResult={openResult} />

          <section className="area-section" aria-labelledby="areas-heading">
            <div className="section-head area-head">
              <div>
                <p className="section-kicker">Explore the evidence</p>
                <h2 id="areas-heading">Three frontiers, one standard.</h2>
                <p className="section-intro">
                  Each area records the AI system, its role, the strongest
                  available source and a clearly stated verification status.
                </p>
              </div>
            </div>
            <div className="area-grid">
              <a className="area-card mathematics-card" href="#mathematics" onClick={() => goToArea("mathematics")}>
                <span className="area-number">01</span>
                <div>
                  <h3>Mathematics</h3>
                  <p>Proofs, disproofs and exact constructions.</p>
                </div>
                <div className="area-counts">
                  <span><strong>{establishedResults.length}</strong> established</span>
                  <span><strong>{emergingResults.length}</strong> under review</span>
                </div>
                <span className="area-arrow" aria-hidden="true">↗</span>
              </a>
              <a className="area-card" href="#physics" onClick={() => goToArea("physics")}>
                <span className="area-number">02</span>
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
                <span className="area-number">03</span>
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

      {area === "mathematics" && (
        <>
          <section className="subject-hero mathematics-hero">
            <div>
              <p className="section-kicker">Research area 01</p>
              <h1>Mathematics</h1>
              <p>
                Open problems resolved with decisive AI help, separated by the
                strength of verification.
              </p>
            </div>
            <div className="subject-stats">
              <span><strong>{establishedResults.length}</strong> established</span>
              <span><strong>{emergingResults.length}</strong> under review</span>
              <span>Last checked {latestReviewDate}</span>
            </div>
          </section>

          {!showArchive ? (
            <section className="results-section latest-section" aria-labelledby="latest-heading">
              <div className="section-head">
                <div>
                  <p className="section-kicker">Latest 10 results</p>
                  <h2 id="latest-heading">The newest developments</h2>
                  <p className="section-intro">
                    Established and emerging results together, ordered by date.
                  </p>
                </div>
              </div>
              <LatestReviewPanel
                items={latestReviewMathematics}
                onSelect={() => {
                  setFilter("All");
                  setShowArchive(true);
                }}
              />
              <div className="result-list latest-list">
                {latestMathematics.map(({ item, emerging }) => (
                  <ResultCard
                    emerging={emerging}
                    item={item}
                    key={`${emerging ? "review" : "established"}-${item.title}`}
                    showCategory
                  />
                ))}
              </div>
              <div className="archive-action">
                <button type="button" onClick={() => setShowArchive(true)}>
                  View all {establishedResults.length + emergingResults.length} results
                  <span aria-hidden="true">↓</span>
                </button>
              </div>
            </section>
          ) : (
            <>
              <section
                className="results-section established-section"
                id="established"
                aria-labelledby="established-heading"
              >
                <div className="section-head">
                  <div>
                    <p className="section-kicker">Established results</p>
                    <h2 id="established-heading">Verified breakthroughs</h2>
                    <p className="section-intro">
                      Results backed by formal verification, detailed human
                      checking, or substantial independent expert scrutiny.
                    </p>
                  </div>
                  <div className="filters" aria-label="Filter established results">
                    {filters.map((item) => (
                      <button
                        className={filter === item ? "active" : ""}
                        key={item}
                        onClick={() => setFilter(item)}
                        type="button"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="result-list">
                  {visibleEstablished.map((item) => (
                    <ResultCard item={item} key={item.title} />
                  ))}
                </div>
              </section>

              <section className="emerging-section" id="emerging" aria-labelledby="emerging-heading">
                <div className="section-head emerging-head">
                  <div>
                    <p className="section-kicker">New &amp; under review</p>
                    <h2 id="emerging-heading">The fast-moving frontier</h2>
                    <p className="section-intro">
                      Recent preprints, public claims and community trackers that
                      have not yet cleared the established bar.
                    </p>
                  </div>
                  <div className="review-key"><span aria-hidden="true">!</span>Status may change</div>
                </div>
                <div className="verification-note">
                  <strong>Why the caution?</strong>
                  <p>
                    A formal proof certifies a precise statement. Experts must
                    still confirm that it matches the intended problem and that
                    the reported AI contribution is genuinely new.
                  </p>
                </div>
                <div className="result-list emerging-list">
                  {sortedEmerging.map((item) => (
                    <ResultCard emerging item={item} key={item.title} />
                  ))}
                </div>
                <div className="archive-action archive-action-review">
                  <button type="button" onClick={() => { setShowArchive(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                    Back to latest 10 <span aria-hidden="true">↑</span>
                  </button>
                </div>
              </section>
            </>
          )}
        </>
      )}

      {area === "physics" && (
        <SubjectResults
          area="Research area 02"
          title="Physics"
          intro="AI-assisted advances in theoretical, computational and experimental physics—only when AI is decisive to the result."
          established={physicsEstablishedResults}
          emerging={physicsEmergingResults}
        />
      )}

      {area === "human-biology" && (
        <SubjectResults
          area="Research area 03"
          title="Human Biology & Longevity"
          intro="Disease mechanisms, therapies, regeneration and healthy ageing—tracked with a deliberately high evidence bar."
          established={biologyEstablishedResults}
          emerging={biologyEmergingResults}
          caution="Biomedical claims remain under review until the relevant experimental or clinical evidence exists. AI predictions alone are not treated as established results."
        />
      )}

      <footer>
        <p>AI Research Frontiers</p>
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
}: {
  area: string;
  title: string;
  intro: string;
  established: Result[];
  emerging: Result[];
  caution?: string;
}) {
  const sortedEstablished = [...established].sort((a, b) =>
    b.isoDate.localeCompare(a.isoDate),
  );
  const sortedEmerging = [...emerging].sort((a, b) =>
    b.isoDate.localeCompare(a.isoDate),
  );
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
        <LatestReviewPanel items={latestReviewItems} />
      </section>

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
            <ResultCard item={item} key={item.title} />
          ))}
        </div>
      </section>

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
              <ResultCard emerging item={item} key={item.title} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
