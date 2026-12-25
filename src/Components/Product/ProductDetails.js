import React, { useContext, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageBanner from "../UI/PageBanner";
import MainTitle from "../UI/MainTitle";
import Reveal from "../UI/Reveal";
import Button from "../UI/Button";
import QuantityStepper from "../UI/QuantityStepper";
import ProductItem from "../Home/HomeContent/ProductItem";
import CartContext from "../../Store/CartContext";
import ToastContext from "../../Store/ToastContext";
import {
  formatPrice,
  getAnimeLabel,
  getCategoryLabel,
  getProductById,
  getRelatedProducts,
} from "../../data/products";
import style from "./ProductDetails.module.css";

const ProductDetails = () => {
  const { productId } = useParams();
  const product = getProductById(productId);
  const cartCtx = useContext(CartContext);
  const toastCtx = useContext(ToastContext);
  const [amount, setAmount] = useState(1);
  const [activeSrc, setActiveSrc] = useState(product ? product.src_one : "");

  const gallery = useMemo(() => {
    if (!product) {
      return [];
    }
    return [product.src_one, product.src_two].filter(Boolean);
  }, [product]);

  useEffect(() => {
    if (product) {
      setActiveSrc(product.src_one);
      setAmount(1);
    }
  }, [product]);

  if (!product) {
    return (
      <>
        <PageBanner title="Product" subtitle="This item is no longer in the store" />
        <section className="my-5 text-center">
          <h3 className={style.missing}>Product not found</h3>
          <Button name="Back to Store" to="/store" />
        </section>
      </>
    );
  }

  const related = getRelatedProducts(product);

  const addHandler = () => {
    const currentAmount =
      cartCtx.products.find((item) => item.id === product.id)?.amount || 0;
    if (currentAmount >= 5) {
      toastCtx.showToast("Maximum quantity is 5");
      return;
    }
    cartCtx.addProduct({
      id: product.id,
      name: product.name,
      amount: Number(amount),
      src: product.src_one,
      price: product.price,
    });
    toastCtx.showToast(`${product.name} added to cart`);
  };

  return (
    <>
      <PageBanner title={product.name} subtitle="Product details" />
      <section className="my-5">
        <div className="container">
          <nav className={style.crumbs} aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/store">Store</Link>
            <span>/</span>
            <span>{product.name}</span>
          </nav>
          <Reveal>
            <div className={`row ${style.details}`}>
              <div className="col-md-6">
                <div className={style.imageWrap}>
                  <img
                    src={activeSrc || product.src_one}
                    alt={product.name}
                    className={style.mainImage}
                  />
                  {product.new && <span className={style.badge}>New</span>}
                </div>
                {gallery.length > 1 && (
                  <div className={style.thumbs}>
                    {gallery.map((src) => (
                      <button
                        key={src}
                        type="button"
                        className={`${style.thumb} ${
                          activeSrc === src ? style.thumbActive : ""
                        }`}
                        onClick={() => setActiveSrc(src)}
                        aria-label="Show product image"
                      >
                        <img src={src} alt="" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="col-md-6">
                <h2 className={style.name}>{product.name}</h2>
                <p className={style.price}>{formatPrice(product.price)}</p>
                <p className={style.meta}>
                  {getCategoryLabel(product.category)} · {getAnimeLabel(product.anime)}
                </p>
                <p className={style.description}>{product.description}</p>
                <ul className={style.perks}>
                  <li>Ships across Egypt</li>
                  <li>Secure checkout</li>
                  <li>Easy cart updates</li>
                </ul>
                <div className={style.actions}>
                  <QuantityStepper value={amount} onChange={setAmount} />
                  <Button name="Add to Cart" onClick={addHandler} />
                </div>
                <Link to="/store" className={style.back}>
                  Continue shopping
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="my-5">
          <Reveal>
            <MainTitle name="You may also like" />
          </Reveal>
          <div className="container-fluid">
            <div className="row">
              {related.map((item, index) => (
                <ProductItem
                  key={item.id}
                  id={item.id}
                  product={item}
                  delay={index * 70}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default ProductDetails;
