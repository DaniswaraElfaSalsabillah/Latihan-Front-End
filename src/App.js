import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import PrivateRoute from './components/PrivateRoute';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* redirect otomatis dari / ke /login */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* halaman login */}
        <Route path="/login" element={<Login />} />

        {/* halaman register */}
        <Route path="/register" element={<Register />} />

        {/* halaman dashboard (hanya bisa diakses setelah login) */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* kalau route gak ditemukan */}
        <Route path="*" element={<h3 className="text-center mt-5">404 Not Found</h3>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
