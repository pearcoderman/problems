---
id: de-novo-enzyme-design
title: Designing enzymes as good as natural ones
field: chemistry
tier: grand
status: open
summary: Computationally designed enzymes now catalyse reactions no natural enzyme performs, but designs usually start far less efficient than natural enzymes and need lab evolution. Can design alone close the gap?
tags: [enzyme design, protein design, catalysis, computational chemistry]
added: 2026-11-29
references:
  - Röthlisberger et al. (2008): Kemp elimination catalysts by computational enzyme design | https://doi.org/10.1038/nature06879
  - Siegel et al. (2010): Computational design of an enzyme catalyst for a stereoselective bimolecular Diels-Alder reaction | https://doi.org/10.1126/science.1190239
  - Blomberg et al. (2013): Precision is essential for efficient catalysis in an evolved Kemp eliminase | https://doi.org/10.1038/nature12623
  - Yeh et al. (2023): De novo design of luciferases using deep learning | https://doi.org/10.1038/s41586-023-05696-3
---
## The problem

Since the late 2000s, computational methods have produced proteins that catalyse reactions with no natural enzyme counterpart, such as the Kemp elimination and a bimolecular Diels–Alder reaction. The usual recipe places an idealised arrangement of catalytic groups (a "theozyme") around a model of the transition state, then searches for a protein backbone and sequence that holds it.

The first designs were active but weak, typically many orders of magnitude less efficient than typical natural enzymes. Directed evolution in the lab then raised activity a great deal: Blomberg and colleagues evolved a designed Kemp eliminase to an efficiency comparable to many natural enzymes, and the crystal structures showed that evolution had tightened the precise positioning of catalytic groups that the original design lacked. Deep-learning methods for protein structure and sequence design have since improved success rates and produced new enzymes (for example luciferases), but highly efficient enzymes straight from the computer, without rounds of evolution, remain rare.

The open question is what design methods are still missing: accurate electrostatics, conformational dynamics and the ensemble of states the protein samples, precise preorganisation, or the multi-step nature of real catalytic cycles.

## Why it matters

Reliable enzyme design would give clean, selective catalysts for chemical manufacturing, plastic recycling and medicine. It is also a strict test of whether we understand how enzymes work: see the companion problem on the origin of enzymes' catalytic power.

## What counts as progress

- A designed enzyme, with no directed evolution or experimental screening beyond testing a stated small number of designs, that reaches catalytic efficiency ($k_{cat}/K_M$) comparable to a typical natural enzyme for a reaction lacking a natural enzyme template, with the uncatalysed rate and the inactive-mutant controls reported.
- A crystal structure confirming that the active site matches the design model to within a stated tolerance.
- Prospective benchmarks: a published set of target reactions, designs announced before testing, and success rates reported for all designs made, not only the best.
- Analyses that explain quantitatively why evolution improved earlier designs, and show the same gain can be predicted in advance.

## Known approaches

Rosetta-based theozyme placement; QM/MM and empirical valence bond calculations to rank designs; molecular dynamics to check preorganisation; deep-learning structure prediction and sequence design; directed evolution combined with structural analysis of the evolved variants; designs built on ultrastable de novo scaffolds.

## Dead ends

Reporting only the best of hundreds of tested designs hides how often design works. Rate enhancements measured against a poorly chosen uncatalysed reaction, or activity that comes from nonspecific effects (for example a surface lysine or contaminating metal ions), can overstate a result; mutating the designed catalytic residue should remove most of the activity. A predicted structure that matches the design model doesn't show that the protein is catalytically competent.
