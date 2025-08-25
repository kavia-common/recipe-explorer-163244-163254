import React from "react";

// PUBLIC_INTERFACE
export default function Header({ query, onQueryChange, onOpenAbout }) {
  /** Header with brand, navigation, and search input. */
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand">
          <div className="brand-badge">FR</div>
          <div>
            <div className="brand-title">Food Recipe Explorer</div>
            <div className="muted" style={{ fontSize: 12 }}>Discover, search, and cook delicious meals</div>
          </div>
        </div>
        <div className="row" style={{ flex: 1, maxWidth: 560 }}>
          <input
            className="input"
            type="search"
            placeholder="Search recipes, e.g. pasta, chicken, vegan..."
            aria-label="Search recipes"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
        </div>
        <nav className="nav">
          <button className="btn btn-ghost" onClick={onOpenAbout} aria-label="About the app">About</button>
          <a className="btn" href="https://reactjs.org" target="_blank" rel="noreferrer">Docs</a>
          <a className="btn btn-primary" href="#get-started">Get Started</a>
        </nav>
      </div>
    </header>
  );
}
