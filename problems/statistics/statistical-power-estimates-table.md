---
id: statistical-power-estimates-table
title: How much statistical power do studies have in each field?
field: statistics
tier: groundwork
status: open
summary: Surveys since 1962 have estimated the typical power of published studies in psychology, neuroscience, economics and elsewhere. Build one sourced table of these estimates and the methods behind them.
tags: [meta-science, statistical power, sample size, reproducibility]
added: 2026-11-29
references:
  - Cohen (1962): The statistical power of abnormal-social psychological research: A review | https://doi.org/10.1037/h0045186
  - Button et al. (2013): Power failure: why small sample size undermines the reliability of neuroscience | https://doi.org/10.1038/nrn3475
  - Ioannidis, Stanley and Doucouliagos (2017): The Power of Bias in Economics Research | https://doi.org/10.1111/ecoj.12461
  - Wikipedia: Power (statistics) | https://en.wikipedia.org/wiki/Power_(statistics)
---
## The problem

The power of a study is the probability that it detects an effect of a given size if the effect is real. Jacob Cohen's 1962 survey of a year of one psychology journal found that the studies had little chance of detecting small or medium effects. Surveys since then have repeated the exercise in many fields. Button and colleagues estimated low median power across neuroscience meta-analyses. Ioannidis, Stanley and Doucouliagos reported that most of the economics literatures they examined were underpowered.

These surveys do not measure the same thing. Some compute power to detect a conventional "small", "medium" or "large" effect. Others compute power to detect the effect estimated by a meta-analysis, which may itself be inflated by publication bias or corrected for it. Samples of studies differ, and so do the summaries (mean, median, share above 80%). Headline figures are therefore quoted side by side without being comparable, and there is no overall table of what has been found, where and how.

## Why it matters

Low power means missed effects, and it also means that the significant results which do get published are more likely to be exaggerated or false. Estimates of power feed directly into arguments about how far each field's literature can be trusted.

## What counts as progress

This is a **groundwork** task. The deliverable is a table with one row per published survey of power and these columns:

- Citation (author, year, title, DOI) and field or subfield.
- What was sampled: journals, years, number of studies or meta-analyses.
- The effect size against which power was computed (conventional benchmark, meta-analytic estimate, bias-corrected estimate), stated exactly.
- The reported summary of power (median, mean, share adequately powered), each with the table or figure it comes from.
- Whether the estimate was corrected for publication bias, and how.
- Known criticisms or reanalyses, with sources.

Add a short note on which rows can and cannot be compared, and on whether repeated surveys of the same field show any change over time.

## Known approaches

Start from the three surveys above and their citing papers; search for "statistical power" with "survey" or "review" and each field name; include the follow-ups to Cohen's survey within psychology.

## Dead ends

- Ranking fields by headline power when the surveys used different target effect sizes.
- Reporting "post hoc" power calculated from each study's own observed effect as though it were informative: it is a restatement of the p-value.
- Treating a median over meta-analyses as the power of a typical individual study without saying how the meta-analyses were chosen.
