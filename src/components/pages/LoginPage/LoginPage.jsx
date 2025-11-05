import React from 'react';
import LoginPanel from '../../organims/LoginPanel/LoginPanel';
import Button from '../../atoms/Button/Button';

const LoginPage = ({ onBack }) => {
  return (
    <div>
      <LoginPanel />
      {onBack && (
        <div style={{ textAlign: 'center', marginTop: '15px' }}>
          <Button label="Volver" type="secondary" onClick={onBack} />
        </div>
      )}
    </div>
  );
};

export default LoginPage;
