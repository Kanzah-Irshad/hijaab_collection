import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import {jwtDecode} from 'jwt-decode';
import './Signup.css';

export default function Signup({ setUser }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!name || !email || !password) {
      setError('All fields are required');
      setLoading(false);
      return;
    }

    try {
      const res = await api.post('/auth/signup', { name, email, password });

      // Save token
      localStorage.setItem('token', res.data.token);

      // Decode token and set user globally
      const decoded = jwtDecode(res.data.token);
      setUser(decoded);

      alert('Signup successful! 🎉');
      navigate('/');
    } catch (err) {
      console.error("Signup Error:", err);
      console.error("Error Response:", err.response?.data);
      setError(err.response?.data?.message || 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSignup}>
      <h2>Signup</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Signing up...' : 'Signup'}
      </button>
    </form>
  );
}
