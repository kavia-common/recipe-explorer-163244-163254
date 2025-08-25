import React from "react";

// PUBLIC_INTERFACE
export default function RecipeModal({ recipe, onClose }) {
  /** Modal with detailed recipe information. */
  if (!recipe) return null;
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="recipe-modal-title">
      <div className="modal">
        <div className="modal-header">
          <div className="row">
            <div className="chip" title="Category">{recipe.category}</div>
            <div className="chip" title="Cuisine">{recipe.cuisine}</div>
            <div className="chip" title="Time">⏱ {recipe.time} min</div>
            <div className="chip" title="Servings">🍽 {recipe.servings} servings</div>
          </div>
          <button className="btn" onClick={onClose} aria-label="Close details">Close</button>
        </div>
        <div className="modal-body">
          <img src={recipe.image} alt={recipe.title} style={{ width: "100%", borderRadius: 12, marginBottom: 12 }} />
          <h2 id="recipe-modal-title" style={{ margin: "8px 0 8px" }}>{recipe.title}</h2>
          <div className="muted" style={{ marginBottom: 12 }}>{recipe.description}</div>

          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <section>
              <h3>Ingredients</h3>
              <ul>
                {(recipe.ingredients || []).map((it, idx) => <li key={idx}>{it}</li>)}
              </ul>
            </section>
            <section>
              <h3>Instructions</h3>
              <ol>
                {(recipe.instructions || []).map((step, idx) => <li key={idx} style={{ marginBottom: 6 }}>{step}</li>)}
              </ol>
            </section>
          </div>

          <hr className="hr" />

          <section>
            <h3>Nutrition</h3>
            <div className="row">
              <div className="chip">Calories: {recipe.nutrition?.calories}</div>
              {recipe.nutrition?.protein && <div className="chip">Protein: {recipe.nutrition?.protein}</div>}
              {recipe.nutrition?.carbs && <div className="chip">Carbs: {recipe.nutrition?.carbs}</div>}
              {recipe.nutrition?.fat && <div className="chip">Fat: {recipe.nutrition?.fat}</div>}
            </div>
          </section>

          {recipe.tags?.length ? (
            <>
              <hr className="hr" />
              <section>
                <h3>Tags</h3>
                <div className="row">{recipe.tags.map(t => <div className="chip" key={t}>{t}</div>)}</div>
              </section>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
