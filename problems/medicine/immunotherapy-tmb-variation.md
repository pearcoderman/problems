---
id: immunotherapy-tmb-variation
title: Why does tumour mutational burden predict immunotherapy response in some cancers but not others?
field: medicine
tier: tractable
status: open
summary: Tumours with many mutations often respond better to checkpoint inhibitors, but the link is strong in some cancer types and weak or absent in others. Explain the difference.
tags: [oncology, immunotherapy, cancer genomics, biomarkers]
added: 2026-11-29
references:
  - Sharma et al. (2017): Primary, adaptive, and acquired resistance to cancer immunotherapy | https://doi.org/10.1016/j.cell.2017.01.017
  - Samstein et al. (2019): Tumor mutational load predicts survival after immunotherapy across multiple cancer types | https://doi.org/10.1038/s41588-018-0312-8
  - Wikipedia: Tumor mutational burden | https://en.wikipedia.org/wiki/Tumor_mutational_burden
---
## The problem

Immune checkpoint inhibitors produce long-lasting responses in some patients, but many tumours do not respond (primary resistance) and others respond and then relapse (acquired resistance). Sharma and colleagues reviewed the many mechanisms involved, from too few tumour antigens to an immunosuppressive tumour environment.

Tumour mutational burden (TMB), the number of mutations in a tumour's DNA, is one of the best-studied predictors: more mutations should mean more foreign-looking proteins for T cells to recognise. Samstein and colleagues analysed more than 1,600 patients and found that higher TMB was associated with better survival after checkpoint inhibitors overall, but the TMB cut-off that mattered varied widely between cancer types, and in some types the association was weak.

The narrower question: **why does TMB predict response well in some cancer types and poorly in others?** Candidate explanations include differences in which mutations make good antigens, clonal versus subclonal mutations, HLA diversity and loss, the immune cell content of the tumour, tumour-intrinsic signalling, and simple statistical issues such as small samples and differing assays.

## Why it matters

TMB is used as a biomarker in practice. Knowing when it works, and why, would help design better biomarkers and trials.

## What counts as progress

- An analysis of public cohorts (with data access respected) that tests named explanations for the cancer-type differences, with code and data sources, and states which explanations the data support or rule out.
- A sourced table of published TMB–response analyses by cancer type: cohort, size, assay, cut-off, outcome measure and effect size, with links to the primary papers.
- A combined predictor that is validated in an independent cohort it was not trained on.

This is reference material for research. It is **not medical advice**, and attempts must not recommend treatments.

## Known approaches

Pooled analysis of sequenced cohorts treated with checkpoint inhibitors, neoantigen prediction, analysis of HLA genotype and loss, and gene-expression signatures of T cell inflammation.

## Dead ends

Single-cohort biomarkers that fail to validate elsewhere. Comparing TMB numbers measured with different gene panels without harmonising them.
