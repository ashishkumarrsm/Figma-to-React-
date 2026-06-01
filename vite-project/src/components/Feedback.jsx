import React from "react";
import "./Feedback.css";
import FeedbackCard from "./FeedbackCard";

const feedbackData = [
  {
    id: 1,
    review:
      "The user-friendly GUI, overall performance, and abundance of functionality offered by Gorelo, all at a reasonable price, appeal to me. Additionally, the product's development team is motivated, receptive, and committed to expansion.",
    name: "Jake",
    company: "Outside Tech",
    logo: "https://cdn-icons-png.flaticon.com/512/847/847969.png",
  },

  {
    id: 2,
    review:
      "We tried Gorelo and set up the basics in a weekend. With Gorelo, we can track all our tasks, including admin, and it integrates with Xero seamlessly.",
    name: "Russell",
    company: "Zero Point Networks",
    logo: "https://cdn-icons-png.flaticon.com/512/847/847969.png",
  },

  {
    id: 3,
    review:
      "We had been through many PSAs and individual SaaS apps till we came across Gorelo. What a breath of fresh air! Our techs and managers finally enjoy using a PSA.",
    name: "Neil",
    company: "IPAU",
    logo: "https://cdn-icons-png.flaticon.com/512/847/847969.png",
  },

  {
    id: 4,
    review:
      "Gorelo has significantly streamlined our managed offering by automating routine tasks, integrating our operations, and improving overall efficiency.",
    name: "Kris",
    company: "Jorgensen IT",
    logo: "https://cdn-icons-png.flaticon.com/512/847/847969.png",
  },

  {
    id: 5,
    review:
      "Gorelo has significantly streamlined our managed offering by automating routine tasks, integrating our operations, and improving overall efficiency.",
    name: "Kris",
    company: "Jorgensen IT",
    logo: "https://cdn-icons-png.flaticon.com/512/847/847969.png",
  },
];

const Feedback = () => {
  return (
   <div className="main">

     <section className="feedback-section">
      <div className="feedback-header">
        <h2>
          You're in{" "}
          <span className="gradient-text">
            good company
          </span>
        </h2>

        <p>
          We're all about making IT simple,
          and these heroes have the stories
          to prove it.
        </p>
      </div>

      <div className="feedback-grid">
        {feedbackData.map((item) => (
          <FeedbackCard
            key={item.id}
            review={item.review}
            name={item.name}
            company={item.company}
            logo={item.logo}
          />
        ))}
      </div>

      <div className="feedback-btn-wrapper">
        <button className="journey-btn">
          Start Your Journey
        </button>
      </div>
    </section>
   </div>
  );
};

export default Feedback;