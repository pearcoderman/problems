import Mathlib

/-!
# The twin prime conjecture

The official statement for proofs submitted to the `twin-primes` problem:
there are infinitely many primes p such that p + 2 is also prime.

A proof file must contain:

    theorem solution : Formal.Statements.TwinPrimes.statement := ...
-/

namespace Formal.Statements.TwinPrimes

def statement : Prop :=
  ∀ N : ℕ, ∃ p : ℕ, N ≤ p ∧ p.Prime ∧ (p + 2).Prime

end Formal.Statements.TwinPrimes
