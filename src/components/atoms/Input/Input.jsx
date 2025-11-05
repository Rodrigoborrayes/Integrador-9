import React from 'react';
import './Input.css';

const Input = ({ label, type, placeholder, icon }) => {
  return (
    <div className="input-container">
      {label && <label>{label}</label>}
      <div className="input-wrapper">
        <input type={type} placeholder={placeholder} />
        {icon && <span className="input-icon">{icon}</span>}
      </div>
    </div>
  );
};

export default Input;
