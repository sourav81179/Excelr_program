import React from "react";

function ProductList({ products, cart, toggleCart }) {
  return (
    <div>
      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        products.map((p) => {
          const inCart = cart.find((item) => item.id === p.id);
          return (
            <div>
              <h3>{p.name}</h3>
              <p>Category: {p.category}</p>
              <p>Price: ₹{p.price}</p>
              <button onClick={() => toggleCart(p)}>
                {inCart ? "Remove" : "Add to Cart"}
              </button>
            </div>
          );
        })
      )}
    </div>
  );
}

export default ProductList;
