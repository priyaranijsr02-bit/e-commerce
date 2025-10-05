import React from "react";
import { useGlobal } from "./GlobalState";

export default function ProductCard({ product }) {
  const { state, dispatch } = useGlobal();
  const inCart = state.cart.some((item) => item.id === product.id);
  const inFav = state.favourites.some((item) => item.id === product.id);
  return (
    <div style={{ border: "1px solid #ccc", padding: 16, width: 180 }}>
      <img src={product.image} alt={product.name} width={100} height={100} />
      <h4>{product.name}</h4>
      <p>${product.price}</p>
      <button onClick={() => dispatch({ type: inCart ? "REMOVE_FROM_CART" : "ADD_TO_CART", id: product.id, product })}>
        {inCart ? "Remove from Cart" : "Add to Cart"}
      </button>
      <button onClick={() => dispatch({ type: inFav ? "REMOVE_FROM_FAV" : "ADD_TO_FAV", id: product.id, product })}>
        {inFav ? "Remove Favourite" : "Add to Favourites"}
      </button>
    </div>
  );
}
