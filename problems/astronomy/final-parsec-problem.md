---
id: final-parsec-problem
title: The final parsec problem
field: astronomy
tier: tractable
status: open
summary: After two galaxies merge, their central black holes sink to about a parsec apart, where the usual braking by stars may run out. What brings them close enough to merge by gravitational waves?
tags: [black holes, galaxy mergers, gravitational waves]
added: 2026-11-29
references:
  - Milosavljević and Merritt (2003): The Final Parsec Problem | https://arxiv.org/abs/astro-ph/0212270
  - Agazie et al. (2023): The NANOGrav 15-year Data Set: Evidence for a Gravitational-Wave Background | https://arxiv.org/abs/2306.16213
  - Wikipedia: Final parsec problem | https://en.wikipedia.org/wiki/Final_parsec_problem
---
## The problem

When galaxies merge, their supermassive black holes sink towards the centre by dynamical friction and form a binary. The binary then shrinks by flinging out stars that pass close to it. In a smooth, spherical galaxy the supply of such stars is used up when the pair is roughly a parsec apart, and gravitational waves only become efficient at separations about a hundred times smaller. In between, the binary could stall for longer than the age of the universe. Pulsar timing arrays now report evidence for a gravitational-wave background at nanohertz frequencies, which merging supermassive black hole binaries would produce, so some binaries probably do cross the gap. Which process does the work, and how long it takes, is not established.

## Why it matters

The answer sets the merger rate that pulsar timing arrays and the planned LISA mission will see, and how black holes grow along with their galaxies. A long stall would also mean many galaxies hold two or three central black holes.

## What counts as progress

- N-body simulations of binaries in realistic merger remnants (triaxial, rotating, with gas) that follow hardening down to the gravitational-wave regime and show the result does not depend on particle number.
- Fits to the shape of the pulsar timing background spectrum that separate gravitational-wave-driven binaries from binaries still interacting with stars or gas, with public code.
- Confirmed sub-parsec binaries, or a census that sets limits on how common they are, with the selection method stated.
- A prediction that differs between mechanisms and can be checked with existing data, such as the eccentricity distribution or the low-frequency turnover of the background.

## Known approaches

Refilling of the stellar supply in non-spherical or rotating galaxies; drag and torques from a gas disc around the binary; a third black hole brought by a later merger; searches for binaries through periodic light curves, shifted spectral lines and radio imaging.

## Dead ends

Simulations with too few particles refill the stellar supply artificially fast, so they can appear to solve the problem when they have not. A periodic light curve over a few cycles is weak evidence for a binary, because ordinary quasar variability often looks periodic over short spans.
