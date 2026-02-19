import React from 'react';
import './TirangaBanner.css';

const TirangaBanner: React.FC = () => {
  return (
    <div className="tiranga-banner">
      <div className="tiranga-stripe saffron"></div>
      <div className="tiranga-stripe white">
        <div className="ashoka-chakra">☸</div>
      </div>
      <div className="tiranga-stripe green"></div>
    </div>
  );
};

export default TirangaBanner;
