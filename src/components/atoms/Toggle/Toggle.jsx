import React from 'react';
import './Toggle.css';

const Toggle = ({ label }) => {
  return (
    <div className="toggle-container">
      <label className="toggle-label">
        <input type="checkbox" />
        <span className="slider"></span>
      </label>
      <span className="toggle-text">{label}</span>
    </div>
  );
};

export default Toggle;
