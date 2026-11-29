---
id: price-puzzle
title: Why do prices seem to rise after interest-rate hikes?
field: economics
tier: tractable
status: open
summary: In many statistical models, a surprise tightening of monetary policy is followed by higher prices, not lower. Test whether this is real or an artefact of how shocks are identified.
tags: [monetary policy, macroeconometrics, inflation, VAR]
added: 2026-11-29
references:
  - Sims (1992): Interpreting the macroeconomic time series facts: the effects of monetary policy | https://doi.org/10.1016/0014-2921(92)90041-T
  - Christiano, Eichenbaum and Evans (1999): Monetary policy shocks: what have we learned and to what end? | https://doi.org/10.1016/S1574-0048(99)01005-8
  - Ramey (2016): Macroeconomic shocks and their propagation | https://doi.org/10.1016/bs.hesmac.2016.03.003
  - Wikipedia: Price puzzle | https://en.wikipedia.org/wiki/Price_puzzle
---
## The problem

Standard theory says that when a central bank unexpectedly raises interest rates, inflation should eventually fall. Yet vector autoregressions (VARs) estimated on postwar data often show the price level rising for a while after such a shock. Sims (1992) highlighted this "price puzzle" and suggested it arises because the central bank reacts to information about future inflation that the model leaves out. Adding commodity prices reduced the puzzle in some studies, but not in all samples or specifications, and Ramey's survey reports that it still appears in some modern identification schemes.

Other explanations include a cost channel (higher interest rates raise firms' costs), information effects (rate rises signal that the bank expects strong demand), and mismeasured shocks.

## Why it matters

Central banks rely on estimates of how inflation responds to rate changes. If those estimates are biased, policy may be miscalibrated.

## What counts as progress

- A systematic, reproducible comparison of identification methods (recursive VARs, narrative shocks, high-frequency surprises around announcements, sign restrictions) on the same data, showing which produce a price puzzle and why.
- Tests that separate the main explanations: omitted forecast information, the cost channel, and central-bank information effects.
- Evidence from several countries and periods, with code and data sources linked.

## Known approaches

Adding commodity prices or central-bank forecasts (such as the Federal Reserve's Greenbook forecasts) to VARs; Romer and Romer narrative shocks; high-frequency identification from futures prices; local projections; factor-augmented VARs that use many series.

## Dead ends

- Choosing a specification because it removes the puzzle, without an independent reason. That hides the problem rather than explaining it.
- Drawing conclusions from a single sample period that includes major regime changes without testing for breaks.
