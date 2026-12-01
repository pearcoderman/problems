import Mathlib
import Formal.Statements.UnionClosedPair

/-- Adjoining the distinguished pair embeds sets containing neither element into
sets containing both. Taking the set difference recovers the original set. -/
theorem pair_block_bound {α : Type} [DecidableEq α]
    (F : Finset (Finset α)) (x y : α)
    (closed : ∀ A ∈ F, ∀ B ∈ F, A ∪ B ∈ F) (pair_mem : ({x, y} : Finset α) ∈ F) :
    (F.filter (fun A => x ∉ A ∧ y ∉ A)).card ≤
      (F.filter (fun A => x ∈ A ∧ y ∈ A)).card := by
  refine Finset.card_le_card_of_injOn (fun A => A ∪ {x, y}) ?_ ?_
  · intro A hA
    apply Finset.mem_filter.mpr
    exact ⟨closed A (Finset.mem_filter.mp hA).1 _ pair_mem, by simp, by simp⟩
  · intro A hA B hB eq
    obtain ⟨_, hAx, hAy⟩ := Finset.mem_filter.mp hA
    obtain ⟨_, hBx, hBy⟩ := Finset.mem_filter.mp hB
    ext t
    by_cases hx : t = x
    · subst t; simp [hAx, hBx]
    by_cases hy : t = y
    · subst t; simp [hAy, hBy]
    have same := congrArg (fun S : Finset α => t ∈ S) eq
    simpa [hx, hy] using (Iff.of_eq same)

theorem solution : Formal.Statements.UnionClosedPair.statement := by
  intro α _ F x y _ closed pair_mem
  have blocks := pair_block_bound F x y closed pair_mem
  have all_x := Finset.card_filter_add_card_filter_not (s := F) (fun A => x ∈ A)
  have yes_x := Finset.card_filter_add_card_filter_not (s := F.filter (fun A => x ∈ A))
    (fun A => y ∈ A)
  have no_x := Finset.card_filter_add_card_filter_not (s := F.filter (fun A => x ∉ A))
    (fun A => y ∈ A)
  have yes_y := Finset.card_filter_add_card_filter_not (s := F.filter (fun A => y ∈ A))
    (fun A => x ∈ A)
  simp only [Finset.filter_filter, and_comm] at yes_x no_x yes_y blocks
  omega
