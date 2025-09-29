import React from "react";

const CartItems = ({ id, img, title, text, RemoveCart1 }) => {
  return (
    <div className="mt-3 card h-90" style={{ width: "18rem" }}>
      <img
        src={img}
        className="card-img-top"
        alt={title}
        style={{ height: "10rem", objectFit: "contain", padding: "5px" }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{text}</p>
        <div className="mt-auto">
          <button
            onClick={() => RemoveCart1(id)}
            className="btn btn-warning w-100"
          >
            Remove <i className="bi bi-cart-dash fs-5"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
