import Mathlib

/-!
# Union-closed families containing a two-element set

The official statement for proofs submitted to the `union-closed-pair` problem.
A known special case of Frankl's conjecture (Sarvate and Renaud): if a union-closed
family contains a two-element set {x, y}, then x or y belongs to at least half of
the sets in the family.

A proof file must contain:

    theorem solution : Formal.Statements.UnionClosedPair.statement := ...
-/

namespace Formal.Statements.UnionClosedPair

def statement : Prop :=
  ∀ (α : Type) [DecidableEq α] (𝒜 : Finset (Finset α)) (x y : α),
    x ≠ y →
    (∀ A ∈ 𝒜, ∀ B ∈ 𝒜, A ∪ B ∈ 𝒜) →
    ({x, y} : Finset α) ∈ 𝒜 →
    𝒜.card ≤ 2 * (𝒜.filter (fun A => x ∈ A)).card ∨
    𝒜.card ≤ 2 * (𝒜.filter (fun A => y ∈ A)).card

end Formal.Statements.UnionClosedPair
