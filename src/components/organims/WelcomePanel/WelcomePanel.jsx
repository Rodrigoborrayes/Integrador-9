import React from 'react';
import WelcomeCard from '../../molecules/WelcomeCard/WelcomeCard';

const WelcomePanel = ({ onStart }) => {
  return (
    <div className="welcome-panel">
      <WelcomeCard onStart={onStart} />
    </div>
  );
};

export default WelcomePanel;
