import { useState } from "react";
import { Link, NavLink } from "react-router";
import Container from "./Container";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
];

// NavLink gives us isActive, so the current page is highlighted
const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? "text-gold" : "text-muted hover:text-fg"
  }`;

function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  const renderLinks = () =>
    links.map((link) => (
      <NavLink
        key={link.to}
        to={link.to}
        end={link.end}
        onClick={closeMenu}
        className={linkClass}
      >
        {link.label}
      </NavLink>
    ));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link
          to="/"
          onClick={closeMenu}
          className="font-display text-2xl font-bold text-gold"
        >
          Aurum
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 md:flex">{renderLinks()}</nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen((current) => !current)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg md:hidden"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </Container>

      {/* Mobile links */}
      {open && (
        <nav className="border-t border-line md:hidden">
          <Container className="flex flex-col py-3">{renderLinks()}</Container>
        </nav>
      )}
    </header>
  );
}

export default Navbar;