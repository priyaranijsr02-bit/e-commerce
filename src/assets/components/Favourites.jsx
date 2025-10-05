import React from "react";
import { useGlobal } from "./GlobalState";

export default function Favourites() {
  const { state, dispatch } = useGlobal();
  return (
    <div>
      <h2>Favourites</h2>
      {state.favourites.length === 0 ? (
        <p>No favourites yet.</p>
      ) : (
        <ul>
          {state.favourites.map((item) => (
            <li key={item.id}>
              {item.name} - ${item.price}
              <button onClick={() => dispatch({ type: "REMOVE_FROM_FAV", id: item.id })}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
