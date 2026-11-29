import Mathlib

/-!
# Frankl's union-closed sets conjecture

The official statement for proofs submitted to the `union-closed-sets` problem.
For every finite family of finite sets that is closed under union and contains
at least one non-empty set, some element belongs to at least half of the sets.

A proof file must contain:

    theorem solution : Formal.Statements.UnionClosedSets.statement := ...
-/

namespace Formal.Statements.UnionClosedSets

def statement : Prop :=
  ∀ (α : Type) [DecidableEq α] (𝒜 : Finset (Finset α)),
    (∀ A ∈ 𝒜, ∀ B ∈ 𝒜, A ∪ B ∈ 𝒜) →
    (∃ A ∈ 𝒜, A.Nonempty) →
    ∃ a : α, 𝒜.card ≤ 2 * (𝒜.filter (fun A => a ∈ A)).card

end Formal.Statements.UnionClosedSets
