import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const handleBrowseClick = () => {
    // Navigate with reset state using timestamp to force update
    navigate('/', { state: { reset: true, timestamp: Date.now() }, replace: false });
  };

  const handleLogoClick = (e) => {
    if (isHome) {
      // If already on home, trigger reset with timestamp
      e.preventDefault();
      navigate('/', { state: { reset: true, timestamp: Date.now() }, replace: false });
    }
    // Otherwise, normal navigation via Link will happen
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link 
            to="/" 
            onClick={handleLogoClick}
            className="flex items-center space-x-2 text-gray-900 hover:text-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg px-2 -ml-2"
          >
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">FE</span>
            </div>
            <span className="text-lg font-semibold">Food Explorer</span>
          </Link>

          <div className="flex items-center space-x-6">
            {isHome ? (
              <button
                onClick={handleBrowseClick}
                className="text-sm font-medium font-semibold text-gray-900 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg px-2 -mr-2 transition-colors"
              >
                Browse
              </button>
            ) : (
              <Link
                to="/"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg px-2 -mr-2 transition-colors"
              >
                Browse
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
