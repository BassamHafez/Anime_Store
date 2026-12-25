import React from "react";
import { Link } from "react-router-dom";
import MainTitle from "../../UI/MainTitle";
import Reveal from "../../UI/Reveal";
import { PRODUCT_CATEGORIES } from "../../../data/products";
import style from "./ShopByCategory.module.css";

const ShopByCategory = () => {
  return (
    <section className="my-5">
      <Reveal>
        <MainTitle name="Shop by category" />
      </Reveal>
      <div className="container">
        <div className="row">
          {PRODUCT_CATEGORIES.map((category, index) => (
            <div className="col-6 col-md-4 col-lg-2 mb-4" key={category.id}>
              <Reveal delay={index * 80}>
                <Link
                  to={`/store?category=${category.id}`}
                  className={style.card}
                >
                  <i className={category.icon}></i>
                  <h5>{category.name}</h5>
                </Link>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopByCategory;
