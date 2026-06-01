import React from "react";
import "./Integrations.css";

import { FaDropbox, FaCloud } from "react-icons/fa";
import { SiXero } from "react-icons/si";

import rightBg from "../assets/Rodmao.png";

const Integrations = () => {
  return (
    <section className="integration">
      <div className="integration-header">
        <h2>Make productivity easier with 50+</h2>

        <span className="gradient-badge">
          Integrations
        </span>

        <p>
          Unlock endless possibilities and streamline your operations by
          connecting with the tools and platforms you already use.
        </p>

        <button className="integration-btn">
          Start Your Journey
        </button>
      </div>

      <div className="integration-wrapper">
        <img
          src={rightBg}
          alt="integration background"
          className="right-bg"
        />
      </div>
    </section>
  );
};

export default Integrations;