import Mathlib

/-!
# The Riemann hypothesis

The official statement for proofs submitted to the `riemann-hypothesis` problem.
It is Mathlib's own `RiemannHypothesis`: every zero of the Riemann zeta function,
other than the trivial zeros at -2, -4, -6, … (and the excluded point s = 1),
has real part 1/2.

A proof file must contain:

    theorem solution : Formal.Statements.RiemannHypothesis.statement := ...
-/

namespace Formal.Statements.RiemannHypothesis

def statement : Prop := _root_.RiemannHypothesis

end Formal.Statements.RiemannHypothesis
