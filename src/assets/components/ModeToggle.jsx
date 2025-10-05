import React from "react";
import { useGlobal } from "./GlobalState";

export default function ModeToggle() {
  const { state, dispatch } = useGlobal();
  return (
    <button onClick={() => dispatch({ type: "SET_MODE", mode: state.mode === "light" ? "dark" : "light" })}>
      Switch to {state.mode === "light" ? "Dark" : "Light"} Mode
    </button>
  );
}
