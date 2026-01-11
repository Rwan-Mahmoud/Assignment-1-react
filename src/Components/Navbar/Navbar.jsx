import { NavLink } from "react-router";
import "./Navbar.css";

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg p-4 ">
        <div className="container align-items-center">
          <NavLink className="mb-0 navbar-brandt text-white text-decoration-none h4 fw-bold" to="/">
            START FRAMEWORK
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse " id="navbarNavAltMarkup">
            <div className="navbar-nav ms-auto">
              <NavLink className="nav-link text-white fw-bold h5 mb-0 " aria-current="page" to="/about">
                ABOUT
              </NavLink>
              <NavLink className="nav-link text-white fw-bold h5 mb-0" to="/portfolio">
                PORTFOLIO
              </NavLink>
              <NavLink className="nav-link text-white fw-bold h5 mb-0" to="/contact">
                CONTACT
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
