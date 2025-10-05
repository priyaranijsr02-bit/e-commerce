import React from "react";
import { useGlobal } from "./GlobalState";
import { Link } from "react-router-dom";

export default function Cart() {
  const { state, dispatch } = useGlobal();
  const total = state.cart.reduce((sum, item) => sum + item.price, 0);
  return (
    <div>
      <h2>Cart</h2>
      {state.cart.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <ul>
          {state.cart.map((item) => (
            <li key={item.id}>
              {item.name} - ${item.price}
              <button onClick={() => dispatch({ type: "REMOVE_FROM_CART", id: item.id })}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      <p>Total: ${total}</p>
      <Link to="/billing"><button disabled={state.cart.length === 0}>Proceed to Billing</button></Link>
    </div>
  );
}
