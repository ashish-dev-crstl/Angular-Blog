
import React from 'react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const linkClasses = "text-gray-600 hover:text-indigo-600 transition duration-150 ease-in-out px-3 py-2 rounded-md text-sm font-medium";
  const activeLinkClasses = "text-indigo-600 bg-indigo-50";

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex-shrink-0">
              <span className="text-2xl font-bold text-indigo-600">NgBlog</span>
            </NavLink>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={({ isActive }) => isActive ? `${linkClasses} ${activeLinkClasses}` : linkClasses} end>Home</NavLink>
              <NavLink to="/blogs" className={({ isActive }) => isActive ? `${linkClasses} ${activeLinkClasses}` : linkClasses}>Blogs</NavLink>
              <NavLink to="/about" className={({ isActive }) => isActive ? `${linkClasses} ${activeLinkClasses}` : linkClasses}>About</NavLink>
              <NavLink to="/contact" className={({ isActive }) => isActive ? `${linkClasses} ${activeLinkClasses}` : linkClasses}>Contact</NavLink>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-gray-100 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg className={`${isOpen ? 'hidden' : 'block'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg className={`${isOpen ? 'block' : 'hidden'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden`} id="mobile-menu">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <NavLink to="/" className={({ isActive }) => isActive ? `block ${linkClasses} ${activeLinkClasses}` : `block ${linkClasses}`} end>Home</NavLink>
          <NavLink to="/blogs" className={({ isActive }) => isActive ? `block ${linkClasses} ${activeLinkClasses}` : `block ${linkClasses}`}>Blogs</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? `block ${linkClasses} ${activeLinkClasses}` : `block ${linkClasses}`}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? `block ${linkClasses} ${activeLinkClasses}` : `block ${linkClasses}`}>Contact</NavLink>
        </div>
      </div>
    </header>
  );
};

export default Header;
