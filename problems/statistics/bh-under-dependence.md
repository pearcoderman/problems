---
id: bh-under-dependence
title: When does the Benjamini–Hochberg procedure control false discoveries under dependence?
field: statistics
tier: tractable
status: open
summary: The Benjamini–Hochberg procedure is proved to control the false discovery rate for independent or positively dependent tests. For common cases such as correlated two-sided tests, neither a proof nor a known counterexample exists.
tags: [multiple testing, false discovery rate, dependence, hypothesis testing]
added: 2026-11-29
references:
  - Benjamini and Hochberg (1995): Controlling the False Discovery Rate: A Practical and Powerful Approach to Multiple Testing | https://doi.org/10.1111/j.2517-6161.1995.tb02031.x
  - Benjamini and Yekutieli (2001): The control of the false discovery rate in multiple testing under dependency | https://doi.org/10.1214/aos/1013699998
  - Guo and Rao (2008): On control of the false discovery rate under no assumption of dependency | https://doi.org/10.1016/j.jspi.2008.01.003
  - Fithian and Lei (2022): Conditional calibration for false discovery rate control under dependence | https://doi.org/10.1214/21-AOS2137
---
## The problem

When many hypotheses are tested at once, the false discovery rate (FDR) is the expected share of rejected hypotheses that are in fact true nulls. The Benjamini–Hochberg (BH) procedure, introduced in 1995, controls the FDR at a chosen level when the test statistics are independent. Benjamini and Yekutieli extended the proof in 2001 to a form of positive dependence, which covers one-sided tests on positively correlated normal statistics. For arbitrary dependence they showed that the guarantee holds only after dividing the level by a factor that grows like the logarithm of the number of tests, and constructions such as those studied by Guo and Rao show that this factor cannot be improved without some assumption.

Between these two results lies most of practice. Two-sided tests on correlated normal or t statistics, as in gene-expression studies or regression with many coefficients, do not satisfy the positive-dependence condition. Simulations generally find that BH still keeps the FDR at or below the nominal level in such settings, and the distributions that break it look artificial. But a general proof for these cases is missing, and we know of no published counterexample for two-sided tests on correlated normal statistics. Fithian and Lei set out where the positive-dependence condition fails and give a modified procedure with a finite-sample guarantee when the dependence is known.

## Why it matters

BH is one of the most widely used procedures in applied statistics, and it is routinely applied to dependent tests. Users either rely on an unproved robustness or pay for a correction that seems far too conservative.

## What counts as progress

- A proof that BH controls the FDR at the nominal level for two-sided tests on multivariate normal statistics with an arbitrary correlation matrix, or an explicit correlation matrix and configuration of true nulls for which it does not, checked numerically with enough precision to be convincing.
- The same for restricted classes: a small fixed number of tests, equicorrelation, block or banded correlation, or multivariate t statistics.
- Sharp bounds on the worst-case inflation of the FDR for a named, realistic class of dependence, tighter than the logarithmic factor.
- New sufficient conditions for FDR control that can be verified from the correlation structure and that cover two-sided tests.

## Known approaches

Positive regression dependence on a subset, the condition used by Benjamini and Yekutieli; conditional arguments that calibrate each hypothesis's threshold separately, as in Fithian and Lei; exact calculation or numerical integration for two or three tests; computer search over correlation matrices for violations; and asymptotic results under weak dependence.

## Dead ends

- Citing the positive-dependence theorem as cover for two-sided tests: the condition does not hold for them in general.
- Treating a simulation over a few correlation structures as a proof of control.
- Presenting an asymptotic result (many tests, weak dependence) as a finite-sample guarantee.
- Reporting a "counterexample" in which the excess over the nominal level is within Monte Carlo error.
