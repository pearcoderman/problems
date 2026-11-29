---
id: phoneme-inventory-and-population
title: Do languages with more speakers have more sounds?
field: linguistics
tier: tractable
status: open
summary: Some studies find that larger speech communities have larger phoneme inventories, and that inventories shrink with distance from Africa; others find neither. Retest both on PHOIBLE and Glottolog.
tags: [phonology, typology, phoible, demography, quantitative linguistics]
added: 2026-11-29
references:
  - Hay and Bauer (2007): Phoneme inventory size and population size | https://doi.org/10.1353/lan.2007.0071
  - Atkinson (2011): Phonemic Diversity Supports a Serial Founder Effect Model of Language Expansion from Africa | https://doi.org/10.1126/science.1199295
  - Moran, McCloy and Wright (2012): Revisiting population size vs. phoneme inventory size | https://doi.org/10.1353/lan.2012.0087
---
## The problem

Hay and Bauer reported in 2007 that languages spoken by more people tend to have more phonemes. Atkinson built on this in 2011: using data from the World Atlas of Language Structures, he reported that phonemic diversity falls with distance from Africa, and read this as the trace of repeated small founder groups during the spread of modern humans, much as genetic diversity falls.

Both claims were challenged. Moran, McCloy and Wright repeated the population analysis on a larger sample with fuller inventories and found no robust relationship once language family was taken into account. Critics of the founder-effect paper pointed to the coarse categories used for inventory size, to the choice of population figures, and to the question of whether inventories could keep any signal over tens of thousands of years, given how quickly sound systems change.

The data have improved a good deal since. PHOIBLE holds several thousand inventories, often more than one per language, and Glottolog gives a consistent classification and coordinates. A careful retest is within reach.

## Why it matters

Whether the size of a community shapes the structure of its language is a central question about how languages adapt. The founder-effect claim, if it held, would make phonology evidence about human prehistory.

## What counts as progress

- A reproducible analysis on the current PHOIBLE release, with code, that reports the relationship between inventory size and speaker population under models that account for language family and for geographic closeness.
- Results given separately for consonants, vowels and tones, and shown to be stable (or not) across the different inventories PHOIBLE records for the same language.
- A direct retest of the distance-from-Africa pattern with full inventory counts rather than binned categories, including a search for the best-fitting origin point with uncertainty.
- A statement of how sensitive each result is to the source of population figures and to how extinct or very small languages are treated.

## Known approaches

Mixed-effects and phylogenetic regression with family and area as grouping factors; spatial models; comparing sources of inventories for the same language to estimate measurement noise; and simulations of how quickly inventory size changes along a family tree.

## Dead ends

- Correlating raw inventory size with population across all languages without controlling for relatedness: a few large families drive the result.
- Using present-day speaker numbers as though they described the community in which the sound system took shape.
- Treating inventory size as a fixed property of a language: different descriptions of the same language can differ by many segments.
- Reading a geographic gradient as a founder effect without testing other origin points and other explanations for the same gradient.
