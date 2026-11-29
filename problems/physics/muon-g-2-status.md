---
id: muon-g-2-status
title: The muon g−2 status table
field: physics
tier: groundwork
status: progress
summary: The final Fermilab muon g−2 result agrees with lattice-QCD theory, but data-driven predictions still disagree with each other. Build a sourced table of every input.
tags: [particle physics, precision measurement, lattice QCD]
added: 2026-11-29
references:
  - Muon g−2 Collaboration (2025): Measurement of the positive muon anomalous magnetic moment to 127 ppb | https://arxiv.org/abs/2506.03069
  - Aliberti et al. (2025): The anomalous magnetic moment of the muon in the Standard Model, an update | https://arxiv.org/abs/2505.21476
  - Borsanyi et al. (2021): Leading hadronic contribution to the muon magnetic moment from lattice QCD | https://arxiv.org/abs/2002.12347
  - CMD-3 Collaboration (2023): Measurement of the e+e− → π+π− cross section from threshold to 1.2 GeV | https://arxiv.org/abs/2302.08834
---
## The problem

The muon's anomalous magnetic moment $a_\mu = (g-2)/2$ is measured very precisely and predicted by the Standard Model. The 2020 Theory Initiative prediction, which took the leading hadronic vacuum polarisation (HVP) contribution from $e^+e^- \to$ hadrons data, disagreed with experiment by about 4 to 5 standard deviations. Then lattice QCD calculations (BMW, 2021, and later groups) found a larger HVP that brings theory close to experiment, and the CMD-3 experiment measured a two-pion cross section that disagrees with earlier experiments. The 2025 Theory Initiative update based its HVP on lattice results and found agreement with the final Fermilab measurement (127 parts per billion). The disagreement among $e^+e^-$ datasets remains unexplained.

## Why it matters

The anomaly was one of the strongest hints of new physics. Whether it has gone away depends on understanding why data-driven and lattice HVP determinations differed, and why $e^+e^-$ experiments disagree with each other. The same inputs matter for other precision tests.

## What counts as progress

This is a **groundwork** task. A table where each row is one determination, with columns:

- Quantity (experimental $a_\mu$, total SM prediction, HVP leading order, the "window" quantities, two-pion cross section in a stated energy range).
- Collaboration or authors, year, method (experiment, lattice, data-driven with named datasets, tau-based).
- Value and uncertainty exactly as published, with units and the table or equation number.
- Primary link.

Then a short text summary of which determinations agree or disagree, quoting stated significances only from the sources. Every number traceable to a paper.

## Known approaches

The Theory Initiative white papers (2020 and 2025) list most inputs. Lattice groups (BMW, RBC/UKQCD, Mainz, Fermilab/HPQCD/MILC, ETMC) publish window results. Data-driven inputs come from KLOE, BaBar, BESIII, CMD-3, SND and others.

## Dead ends

Quoting "the anomaly" without saying which theory prediction is meant is the most common error. Don't average lattice and data-driven HVP values; list them separately.
