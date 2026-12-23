import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#111112',
            color: '#F5F5F5',
            border: '1px solid rgba(217, 15, 30, 0.4)',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '13px',
          },
          success: {
            iconTheme: {
              primary: '#FF1F2D',
              secondary: '#FFFFFF',
            },
          },
        }}
      />

      <Routes>
        {/* Public Portfolio */}
        <Route path="/" element={<Home />} />

        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
