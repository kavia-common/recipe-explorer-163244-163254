export const categories = [
  "Breakfast", "Lunch", "Dinner", "Dessert", "Snack", "Vegan", "Vegetarian",
  "Gluten-Free", "Keto", "Paleo"
];

export const cuisines = [
  "Italian", "Mexican", "Indian", "Chinese", "Japanese", "American", "Mediterranean", "Thai"
];

export const sampleRecipes = [
  {
    id: "1",
    title: "Spicy Chili Lime Chicken",
    description: "Juicy chicken marinated with chili, lime, and garlic served with roasted veggies.",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1600&auto=format&fit=crop",
    category: "Dinner",
    cuisine: "Mexican",
    time: 35,
    servings: 4,
    calories: 420,
    ingredients: [
      "4 chicken thighs",
      "2 tbsp chili powder",
      "2 limes (juice and zest)",
      "3 cloves garlic, minced",
      "1 tbsp olive oil",
      "Salt & pepper"
    ],
    instructions: [
      "Whisk chili powder, lime juice/zest, garlic, oil, salt and pepper.",
      "Marinate chicken for 20 minutes.",
      "Sear in skillet 5-6 min per side until cooked through.",
      "Rest 5 minutes, then serve with roasted vegetables."
    ],
    nutrition: { calories: 420, protein: "35g", carbs: "8g", fat: "27g" },
    tags: ["High-Protein", "Easy"]
  },
  {
    id: "2",
    title: "Creamy Mushroom Pasta",
    description: "Silky garlic mushroom sauce tossed with al dente pasta and parsley.",
    image: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?q=80&w=1600&auto=format&fit=crop",
    category: "Dinner",
    cuisine: "Italian",
    time: 25,
    servings: 2,
    calories: 560,
    ingredients: [
      "200g pasta",
      "250g mushrooms, sliced",
      "2 cloves garlic, minced",
      "150ml cream",
      "30g parmesan",
      "1 tbsp butter",
      "Parsley, salt & pepper"
    ],
    instructions: [
      "Cook pasta until al dente.",
      "Sauté mushrooms in butter until golden, add garlic.",
      "Pour in cream, simmer 3-4 minutes.",
      "Toss with pasta and parmesan, season and finish with parsley."
    ],
    nutrition: { calories: 560, protein: "18g", carbs: "70g", fat: "22g" },
    tags: ["Comfort", "Vegetarian"]
  },
  {
    id: "3",
    title: "Berry Yogurt Parfait",
    description: "Layered Greek yogurt with fresh berries, honey and crunchy granola.",
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?q=80&w=1600&auto=format&fit=crop",
    category: "Breakfast",
    cuisine: "American",
    time: 10,
    servings: 1,
    calories: 280,
    ingredients: [
      "1 cup Greek yogurt",
      "1/2 cup mixed berries",
      "1/4 cup granola",
      "1 tsp honey"
    ],
    instructions: [
      "Layer yogurt, berries, and granola in a glass.",
      "Drizzle with honey and serve immediately."
    ],
    nutrition: { calories: 280, protein: "18g", carbs: "30g", fat: "8g" },
    tags: ["Healthy", "Quick"]
  },
  {
    id: "4",
    title: "Vegan Buddha Bowl",
    description: "Colorful bowl with quinoa, roasted chickpeas, veggies and tahini dressing.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1600&auto=format&fit=crop",
    category: "Lunch",
    cuisine: "Mediterranean",
    time: 30,
    servings: 2,
    calories: 520,
    ingredients: [
      "1 cup cooked quinoa",
      "1 can chickpeas, roasted",
      "1 avocado, sliced",
      "1 cup mixed greens",
      "1/2 cup cherry tomatoes",
      "2 tbsp tahini",
      "1 tbsp lemon juice",
      "1 tsp maple syrup",
      "Salt & pepper"
    ],
    instructions: [
      "Roast drained chickpeas with olive oil, salt and pepper at 400°F for 20 min.",
      "Whisk tahini, lemon juice, maple syrup, water to thin, salt and pepper.",
      "Assemble bowl with quinoa, greens, chickpeas, tomatoes and avocado. Drizzle dressing."
    ],
    nutrition: { calories: 520, protein: "19g", carbs: "64g", fat: "22g" },
    tags: ["Vegan", "Gluten-Free"]
  },
  {
    id: "5",
    title: "Thai Green Curry",
    description: "Fragrant coconut green curry with chicken and vegetables.",
    image: "https://images.unsplash.com/photo-1604908176997-43165244a469?q=80&w=1600&auto=format&fit=crop",
    category: "Dinner",
    cuisine: "Thai",
    time: 40,
    servings: 4,
    calories: 480,
    ingredients: [
      "400ml coconut milk",
      "2 tbsp green curry paste",
      "300g chicken breast, sliced",
      "1 cup mixed vegetables",
      "1 tbsp fish sauce",
      "1 tsp sugar",
      "Basil leaves"
    ],
    instructions: [
      "Simmer curry paste in coconut cream until fragrant.",
      "Add chicken, cook until nearly done.",
      "Add vegetables, remaining coconut milk, season with fish sauce and sugar.",
      "Finish with basil."
    ],
    nutrition: { calories: 480, protein: "28g", carbs: "18g", fat: "32g" },
    tags: ["Spicy", "Comfort"]
  }
];
