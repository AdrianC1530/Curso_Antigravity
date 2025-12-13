import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LoginPage } from './pages/LoginPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
          {/* Dashboard Route Placeholder */}
          <Route path="/dashboard" element={<div className="p-8 text-2xl font-bold text-center">Dashboard (Próximamente) 🚧</div>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
