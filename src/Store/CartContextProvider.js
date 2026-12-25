import React, { useEffect, useReducer } from "react";
import CartContext from "./CartContext";

const CART_STORAGE_KEY = "beso-cart";
const MAX_AMOUNT = 5;

const defaultCartValue = {
  products: [],
  totalAmount: 0,
};

const initCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    if (saved && Array.isArray(saved.products)) {
      return {
        products: saved.products,
        totalAmount: saved.totalAmount || 0,
      };
    }
  } catch (error) {
    return defaultCartValue;
  }
  return defaultCartValue;
};

const cartReducer = (state, action) => {
  if (action.type === "ADD_PRODUCT") {
    const existingCardProductIndex = state.products.findIndex(
      (item) => item.id === action.product.id
    );
    const existingCardProduct = state.products[existingCardProductIndex];
    let updatedProducts;

    if (existingCardProduct) {
      const nextAmount = Math.min(
        MAX_AMOUNT,
        existingCardProduct.amount + action.product.amount
      );
      const addedAmount = nextAmount - existingCardProduct.amount;
      const updatedProduct = {
        ...existingCardProduct,
        amount: nextAmount,
      };
      updatedProducts = [...state.products];
      updatedProducts[existingCardProductIndex] = updatedProduct;
      return {
        products: updatedProducts,
        totalAmount: state.totalAmount + existingCardProduct.price * addedAmount,
      };
    }

    const nextAmount = Math.min(MAX_AMOUNT, action.product.amount);
    updatedProducts = state.products.concat({
      ...action.product,
      amount: nextAmount,
    });

    return {
      products: updatedProducts,
      totalAmount: state.totalAmount + action.product.price * nextAmount,
    };
  }

  if (action.type === "REMOVE_PRODUCT") {
    const existingCardProductIndex = state.products.findIndex(
      (item) => item.id === action.id
    );
    const existingCardProduct = state.products[existingCardProductIndex];
    const updatedTotalAmount = state.totalAmount - existingCardProduct.price;
    let updatedProducts;

    if (existingCardProduct.amount === 1) {
      updatedProducts = state.products.filter(
        (product) => product.id !== action.id
      );
    } else {
      const updatedProduct = {
        ...existingCardProduct,
        amount: existingCardProduct.amount - 1,
      };
      updatedProducts = [...state.products];
      updatedProducts[existingCardProductIndex] = updatedProduct;
    }

    return {
      products: updatedProducts,
      totalAmount: updatedTotalAmount,
    };
  }

  if (action.type === "UPDATE_AMOUNT") {
    const existingCardProductIndex = state.products.findIndex(
      (item) => item.id === action.id
    );
    const existingCardProduct = state.products[existingCardProductIndex];
    if (!existingCardProduct) {
      return state;
    }

    const nextAmount = Math.min(MAX_AMOUNT, Math.max(1, action.amount));
    const updatedProduct = {
      ...existingCardProduct,
      amount: nextAmount,
    };
    const updatedProducts = [...state.products];
    updatedProducts[existingCardProductIndex] = updatedProduct;

    return {
      products: updatedProducts,
      totalAmount:
        state.totalAmount +
        existingCardProduct.price * (nextAmount - existingCardProduct.amount),
    };
  }

  if (action.type === "CLEAR_CART") {
    return defaultCartValue;
  }

  if (action.type === "DELETE_PRODUCT") {
    const existingCardProductIndex = state.products.findIndex(
      (item) => item.id === action.id
    );
    const existingCardProduct = state.products[existingCardProductIndex];
    const updatedTotalAmount =
      state.totalAmount -
      existingCardProduct.price * existingCardProduct.amount;
    let updatedProducts = state.products.filter(
      (product) => product.id !== action.id
    );

    return {
      products: updatedProducts,
      totalAmount: updatedTotalAmount,
    };
  }

  return defaultCartValue;
};

const CartContextProvider = ({ children }) => {
  let [cartState, dispatchCart] = useReducer(cartReducer, defaultCartValue, initCart);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
  }, [cartState]);

  const addProduct = (product) => {
    dispatchCart({ type: "ADD_PRODUCT", product: product });
  };

  const removeProduct = (id) => {
    dispatchCart({ type: "REMOVE_PRODUCT", id: id });
  };

  const removeSelectedProduct = (id) => {
    dispatchCart({ type: "DELETE_PRODUCT", id: id });
  };

  const updateAmount = (id, amount) => {
    dispatchCart({ type: "UPDATE_AMOUNT", id: id, amount: amount });
  };

  const clearCart = () => {
    dispatchCart({ type: "CLEAR_CART" });
  };

  const cartContext = {
    products: cartState.products,
    totalAmount: cartState.totalAmount,
    addProduct: addProduct,
    removeProduct: removeProduct,
    removeSelectedProduct: removeSelectedProduct,
    updateAmount: updateAmount,
    clearCart: clearCart,
  };

  return (
    <CartContext.Provider value={cartContext}>{children}</CartContext.Provider>
  );
};

export default CartContextProvider;
