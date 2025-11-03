import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const checkLoginStatus = () => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  };

  useEffect(() => {
    // Check login status on mount and when route changes
    checkLoginStatus();

    // Listen for storage changes (when login happens in another tab)
    const handleStorageChange = () => {
      checkLoginStatus();
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    navigate('/register');
  };

  return (
    <nav className="bg-slate-300 shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand Name */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center text-2xl font-bold text-transparent bg-clip-text bg-linear-to-r from-pink-400 to-pink-500 hover:text-gray-700 transition-colors duration-200">
              <span>Variphi</span>
              {location.pathname === '/client-dashboard' && (
                <span className="text-base font-normal ml-1">/client-dashboard</span>
              )}
              {location.pathname === '/cmm-board' && (
                <span className="text-base font-normal ml-1">/cmm-board</span>
              )}
              {location.pathname === '/nvr-video' && (
                <span className="text-base font-normal ml-1">/nvr-video</span>
              )}
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
          {isLoggedIn && (  <Link
              to="/"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
            >
              Home
            </Link>)}
            {!isLoggedIn && (
              <Link
                to="/register"
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
              >
                Login
              </Link>
            )}
            {isLoggedIn && (
              <Link
                to="/client-dashboard"
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
              >
                 Dashboard
              </Link>
            )}
              {isLoggedIn && (
                <Link
                  to="/cmm-board"
                  className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
                >
                  CMM Board
            </Link>
            )}
            {isLoggedIn && (
              <Link
                to="/nvr-video"
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
              >
                NVR Video
              </Link>
            )}
          </div>

          {/* Logout Button */}
          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;