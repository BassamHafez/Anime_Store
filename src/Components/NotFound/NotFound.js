import React from "react";
import PageBanner from "../UI/PageBanner";
import Button from "../UI/Button";
import style from "./NotFound.module.css";

const NotFound = () => {
  return (
    <>
      <PageBanner title="Page not found" subtitle="This path is off the map" />
      <section className="my-5 text-center">
        <h3 className={style.title}>The page you asked for is missing.</h3>
        <Button name="Back Home" to="/" />
      </section>
    </>
  );
};

export default NotFound;
