// src/index.js - Frontend Entry Point

import React from 'react';
import ReactDOM from 'react-dom/client';
import './AlfinBijoyApp.css';
import AlfinBijoyApp from './AlfinBijoyApp';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AlfinBijoyApp />
  </React.StrictMode>
);