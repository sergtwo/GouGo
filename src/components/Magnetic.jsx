import React from "react";

const Magnetic = ({ children, className = "" }) => {
  return (
    <div className={`inline-block ${className}`}>
      {children}
    </div>
  );
};

export default Magnetic;
