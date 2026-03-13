import React from "react";

const ServiceCard = ({ name, status }) => {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Status: {status}</p>
    </div>
  );
};

export default ServiceCard;