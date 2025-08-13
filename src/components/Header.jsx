
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  return (
    <header className="bg-gray-800 text-white shadow-md">
      <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">JobBoard</Link>
        <div className="flex items-center space-x-4">
          <Link to="/" className="hover:text-gray-300">Jobs</Link>
          {userInfo ? (
            <>
              {userInfo.role === 'admin' && (
                <Link to="/admin" className="hover:text-gray-300">Admin Dashboard</Link>
              )}
              {userInfo.role === 'candidate' && (
                 <Link to="/profile" className="hover:text-gray-300">Profile</Link>
              )}
              <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-gray-300">Login</Link>
              <Link to="/register" className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;