import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaUniversity } from 'react-icons/fa';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Add Transaction', path: '/add-transaction' },
    { name: 'Transactions', path: '/transactions' },
  ];

  return (
    <nav className="bg-gray-50 shadow-md sticky top-0 z-50 mr-35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
         
          <div className="flex items-center space-x-2">
            <FaUniversity className="text-blue-600 text-2xl" />
            <span className="text-2xl font-bold text-gray-800 tracking-wide">
              Finance Dashboard
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition
                  ${
                    location.pathname === item.path
                      ? 'bg-blue-100 text-blue-800 shadow-inner'
                      : 'text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                  }
                `}
              >
                {item.name}
              </Link>
            ))}
          </div>
      
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:bg-gray-200 hover:text-gray-900 transition"
            >
              <FaBars size={20} />
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-50 shadow-md border-t">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`
                block px-4 py-3 text-gray-700 font-medium rounded-md
                transition mb-1
                ${
                  location.pathname === item.path
                    ? 'bg-blue-100 text-blue-800'
                    : 'hover:bg-gray-200 hover:text-gray-900'
                }
              `}
            >
              
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;