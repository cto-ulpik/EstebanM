import { useState, useEffect } from "react";

const NAV_LINKS = [
  { href: "#rol", label: "ULPIK" },
  { href: "#especializacion", label: "Especialización" },
  { href: "#experiencia", label: "Trayectoria" },
  { href: "#formacion", label: "Formación" },
  { href: "#logros", label: "Impacto" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#conectar", label: "Conectar", cta: true },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}`}
      data-header
    >
      <div className="container header-inner">
        <div className="header-bar">
          <a className="logo" href="#inicio" onClick={closeMenu}>
            Esteban Maldonado
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="nav-toggle-lines" aria-hidden="true" />
            <span className="visually-hidden">
              {menuOpen ? "Cerrar menú" : "Abrir menú"}
            </span>
          </button>
        </div>
        <nav
          className={`nav-panel${menuOpen ? " is-open" : ""}`}
          id="menu-principal"
          aria-label="Principal"
        >
          <ul className="nav-list">
            {NAV_LINKS.map(({ href, label, cta }) => (
              <li key={href}>
                <a
                  href={href}
                  className={cta ? "nav-cta" : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
