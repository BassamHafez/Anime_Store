import React, { useContext, useState } from "react";
import PageBanner from "../UI/PageBanner";
import MainTitle from "../UI/MainTitle";
import Reveal from "../UI/Reveal";
import Button from "../UI/Button";
import CartContext from "../../Store/CartContext";
import { formatPrice } from "../../data/products";
import style from "./Checkout.module.css";

const Checkout = () => {
  const cartCtx = useContext(CartContext);
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
  });

  const changeHandler = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const submitHandler = (event) => {
    event.preventDefault();
    setOrderId(`BESO-${Date.now().toString().slice(-6)}`);
    cartCtx.clearCart();
    setPlaced(true);
  };

  if (placed) {
    return (
      <>
        <PageBanner title="Order placed" subtitle="Your merch is on the way" />
        <section className="my-5 text-center">
          <Reveal>
            <div className={style.success}>
              <i className="fa-solid fa-circle-check"></i>
              <h3 className={style.thanks}>Thank you. Your order was received.</h3>
              <p>Order number: {orderId}</p>
              <p>We will contact you to confirm delivery in Egypt.</p>
              <Button name="Keep Shopping" to="/store" />
            </div>
          </Reveal>
        </section>
      </>
    );
  }

  if (cartCtx.products.length === 0) {
    return (
      <>
        <PageBanner title="Checkout" subtitle="Your cart is waiting for merch" />
        <section className="my-5 text-center">
          <h3 className={style.thanks}>Your cart is empty</h3>
          <p>Add a few items before checking out.</p>
          <Button name="Go to Store" to="/store" />
        </section>
      </>
    );
  }

  return (
    <>
      <PageBanner title="Checkout" subtitle="Confirm your order and delivery details" />
      <section className="my-5">
        <Reveal>
          <MainTitle name="Complete your order" />
        </Reveal>
        <div className="container">
          <div className="row">
            <div className="col-md-6 mb-4">
              <Reveal>
                <div className={style.card}>
                  <h4>Order summary</h4>
                  <ul>
                    {cartCtx.products.map((product) => (
                      <li key={product.id}>
                        <img src={product.src} alt={product.name} />
                        <div>
                          <strong>{product.name}</strong>
                          <span>
                            {product.amount} x {formatPrice(product.price)}
                          </span>
                        </div>
                        <em>{formatPrice(product.amount * product.price)}</em>
                      </li>
                    ))}
                  </ul>
                  <h5>Total {formatPrice(cartCtx.totalAmount)}</h5>
                  <p className={style.note}>Cash on delivery available across Egypt.</p>
                </div>
              </Reveal>
            </div>
            <div className="col-md-6">
              <Reveal delay={80}>
                <div className={style.card}>
                  <h4>Delivery details</h4>
                  <form onSubmit={submitHandler}>
                    <label>
                      Full name
                      <input
                        name="name"
                        value={form.name}
                        onChange={changeHandler}
                        placeholder="Full name"
                        required
                      />
                    </label>
                    <label>
                      Phone number
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={changeHandler}
                        placeholder="Phone number"
                        required
                      />
                    </label>
                    <label>
                      City
                      <input
                        name="city"
                        value={form.city}
                        onChange={changeHandler}
                        placeholder="City"
                        required
                      />
                    </label>
                    <label>
                      Street address
                      <textarea
                        name="address"
                        value={form.address}
                        onChange={changeHandler}
                        placeholder="Street address"
                        rows="4"
                        required
                      />
                    </label>
                    <Button name="Place Order" type="submit" />
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Checkout;
