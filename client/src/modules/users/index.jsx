import { Navigate, Route, Routes } from 'react-router-dom';
import Register from './Register.jsx';
import Login from './Login.jsx';

export default function Users() {
  return (
    <Routes>
      <Route index element={<Navigate to="register" replace />} />
      <Route path="register" element={<Register />} />
      <Route path="login" element={<Login />} />
    </Routes>
  );
}
