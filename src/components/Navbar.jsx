import { useState, useEffect } from "react";

const cartIconSvg = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 01-8 0" />
  </svg>
);

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Jost:wght@300;400;500&display=swap');

  html {
    scroll-behavior: smooth;
  }

  .navbar {
    position: sticky;
    top: 0;
    z-index: 1000;
    width: 100%;
    background-color: #0d0d0d;
    border-bottom: 1px solid rgba(212, 175, 55, 0.15);
    transition: box-shadow 0.3s ease,
      background-color 0.3s ease;
  }

  .navbar.scrolled {
    background-color:
      rgba(10, 10, 10, 0.97);
    box-shadow:
      0 4px 32px rgba(0, 0, 0, 0.6);
  }

  .navbar__inner {
    width: 100%;
    padding: 0 1rem;
    height: 72px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
  }

  .navbar__brand {
    display: flex;
    flex-direction: column;
    line-height: 1;
    text-decoration: none;
    cursor: pointer;
    user-select: none;
    margin-right: auto;
  }

  .navbar__brand-title {
    font-family:
      'Cormorant Garamond',
      serif;
    font-size: 1.65rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #f5f0e8;
    line-height: 1;
  }

  .navbar__brand-title span {
    color: #d4af37;
  }

  .navbar__brand-sub {
    font-family: 'Jost', sans-serif;
    font-size: 0.6rem;
    font-weight: 300;
    letter-spacing: 0.35em;
    color: #888;
    text-transform: uppercase;
    margin-top: 8px;
  }

  .navbar__actions {
    display: flex;
    align-items: center;
    gap: 2rem;
  }

  .navbar__links {
    display: flex;
    align-items: center;
    gap: 2rem;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .navbar__link {
    font-family: 'Jost', sans-serif;
    font-size: 0.78rem;
    font-weight: 400;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #aaa;
    text-decoration: none;
    cursor: pointer;
    position: relative;
    transition: color 0.25s ease;
  }

  .navbar__link::after {
    content: '';
    position: absolute;
    bottom: -3px;
    left: 0;
    width: 0;
    height: 1px;
    background-color: #d4af37;
    transition: width 0.3s ease;
  }

  .navbar__link:hover {
    color: #d4af37;
  }

  .navbar__link:hover::after {
    width: 100%;
  }

  .navbar__divider {
    width: 1px;
    height: 20px;
    background-color:
      rgba(212, 175, 55, 0.2);
  }

  .navbar__cart-btn {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    background: none;
    border:
      1px solid rgba(212, 175, 55, 0.3);
    border-radius: 2px;
    padding: 0.45rem 0.85rem;
    cursor: pointer;
    color: #ccc;
    font-family: 'Jost', sans-serif;
    font-size: 0.75rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    transition: all 0.25s ease;
  }

  .navbar__cart-btn:hover {
    color: #d4af37;
    border-color: #d4af37;
    background-color:
      rgba(212, 175, 55, 0.06);
  }

  .navbar__cart-label {
    display: inline;
  }

  .navbar__cart-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    background-color: #d4af37;
    color: #0d0d0d;
    font-family: 'Jost', sans-serif;
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0;
    border-radius: 2px;
    line-height: 1;
    transition: transform 0.2s ease;
  }

  .navbar__cart-badge.bump {
    transform: scale(1.35);
  }

  .navbar__hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
  }

  .navbar__hamburger span {
    display: block;
    width: 22px;
    height: 1.5px;
    background-color: #ccc;
    transition: all 0.3s ease;
  }

  .navbar__hamburger:hover span {
    background-color: #d4af37;
  }

  .navbar__mobile-menu {
    display: none;
    background-color: #111;
    border-top:
      1px solid rgba(212, 175, 55, 0.1);
    padding: 1rem 2rem 1.5rem;
  }

  .navbar__mobile-menu.open {
    display: block;
  }

  .navbar__mobile-links {
    list-style: none;
    margin: 0 0 1rem;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .navbar__mobile-link {
    font-family: 'Jost', sans-serif;
    font-size: 0.82rem;
    font-weight: 400;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #aaa;
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .navbar__mobile-link:hover {
    color: #d4af37;
  }

  .navbar__mobile-cart {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    background: none;
    border:
      1px solid rgba(212, 175, 55, 0.3);
    border-radius: 2px;
    padding: 0.5rem 1rem;
    cursor: pointer;
    color: #ccc;
    font-family: 'Jost', sans-serif;
    font-size: 0.75rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    transition: all 0.25s ease;
    width: fit-content;
  }

  .navbar__mobile-cart:hover {
    color: #d4af37;
    border-color: #d4af37;
  }

  @media (max-width: 768px) {
    .navbar__links,
    .navbar__divider,
    .navbar__cart-btn {
      display: none;
    }

    .navbar__hamburger {
      display: flex;
    }
  }
`;

function Navbar({
  cartCount = 0,
  onCartClick,
}) {
  const [scrolled, setScrolled] =
    useState(false);

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [badgeBump, setBadgeBump] =
    useState(false);

  useEffect(() => {
    const handleScroll = () =>
      setScrolled(window.scrollY > 10);

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  useEffect(() => {
    if (cartCount > 0) {
      setBadgeBump(true);

      const t = setTimeout(
        () => setBadgeBump(false),
        250
      );

      return () => clearTimeout(t);
    }
  }, [cartCount]);

  return (
    <>
      <style>{styles}</style>

      <nav
        className={`navbar${
          scrolled ? " scrolled" : ""
        }`}
      >
        <div className="navbar__inner">

          <a
            href="#shop"
            className="navbar__brand"
          >
            <span className="navbar__brand-title">
              J<span>K</span>
            </span>

            <span className="navbar__brand-sub">
              Premium Collection
            </span>
          </a>

          <div className="navbar__actions">

            <ul
              className="navbar__links"
              role="list"
            >
              <li>
                <a
                  href="#shop"
                  className="navbar__link"
                >
                  Shop
                </a>
              </li>

              <li>
                <a
                  href="#collections"
                  className="navbar__link"
                >
                  Collections
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="navbar__link"
                >
                  About
                </a>
              </li>
            </ul>

            <div className="navbar__divider" />

            <button
              className="navbar__cart-btn"
              onClick={onCartClick}
            >
              {cartIconSvg}

              <span className="navbar__cart-label">
                Cart
              </span>

              <span
                className={`navbar__cart-badge${
                  badgeBump
                    ? " bump"
                    : ""
                }`}
              >
                {cartCount}
              </span>
            </button>
          </div>

          <button
            className="navbar__hamburger"
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <div
          className={`navbar__mobile-menu${
            menuOpen ? " open" : ""
          }`}
        >
          <ul
            className="navbar__mobile-links"
            role="list"
          >
            <li>
              <a
                href="#shop"
                className="navbar__mobile-link"
              >
                Shop
              </a>
            </li>

            <li>
              <a
                href="#collections"
                className="navbar__mobile-link"
              >
                Collections
              </a>
            </li>

            <li>
              <a
                href="#about"
                className="navbar__mobile-link"
              >
                About
              </a>
            </li>
          </ul>

          <button
            className="navbar__mobile-cart"
            onClick={onCartClick}
          >
            {cartIconSvg}

            <span>Cart</span>

            <span
              className={`navbar__cart-badge${
                badgeBump
                  ? " bump"
                  : ""
              }`}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}

export default Navbar;