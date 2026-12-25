import React, { useState } from "react";
import PageBanner from "../UI/PageBanner";
import MainTitle from "../UI/MainTitle";
import Reveal from "../UI/Reveal";
import Button from "../UI/Button";
import style from "./Contact.module.css";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const changeHandler = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const submitHandler = (event) => {
    event.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <PageBanner title="Contact" subtitle="We are here for orders, restocks, and fan questions" />
      <section className="my-5">
        <Reveal>
          <MainTitle name="Send a message" />
        </Reveal>
        <div className="container">
          <div className="row">
            <div className="col-md-5 mb-4">
              <Reveal>
                <div className={style.card}>
                  <h4>Beso Store</h4>
                  <p><i className="fa-solid fa-location-dot"></i> Cairo, Egypt</p>
                  <p><i className="fa-solid fa-clock"></i> Open daily 10:00 - 22:00</p>
                  <p><i className="fa-solid fa-envelope"></i> hello@besostore.com</p>
                  <p><i className="fa-solid fa-phone"></i> +20 100 000 0000</p>
                </div>
              </Reveal>
            </div>
            <div className="col-md-7">
              <Reveal delay={80}>
                <div className={style.card}>
                  {sent ? (
                    <div className={style.thanksBox}>
                      <i className="fa-solid fa-circle-check"></i>
                      <h4 className={style.thanks}>
                        Thanks. We received your message and will reply soon.
                      </h4>
                      <Button name="Send another message" onClick={() => setSent(false)} />
                    </div>
                  ) : (
                    <form onSubmit={submitHandler}>
                      <label>
                        Your name
                        <input
                          name="name"
                          value={form.name}
                          onChange={changeHandler}
                          placeholder="Your name"
                          required
                        />
                      </label>
                      <label>
                        Your email
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={changeHandler}
                          placeholder="Your email"
                          required
                        />
                      </label>
                      <label>
                        Your message
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={changeHandler}
                          placeholder="Your message"
                          rows="5"
                          required
                        />
                      </label>
                      <Button name="Send Message" type="submit" />
                    </form>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
