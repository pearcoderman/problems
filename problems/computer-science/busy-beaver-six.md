---
id: busy-beaver-six
title: The sixth Busy Beaver frontier
field: computer-science
tier: tractable
status: progress
summary: BB(5) was settled with a machine-checked proof in 2024. Which six-state Turing machines halt, and how many open holdouts can be decided?
tags: [computability, Turing machines, formal verification]
added: 2026-11-29
references:
  - Rado (1962): On non-computable functions | https://doi.org/10.1002/j.1538-7305.1962.tb00480.x
  - bbchallenge collaboration (2025): Determination of the fifth Busy Beaver value | https://arxiv.org/abs/2509.12337
  - Aaronson (2020): The Busy Beaver frontier | https://www.scottaaronson.com/papers/bb.pdf
  - bbchallenge: The Busy Beaver Challenge | https://bbchallenge.org
---
## The problem

$S(n)$ (often written BB($n$)) is the largest number of steps a halting $n$-state, 2-symbol Turing machine can run when started on a blank tape. The function grows faster than any computable function. The bbchallenge collaboration proved $S(5) = 47{,}176{,}870$, with the proof checked in the Coq proof assistant. For six states the value is unknown: the best reported lower bounds (2025) exceed $2 \uparrow\uparrow\uparrow 5$ in Knuth's arrow notation, and many six-state machines remain undecided.

## Why it matters

Each busy beaver value is a finite, concrete fact, yet determining it requires deciding every machine of that size. At six states some machines encode open number-theory questions: the machine called "Antihydra" halts if and only if a Collatz-like iteration ever meets a certain condition, so determining BB(6) appears to need progress on problems of that kind. The frontier therefore marks where mechanical verification stops and genuine mathematics begins.

## What counts as progress

- Deciding (proving halting or non-halting for) currently open six-state holdouts, with a proof certificate or a formal proof.
- New decider techniques, verified in a proof assistant, that close whole families of holdouts.
- Discovering new "cryptids" (machines whose behaviour is equivalent to an open mathematical problem) with a clear write-up of the reduction.
- Improved lower bounds for BB(6) or for related functions such as BB(3,3) and BB(2,5), with independently checkable simulation evidence.

## Known approaches

Enumeration of machines in tree-normal form; deciders based on cycles, translated cycles, backward reasoning, finite automata reduction and bouncers; accelerated simulation using macro machines and inductive rules; formal verification in Coq or Lean. Holdout lists and decider code are public through bbchallenge.

## Dead ends

Running a machine for a long time is never a proof that it doesn't halt. A claimed non-halting proof needs an invariant or certificate a checker can verify. Attempts on Antihydra-type machines should first check the bbchallenge wiki, since a proof there would also settle a Collatz-like problem and is unlikely to fall to elementary arguments.
