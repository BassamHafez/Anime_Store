import React from "react";
import { Link } from "react-router-dom";
import Reveal from "../../UI/Reveal";
import Button from "../../UI/Button";
import style from "./PromoBanner.module.css";
import funkoDesktop from "../../../images/FUNKO-B2G1-DESKTOP.jpg";
import funkoMobile from "../../../images/FUNKO-B2G1-MOB.jpg";
import mangaBanner from "../../../images/hp1_1299x500_crop_center.webp";

const PromoBanner = () => {
  return (
    <>
      <Reveal>
        <section className={`${style.promo} my-5`}>
          <Link to="/store?category=mystery" className={style.promoLink}>
            <picture>
              <source media="(max-width: 768px)" srcSet={funkoMobile} />
              <img src={funkoDesktop} alt="Buy 2 Funko get 1 mystery box" />
            </picture>
          </Link>
        </section>
      </Reveal>

      <Reveal>
        <section className="my-5">
          <div className={`container ${style.manga}`}>
            <img src={mangaBanner} alt="Hell's Paradise manga books" className="w-100" />
            <div className={style.mangaAction}>
              <Button name="Shop Box Sets" to="/store?category=boxsets" />
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
};

export default PromoBanner;
