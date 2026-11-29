---
id: lonely-runner-conjecture
title: The lonely runner conjecture
field: mathematics
tier: grand
status: progress
summary: If k runners with distinct constant speeds start together on a circular track, will each runner at some moment be at distance at least 1/k from all the others? Proved only for small numbers of runners.
tags: [number theory, combinatorics, Diophantine approximation]
added: 2026-11-29
references:
  - Wikipedia: Lonely runner conjecture | https://en.wikipedia.org/wiki/Lonely_runner_conjecture
  - Tao (2018): Some remarks on the lonely runner conjecture | https://arxiv.org/abs/1701.02048
---
## The problem

Write $\|x\|$ for the distance from a real number $x$ to the nearest integer. The conjecture, in its usual number-theoretic form, says: for every $n \ge 1$ and all positive integers $v_1, \dots, v_n$, there is a real $t$ with

$$\|t v_i\| \ge \frac{1}{n+1} \quad \text{for all } i = 1, \dots, n.$$

In the runner picture, $n+1$ runners with distinct speeds start together on a track of length 1; subtracting one runner's speed from the others leaves $n$ speeds, and the statement says that runner is at some time "lonely", at distance at least $1/(n+1)$ from everyone else. The bound $1/(n+1)$ cannot be improved: the speeds $1, 2, \dots, n$ attain it exactly.

The conjecture originated with Wills (1967) in Diophantine approximation and independently with Cusick (1973) in view-obstruction problems; the runner name is due to Goddyn.

## Why it matters

It connects Diophantine approximation, view-obstruction problems in geometry, and colourings of distance graphs (flows in graphs and the chromatic number of circulant graphs). It is simple to state and has resisted a general approach for over fifty years.

## What counts as progress

- A proof for a number of runners beyond those already established, with any computer-assisted part made reproducible and independently checked.
- Improving the general lower bound. A simple averaging argument gives $\|t v_i\| \ge 1/(2n)$ for some $t$; Tao (2018) improved this by a term of order $\log n / (n^2 (\log\log n)^2)$.
- Proofs for broad special classes of speeds, for example sets with large gaps between speeds (lacunary sequences), where the conjecture is known in a stronger form.

## Known approaches

Reduction to bounded speeds (Tao showed it suffices to check speeds up to a bound depending on $n$); zonotopes and view-obstruction geometry; Fourier-analytic and probabilistic arguments; exhaustive case analysis and computer search for small $n$. The case of seven runners was proved by Barajas and Serra in 2008.

## Dead ends

- Checking many random speed sets by computer is not evidence of much value; extremal cases are rare and structured.
- Arguments that only handle speeds in general position miss the tight cases, such as $1, 2, \dots, n$.
