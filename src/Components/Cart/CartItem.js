import React from "react";
import style from "./CartItem.module.css";
import QuantityStepper from "../UI/QuantityStepper";
import { formatPrice } from "../../data/products";

const CartItem = (props) => {
  return (
    <div className={`${style.offcanvas_body_cart} mb-2 container`}>
      <div className={`${style.offcanvas_body_cart_container} row`}>
        <div className={`${style.offcanvas_body_cart_img} col-sm-5`}>
          <img
            src={props.product.src}
            className="w-100"
            alt={props.product.name}
          />
        </div>
        <div className={`${style.offcanvas_body_cart_caption} col-sm-7 p-2`}>
          <h5>{props.product.name}</h5>
          <h6>{formatPrice(props.product.price)}</h6>
          <p className={style.lineTotal}>
            Line total {formatPrice(props.product.price * props.product.amount)}
          </p>
          <div className={style.stepperWrap}>
            <QuantityStepper
              value={props.product.amount}
              onChange={props.onAmountChange}
            />
          </div>
          <div className={style.trash_container}>
            <button className={style.trash} onClick={props.onDelete} aria-label={`Delete ${props.product.name}`}>
              <i className="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
