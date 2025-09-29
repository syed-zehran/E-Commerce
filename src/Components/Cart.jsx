import React from "react";
import CartItems from "./CartItems";

const Cart = ({ cart, RemoveCart }) => {
  return (
    <div className="container my-4">
      {cart.length !== 0 && (
        <h1 className="text-center pt-1">
          Cart Items <i className="bi bi-cart4"></i>
        </h1>
      )}

      {cart.length === 0 && (
        <h3 className="text-center pt-5">
          Your Cart Is Empty <i className="bi bi-cart2"></i>
        </h3>
      )}

      <div className="row justify-content-center g-4">
        {cart.map((items, index) => (
          <div key={index} className="col-md-3 d-flex justify-content-center">
            <CartItems
              id={items.Id}
              img={items.Image}
              title={items.Title}
              text={items.Text}
              RemoveCart1={RemoveCart}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cart;
