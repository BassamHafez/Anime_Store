import React, { Fragment, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Offcanvas } from "bootstrap";
import style from "./Cart.module.css";
import Button from "../UI/Button.js";
import CartContext from "../../Store/CartContext.js";
import CartItem from "./CartItem";
import { formatPrice } from "../../data/products";

const Cart = () => {
  const cartCtx = useContext(CartContext);
  const navigate = useNavigate();

  const hasProducts = cartCtx.products.length > 0;
  const itemCount = cartCtx.products.reduce((sum, product) => sum + product.amount, 0);

  const onAmountChange = (id, amount) => {
    cartCtx.updateAmount(id, amount);
  };
  const onDeleteHandler = (id) => {
    cartCtx.removeSelectedProduct(id);
  };

  const closeCart = () => {
    const cartPanel = document.getElementById("offcanvasExample");
    if (cartPanel) {
      Offcanvas.getOrCreateInstance(cartPanel).hide();
    }
  };

  const orderHandler = () => {
    closeCart();
    navigate("/checkout");
  };

  const shopHandler = () => {
    closeCart();
    navigate("/store");
  };

  const ctxProducts = cartCtx.products.map((product) => {
    return (
      <CartItem
        onDelete={onDeleteHandler.bind(null, product.id)}
        onAmountChange={onAmountChange.bind(null, product.id)}
        key={product.id}
        product={product}
      />
    );
  });

  return (
    <Fragment>
      <div
        className={`${style.off_canvas} offcanvas offcanvas-start`}
        tabIndex="-1"
        id="offcanvasExample"
        aria-labelledby="offcanvasExampleLabel"
      >
        <div className={`${style.off_canvas_header} offcanvas-header`}>
          <h5 className="offcanvas-title" id="offcanvasExampleLabel">
            Your Cart {hasProducts ? `(${itemCount})` : ""}
          </h5>
          <button
            type="button"
            className=" btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>

        <div className="offcanvas-body py-4">
          {hasProducts ? (
            <ul className="px-0">{ctxProducts}</ul>
          ) : (
            <div className={style.empty}>
              <i className="fa-solid fa-bag-shopping"></i>
              <h5>Your cart is empty</h5>
              <p>Add a figure, bag, or mystery box to get started.</p>
              <Button name="Browse store" onClick={shopHandler} />
            </div>
          )}
        </div>

        {hasProducts && (
          <div
            className={`${style.offcanvas_footer}  offcanvas-footer d-flex justify-content-evenly align-items-center`}
          >
            <h5>Total {formatPrice(cartCtx.totalAmount)}</h5>
            <Button name="Checkout" onClick={orderHandler} />
          </div>
        )}
      </div>
    </Fragment>
  );
};

export default Cart;
