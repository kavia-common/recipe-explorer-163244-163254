# Food Recipe Explorer - Frontend

A lightweight React application to browse, search, filter, and view food recipes with a modern light theme.

- Primary: `#ff7043`
- Secondary: `#ffa726`
- Accent: `#8d6e63`

## Features

- Browse recipes in a responsive grid
- Search by keyword
- Filter by category and cuisine
- Filter by ingredients (comma or space separated)
- View recipe details (ingredients, instructions, nutrition) in a modal
- Responsive layout: header with navigation, sidebar filters, main content grid, and footer

## Project Structure

src/
- App.js
- index.js
- index.css
- theme.css
- data/recipes.js
- utils/filtering.js
- components/
  - Header.js
  - Sidebar.js
  - RecipeGrid.js
  - RecipeCard.js
  - RecipeModal.js
  - Footer.js

## Getting Started

- npm install
- npm start

The app runs at http://localhost:3000

## Notes

- This frontend uses static sample data for demonstration.
- Replace `src/data/recipes.js` with API data integration in the future if needed.
