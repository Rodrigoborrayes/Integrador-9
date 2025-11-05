import React from 'react';
import Button from '../../atoms/Button/Button';
import './WelcomeCard.css';

const WelcomeCard = ({ onStart }) => {
  return (
    <div className="welcome-card">
      <h2>
        Bienvenido a
        <br />
        Bovara
      </h2>
      <img src="/logo-bovara.png" alt="Logo Bovara" className="logo" />
      <div className="buttons">
        <Button label="Inicia sesión" type="primary" onClick={onStart} />
        <Button label="Crear cuenta" type="secondary" />
      </div>
    </div>
  );
};

export default WelcomeCard;
