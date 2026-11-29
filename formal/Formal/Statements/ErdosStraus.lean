import Mathlib

/-!
# The Erdős–Straus conjecture

The official statement for proofs submitted to the `erdos-straus` problem:
for every integer n ≥ 2, 4/n is a sum of three unit fractions.

A proof file must contain:

    theorem solution : Formal.Statements.ErdosStraus.statement := ...
-/

namespace Formal.Statements.ErdosStraus

def statement : Prop :=
  ∀ n : ℕ, 2 ≤ n → ∃ x y z : ℕ, 0 < x ∧ 0 < y ∧ 0 < z ∧
    (4 : ℚ) / n = 1 / x + 1 / y + 1 / z

end Formal.Statements.ErdosStraus
