import React, { useEffect, useRef, useState } from "react";
import style from "./Header.module.css";
import Button from "../../UI/Button.js";
import headerVideo from "../../../videos/loffybg.mp4";
import Loading from "../../UI/Loading.jsx";

const Header = () => {
  const [isLoading, setIsLoading] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    const handleLoadedData = () => {
      setIsLoading(false);
    };
    const videoElement = videoRef.current;
    if (videoElement) {
      videoElement.addEventListener("canplaythrough", handleLoadedData);
    }
    const fallback = setTimeout(() => setIsLoading(false), 3500);

    return () => {
      clearTimeout(fallback);
      if (videoElement) {
        videoElement.removeEventListener("canplaythrough", handleLoadedData);
      }
    };
  }, []);

  return (
    <>
      {isLoading && <Loading />}
      <header className={style.header}>
        <div className={style.headerLayer}></div>
        <video ref={videoRef} autoPlay loop muted playsInline className={style.headerBg}>
          <source src={headerVideo} type="video/mp4"></source>
        </video>
        <div className={style.content}>
          <p className={style.kicker}>Anime merch in Egypt</p>
          <h1>Welcome to Beso Store</h1>
          <h6>Figures, apparel, box sets, and mystery boxes in one place.</h6>
          <Button name="Shop Now" to="/store" />
        </div>
      </header>
    </>
  );
};

export default Header;
