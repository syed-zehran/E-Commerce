import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white mt-5 pt-4 pb-4">
      <div className="container text-center text-md-start">
        <div className="row">

          {/* About Section */}
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase">E-Shop</h5>
            <p>Your one-stop shop for the latest smartphones and gadgets. We bring you the best products at unbeatable prices with fast delivery.</p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white text-decoration-none">Home</a></li>
              <li><a href="/shop" className="text-white text-decoration-none">Shop</a></li>
              <li><a href="/cart" className="text-white text-decoration-none">Cart</a></li>
              <li><a href="/contact" className="text-white text-decoration-none">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase">Contact Us</h5>
            <p><i className="bi bi-geo-alt-fill"></i> 123 Market Street, City</p>
            <p><i className="bi bi-envelope-fill"></i> support@eshop.com</p>
            <p><i className="bi bi-telephone-fill"></i> +91 98765 43210</p>
            <div>
              <a href="#" className="text-white me-3"><i className="bi bi-facebook fs-5"></i></a>
              <a href="#" className="text-white me-3"><i className="bi bi-twitter fs-5"></i></a>
              <a href="#" className="text-white me-3"><i className="bi bi-instagram fs-5"></i></a>
              <a href="#" className="text-white"><i className="bi bi-linkedin fs-5"></i></a>
            </div>
          </div>

        </div>
      </div>
      <div className="text-center mt-3">
        <small>&copy; 2025 E-Shop. All rights reserved.</small>
      </div>
    </footer>
  );
}

export default Footer;
