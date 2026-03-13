import React from "react";
import TopHeader from "./TopHeader.jsx";
import ServiceCard from "./ServiceCard.jsx";

const services = [
  { name: "Authentication Service", status: "Running" },
  { name: "Database Service", status: "Running" },
  { name: "Payment Gateway", status: "Stopped" },
  { name: "Notification Service", status: "Running" }
];

const App = () => {
  return (
    <div>
      <TopHeader title="Service Monitoring Dashboard" />

      <div className="service-container">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            name={service.name}
            status={service.status}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
