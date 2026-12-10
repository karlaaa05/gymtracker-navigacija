import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navigation.css";

const navItems = [
  { label: "Početna", to: "/" },
  { label: "Lokacije", to: "/lokacije" },
  { label: "Raspored", to: "/raspored" },
  { label: "Članarina", to: "/clanarina" },
  { label: "Obavijesti", to: "/obavijesti" },
  { label: "Moj račun", to: "/racun" },
];

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="gt-topbar">
        <button
          type="button"
          className="gt-hamburger"
          aria-label="Otvori izbornik"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <NavLink to="/" className="gt-brand" onClick={closeMenu}>
          GymTracker
        </NavLink>

        <NavLink to="/racun" className="gt-account-pill" onClick={closeMenu}>
          Račun
        </NavLink>
      </header>

      {menuOpen && (
        <div
          className="gt-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      <aside className={`gt-drawer ${menuOpen ? "is-open" : ""}`}>
        <div className="gt-drawer-header">
          <span className="gt-drawer-title">Izbornik</span>
          <button
            type="button"
            className="gt-close-btn"
            aria-label="Zatvori izbornik"
            onClick={closeMenu}
          >
            ✕
          </button>
        </div>

        <nav className="gt-drawer-nav" aria-label="Glavna navigacija">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `gt-nav-link ${isActive ? "is-active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}