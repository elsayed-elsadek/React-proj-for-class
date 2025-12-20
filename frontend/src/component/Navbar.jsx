import { Link, useNavigate } from 'react-router-dom';
import { useAuth, useTheme, useProject } from '../context/ContextProvider';
import toast from 'react-hot-toast';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { projects } = useProject();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
    if (value.trim()) {
      const results = projects.filter(project =>
        project.title.toLowerCase().includes(value.toLowerCase()) ||
        project.description.toLowerCase().includes(value.toLowerCase())
      );
      setSearchResults(results);
      setShowSearchResults(true);
    } else {
      setSearchResults([]);
      setShowSearchResults(false);
    }
  };

  const handleSelectProject = (projectId) => {
    navigate(`/project/${projectId}`);
    setSearchTerm('');
    setShowSearchResults(false);
  };

  return (
    <nav className={`${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'} shadow-md`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* First Row: Logo and Right Section */}
        <div className="flex justify-between items-center h-16 gap-4">

          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold text-indigo-600 hover:text-indigo-800 transition duration-150 ease-in-out">
              Tasks
            </Link>
          </div>

          {/* Search Bar - Hidden on small screens */}
          {user && (
            <div className="hidden lg:flex flex-1 max-w-md relative">
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search projects..."
                  className={`w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${theme === 'dark' ? 'bg-gray-800 border border-gray-700 text-white placeholder:text-gray-400' : 'bg-gray-100 border border-gray-300 text-gray-900 placeholder:text-gray-500'}`}
                />
                <svg className={`absolute right-3 top-2.5 w-5 h-5 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              {/* Search Results Dropdown */}
              {showSearchResults && searchResults.length > 0 && (
                <div className={`absolute top-full left-0 right-0 mt-2 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto ${theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
                  {searchResults.map(project => (
                    <button
                      key={project.id}
                      onClick={() => handleSelectProject(project.id)}
                      className={`w-full text-left px-4 py-3 hover:bg-indigo-500 hover:text-white transition flex items-center justify-between border-b border-opacity-50 ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}
                    >
                      <div className="flex-1">
                        <p className="font-semibold">{project.title}</p>
                        <p className="text-sm opacity-75 truncate">{project.description}</p>
                      </div>
                      <svg className="w-4 h-4 ml-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Right Section - Navigation Links */}
          <div className="flex items-center space-x-2 sm:space-x-4">

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition ${theme === 'dark' ? 'bg-gray-800 text-yellow-400' : 'bg-gray-200 text-gray-800'}`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1h0zm4.323 2.323a1 1 0 00-1.414-1.414L12.12 4.88a1 1 0 001.414 1.414l1.586-1.586zm2.354 1.354a1 1 0 00-1.414 0l-1.586 1.586a1 1 0 001.414 1.414l1.586-1.586zM10 7a3 3 0 110 6 3 3 0 010-6zm-7 8a1 1 0 110-2 1 1 0 010 2zm.217-8.217a1 1 0 001.414-1.414L3.12 4.88a1 1 0 00-1.414 1.414l1.586 1.586zm10 10a1 1 0 110-2 1 1 0 010 2zm2.121-10.121a1 1 0 00-1.414 0l-1.586 1.586a1 1 0 001.414 1.414l1.586-1.586z" clipRule="evenodd"></path>
                </svg>
              )}
            </button>

            {user ? (
              <>
                <span className={`text-xs sm:text-sm font-medium hidden sm:inline ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                  Welcome, {user.name || user}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-2 sm:px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md text-xs sm:text-sm font-medium transition duration-150 ease-in-out"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className={`px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition ${theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-2 sm:px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-xs sm:text-sm font-medium transition duration-150 ease-in-out"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Second Row: Search Bar on Mobile/Tablet - Shown only on small and medium screens */}
        {user && (
          <div className="lg:hidden pb-4">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search projects..."
                className={`w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${theme === 'dark' ? 'bg-gray-800 border border-gray-700 text-white placeholder:text-gray-400' : 'bg-gray-100 border border-gray-300 text-gray-900 placeholder:text-gray-500'}`}
              />
              <svg className={`absolute right-3 top-2.5 w-5 h-5 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Search Results Dropdown */}
            {showSearchResults && searchResults.length > 0 && (
              <div className={`absolute left-0 right-0 mt-2 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto top-16 mx-4 ${theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
                {searchResults.map(project => (
                  <button
                    key={project.id}
                    onClick={() => handleSelectProject(project.id)}
                    className={`w-full text-left px-4 py-3 hover:bg-indigo-500 hover:text-white transition flex items-center justify-between border-b border-opacity-50 ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}
                  >
                    <div className="flex-1">
                      <p className="font-semibold">{project.title}</p>
                      <p className="text-sm opacity-75 truncate">{project.description}</p>
                    </div>
                    <svg className="w-4 h-4 ml-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
