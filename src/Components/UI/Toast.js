import React, { useEffect } from "react";
import style from "./Toast.module.css";

const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) {
      return undefined;
    }
    const timer = setTimeout(onClose, 2600);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) {
    return null;
  }

  return (
    <div className={style.toast} role="status" aria-live="polite">
      <i className="fa-solid fa-circle-check"></i>
      <span>{toast.message}</span>
      <button type="button" onClick={onClose} aria-label="Dismiss notification">
        <i className="fa-solid fa-xmark"></i>
      </button>
    </div>
  );
};

export default Toast;
