import React from "react";
import "./Slider.css";

import logo1 from "../assets/logo.png.png";
import logo2 from "../assets/logo2.svg.png";
import logo3 from "../assets/logo3.png.png";
import logo4 from "../assets/logo4.png.png";
import logo5 from "../assets/logo5.png.png";
import logo6 from "../assets/logo6.png.png";

const logos = [logo1, logo2, logo3, logo4, logo5, logo6];

const LogoSlider = () => {
  return (
    <section className="logo-section">
      <div className="logo-track">
        {[...logos, ...logos, ...logos].map((logo, index) => (
          <div key={index} className="logo-slide">
            <img src={logo} alt={`logo-${index}`} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default LogoSlider;
