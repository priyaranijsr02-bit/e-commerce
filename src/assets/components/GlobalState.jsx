import React, { createContext, useContext, useReducer } from "react";

const initialState = {
  cart: [],
  favourites: [],
  mode: "light",
  products: [
    { id: 1, name: "T-shirt", price: 20, image: "https://via.placeholder.com/100?text=T-shirt" },
    { id: 2, name: "Jeans", price: 40, image: "https://via.placeholder.com/100?text=Jeans" },
    { id: 3, name: "Sneakers", price: 60, image: "https://via.placeholder.com/100?text=Sneakers" },
    { id: 4, name: "Hat", price: 15, image: "https://via.placeholder.com/100?text=Hat" },
    { id: 5, name: "Jacket", price: 80, image: "https://via.placeholder.com/100?text=Jacket" },
    { id: 6, name: "Sunglasses", price: 25, image: "https://via.placeholder.com/100?text=Sunglasses" },
    { id: 7, name: "Backpack", price: 50, image: "https://via.placeholder.com/100?text=Backpack" },
    { id: 8, name: "Watch", price: 120, image: "https://via.placeholder.com/100?text=Watch" },
    { id: 9, name: "Dress", price: 70, image: "https://via.placeholder.com/100?text=Dress" },
    { id: 10, name: "Shorts", price: 30, image: "https://via.placeholder.com/100?text=Shorts" },
    { id: 11, name: "Sweater", price: 45, image: "https://via.placeholder.com/100?text=Sweater" },
    { id: 12, name: "Boots", price: 90, image: "https://via.placeholder.com/100?text=Boots" },
    { id: 13, name: "Scarf", price: 18, image: "https://via.placeholder.com/100?text=Scarf" },
    { id: 14, name: "Belt", price: 22, image: "https://via.placeholder.com/100?text=Belt" },
    { id: 15, name: "Gloves", price: 16, image: "https://via.placeholder.com/100?text=Gloves" },
    { id: 16, name: "Cap", price: 14, image: "https://via.placeholder.com/100?text=Cap" },
    { id: 17, name: "Sandals", price: 35, image: "https://via.placeholder.com/100?text=Sandals" },
    { id: 18, name: "Coat", price: 110, image: "https://via.placeholder.com/100?text=Coat" },
    { id: 19, name: "Suit", price: 200, image: "https://via.placeholder.com/100?text=Suit" },
    { id: 20, name: "Blazer", price: 95, image: "https://via.placeholder.com/100?text=Blazer" },
  ],
  search: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART":
      if (state.cart.find((item) => item.id === action.product.id)) return state;
      return { ...state, cart: [...state.cart, action.product] };
    case "REMOVE_FROM_CART":
      return { ...state, cart: state.cart.filter((item) => item.id !== action.id) };
    case "ADD_TO_FAV":
      if (state.favourites.find((item) => item.id === action.product.id)) return state;
      return { ...state, favourites: [...state.favourites, action.product] };
    case "REMOVE_FROM_FAV":
      return { ...state, favourites: state.favourites.filter((item) => item.id !== action.id) };
    case "SET_MODE":
      return { ...state, mode: action.mode };
    case "SET_SEARCH":
      return { ...state, search: action.value };
    case "CLEAR_CART":
      return { ...state, cart: [] };
    default:
      return state;
  }
}

const GlobalContext = createContext();

export function GlobalProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <GlobalContext.Provider value={{ state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  );
}

export function useGlobal() {
  return useContext(GlobalContext);
}