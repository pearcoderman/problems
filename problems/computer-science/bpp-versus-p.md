---
id: bpp-versus-p
title: Does randomness help efficient computation? (BPP versus P)
field: computer-science
tier: grand
status: open
summary: Can every problem solved quickly by a randomised algorithm with small error also be solved quickly by a deterministic one?
tags: [complexity theory, derandomisation, pseudorandomness, circuit lower bounds]
added: 2026-11-29
references:
  - Impagliazzo, Wigderson (1997): P = BPP if E requires exponential circuits | https://doi.org/10.1145/258533.258590
  - Kabanets, Impagliazzo (2004): Derandomizing polynomial identity tests means proving circuit lower bounds | https://doi.org/10.1007/s00037-004-0182-6
  - Agrawal, Kayal, Saxena (2004): PRIMES is in P | https://doi.org/10.4007/annals.2004.160.781
  - Wikipedia: BPP (complexity) | https://en.wikipedia.org/wiki/BPP_(complexity)
---
## The problem

BPP is the class of decision problems that a polynomial-time algorithm with access to random coins can solve with error probability at most 1/3 on every input. P is the class solvable in polynomial time without randomness. Clearly P ⊆ BPP. Is BPP = P?

## Why it matters

Randomness is used all over algorithm design. A proof that BPP = P would mean every such use can be removed with only polynomial slowdown. The question is also tied to lower bounds: the "hardness versus randomness" results show that proving strong enough circuit lower bounds implies BPP = P, and Kabanets and Impagliazzo showed that derandomising even one specific problem (polynomial identity testing) would itself imply new circuit lower bounds.

## What counts as progress

- A deterministic polynomial-time algorithm for polynomial identity testing, even for restricted circuit classes not yet covered (for example, general constant-depth arithmetic formulas).
- New unconditional pseudorandom generators for weak models (read-once branching programs, small-depth circuits) with better seed length.
- Specific problems moved from BPP into P, in the spirit of AKS primality testing (2002).
- Tighter equivalences between derandomisation and lower bounds.

## Known approaches

Hardness-versus-randomness pseudorandom generators (Nisan–Wigderson, Impagliazzo–Wigderson); explicit generators for restricted models; algebraic methods for identity testing; recent work on "instance-wise" hardness and derandomisation from uniform assumptions.

## Dead ends

Since unconditional BPP = P would imply circuit lower bounds that look out of reach (Kabanets–Impagliazzo, and later results for related classes), a direct unconditional proof would need to clear the same barriers that block P versus NP. Claimed general derandomisations that ignore this connection should be treated with suspicion; an attempt should say which lower bound it implies.
