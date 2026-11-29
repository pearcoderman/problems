---
id: factoring-records-map
title: A sourced map of integer factoring records and resource estimates
field: computer-science
tier: groundwork
status: open
summary: Compile a verified table of classical factoring records and quantum resource estimates, so claims about how close RSA is to breaking can be checked.
tags: [cryptography, number theory, quantum computing, algorithms]
added: 2026-11-29
references:
  - Kleinjung et al. (2010): Factorization of a 768-bit RSA modulus | https://doi.org/10.1007/978-3-642-14623-7_18
  - Boudot et al. (2020): Comparing the difficulty of factorization and discrete logarithm, a 240-digit experiment | https://arxiv.org/abs/2006.06197
  - Shor (1997): Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer | https://doi.org/10.1137/S0097539795293172
  - Gidney (2025): How to factor 2048 bit RSA integers with less than a million noisy qubits | https://arxiv.org/abs/2505.15917
---
## The problem

No classical polynomial-time factoring algorithm is known; the best general method, the number field sieve, runs in heuristic time $L_n[1/3, (64/9)^{1/3}]$. Shor's algorithm factors in polynomial time on a fault-tolerant quantum computer. Public discussion of "when RSA breaks" mixes classical records, quantum demonstrations (some on tiny or specially chosen numbers, or using prior knowledge of the factors) and resource estimates made under different assumptions. A careful, sourced map is missing.

## Why it matters

Decisions about migrating to post-quantum cryptography depend on how fast both lines are moving. A clean record separates real progress from headline numbers that aren't comparable.

## What counts as progress

This is a **groundwork** task. Two tables, each row traceable to a primary source:

1. **Classical records** (general-purpose methods on numbers without special form): number name, bits and decimal digits, date completed, algorithm, reported compute (core-years and reference CPU as stated), team, primary source link. Cover at least RSA-129 through RSA-250, and separately note special-number (SNFS) records.
2. **Quantum** in two parts. (a) Demonstrations: number factored, year, hardware, number of qubits, whether the circuit was compiled using knowledge of the answer or was otherwise not a general Shor run, and source. (b) Resource estimates for RSA-2048: year, physical qubits, runtime, error-rate and architecture assumptions, source.

Add a short note per row on any caveat stated by the authors or in published critiques. Every number must link to the paper or official announcement; no figures from news articles alone.

## Known approaches

The RSA Factoring Challenge list, the CADO-NFS team's announcements, the Wikipedia page on integer factorization records as a starting point (then follow its sources), and published critiques of quantum factoring demonstrations.

## Dead ends

Mixing compiled or hybrid "quantum factoring" results with general Shor runs makes the table useless. So does quoting qubit counts without the error model assumed. Claims of classical polynomial-time factoring belong in a separate attempt with a proof, not in this table.
