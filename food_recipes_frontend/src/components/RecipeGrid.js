import React from "react";
import RecipeCard from "./RecipeCard";

// PUBLIC_INTERFACE
export default function RecipeGrid({ recipes, onOpen }) {
  /** Grid layout for recipe cards with empty state. */
  if (!recipes || recipes.length === 0) {
    return (
      <div className="card" style={{ padding: 24 }}>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>No recipes found</div>
        <div className="muted">Try adjusting your search or filters.</div>
      </div>
    );
  }
  return (
    <div className="grid grid-3">
      {recipes.map(r => <RecipeCard key={r.id} recipe={r} onOpen={onOpen} />)}
    </div>
  );
}
