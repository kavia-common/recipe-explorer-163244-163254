import React from "react";

// PUBLIC_INTERFACE
export default function RecipeCard({ recipe, onOpen }) {
  /** Display a recipe summary card with image, title, meta and button. */
  return (
    <article className="card" role="article" aria-labelledby={`recipe-${recipe.id}-title`}>
      <img className="card-media" src={recipe.image} alt={`${recipe.title}`} />
      <div className="card-body">
        <h3 id={`recipe-${recipe.id}-title`} className="card-title">{recipe.title}</h3>
        <div className="muted" style={{ fontSize: 14 }}>{recipe.description}</div>
        <div className="card-meta">
          <span className="chip" title="Category">{recipe.category}</span>
          <span className="chip" title="Cuisine">{recipe.cuisine}</span>
          <span className="chip" title="Time to cook">⏱ {recipe.time} min</span>
          <span className="chip" title="Calories">🔥 {recipe.calories} kcal</span>
        </div>
        <div className="row">
          <button className="btn btn-primary" onClick={() => onOpen(recipe)}>View Details</button>
        </div>
      </div>
    </article>
  );
}
