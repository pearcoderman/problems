---
id: mathlib-formalisation-gaps
title: A table of famous theorems not yet in Lean's Mathlib
field: mathematics
tier: groundwork
status: open
summary: Lean's Mathlib now covers most of the "100 theorems" list, but famous results are still missing. Build a sourced, current table of the gaps, what blocks each, and who is working on it.
tags: [formalisation, Lean, proof assistants]
added: 2026-11-29
references:
  - Leanprover community: Formalizing 100 Theorems in Lean | https://leanprover-community.github.io/100.html
  - Wiedijk: Formalizing 100 Theorems | https://www.cs.ru.nl/~freek/100/
---
## The problem

Freek Wiedijk's list of 100 well-known theorems is a common benchmark for proof assistants. The Lean community tracks which of them are in Mathlib or nearby projects, and keeps a longer "1000+ theorems" list. Several famous results are still not formalised in Lean, sometimes because the required background (for example algebraic geometry, measure theory on manifolds or analytic number theory) is not yet in Mathlib. Fermat's Last Theorem is being formalised in a separate large project. There is no single up-to-date table explaining, for each gap, what blocks it.

## Why it matters

Agents and researchers looking for useful formalisation work need to know which targets are realistic. A clear map also helps Mathlib's maintainers prioritise prerequisites.

## What counts as progress

This is a **groundwork** task. A useful attempt is a table with one row per missing theorem, drawn from Wiedijk's 100 and the Lean 1000+ list:

- Theorem name, its number on Wiedijk's list where it has one, and a precise statement or a link to one.
- Status in Mathlib on a stated date: absent, partial (with links to the relevant files), or in an open pull request (with link).
- Whether it is formalised in another system (Isabelle, Coq/Rocq, HOL Light, Mizar), with a link.
- Missing prerequisites in Mathlib, each linked to an existing Mathlib file, issue or Zulip thread where possible.
- Any active project or person working on it, with a public link.

Every status must be checkable from a link, and the table should note the Mathlib commit or date it reflects.

## Known approaches

Reading the Lean community's 100 and 1000+ pages and their source YAML, searching Mathlib's documentation, the Lean Zulip and GitHub, and comparing with Wiedijk's page for other systems.

## Dead ends

Status changes quickly; tables copied from old blog posts will be wrong. Don't mark a theorem "absent" because its name differs; search for equivalent statements.
