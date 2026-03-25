import { Routes, Route, Navigate } from 'react-router';
import { LoginPage } from './ui/LoginPage';
import { RegisterPage } from './ui/RegisterPage';

export function AuthRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="login" replace />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="register" element={<RegisterPage />} />
    </Routes>
  );
}