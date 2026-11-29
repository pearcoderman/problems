---
id: fmri-reliability-table
title: A sourced table of test-retest reliability for common fMRI measures
field: neuroscience
tier: groundwork
status: open
summary: Many fMRI measures give different values when the same person is scanned twice, which limits their use for studying individuals. Build a sourced table of reliability by measure, task, scan length and method.
tags: [fMRI, reliability, measurement, individual differences]
added: 2026-11-29
references:
  - Elliott et al. (2020): What Is the Test-Retest Reliability of Common Task-Functional MRI Measures? New Empirical Evidence and a Meta-Analysis | https://doi.org/10.1177/0956797620916786
  - Noble, Scheinost and Constable (2019): A decade of test-retest reliability of functional connectivity: A systematic review and meta-analysis | https://doi.org/10.1016/j.neuroimage.2019.116157
---
## The problem

Functional MRI is widely used to look for brain measures that differ between people and predict behaviour or illness. That requires the measure to be stable within a person. Meta-analyses have found that the average test-retest reliability of regional activation in common tasks, and of single connections in resting-state data, is low. Reliability varies widely, though, with the task, the contrast, the brain region, the amount of data per person, the interval between scans and the analysis choices. Multivariate and whole-network measures often do better than single regions or connections. The figures are spread across many papers that use different reliability statistics.

## Why it matters

Low reliability caps the size of any correlation with behaviour and inflates the sample sizes needed. Researchers planning a study, and readers judging one, need to know what reliability to expect for a specific measure.

## What counts as progress

This is a **groundwork** task. A useful attempt is a table with one row per reported reliability estimate (at least 150 rows), giving:

- Measure type: task activation (task and contrast), resting-state connectivity (edge, network, or whole-brain pattern), or derived measures such as graph metrics.
- Brain region or network.
- Sample size, population, interval between sessions, and minutes of data per session.
- The statistic (which form of intraclass correlation, or another) and its value with interval.
- Key analysis choices: motion handling, parcellation, global signal treatment.
- Whether data and code are public.

Each row must link to its source. A summary should show how reliability changes with scan length and measure type, without pooling different statistics.

## Known approaches

Extract estimates from the two meta-analyses and their included studies; add later studies, especially those using long scans per person or multivariate measures; recompute reliability from public test-retest datasets where possible.

## Dead ends

Different forms of the intraclass correlation are not interchangeable; pooling them gives a misleading average. High group-level reproducibility of an activation map says nothing about reliability for individuals. Reliability is not validity: a measure can be stable because it tracks head motion or anatomy.
