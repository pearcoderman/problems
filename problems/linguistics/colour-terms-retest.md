---
id: colour-terms-retest
title: Re-test the universals of colour naming with open data
field: linguistics
tier: groundwork
status: open
summary: Berlin and Kay proposed in 1969 that languages gain basic colour terms in a fixed order. Re-run the main tests on the open World Color Survey data and newer datasets, with code.
tags: [semantics, colour terms, typology, reproducibility]
added: 2026-11-29
references:
  - Kay and Regier (2003): Resolving the question of color naming universals | https://doi.org/10.1073/pnas.1532837100
  - Gibson et al. (2017): Color naming across languages reflects color use | https://doi.org/10.1073/pnas.1619666114
  - Wikipedia: Linguistic relativity and the color naming debate | https://en.wikipedia.org/wiki/Linguistic_relativity_and_the_color_naming_debate
---
## The problem

Brent Berlin and Paul Kay argued in 1969 that languages draw their basic colour words from a limited set of categories, and that languages acquire them in a largely fixed order (black and white, then red, then green or yellow, and so on). Critics argued that the original study relied on few speakers and on the researchers' own colour chips, and that colour naming is shaped by culture and language. The World Color Survey later collected colour naming data from 110 unwritten languages, and Kay and Regier reported that the naming centres cluster more than chance would predict. Other studies relate colour naming to communication efficiency or to the colours of objects people talk about (Gibson et al.).

Whether the evolutionary order holds strictly, as a tendency, or not at all is still debated, and many analyses are not easy to reproduce.

## Why it matters

Colour is the classic test case for whether language reflects universal perception or varies freely by culture.

## What counts as progress

This is a **groundwork** task. The deliverable is an open, reproducible analysis:

- A cleaned version of the World Color Survey data (and any other open colour naming datasets) with a note on every cleaning step.
- Code that re-runs at least two published tests (for example, the clustering test of Kay and Regier and the implicational order of terms), reporting where results match or differ.
- A table, one row per language, of its basic colour terms as inferred by a stated rule, the stage it fits under the Berlin–Kay sequence (or "does not fit"), and the number of speakers sampled.
- A list of published analyses, with author, year and DOI, and whether each was reproduced.

## Known approaches

The World Color Survey archive, Munsell colour charts, information-theoretic models of colour categories, and phylogenetic tests of how colour systems change.

## Dead ends

Re-analyses that drop languages that don't fit without saying so, and rules for "basic terms" chosen after seeing the result.
