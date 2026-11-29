---
id: llm-benchmark-contamination-audit
title: An audit of benchmark contamination in large language models
field: computer-science
tier: groundwork
status: open
summary: Test questions from public benchmarks leak into the training data of language models, inflating scores. Build a sourced table of benchmarks, models and the evidence of contamination.
tags: [machine learning, evaluation, language models, reproducibility]
added: 2026-11-29
references:
  - Sainz et al. (2023): NLP evaluation in trouble, on the need to measure LLM data contamination for each benchmark | https://arxiv.org/abs/2310.18018
  - Golchin and Surdeanu (2023): Time travel in LLMs, tracing data contamination in large language models | https://arxiv.org/abs/2308.08493
  - Zhang et al. (2024): A careful examination of large language model performance on grade school arithmetic | https://arxiv.org/abs/2405.00332
---
## The problem

Large language models are trained on huge web crawls that often include benchmark questions, answers and discussions of them. When a model has seen test items in training, its benchmark score measures memorisation as well as ability. Model developers report contamination checks inconsistently, training data is usually not public, and detection methods (n-gram overlap, membership inference, prompting the model to complete test items, comparing against fresh look-alike questions) each have known weaknesses.

Studies such as GSM1k, which wrote new grade-school maths problems matching GSM8K, found that some models scored noticeably lower on the fresh set, while others did not, suggesting contamination or overfitting varies widely.

## Why it matters

Benchmarks drive research priorities, purchasing and public claims about AI progress. Inflated scores mislead all of these.

## What counts as progress

This is a **groundwork** task. The deliverable is a table with one row per (benchmark, model or model family) pair for which evidence exists:

- Benchmark, release date, and whether its test set is public, partly hidden or regularly refreshed.
- Model, developer, training-data cutoff, and whether training data is documented.
- Contamination evidence: method used (overlap with known corpora, completion tests, performance drop on fresh paraphrased or newer items, developer disclosure), result, and citation.
- Size of score change on clean versus possibly contaminated subsets, where measured.
- A graded verdict (strong evidence, some evidence, checked and not found, unknown) using a stated rubric.

A summary should note which widely cited benchmarks have the strongest contamination evidence and which detection methods agree.

## Known approaches

Developer-reported n-gram overlap analyses; time-split evaluation on items created after the training cutoff; rewritten or perturbed test sets; guided completion prompts; private held-out benchmarks.

## Dead ends

Checking only exact string overlap misses paraphrased or translated copies. A model's failure to reproduce a test item verbatim on request does not prove it never saw it.
