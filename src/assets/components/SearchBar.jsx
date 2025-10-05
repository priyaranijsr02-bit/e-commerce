import React from "react";
import { useGlobal } from "./GlobalState";

export default function SearchBar() {
  const { state, dispatch } = useGlobal();
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={state.search}
      onChange={e => dispatch({ type: "SET_SEARCH", value: e.target.value })}
      style={{
        marginBottom: 24,
        padding: '16px 24px',
        width: '100%',
        maxWidth: '100%',
        fontSize: '1.3rem',
        borderRadius: 12,
        border: '2px solid #2193b0',
        background: '#f4faff',
        color: '#0f2027',
        boxSizing: 'border-box',
        boxShadow: '0 2px 12px 0 #2193b022',
      }}
    />
  );
}