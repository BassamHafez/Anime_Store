import React, { useState } from "react";
import MainTitle from "../../UI/MainTitle";
import Reveal from "../../UI/Reveal";
import Button from "../../UI/Button";
import style from "./Newsletter.module.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submitHandler = (event) => {
    event.preventDefault();
    if (!email.trim()) {
      return;
    }
    setSent(true);
    setEmail("");
  };

  return (
    <section className="my-5">
      <Reveal>
        <MainTitle name="Join the fan list" />
        <div className={`container ${style.box}`}>
          <p>Get drop alerts for new figures, restocks, and mystery boxes.</p>
          {sent ? (
            <h5 className={style.thanks}>You are on the list. See you at the next drop.</h5>
          ) : (
            <form className={style.form} onSubmit={submitHandler}>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email"
                required
              />
              <Button name="Subscribe" type="submit" />
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
};

export default Newsletter;
