import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Collapse } from "bootstrap";
import style from "./Nav.module.css";
import HeaderCardButton from "./HeaderCardButton.js";

const Nav = () => {
  const [changeColor, setChangeColor] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setChangeColor(window.scrollY > 1);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    const collapse = document.getElementById("navbarSupportedContent");
    if (!collapse) {
      return undefined;
    }
    const handleShown = () => setMenuOpen(true);
    const handleHidden = () => setMenuOpen(false);
    collapse.addEventListener("shown.bs.collapse", handleShown);
    collapse.addEventListener("hidden.bs.collapse", handleHidden);
    return () => {
      collapse.removeEventListener("shown.bs.collapse", handleShown);
      collapse.removeEventListener("hidden.bs.collapse", handleHidden);
    };
  }, []);

  useEffect(() => {
    const collapse = document.getElementById("navbarSupportedContent");
    if (collapse && collapse.classList.contains("show")) {
      Collapse.getOrCreateInstance(collapse).hide();
    }
    setMenuOpen(false);
  }, [location.pathname]);

  let navClass =
    !isHome || changeColor || menuOpen ? style.nav_colored : style.nav_not_colored;

  return (
    <div className={style.nav_container}>
      <nav className={`${navClass} ${style.navbar} navbar navbar-expand-lg navbar-dark fixed-top z-2`}>
        <div className="container-fluid">
          <NavLink to="/" className={style.brand}>
            Beso Store
          </NavLink>
          <div className={style.navActions}>
            <HeaderCardButton />
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mb-2 mb-lg-0">
              <li className={`${style.nav_item} nav-item mx-3`}>
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>
              </li>
              <li className={`${style.nav_item} nav-item mx-3`}>
                <NavLink className="nav-link" to="/store">
                  Store
                </NavLink>
              </li>
              <li className={`${style.nav_item} nav-item mx-3`}>
                <NavLink className="nav-link" to="/contact">
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Nav;
