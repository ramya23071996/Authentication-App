import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../redux/authSlice';

const LoginForm = () => {
  const [username, setUsername] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      dispatch(login({ name: username }));
      setUsername('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 300, margin: '20px auto' }}>
      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
        style={{ padding: '8px', width: '100%', marginBottom: '12px', fontSize: '1rem' }}
      />
      <button type="submit" style={{ padding: '8px 16px', width: '100%', cursor: 'pointer' }}>
        Login
      </button>
    </form>
  );
};

export default LoginForm;
