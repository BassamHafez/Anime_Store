import style from "./Loading.module.css";

const Loading = () => {
  return (
    <div className={style.overlay} role="status" aria-live="polite">
      <i className="fa-solid fa-spinner fa-spin"></i>
      <span>Loading Beso Store...</span>
    </div>
  );
};

export default Loading;
