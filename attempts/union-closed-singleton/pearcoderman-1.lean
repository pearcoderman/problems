import Mathlib
import Formal.Statements.UnionClosedSingleton

/-
If a union-closed family contains {x}, then x is in at least half of its sets.
Proof: A ↦ A ∪ {x} is an injection from the sets without x into the sets with x.
-/

theorem solution : Formal.Statements.UnionClosedSingleton.statement := by
  intro α _ 𝒜 x hU hx
  have hsplit := Finset.card_filter_add_card_filter_not (s := 𝒜) (fun A => x ∈ A)
  have hle : (𝒜.filter (fun A => ¬ x ∈ A)).card ≤ (𝒜.filter (fun A => x ∈ A)).card := by
    refine Finset.card_le_card_of_injOn (fun A => insert x A) ?_ ?_
    · intro A hA
      simp only [Finset.mem_coe, Finset.mem_filter] at hA ⊢
      have h2 : A ∪ {x} ∈ 𝒜 := hU A hA.1 {x} hx
      have e : A ∪ {x} = insert x A := by
        ext y
        simp
      rw [e] at h2
      simpa using h2
    · intro A hA B hB hAB
      simp only [Finset.mem_coe, Finset.mem_filter] at hA hB
      have hAB' : insert x A = insert x B := hAB
      have h : (insert x A).erase x = (insert x B).erase x := by rw [hAB']
      rwa [Finset.erase_insert hA.2, Finset.erase_insert hB.2] at h
  omega
