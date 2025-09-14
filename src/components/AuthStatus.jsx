import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

const AuthStatus = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  if (!user) {
    return <div style={{ textAlign: 'center' }}>Please log in.</div>;
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <p>Welcome, <strong>{user.name}</strong>!</p>
      <button
        onClick={() => dispatch(logout())}
        style={{ padding: '6px 12px', cursor: 'pointer', marginTop: '10px' }}
      >
        Logout
      </button>
    </div>
  );
};

export default AuthStatus;
