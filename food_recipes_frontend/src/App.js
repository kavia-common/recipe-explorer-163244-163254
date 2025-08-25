import React, { useMemo, useState } from "react";
import "./theme.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import RecipeGrid from "./components/RecipeGrid";
import RecipeModal from "./components/RecipeModal";
import Footer from "./components/Footer";
import { sampleRecipes, categories, cuisines } from "./data/recipes";
import { filterRecipes } from "./utils/filtering";

// PUBLIC_INTERFACE
export default function App() {
  /** Root application component orchestrating layout and state.
   * Features:
   * - Search by keyword and ingredients
   * - Filter by category and cuisine
   * - Browse grid
   * - Recipe detail modal
   * - Responsive layout
   */
  const [query, setQuery] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [category, setCategory] = useState("All");
  const [cuisine, setCuisine] = useState("All");
  const [selected, setSelected] = useState(null);
  const [showAbout, setShowAbout] = useState(false);

  const filtered = useMemo(
    () => filterRecipes(sampleRecipes, { q: query, ingredients, category, cuisine }),
    [query, ingredients, category, cuisine]
  );

  const clearFilters = () => {
    setQuery("");
    setIngredients("");
    setCategory("All");
    setCuisine("All");
  };

  return (
    <div className="app-shell">
      <Header
        query={query}
        onQueryChange={setQuery}
        onOpenAbout={() => setShowAbout(true)}
      />

      <main className="container main-area">
        <Sidebar
          categories={categories}
          cuisines={cuisines}
          selectedCategory={category}
          selectedCuisine={cuisine}
          ingredients={ingredients}
          onCategoryChange={setCategory}
          onCuisineChange={setCuisine}
          onIngredientsChange={setIngredients}
          onClearFilters={clearFilters}
        />

        <div className="grid" style={{ gap: 16 }}>
          <div className="row spread">
            <div className="row">
              <div className="chip">Results: {filtered.length}</div>
              {category !== "All" && <div className="chip">Category: {category}</div>}
              {cuisine !== "All" && <div className="chip">Cuisine: {cuisine}</div>}
              {ingredients && <div className="chip">Ingredients: {ingredients}</div>}
            </div>
            <div className="row">
              <button className="btn" onClick={clearFilters}>Reset</button>
              <a className="btn btn-secondary" href="#explore">Explore</a>
            </div>
          </div>

          <RecipeGrid recipes={filtered} onOpen={setSelected} />
        </div>
      </main>

      <Footer />

      <RecipeModal recipe={selected} onClose={() => setSelected(null)} />

      {showAbout && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="about-title">
          <div className="modal" style={{ maxWidth: 680 }}>
            <div className="modal-header">
              <h3 id="about-title">About Food Recipe Explorer</h3>
              <button className="btn" onClick={() => setShowAbout(false)} aria-label="Close about">Close</button>
            </div>
            <div className="modal-body">
              <p>
                This lightweight React app showcases browsing, searching and filtering recipes with a modern light theme.
                Primary color <strong>#ff7043</strong>, secondary <strong>#ffa726</strong>, accent <strong>#8d6e63</strong>.
              </p>
              <p>
                Use the search bar for keywords and the sidebar for filters. Open a recipe to view ingredients,
                instructions and nutrition details.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
