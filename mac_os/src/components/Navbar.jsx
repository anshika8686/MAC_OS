import React from "react";
import "./Navbar.scss";
import DateTime from "./DateTime";

const Navbar = () => {
  return (
    <div>
      <nav>
        <div className="left">
          <div className="nav-icon apple-icon">
            <img src="./navbar-icons/apple.svg" alt="apple-icon"></img>
          </div>

          <div className="nav-item">
            <p>Anshika Goyal</p>
          </div>

          <div className="nav-item">
            <p>File</p>
          </div>

          <div className="nav-item">
            <p>Window</p>
          </div>

          <div className="nav-item">
            <p>Terminal</p>
          </div>
        </div>
        <div className="right">

          <div className="nav-icon">
            <img src="./navbar-icons/wifi.svg" alt="wifi-icon"></img>
          </div>

          <div className="nav-item">
            <DateTime/>
          </div>

        </div>
      </nav>
    </div>
  );
};

export default Navbar;
