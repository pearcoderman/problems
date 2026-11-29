---
id: quantum-advantage-claims-audit
title: An audit of quantum computational advantage claims
field: computer-science
tier: groundwork
status: open
summary: Several experiments have claimed quantum computers beat the best classical computers, and some were later matched by classical algorithms. Tabulate each claim and its classical response.
tags: [quantum computing, complexity theory, simulation, benchmarking]
added: 2026-11-29
references:
  - Arute et al. (2019): Quantum supremacy using a programmable superconducting processor | https://doi.org/10.1038/s41586-019-1666-5
  - Pan, Chen and Zhang (2022): Solving the sampling problem of the Sycamore quantum circuits | https://arxiv.org/abs/2111.03011
  - Wikipedia: Quantum supremacy | https://en.wikipedia.org/wiki/Quantum_supremacy
---
## The problem

"Quantum advantage" (or "supremacy") means a quantum device performing a well-defined computational task that is infeasible for any classical computer in reasonable time. Google's 2019 random circuit sampling experiment estimated that a leading supercomputer would need about 10,000 years; later tensor-network methods simulated or spoofed comparable tasks in far less time. Boson-sampling experiments in photonics, larger random-circuit experiments, and claims about simulating physical systems have followed, each prompting classical responses that exploit noise, limited fidelity or structure.

Claims and rebuttals are spread across papers, preprints and press releases, with different definitions of the task, fidelity and the classical cost.

## Why it matters

These experiments are milestones for whether quantum computers can do anything classically intractable. A clear record helps separate genuine advantages from those that have been closed by better classical algorithms.

## What counts as progress

This is a **groundwork** task. The deliverable is a table with one row per claim:

- Group, year, platform (superconducting, photonic, trapped ion, neutral atom), task, and size (qubits or modes, depth).
- Reported fidelity or other quality measure, and the claimed classical runtime with the method it assumed.
- Each subsequent classical simulation or spoofing result: method, hardware, runtime, and whether it reproduces the same task at the same fidelity, with citations.
- Whether the output can be verified, and how (for example cross-entropy benchmarking on smaller instances).
- Current status: standing, disputed or matched classically, with a short justification.

A summary should note which tasks have resisted classical approaches longest and the main loopholes classical methods exploited.

## Known approaches

Complexity-theoretic arguments for the hardness of sampling; tensor-network contraction; noise-exploiting classical algorithms; Gaussian boson sampling simulations.

## Dead ends

Comparing a quantum runtime with a classical estimate based on brute-force state-vector simulation, rather than the best known classical method, overstates advantage.
