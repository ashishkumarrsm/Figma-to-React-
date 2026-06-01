import React from "react";
import "./Header.css";
const Header = () => {
  return (
   
   
       <div className="header">
      <div className="logo">
        <img src="../src/assets/main-logo.svg.png" alt="Logo" />
        
      </div>
      <div className="navigation">
        <ul>
          <li>Home</li>
          <li>
            <select name="features" id="features">
              <option value="">Features</option>
              <option value="feature1">Feature 1</option>
              <option value="feature2">Feature 2</option>
            </select>
          </li>
          <li>Pricing</li>
          <li>About</li>
          <li>
            <select name="resources" id="resources">
              <option value="">Resources 1</option>
              <option value="resource1">Resources 2</option>
              <option value="resource2">Resources 3</option>
            </select>
          </li>
        </ul>
      </div>
      <div className="btn">
        <button className="login btn-btn">Sign In</button>
        <button className="signup btn-btn"> Get Started</button>
      </div>
   
    </div>
     
  );
};

export default Header;
