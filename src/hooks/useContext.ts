import { useContext } from "react";
import { CartContext } from "../context/ContextProvider";

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a ContextProvider");
  }

  return context;
}
