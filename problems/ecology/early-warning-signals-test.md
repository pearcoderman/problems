---
id: early-warning-signals-test
title: Do early-warning signals reliably predict ecological tipping points?
field: ecology
tier: tractable
status: open
summary: Theory says systems approaching a tipping point recover more slowly, raising variance and autocorrelation. Lab and lake experiments show this, but field data give many false alarms and misses. When do these signals work?
tags: [tipping points, regime shifts, critical slowing down, forecasting]
added: 2026-11-29
references:
  - Scheffer et al. (2009): Early-warning signals for critical transitions | https://doi.org/10.1038/nature08227
  - Carpenter et al. (2011): Early warnings of regime shifts, a whole-ecosystem experiment | https://doi.org/10.1126/science.1203672
  - Boettiger and Hastings (2012): Quantifying limits to detection of early warning for critical transitions | https://doi.org/10.1098/rsif.2012.0125
---
## The problem

Many ecosystems can switch suddenly between states: clear to turbid lakes, coral to algae reefs, grassland to shrubland. Theory predicts that as a system approaches such a tipping point (a bifurcation), it recovers more slowly from small disturbances, a phenomenon called critical slowing down. This should show up in time series as rising variance and autocorrelation. Experiments with plankton in the laboratory and a whole-lake manipulation found these signals before transitions.

In real-world data the record is mixed. Signals appear before some transitions but not others, also appear when no transition follows, and depend on choices such as detrending window and the length of the series. Many sudden shifts are driven by large external shocks rather than slow approaches to a bifurcation, and the theory does not predict warnings for those. It is not known how reliable the indicators are in practice, for which types of system, and with how much data.

## Why it matters

If tipping points could be foreseen, managers could act before fisheries collapse, lakes turn turbid or other ecosystems shift. False alarms and missed warnings both carry costs, so the reliability matters as much as the theory.

## What counts as progress

- A pre-registered test on many independent field time series, including systems that did not shift, reporting hit rates and false-alarm rates (for example as ROC curves) with the analysis choices fixed in advance.
- Experiments in natural systems where a slow driver is controlled, showing whether indicators give usable warning time.
- Methods that tell, from data alone, whether a system is near a bifurcation or merely noisy, validated on cases with known outcomes.

## Known approaches

Generic indicators (variance, lag-1 autocorrelation, skewness, flickering), spatial indicators, model-based methods, machine-learning classifiers trained on simulated bifurcations, and long-term ecological monitoring series.

## Dead ends

Reporting indicators only for time series already known to end in a shift biases results towards success. A rising trend in variance in one series is not, on its own, evidence of an approaching tipping point. Applying the method to transitions caused by sudden external shocks misreads what the theory predicts.
