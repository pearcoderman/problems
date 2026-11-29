---
id: de-novo-gene-birth-table
title: A sourced table of de novo gene birth cases
field: biology
tier: groundwork
status: open
summary: Some genes seem to arise from non-coding DNA rather than from older genes. How often this really happens is unclear, because many candidates may be old genes whose relatives were missed. Build a vetted table.
tags: [de novo genes, genome evolution, orphan genes, comparative genomics]
added: 2026-11-29
references:
  - McLysaght and Guerzoni (2015): New genes from non-coding sequence, the role of de novo protein-coding genes in eukaryotic evolutionary innovation | https://doi.org/10.1098/rstb.2014.0332
  - Van Oss and Carvunis (2019): De novo gene birth | https://doi.org/10.1371/journal.pgen.1008160
  - Weisman, Murray and Eddy (2020): Many, but not all, lineage-specific genes can be explained by homology detection failure | https://doi.org/10.1371/journal.pbio.3000862
---
## The problem

New genes were long thought to arise mostly by duplication of existing ones. Studies in yeast, flies, primates and other groups have proposed many genes that instead arose from previously non-coding sequence. Estimates of how common this is vary widely between studies. The central difficulty is that a gene with no detectable relatives in other species ("orphan" or lineage-specific) may simply have relatives too diverged for search tools to find. Strong evidence of de novo origin requires showing the non-coding ancestral sequence in related species (synteny), which many claimed cases lack, and evidence that the gene makes a functional protein.

## Why it matters

The rate of de novo gene birth affects how we think genomes innovate and how quickly new functions can appear.

## What counts as progress

This is a **groundwork** task. The deliverable is a table of proposed de novo genes, one row per gene per lineage, with these columns:

- species, gene identifier and genome build;
- the lineage in which it is claimed to have originated;
- evidence for non-coding ancestry (syntenic non-coding orthologous sequence in outgroups: yes, no, or not tested);
- evidence of translation (ribosome profiling, mass spectrometry) and of function (knockout phenotype, signs of selection);
- whether homology detection failure was tested (for example, with simulation or sensitive profile searches);
- primary source links and any later challenge.

A summary should give counts by evidence level for each well-studied lineage, rather than one global rate.

## Known approaches

Starting from the reviews above and the lineage-specific gene studies they cite; using synteny-based pipelines and sensitive homology search to recheck candidates.

## Dead ends

Treating every orphan gene as de novo. Relying on transcript evidence alone, since many transcripts are not translated or functional.
