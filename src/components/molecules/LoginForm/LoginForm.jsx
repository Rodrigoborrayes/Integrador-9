import React from 'react';
import Input from '../../atoms/Input/Input';
import Toggle from '../../atoms/Toggle/Toggle';
import Button from '../../atoms/Button/Button';
import StatusMessage from '../../atoms/StatusMessage/StatusMessage';
import './LoginForm.css';

const LoginForm = () => {
  return (
    <form className="login-form">
      <Input type="text" placeholder="Email o teléfono" />
      <Input type="password" placeholder="Contraseña" />
      <Toggle label="Usar biometría" />
      <Button label="Iniciar sesión" type="primary" />
      <Button label="Crear cuenta" type="secondary" />
      <StatusMessage type="lock" message="🔒 Cifrado activo" />
      <StatusMessage type="error" message="⚠️ Sin conexión - Modo offline activo" />
    </form>
  );
};

export default LoginForm;
