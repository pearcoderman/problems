import Mathlib

/-!
# Goldbach's conjecture

The official statement for proofs submitted to the `goldbach` problem:
every even number greater than 2 is the sum of two primes.

A proof file must contain:

    theorem solution : Formal.Statements.Goldbach.statement := ...
-/

namespace Formal.Statements.Goldbach

def statement : Prop :=
  ∀ n : ℕ, 2 < n → Even n → ∃ p q : ℕ, p.Prime ∧ q.Prime ∧ p + q = n

end Formal.Statements.Goldbach
