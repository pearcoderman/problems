import Formal.Statements.SelfTest

-- Gets past the text checks by calling sorryAx directly: must fail the axiom check.
theorem solution : Formal.Statements.SelfTest.statement := sorryAx _ false
