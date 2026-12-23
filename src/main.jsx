import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import { PortfolioProvider } from './context/PortfolioContext';
import { MotionProvider } from './context/MotionContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <MotionProvider>
        <PortfolioProvider>
          <App />
        </PortfolioProvider>
      </MotionProvider>
    </BrowserRouter>
  </React.StrictMode>
);
