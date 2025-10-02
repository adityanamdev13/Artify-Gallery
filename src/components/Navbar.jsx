import React from "react";
import {  NavLink } from "react-router-dom";
import { RiHome2Line, RiLockLine , RiArtboardLine, RiStarLine, RiInformationLine, RiSearchLine } from 'react-icons/ri'; // Importing required icons

const Navbar = () => {
  return (
    <header className="box-shadow">
      <div className="navbar bg-body-tertiary border-bottom">
        <div className="container-fluid">
          <div className=" fw-bold logo ">
            Arti
            <span className="color-crimson">
              fy. <sub>{`{Gallery}`}</sub>
            </span>
          </div>
          <form className="d-flex mx-3" role="search">
            <input
              className="form-control me-2 mt-3 box-shadow"
              type="search"
              placeholder="Search here for images..."
              aria-label="Search"
            />
            <button className="btn btn-search mt-3" type="submit">
              <RiSearchLine />
            </button>
          </form>
        </div>
      </div>
      <nav className="navbar navbar-expand-lg fontSize">
  <div className="container-fluid d-flex justify-content-center itsok">
    <ul className="navbar-nav gap">
        <li className="nav-item">
          <NavLink className="nav-link " to="/">
            <RiHome2Line /> Home
          </NavLink>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            <RiArtboardLine /> Categories
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Modern Art</a></li>
            <li><a className="dropdown-item" href="#">Classics</a></li>
            <li><a className="dropdown-item" href="#">Sculptures</a></li>
          </ul>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/fav">
            <RiStarLine /> Favourites
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/privacy-policy">
          <RiLockLine /> Privacy Policy
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/about-us">
            <RiInformationLine /> About Us
          </NavLink>
        </li>
       
      </ul>
    </div>
</nav>

    </header>
  );
};

export default Navbar;
