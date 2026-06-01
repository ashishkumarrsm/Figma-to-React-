import React from "react";
import "./FeedbackCard.css";
import { FaStar } from "react-icons/fa";

const FeedbackCard = ({
  review,
  name,
  company,
  logo,
}) => {
  return (
    <div className="feedback-card">
      <p className="review">
        "{review}"
      </p>

      <div className="stars">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>

      <div className="divider"></div>

      <div className="user-info">
        <img
          src={logo}
          alt={name}
        />

        <div>
          <h4>{name}</h4>
          <span>{company}</span>
        </div>
      </div>
    </div>
  );
};

export default FeedbackCard;