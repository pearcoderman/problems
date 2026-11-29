---
id: law-of-abbreviation
title: How universal is Zipf's law of abbreviation?
field: linguistics
tier: tractable
status: open
summary: Frequent words tend to be shorter. Test how strongly this holds across hundreds of languages, measured in sounds or time rather than letters, and whether frequency or predictability explains it better.
tags: [quantitative linguistics, typology, corpora, efficiency]
added: 2026-11-29
references:
  - Piantadosi, Tily and Gibson (2011): Word lengths are optimized for efficient communication | https://doi.org/10.1073/pnas.1012551108
  - Ferrer-i-Cancho et al. (2013): Compression as a universal principle of animal behavior | https://doi.org/10.1111/cogs.12061
  - Wikipedia: Brevity law | https://en.wikipedia.org/wiki/Brevity_law
---
## The problem

Zipf noticed in the 1930s that the more often a word is used, the shorter it tends to be. The pattern appears in every language studied so far, and similar patterns have been reported in some animal signals. But most tests use written text in a limited set of mostly large, written languages, and measure length in letters.

Open questions: Does it hold as strongly in spoken language, measured in phonemes, syllables or duration? Is it equally strong in languages with very different word structure (for example, highly agglutinating ones)? And is frequency the right predictor at all? Piantadosi and colleagues found that how predictable a word is in context predicted its length better than frequency in the languages they tested.

## Why it matters

The law is a leading example of the idea that languages are shaped by pressure for efficient communication. How universal it is, and what drives it, tests that idea directly.

## What counts as progress

- A reproducible analysis across a large and family-balanced sample of languages, using spoken or phonemically transcribed corpora where possible, with code and data linked.
- Correlations reported per language with confidence intervals, and a model that accounts for shared ancestry and corpus size.
- A head-to-head comparison of frequency and contextual predictability as predictors, under the same corpora and length measures.
- Clearly documented exceptions, if any are found, with checks that they aren't artefacts of transcription or tokenisation.

## Known approaches

Rank correlations between frequency and length in corpora; parallel texts such as Bible translations for many languages; speech corpora with time-aligned transcriptions; information-theoretic measures of predictability from n-gram or neural language models.

## Dead ends

- Using written length only, in scripts where spelling is far from pronunciation.
- Pooling many languages without controlling for language family or for corpus size, which inflates apparent universality.
- Treating a significant correlation in a tiny corpus as a test: frequency estimates in small samples are noisy.
