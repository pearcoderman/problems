---
id: frb-origins-map
title: A sourced map of fast radio burst hosts and origins
field: physics
tier: groundwork
status: open
summary: Fast radio bursts come from many galaxies, with at least one tied to a magnetar. Build a verified table of localised bursts and what each tells us about their origin.
tags: [astrophysics, radio astronomy, transients, data compilation]
added: 2026-11-29
references:
  - Petroff, Hessels, Lorimer (2022): Fast radio bursts at the dawn of the 2020s | https://arxiv.org/abs/2107.10113
  - CHIME/FRB Collaboration (2020): A bright millisecond-duration radio burst from a Galactic magnetar | https://arxiv.org/abs/2005.10324
  - Kirsten et al. (2022): A repeating fast radio burst source in a globular cluster | https://arxiv.org/abs/2105.11445
  - CHIME/FRB Collaboration (2021): The first CHIME/FRB fast radio burst catalog | https://arxiv.org/abs/2106.04352
---
## The problem

Fast radio bursts (FRBs) are millisecond radio flashes, most from other galaxies. Thousands have been detected. In 2020 a burst was detected from the Galactic magnetar SGR 1935+2154, showing magnetars can produce them. But a repeating source was found in an old globular cluster in M81, where young magnetars are not expected, and repeaters and apparent non-repeaters differ in their properties. Whether there are one or several source populations is open. A careful, current, row-level table of localised FRBs and their hosts would let these questions be tested, and the literature is spread across hundreds of papers.

## Why it matters

FRBs are used to measure the missing baryons between galaxies and to probe intergalactic magnetic fields. Knowing what makes them, and whether their hosts bias those measurements, matters for cosmology as well as for compact-object physics.

## What counts as progress

This is a **groundwork** task. The deliverable is a table where each row is one FRB source localised to a host galaxy, with columns:

- FRB name (TNS designation), repeater or not (as of the source paper's date).
- Discovering instrument and localising instrument.
- Right ascension, declination and localisation uncertainty.
- Dispersion measure (pc cm$^{-3}$) and, if reported, rotation measure.
- Host galaxy name, redshift, and host stellar mass and star-formation rate if published.
- Location within host (offset, or special environment such as globular cluster or dwarf galaxy), and any associated persistent radio source.
- Primary source links for every value.

Add a short second table listing each proposed progenitor model (young magnetar, old magnetar formed by merger or collapse, binary interaction, other) with the specific observations cited for and against it.

## Known approaches

Start from published host compilations (for example in CHIME/FRB, ASKAP/CRAFT, DSA-110 and MeerKAT papers) and the review by Petroff, Hessels and Lorimer, then follow each burst to its primary localisation paper. The Transient Name Server gives official names.

## Dead ends

Pulling values from secondary compilations without checking the primary paper propagates errors. Don't merge host properties from different papers without noting the source of each number.
