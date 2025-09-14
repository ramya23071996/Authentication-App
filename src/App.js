import React from 'react';
import LoginForm from './components/LoginForm';
import AuthStatus from './components/AuthStatus';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '40px' }}>
      <h1 style={{ textAlign: 'center' }}>Authentication App</h1>
      <AuthStatus />
      <LoginForm />
    </div>
  );
}

export default App;
