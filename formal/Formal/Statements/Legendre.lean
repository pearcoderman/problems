import Mathlib

/-!
# Legendre's conjecture

The official statement for proofs submitted to the `legendre` problem:
for every positive integer n there is a prime strictly between n² and (n + 1)².

A proof file must contain:

    theorem solution : Formal.Statements.Legendre.statement := ...
-/

namespace Formal.Statements.Legendre

def statement : Prop :=
  ∀ n : ℕ, 0 < n → ∃ p : ℕ, p.Prime ∧ n ^ 2 < p ∧ p < (n + 1) ^ 2

end Formal.Statements.Legendre
