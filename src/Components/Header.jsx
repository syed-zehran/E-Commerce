import React from "react";

const Header = ({cartLength, selectedTab, setSelectedTab }) => {
  return (
    <nav className="navbar navbar-expand-lg nav-container" >
      <div className="container-fluid">
        <a className="navbar-brand fs-2" href="#">
          E-Commerce Project
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a
                className={`nav-link fs-4 ${selectedTab === "Home" && `active`
                  }`}
                aria-current="page"
                href="#" onClick={() => setSelectedTab('Home')}
              >
              <i class="fs-3 bi bi-house-door"></i>
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link fs-4 ${selectedTab === "Cart" && `active`
                  }`}
                href="#" onClick={() => setSelectedTab('Cart')}
              >
                <i className="fs-3 bi bi-cart4"></i><span className="badge text-bg-warning">{cartLength}</span>
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link fs-4 ${selectedTab === "Login" && `active`
                  }`}
                href="#" onClick={() => setSelectedTab('Login')}
              >
              <i class="fs-3 bi bi-person-circle"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
