import React from "react";

// PUBLIC_INTERFACE
export default function Footer() {
  /** Simple footer with copyright and links. */
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>© {year} Food Recipe Explorer</div>
        <div className="row">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="muted">GitHub</a>
          <a href="#privacy" className="muted">Privacy</a>
          <a href="#terms" className="muted">Terms</a>
        </div>
      </div>
    </footer>
  );
}
