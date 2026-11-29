---
id: lncrna-function-evidence-map
title: An evidence map of long non-coding RNA function
field: biology
tier: groundwork
status: open
summary: Human cells make tens of thousands of long non-coding RNAs, but how many have a function is disputed. Map the lncRNAs with claimed functions by the strength and type of evidence.
tags: [lncRNA, genomics, gene regulation, evidence map]
added: 2026-11-29
references:
  - Liu et al. (2017): CRISPRi-based genome-scale identification of functional long noncoding RNA loci in human cells | https://doi.org/10.1126/science.aah7111
  - Ponting and Haerty (2022): Genome-wide analysis of human long noncoding RNAs, a provocative review | https://doi.org/10.1146/annurev-genom-112921-123710
  - Mattick et al. (2023): Long non-coding RNAs, definitions, functions, challenges and recommendations | https://doi.org/10.1038/s41580-022-00566-8
---
## The problem

Long non-coding RNAs are transcripts longer than about 200 nucleotides that are not thought to code for proteins. Catalogues list tens of thousands of human lncRNA genes. A small number, such as XIST, have well-established roles. For most, evidence of function is weak or absent: many are expressed at low levels, poorly conserved, and could be transcriptional noise. Some researchers argue that most lncRNAs are functional; others argue that only a small fraction are. Part of the difficulty is that knocking out a lncRNA locus can disrupt DNA elements or transcription itself, so an effect may not be due to the RNA.

## Why it matters

lncRNAs are frequently proposed as disease genes and drug targets. Clarity about which ones genuinely act as RNAs would save effort and help interpret genetic studies.

## What counts as progress

This is a **groundwork** task. The deliverable is a table of human (and, separately, mouse) lncRNAs with published functional claims, one row per lncRNA, with these columns:

- name and genomic coordinates (with genome build);
- claimed function and the system it was shown in;
- evidence type: RNA-specific (knockdown with RNAi or antisense, rescue in trans), locus-level (deletion, CRISPRi, promoter disruption), conservation, or association only;
- whether the effect has been replicated independently, with links;
- whether alternative explanations (a hidden small protein, a DNA element, the act of transcription) were tested;
- primary sources for each entry.

A short summary should count entries by evidence strength. Every row needs a primary source.

## Known approaches

Starting from curated databases of functional lncRNAs, large CRISPR screens and the reviews above; checking each claim against the original paper.

## Dead ends

Counting differential expression or disease association as evidence of function. Treating a phenotype from deleting a locus as proof that the RNA itself acts.
