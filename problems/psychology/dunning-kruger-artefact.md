---
id: dunning-kruger-artefact
title: Is the Dunning–Kruger effect real or a statistical artefact?
field: psychology
tier: tractable
status: open
summary: Low performers overestimate themselves in the classic graphs, but critics show regression to the mean and the better-than-average effect can produce the same pattern from noise. How much is real?
tags: [Dunning-Kruger effect, metacognition, self-assessment, methods]
added: 2026-11-29
references:
  - Kruger and Dunning (1999): Unskilled and unaware of it: How difficulties in recognizing one's own incompetence lead to inflated self-assessments | https://doi.org/10.1037/0022-3514.77.6.1121
  - Gignac and Zajenkowski (2020): The Dunning-Kruger effect is (mostly) a statistical artefact: Valid approaches to testing the hypothesis with individual differences data | https://doi.org/10.1016/j.intell.2020.101449
  - Nuhfer et al. (2016): Random number simulations reveal how random noise affects the measurements and graphical portrayals of self-assessed competency | https://doi.org/10.5038/1936-4660.9.1.4
---
## The problem

In 1999 Kruger and Dunning reported that people who scored lowest on tests of logic, grammar and humour greatly overestimated their performance, while top scorers slightly underestimated theirs. Their explanation was that the skills needed to do a task well are the same ones needed to judge performance, so the least skilled lack insight.

Critics have shown that much of the classic pattern can arise without that mechanism. If self-estimates are noisy and imperfectly related to actual scores, splitting people by actual score produces regression to the mean; and if most people rate themselves above average, the low group will appear to overestimate most. Simulations with random data can reproduce graphs that look like the original. Defenders reply that some studies still find a real metacognitive deficit after these artefacts are addressed.

## Why it matters

The effect is one of psychology's most widely cited findings outside academia. Knowing whether low performers really have worse self-insight matters for education and for interpreting self-assessment in general.

## What counts as progress

- Re-analyses of existing datasets using methods that are robust to regression to the mean (for example, tests of whether the *accuracy* of self-assessment, not just its bias, depends on skill), with code shared.
- Pre-registered studies with reliable measures of both performance and self-assessment, reporting the size of any remaining effect.
- A clear statement of what the "real" effect would predict that the artefact account does not.

## Known approaches

Quartile plots; regression and nonlinearity tests on continuous data; measurement-error models; simulations; metacognitive sensitivity measures from signal detection theory.

## Dead ends

Quartile plots alone can't distinguish the two accounts. Popular versions of the effect (such as the "Mount Stupid" curve) are not from the original papers and shouldn't be used as evidence.
