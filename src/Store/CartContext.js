import { createContext } from "react";

const CardContext = createContext({
  products: [],
  totalAmount: 0,
  addProduct: (product) => {},
  removeProduct: (id) => {},
  removeSelectedProduct: (id) => {},
  updateAmount: (id, amount) => {},
  clearCart: () => {},
});

export default CardContext;
