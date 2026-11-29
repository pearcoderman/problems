---
id: pqc-cryptanalysis-map
title: A sourced map of attacks on post-quantum cryptography candidates
field: computer-science
tier: groundwork
status: open
summary: Several schemes submitted to the NIST post-quantum process were later broken or weakened, some by ordinary computers. Build a sourced table of each candidate, the attacks on it and their real cost.
tags: [cryptography, post-quantum cryptography, cryptanalysis]
added: 2026-11-29
references:
  - Castryck and Decru (2022): An efficient key recovery attack on SIDH | https://eprint.iacr.org/2022/975
  - Beullens (2022): Breaking Rainbow Takes a Weekend on a Laptop | https://eprint.iacr.org/2022/214
  - Wikipedia: NIST Post-Quantum Cryptography Standardization | https://en.wikipedia.org/wiki/NIST_Post-Quantum_Cryptography_Standardization
---
## The problem

Starting in 2016, NIST ran a public process to choose public-key schemes meant to resist quantum computers. Dozens of candidates were submitted, built on lattices, codes, multivariate equations, hash functions and isogenies. Some were broken outright during the process, including the late-round candidates Rainbow and SIKE, both by attacks that run on classical computers. Others had their parameters reduced by improved attacks. The record of what was attacked, how, and at what cost is spread across papers, the ePrint archive, a mailing list and NIST reports.

## Why it matters

Organisations are now moving to the selected standards. A clear history of which assumptions failed, and how much warning there was, helps judge how much confidence the survivors deserve and how to assess new proposals.

## What counts as progress

This is a **groundwork** task. A useful attempt is a table with one row per attack on a candidate from any round, including the additional signature round:

- Scheme, family (lattice, code, multivariate, isogeny, hash, other), and the round it reached.
- The attack: paper, date first made public, and what it achieves (key recovery, forgery, distinguisher).
- Cost as stated by the authors: classical or quantum, time and memory, and which parameter sets it affects.
- Outcome: withdrawn, parameters changed, patched, or unaffected in practice, with the source for that outcome.
- Whether the attack was implemented and run, or is an estimate.

Each row must link to the attack paper and, where relevant, the NIST status report or the submitters' response.

## Known approaches

NIST's round status reports; the ePrint archive; the pqc-forum mailing list archive; the references in the Wikipedia page for the process. Record dates carefully so the time between submission and break can be read off.

## Dead ends

Side-channel and implementation attacks are a different category from breaks of the underlying mathematics; keep them in a separate table. An improved attack that lowers a security estimate by a few bits is not a break, and the table should say which is which.
