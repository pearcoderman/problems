import Mathlib
import Formal.Statements.SelfTest

-- A correct proof: must pass.
theorem solution : Formal.Statements.SelfTest.statement := by
  intro n
  simp
