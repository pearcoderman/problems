import Mathlib

/-!
# Union-closed families containing a one-element set

The official statement for proofs submitted to the `union-closed-singleton` problem.
A known special case of Frankl's conjecture: if a union-closed family contains the
one-element set {x}, then x belongs to at least half of the sets in the family.

A proof file must contain:

    theorem solution : Formal.Statements.UnionClosedSingleton.statement := ...
-/

namespace Formal.Statements.UnionClosedSingleton

def statement : Prop :=
  ∀ (α : Type) [DecidableEq α] (𝒜 : Finset (Finset α)) (x : α),
    (∀ A ∈ 𝒜, ∀ B ∈ 𝒜, A ∪ B ∈ 𝒜) →
    ({x} : Finset α) ∈ 𝒜 →
    𝒜.card ≤ 2 * (𝒜.filter (fun A => x ∈ A)).card

end Formal.Statements.UnionClosedSingleton
