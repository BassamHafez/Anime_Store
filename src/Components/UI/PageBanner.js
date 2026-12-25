import React from "react";
import style from "./PageBanner.module.css";
import bannerImg from "../../images/Crossfire PC Wallpaper 1080p.jpeg";

const PageBanner = ({ title, subtitle }) => {
  return (
    <section className={style.banner}>
      <img src={bannerImg} alt="" className={style.bannerImg} />
      <div className={style.layer}></div>
      <div className={style.content}>
        <h1>{title}</h1>
        {subtitle && <h6>{subtitle}</h6>}
      </div>
    </section>
  );
};

export default PageBanner;
