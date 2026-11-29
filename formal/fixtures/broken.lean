import Formal.Statements.SelfTest

-- Does not compile: must fail.
theorem solution : Formal.Statements.SelfTest.statement := by
  intro n
  exact rfl rfl
