import React from "react";
import { Link } from "react-router-dom";
import style from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={style.footer}>
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-4">
            <h3>Beso Store</h3>
            <p>
              The largest website for anime products in Egypt. Figures, bags,
              apparel, stickers, box sets, and mystery boxes in one place.
            </p>
          </div>
          <div className="col-md-4">
            <h4>Explore</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/store">Store</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/checkout">Checkout</Link>
              </li>
            </ul>
          </div>
          <div className="col-md-4">
            <h4>Visit us</h4>
            <p>Cairo, Egypt</p>
            <p>Open daily 10:00 - 22:00</p>
            <div className={style.social}>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" aria-label="TikTok">
                <i className="fa-brands fa-tiktok"></i>
              </a>
            </div>
          </div>
        </div>
        <p className={style.copy}>© 2026 Beso Store. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
