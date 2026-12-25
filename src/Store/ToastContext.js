import { createContext } from "react";

const ToastContext = createContext({
  showToast: (message) => {},
});

export default ToastContext;
