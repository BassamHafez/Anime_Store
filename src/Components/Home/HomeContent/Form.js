import React, { useState } from "react";
import Button from "../../UI/Button";
import QuantityStepper from "../../UI/QuantityStepper";
import style from "./Form.module.css";

const Form = (props) => {
  const [amount, setAmount] = useState(1);

  const submitHandler = (e) => {
    e.preventDefault();
    props.onAddToCard(amount);
  };

  return (
    <form className={style.form} onSubmit={submitHandler}>
      <QuantityStepper
        id={"Amount_" + props.productId}
        value={amount}
        onChange={setAmount}
      />
      <Button name="Add to Cart" type="submit" />
    </form>
  );
};

export default Form;
