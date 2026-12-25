import React from "react";
import MainTitle from "../../UI/MainTitle";
import Reveal from "../../UI/Reveal";
import Button from "../../UI/Button";
import ProductItem from "./ProductItem";
import { getNewProducts } from "../../../data/products";

const NewArrivals = () => {
  const products = getNewProducts().slice(0, 6);

  return (
    <section className="my-5">
      <Reveal>
        <MainTitle name="New arrivals" />
      </Reveal>
      <div className="container-fluid">
        <div className="row">
          {products.map((product, index) => (
            <ProductItem
              key={product.id}
              id={product.id}
              product={product}
              delay={index * 70}
            />
          ))}
        </div>
      </div>
      <div className="text-center my-4">
        <Button name="View All" to="/store" />
      </div>
    </section>
  );
};

export default NewArrivals;
