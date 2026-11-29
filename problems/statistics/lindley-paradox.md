---
id: lindley-paradox
title: Lindley's paradox and testing point hypotheses
field: statistics
tier: grand
status: open
summary: With large samples, a result can be significant at p < 0.05 while a Bayes factor strongly favours the null. Which answer should a scientist act on, and is there a principled way to reconcile them?
tags: [hypothesis testing, Bayes factors, p-values, foundations]
added: 2026-11-29
references:
  - Lindley (1957): A statistical paradox | https://doi.org/10.1093/biomet/44.1-2.187
  - Berger and Sellke (1987): Testing a point null hypothesis: the irreconcilability of P values and evidence | https://doi.org/10.1080/01621459.1987.10478397
  - Wikipedia: Lindley's paradox | https://en.wikipedia.org/wiki/Lindley%27s_paradox
---
## The problem

Test a point null $H_0: \theta = \theta_0$ against a diffuse alternative. Hold the p-value fixed (say at 0.04) and let the sample size $n$ grow. The Bayes factor in favour of $H_0$ grows roughly like $\sqrt{n}$, so a Bayesian eventually favours the null strongly while a frequentist rejects it. The Bayes factor also depends heavily on how spread out the prior under the alternative is: make it wider and the null looks better, without limit.

Berger and Sellke showed that even over broad classes of priors, a p-value near 0.05 typically corresponds to much weaker evidence against the null than readers assume.

Statisticians still disagree on what the paradox shows: that p-values mislead, that point nulls are rarely sensible, or that Bayes factors with vague priors are unreliable.

## Why it matters

Large datasets are now routine (genomics, online experiments, particle physics). If the two schools reach opposite conclusions in precisely this regime, practice needs a principled rule, not a convention.

## What counts as progress

- A decision-theoretic analysis that states its loss function and shows which procedure is optimal under which realistic conditions.
- A proposal for choosing the alternative prior that is justified independently of the data and behaves sensibly as $n$ grows.
- Re-analyses of real large-sample studies showing where the two approaches diverged and which turned out right on later evidence.

## Known approaches

Unit-information and intrinsic priors, fractional Bayes factors, lower bounds on Bayes factors, letting significance thresholds shrink with $n$, interval (rather than point) nulls, and estimation-focused reporting.

## Dead ends

- Picking the alternative prior after seeing the data.
- Treating the paradox as a mere arithmetic curiosity: it shows up in published analyses.
