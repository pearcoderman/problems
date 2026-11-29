---
id: hgt-in-animals-claims-table
title: An audit of claims of horizontal gene transfer into animals
field: biology
tier: groundwork
status: open
summary: Some claims of genes moving from bacteria into animal genomes held up; others turned out to be contamination. Build a table of the claims with the evidence that confirmed or refuted each.
tags: [horizontal gene transfer, genomics, contamination, evolution]
added: 2026-11-29
references:
  - Boothby et al. (2015): Evidence for extensive horizontal gene transfer from the draft genome of a tardigrade | https://doi.org/10.1073/pnas.1510461112
  - Koutsovoulos et al. (2016): No evidence for extensive horizontal gene transfer in the genome of the tardigrade Hypsibius dujardini | https://doi.org/10.1073/pnas.1600338113
  - Crisp et al. (2015): Expression of multiple horizontally acquired genes is a hallmark of both vertebrate and invertebrate genomes | https://doi.org/10.1186/s13059-015-0607-3
  - Salzberg (2017): Horizontal gene transfer is not a hallmark of the human genome | https://doi.org/10.1186/s13059-017-1214-2
---
## The problem

Horizontal gene transfer is common in bacteria. In animals, it is rarer, but well-supported cases exist, such as genes in bdelloid rotifers and some insects that acquired bacterial or fungal genes. Other claims have not survived scrutiny. A 2015 draft genome of a tardigrade suggested a large share of its genes came from foreign sources; a rival assembly found that most of these were bacterial contamination. Claims of horizontally acquired genes in the human genome have also been disputed. Because genome assemblies routinely include contaminating DNA, every claim needs specific checks.

## Why it matters

Misattributed genes distort our view of animal evolution and end up in databases, where they mislead later work.

## What counts as progress

This is a **groundwork** task. The deliverable is a table with one row per claimed transfer (or set of transfers) into an animal genome, with these columns:

- recipient species and claimed donor group;
- number of genes claimed, quoted from the source;
- evidence of integration: long reads spanning the junction with animal genes, linkage to host genes, consistent coverage, presence of introns or host-like codon usage;
- phylogenetic support and the methods used;
- independent confirmation or refutation, with links;
- current status (supported, refuted, disputed) with reasons.

A short summary should note which checks most often separate real transfers from contamination. Every claim and status must cite a primary source.

## Known approaches

Starting from the papers above and reviews of animal HGT; re-examining public raw reads where claims are disputed; using long-read assemblies where they now exist.

## Dead ends

Accepting a "foreign" gene on a contig without showing it is joined to animal DNA. Phylogenies built from small, unevenly sampled databases.
