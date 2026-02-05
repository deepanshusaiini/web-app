import React, { useState } from "react";
function Cart() {
  // const items = JSON.parse(localStorage.getItem("cartItems")) || [];
  // console.log('sp is', items);

  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cartItems")) || []
  );

  const handleClearAll = () => {
    localStorage.removeItem("cartItems"); // Clears everything for the domain
    console.log("cartiems-", localStorage.getItem("cartItems"));
    console.log("crt items demo- ", localStorage.getItem("cartItemDemo"));
    setCartItems([]);
  };

  return (
    <div>
      <h2>cart</h2>
      {cartItems.length === 0 ? (
        <p> No item </p>
      ) : (
        <>
          {cartItems.map((content) => {
            return content.map((item) => (
              <li>
                {item.name}-Quantity:{item.quantity}
              </li>
            ));
          })}
          <button onClick={() => handleClearAll()}>Clear Cart</button>
          {/* <button onCick={clearCart}>login</button> */}
        </>
      )}
    </div>
  );
}

export default Cart;
