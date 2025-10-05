import React from "react";
import { useGlobal } from "./GlobalState";
import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";

export default function ProductList() {
  const { state } = useGlobal();
  const filtered = state.products.filter((p) =>
    p.name.toLowerCase().includes(state.search.toLowerCase())
  );
  return (
    <div>
      <h2>Products</h2>
      {/* <SearchBar /> */}
      <div className="product-list" style={{ justifyContent: "center", width: "100%" }}>
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
