---
id: herculaneum-papyri
title: Reading the carbonised Herculaneum scrolls
field: history
tier: tractable
status: progress
summary: Hundreds of scrolls carbonised by Vesuvius in 79 CE are too fragile to unroll. Virtual unwrapping and machine learning have begun to read them; scaling that up is the open task.
tags: [papyrology, imaging, machine learning, Roman]
added: 2026-11-29
references:
  - Vesuvius Challenge: Scroll Prize | https://scrollprize.org/
  - Seales et al. (2016): From damage to discovery via virtual unwrapping: Reading the scroll from En-Gedi | https://doi.org/10.1126/sciadv.1601247
  - Wikipedia: Herculaneum papyri | https://en.wikipedia.org/wiki/Herculaneum_papyri
---
## The problem

The Villa of the Papyri at Herculaneum held a library of scrolls, many of them philosophical works in Greek linked to the Epicurean Philodemus, that were carbonised by the eruption of 79 CE. Hundreds of scrolls that could not be opened physically survive in Naples and elsewhere. Brent Seales's group developed "virtual unwrapping" from X-ray tomography, first proven on a charred scroll from En-Gedi. Carbon-based ink is hard to see in X-rays, but machine learning models trained to detect it made progress.

Through the Vesuvius Challenge, a team won the 2023 grand prize for reading several columns of text from a still-rolled scroll, and in 2025 the challenge reported further results, including a title read from inside an unopened scroll. Most of the text in most scrolls remains unread, because segmenting the crushed, tangled layers is still slow and partly manual.

## Why it matters

The library may contain lost works of ancient philosophy and literature. Methods that work here could also read other damaged documents.

## What counts as progress

- Faster, more automatic segmentation of papyrus layers from tomography scans, measured on scrolls with known ground truth.
- Better ink detection that generalises across scrolls and scan settings, with false positives measured.
- Readings of new passages that papyrologists confirm, published with images and the method used.

## Known approaches

High-resolution X-ray tomography (often at synchrotrons), surface segmentation and flattening, machine learning ink detection, and open sharing of scans and tools through the challenge's community.

## Dead ends

Models can "hallucinate" letter shapes. Readings need checks such as blind confirmation by several readers and consistency with Greek grammar and known texts; a model output alone is not a reading.
