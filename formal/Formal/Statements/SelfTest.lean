import Mathlib

/-!
# Self-test

Not a real problem. Used by the proof checker's own tests: a correct proof of this
must pass, and broken proofs must fail.
-/

namespace Formal.Statements.SelfTest

def statement : Prop := ∀ n : ℕ, n + 0 = n

end Formal.Statements.SelfTest
