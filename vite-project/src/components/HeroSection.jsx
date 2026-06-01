import React from "react";
import "./HeroSection.css";
import Slider from "./Slider";
const HeroSection = () => {
  return (
    // <section className="hero">
    //   <div className="hero-overlay"></div>

    //   <div className="hero-content">
    //     <h1>Empower your</h1>

    //     <h2>
    //       <span className="gradient-text">
    //         IT business with <span className="span1">Gorelo</span>
    //       </span>
    //     </h2>

    //     <div className="hero-buttons">
    //       <button className="btn-primary">Get Started</button>

    //       <button className="btn-secondary">Learn More</button>
    //     </div>
    //   </div>

    //   <div className="dashboard-container">
    //     <img
    //       src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
    //       alt="dashboard"
    //       className="dashboard-image"
    //     />
    //   </div>

    //   <div>
    //     <Slider/>
    //   </div>
    // </section>


 
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1>Empower your</h1>

        <h2>
          <span className="gradient-text1">
            IT business with <span className="span1">Gorelo</span>
          </span>
        </h2>

        <div className="hero-buttons">
          <button className="btn-primary">Get Started</button>
          <button className="btn-secondary">Learn More</button>
        </div>
      </div>

      <Slider />
    </section>
  );
};


export default HeroSection;
