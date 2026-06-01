import React from "react";
import "./Feature.css";
import FeatureCard from "./FeatureCard";
const Feature = () => {
  return (
    <>
      <section className="feature">
        {/* Top Feature */}
        <div className="feature-top">
          <h2 className="heading">
            And all the
            <span className="feature-highlight">features</span>
            <br />
            you've come to expect
          </h2>
          <p className="feature-text">
            Experience the best features that you've come to expect from our
            product. experience the best features that you've come to expect
            from our product.
          </p>
        </div>

        {/* Feature Card */}
        <div className="">
          <FeatureCard/>
        </div>

      </section>
    </>
  );
};

export default Feature;
