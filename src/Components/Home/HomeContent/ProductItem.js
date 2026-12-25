import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import style from "./ProductItem.module.css";
import Button from "../../UI/Button";
import Form from "./Form.js";
import Reveal from "../../UI/Reveal";
import CardContext from "../../../Store/CartContext";
import ToastContext from "../../../Store/ToastContext";
import { formatPrice } from "../../../data/products";

const ProductItem = (props) => {
  const cartCtx = useContext(CardContext);
  const toastCtx = useContext(ToastContext);

  const onAddToCard = (amount) => {
    const currentAmount =
      cartCtx.products.find((item) => item.id === props.product.id)?.amount || 0;
    if (currentAmount >= 5) {
      toastCtx.showToast("Maximum quantity is 5");
      return;
    }
    cartCtx.addProduct({
      id: props.product.id,
      name: props.product.name,
      amount: amount,
      src: props.product.src_one,
      price: props.product.price,
    });
    toastCtx.showToast(`${props.product.name} added to cart`);
  };

  const [hoverProduct, setHoverProduct] = useState(false);

  return (
    <div className={`${style.category} col-sm-6 col-md-4`}>
      <Reveal delay={props.delay || 0}>
        <div className={`${style.category_container} my-4`}>
          <div
            className={style.prod_img_div}
            onMouseEnter={() => setHoverProduct(true)}
            onMouseLeave={() => setHoverProduct(false)}
          >
            <Link to={`/product/${props.product.id}`}>
              <img
                src={
                  props.product.src_two
                    ? hoverProduct
                      ? props.product.src_two
                      : props.product.src_one
                    : props.product.src_one
                }
                className={style.prod_img}
                alt={props.product.name}
              />
            </Link>
            <div className={style.img_layer}>
              <Button name="View details" to={`/product/${props.product.id}`} />
            </div>
            {props.product.new ? (
              <span className={`${style.badge} badge rounded-pill`}>New</span>
            ) : (
              ""
            )}
          </div>

          <div className={style.caption}>
            <Link to={`/product/${props.product.id}`}>
              <h4>{props.product.name}</h4>
            </Link>
            <span>{formatPrice(props.product.price)}</span>
          </div>
          <Form productId={props.product.id} onAddToCard={onAddToCard} />
        </div>
      </Reveal>
    </div>
  );
};

export default ProductItem;
