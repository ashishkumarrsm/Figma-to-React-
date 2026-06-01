import React from "react";
import "./FeatureCard.css";
import { FaHandHoldingMedical } from "react-icons/fa";
import { TbCloudShare } from "react-icons/tb";
import { IoDocumentLockOutline } from "react-icons/io5";
const FeatureCard = () => {
  const cardData = [
    {
      id: 1,
      logo: <FaHandHoldingMedical size={30} />,
      title: "Fast Delivery",
      description:
        "Tickets, forms, portal—connecting you and your clients better🤝",
      buttonText: "see more",
    },
    {
      id: 2,
      logo: <TbCloudShare size={30} />,
      title: "Secure Payment",
      description:
        "Enjoy safe and secure transactions with our trusted payment gateway.",
      buttonText: "see more",
    },
    {
      id: 3,
      logo: <IoDocumentLockOutline size={30} />,
      title: "24/7 Support",
      description:
        "Our support team is always available to assist you anytime, anywhere.",
      buttonText: "see more",
    },
    {
      id: 4,
      logo: <FaHandHoldingMedical size={30} />,
      title: "Fast Delivery",
      description:
        "Tickets, forms, portal—connecting you and your clients better🤝",
      buttonText: "see more",
    },
    {
      id: 5,
      logo: <TbCloudShare size={30} />,
      title: "Secure Payment",
      description:
        "Enjoy safe and secure transactions with our trusted payment gateway.",
      buttonText: "see more",
    },
    {
      id: 6,
      logo: <IoDocumentLockOutline size={30} />,
      title: "24/7 Support",
      description:
        "Our support team is always available to assist you anytime, anywhere.",
      buttonText: "see more",
    },
  ];

  return (
    <section className="feature-section">
      <div className="feature-container">
        {cardData.map((card) => (
          <div className="feature-card" key={card.id}>
            <div className="feature-logo">{card.logo}</div>

            <h3>{card.title}</h3>

            <p className="feature-description">{card.description}</p>

            <button className="feature-button">{card.buttonText}</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureCard;
