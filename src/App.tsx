import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { NavigationProvider } from './contexts/NavigationContext';
import ProtectedRoute from './components/layout/ProtectedRoute';
import AuthPage from './components/auth/AuthPage';
import Dashboard from './components/layout/Dashboard';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <NavigationProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* Rotas públicas */}
              <Route path="/login" element={<AuthPage />} />
              <Route path="/register" element={<AuthPage />} />
              
              {/* Rotas protegidas */}
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              
              {/* Rota padrão */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              
              {/* Rota para qualquer caminho não encontrado */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </div>
        </Router>
      </NavigationProvider>
    </AuthProvider>
  );
}

export default App;
