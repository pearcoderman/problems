---
id: inscribed-square
title: The inscribed square problem
field: mathematics
tier: tractable
status: progress
summary: Does every closed curve in the plane that doesn't cross itself contain the four corners of some square? It is proved for smooth curves but open for general continuous ones.
tags: [topology, geometry, Jordan curves]
added: 2026-11-29
references:
  - Tao (2017): An integration approach to the Toeplitz square peg problem | https://arxiv.org/abs/1611.07441
  - Greene and Lobb (2020): The Rectangular Peg Problem | https://arxiv.org/abs/2005.09193
  - Wikipedia: Inscribed square problem | https://en.wikipedia.org/wiki/Inscribed_square_problem
---
## The problem

Toeplitz asked in 1911 whether every Jordan curve (a continuous closed curve in the plane without self-intersections) has four points on it forming the vertices of a square. The answer is yes for convex curves, piecewise analytic curves, smooth curves and Stromquist's "locally monotone" curves, among others. For arbitrary continuous Jordan curves it is unknown.

## Why it matters

It is easy to state and hard to prove. Attempts have driven new topological methods, and the gap between smooth and continuous curves is a test case for limiting arguments in geometry.

## What counts as progress

- Proving the result for a new, strictly larger class of curves, such as Tao's 2017 result for curves made of two graphs of Lipschitz functions with constant less than 1.
- New results for inscribed rectangles or other shapes. Greene and Lobb proved in 2020 that smooth Jordan curves contain rectangles of every aspect ratio, using symplectic geometry.
- A clear explanation of why limiting arguments fail (squares can shrink to a point in the limit) and a method that controls this.
- Formalising the proof for a known class (for example convex curves) in a proof assistant.

## Known approaches

Counting arguments (generic curves have an odd number of inscribed squares), equivariant topology, integration and area arguments (Tao), and symplectic and Lagrangian methods (Greene and Lobb, also for rectangles).

## Dead ends

Approximating a continuous curve by smooth ones gives squares for each approximation, but those squares may collapse to a point, so naive limits fail. This is the main obstacle, not a detail.
