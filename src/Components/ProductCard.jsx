import React from "react";
// import galaxy from "../assets/Galaxy-A14-5G.webp";

const ProductCard = ({ id, img, title, text, addToCart }) => {
  return (
    <>
      <div className="card h-100" style={{ width: "18rem" }}>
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
            <a
              href="#"
              className="btn btn-warning w-100"
              onClick={() => addToCart(id, img, title, text)}
            >
              Add To Cart<i className="fs-4 bi bi-cart-plus"></i>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
