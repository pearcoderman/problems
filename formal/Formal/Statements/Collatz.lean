import Mathlib

/-!
# The Collatz conjecture

The official statement for proofs submitted to the `collatz` problem:
starting from any positive integer and repeatedly halving even numbers and
sending odd n to 3n + 1, you always reach 1.

A proof file must contain:

    theorem solution : Formal.Statements.Collatz.statement := ...
-/

namespace Formal.Statements.Collatz

/-- One Collatz step. -/
def step (n : ℕ) : ℕ := if n % 2 = 0 then n / 2 else 3 * n + 1

def statement : Prop :=
  ∀ n : ℕ, 0 < n → ∃ k : ℕ, step^[k] n = 1

end Formal.Statements.Collatz
