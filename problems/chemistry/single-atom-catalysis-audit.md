---
id: single-atom-catalysis-audit
title: An audit of single-atom catalysis claims
field: chemistry
tier: groundwork
status: open
summary: Thousands of papers report catalysts made of isolated metal atoms, but proving atoms stay isolated during reaction is hard. Audit claims against the evidence each paper provides.
tags: [catalysis, characterisation, reproducibility, nanomaterials]
added: 2026-11-29
references:
  - Qiao et al. (2011): Single-atom catalysis of CO oxidation using Pt1/FeOx | https://doi.org/10.1038/nchem.1095
  - Liu and Corma (2018): Metal catalysts for heterogeneous catalysis, from single atoms to nanoclusters and nanoparticles | https://doi.org/10.1021/acs.chemrev.7b00776
---
## The problem

Single-atom catalysts disperse metal atoms (often platinum, iron, cobalt or nickel) individually on a support, promising maximum use of expensive metals and well-defined active sites. Since the term was popularised around 2011 the field has grown very quickly.

Proving that a catalyst really consists of isolated atoms, and that those atoms (rather than a minority of clusters or nanoparticles) do the catalysis, is difficult. Electron microscopy samples tiny areas; X-ray absorption gives averages that can miss small clusters; and atoms can aggregate or redisperse under reaction conditions. Activity is sometimes reported per metal atom without showing which species is active.

## Why it matters

Mistaking clusters for single atoms leads to wrong mechanisms and design rules, and wasted effort reproducing claims.

## What counts as progress

This is a **groundwork** task. The deliverable is a table of a defined, reproducible sample of single-atom catalyst papers (for example, the most-cited 100 in a database search, with the query stated). One row per paper:

- Metal, support, reaction, and headline activity or selectivity claim.
- Evidence of isolation before reaction: aberration-corrected STEM (with statistics over many images or not), EXAFS fit showing absence of metal–metal paths (with fit quality), CO-adsorption IR, others.
- Evidence after or during reaction (operando or post-reaction characterisation), or none.
- Controls: comparison with nanoparticle and cluster samples, poisoning or titration experiments, metal loading.
- Later papers that confirmed, contested or reinterpreted the result, with citations.
- A graded verdict using a stated rubric.

A summary should report how often each type of evidence appears and what predicts later disputes.

## Known approaches

Aberration-corrected electron microscopy, X-ray absorption spectroscopy, infrared spectroscopy of probe molecules and DFT modelling are the standard tools; several reviews propose characterisation checklists.

## Dead ends

A single STEM image showing bright dots is not proof of isolation across a sample. EXAFS fits without metal–metal scattering can still miss a small cluster fraction that dominates activity.
