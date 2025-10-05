import React from "react";
import { useGlobal } from "./GlobalState";

export default function Billing() {
  const { state, dispatch } = useGlobal();
  const total = state.cart.reduce((sum, item) => sum + item.price, 0);
  function handlePay() {
    alert("Payment successful! Thank you for your purchase.");
    dispatch({ type: "CLEAR_CART" });
  }
  return (
    <div>
      <h2>Billing</h2>
      <ul>
        {state.cart.map((item) => (
          <li key={item.id}>{item.name} - ${item.price}</li>
        ))}
      </ul>
      <p>Total: ${total}</p>
      <button onClick={handlePay} disabled={state.cart.length === 0}>Pay Now</button>
    </div>
  );
}
