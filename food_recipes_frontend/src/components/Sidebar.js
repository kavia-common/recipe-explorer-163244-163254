import React from "react";

// PUBLIC_INTERFACE
export default function Sidebar({
  categories = [],
  cuisines = [],
  selectedCategory = "All",
  selectedCuisine = "All",
  ingredients = "",
  onCategoryChange,
  onCuisineChange,
  onIngredientsChange,
  onClearFilters
}) {
  /** Sidebar filter panel for category, cuisine and ingredients. */
  return (
    <aside className="sidebar" aria-label="Recipe filters">
      <div className="sidebar-section">
        <div className="section-title">Category</div>
        <div className="row" style={{ flexWrap: "wrap" }}>
          <button
            className={`btn ${selectedCategory === "All" ? "btn-secondary" : ""}`}
            onClick={() => onCategoryChange("All")}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              className={`btn ${selectedCategory === cat ? "btn-secondary" : ""}`}
              onClick={() => onCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <div className="section-title">Cuisine</div>
        <div className="row" style={{ flexWrap: "wrap" }}>
          <button
            className={`btn ${selectedCuisine === "All" ? "btn-secondary" : ""}`}
            onClick={() => onCuisineChange("All")}
          >
            All
          </button>
          {cuisines.map(c => (
            <button
              key={c}
              className={`btn ${selectedCuisine === c ? "btn-secondary" : ""}`}
              onClick={() => onCuisineChange(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <div className="section-title">Ingredients</div>
        <input
          className="input"
          type="text"
          placeholder="e.g. chicken, basil"
          aria-label="Filter by ingredients"
          value={ingredients}
          onChange={(e) => onIngredientsChange(e.target.value)}
        />
        <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>
          Separate multiple ingredients with comma or space
        </div>
      </div>

      <div className="sidebar-section">
        <div className="row">
          <button className="btn" onClick={onClearFilters}>Clear Filters</button>
        </div>
      </div>
    </aside>
  );
}
