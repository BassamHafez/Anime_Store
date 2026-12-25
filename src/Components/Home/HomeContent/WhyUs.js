import React from "react";
import MainTitle from "../../UI/MainTitle";
import Reveal from "../../UI/Reveal";
import style from "./WhyUs.module.css";

const FEATURES = [
  {
    icon: "fa-solid fa-truck-fast",
    title: "Egypt delivery",
    text: "Fast shipping across Egypt so your merch arrives ready to unbox.",
  },
  {
    icon: "fa-solid fa-certificate",
    title: "Fan-picked goods",
    text: "Figures, apparel, and box sets chosen for collectors and casual fans.",
  },
  {
    icon: "fa-solid fa-gift",
    title: "Mystery boxes",
    text: "Bronze to platinum surprise packs with more value than the price.",
  },
  {
    icon: "fa-solid fa-headset",
    title: "Easy support",
    text: "Questions about an order or a product? Reach us from the contact page.",
  },
];

const WhyUs = () => {
  return (
    <section className="my-5">
      <Reveal>
        <MainTitle name="Why Beso Store" />
      </Reveal>
      <div className="container">
        <div className="row">
          {FEATURES.map((feature, index) => (
            <div className="col-sm-6 col-lg-3 mb-4" key={feature.title}>
              <Reveal delay={index * 90}>
                <div className={style.card}>
                  <i className={feature.icon}></i>
                  <h4>{feature.title}</h4>
                  <p>{feature.text}</p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
