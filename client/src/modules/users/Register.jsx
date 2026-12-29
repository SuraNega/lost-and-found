import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addUser, emailExists } from './sampleUsers.js';
import './Register.css';

export default function Register() {
  // 1. Memory
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // 2. Checks
  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};
    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (cleanName === '') newErrors.name = 'Enter your name';

    if (cleanEmail === '') newErrors.email = 'Enter your email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) newErrors.email = 'Enter a valid email';
    else if (emailExists(cleanEmail)) newErrors.email = 'This email is already registered';

    if (password === '') newErrors.password = 'Enter a password';
    else if (password.length < 8) newErrors.password = 'Password must be at least 8 characters';

    if (confirmPassword === '') newErrors.confirmPassword = 'Enter your password again';
    else if (confirmPassword !== password) newErrors.confirmPassword = 'Passwords do not match';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return; // stop if anything is wrong

    // 3. Success: create the user, then open the login page
    addUser(cleanName, cleanEmail);
    navigate('/users/login', { state: { message: 'Account created. Please log in' } });
  }

  // 4. Screen
  return (
    <form className="register" onSubmit={handleSubmit} noValidate>
      <h1>Register</h1>

      <label>
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      {errors.name && <p className="error">{errors.name}</p>}

      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      {errors.email && <p className="error">{errors.email}</p>}

      <label>
        Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      {errors.password && <p className="error">{errors.password}</p>}

      <label>
        Password again
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </label>
      {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}

      <button>Create account</button>
    </form>
  );
}
