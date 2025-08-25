export function normalize(str) {
  return (str || "").toString().toLowerCase();
}

// PUBLIC_INTERFACE
export function filterRecipes(recipes, { q = "", ingredients = "", category = "All", cuisine = "All" } = {}) {
  /** Filter and search a list of recipe objects.
   * - q: keyword matches title or description
   * - ingredients: comma or space separated; matches if all provided substrings appear in ingredients list
   * - category/cuisine: exact match unless "All"
   */
  const kw = normalize(q);
  const wanted = normalize(ingredients).split(/[, ]+/).filter(Boolean);

  return recipes.filter(r => {
    const matchKw = !kw || normalize(r.title).includes(kw) || normalize(r.description).includes(kw);
    const matchCategory = category === "All" || r.category === category;
    const matchCuisine = cuisine === "All" || r.cuisine === cuisine;

    const ingText = normalize((r.ingredients || []).join(" "));
    const matchIngs = wanted.length === 0 || wanted.every(w => ingText.includes(w));

    return matchKw && matchCategory && matchCuisine && matchIngs;
  });
}
