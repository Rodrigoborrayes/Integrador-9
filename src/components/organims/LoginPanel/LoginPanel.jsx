import React, { useState } from 'react';
import LoginForm from '../../molecules/LoginForm/LoginForm';
import Button from '../../atoms/Button/Button';
import './LoginPanel.css';

const LoginPanel = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="login-panel">
      <img src="/logo-bovara.png" alt="Logo Bovara" className="logo" />

      {!showLogin ? (
        <>
          <h1>Bienvenido a</h1>
          <h2>Bovara</h2>
          <div style={{ marginTop: '40px' }}>
            <Button
              label="Inicia sesión"
              type="primary"
              onClick={() => setShowLogin(true)}
            />
            <Button label="Crear cuenta" type="secondary" />
          </div>
        </>
      ) : (
        <>
          <h1>Bovara</h1>
          <h2>Bienvenido</h2>
          <p>Inicia sesión para continuar</p>
          <LoginForm />
        </>
      )}
    </div>
  );
};

export default LoginPanel;
