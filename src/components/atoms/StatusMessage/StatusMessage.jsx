import React from 'react';
import './StatusMessage.css';

const StatusMessage = ({ type, message }) => {
  return <div className={`status ${type}`}>{message}</div>;
};

export default StatusMessage;
