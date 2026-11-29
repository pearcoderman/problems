---
id: dependency-length-minimisation
title: Do all languages keep related words close together?
field: linguistics
tier: tractable
status: open
summary: In 37 languages, grammatically linked words sit closer together than chance predicts. Test how far this holds across Universal Dependencies treebanks, and where and why it weakens.
tags: [syntax, typology, universal dependencies, quantitative linguistics, efficiency]
added: 2026-11-29
references:
  - Futrell, Mahowald and Gibson (2015): Large-scale evidence of dependency length minimization in 37 languages | https://doi.org/10.1073/pnas.1502134112
  - Liu (2008): Dependency Distance as a Metric of Language Comprehension Difficulty | https://doi.org/10.17791/jcs.2008.9.2.159
  - Ferrer-i-Cancho and Gómez-Rodríguez (2021): Anti Dependency Distance Minimization in Short Sequences. A Graph Theoretic Approach | https://doi.org/10.1080/09296174.2019.1645547
---
## The problem

In a dependency analysis each word in a sentence is linked to the word it depends on, and the dependency length is the number of words between the two. Long dependencies are thought to be costly for memory. Futrell, Mahowald and Gibson compared real sentences in 37 languages with random reorderings of the same sentences and found that the real orders had shorter total dependency length in every language tested.

Several things remain open. The effect was not equally strong everywhere, and looked weaker in some languages that put the head of a phrase last. Ferrer-i-Cancho and Gómez-Rodríguez reported that in very short sentences the pattern can reverse. The result also depends on how the treebank was annotated and on which random baseline is used. Universal Dependencies now covers well over a hundred languages, many of them outside the original sample, so the claim of universality can be tested much more widely than it has been.

## Why it matters

Dependency length minimisation is one of the main proposed explanations for why word-order patterns recur across languages. If it has exceptions or depends on annotation choices, that explanation needs revising.

## What counts as progress

- A reproducible analysis of every Universal Dependencies treebank of usable size, reporting for each language the observed dependency length against at least two stated random baselines, by sentence length, with code and treebank versions given.
- A test of whether the strength of the effect varies with head direction, case marking or word-order freedom, using a model that accounts for language family and for treebank genre and size.
- A check of how much the result changes under a different annotation scheme (for example, one that makes function words heads).
- A documented list of languages or sentence lengths where the effect is absent or reversed, with checks that these are not artefacts.

## Known approaches

Comparison with random linearisations of the same tree, with and without a ban on crossing dependencies; comparison with the minimum possible length for the tree; mixed-effects models across languages; and the graph-theoretic baselines developed by Ferrer-i-Cancho and colleagues.

## Dead ends

- Counting treebanks as independent samples when many come from one family, or one language has several treebanks.
- Using a single baseline: a baseline that allows crossing dependencies makes almost any real language look optimised.
- Comparing mean dependency length across languages without controlling for sentence length, which differs widely between treebanks and genres.
- Taking shorter-than-random dependencies as proof of a memory-based cause, when other pressures on word order could give the same pattern.
