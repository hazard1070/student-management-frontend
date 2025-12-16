import React from 'react';
import { Menu } from 'lucide-react';

const Header = ({ onNavigate, showGetStarted = true, showNavigation = false, onAddStudent }) => {
  return (
    <header className="flex justify-between items-center px-8 py-4 bg-white border-b sticky top-0 z-50 shadow-sm">
      {/* Logo - Left Side */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate && onNavigate('landing')}>
        <div className="relative">
          {/* Logo circle with icon */}
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center border-2 border-green-500">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
        </div>
        <span className="font-bold text-gray-900 text-xl tracking-tight">STUDENTSYNC</span>
      </div>
      
      {/* Navigation - Center/Right */}
      {showNavigation ? (
        // For Students Page - show navigation
        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => onNavigate('landing')} 
            className="text-gray-600 hover:text-green-500 font-medium transition-colors"
          >
            Home
          </button>
          <button 
            onClick={onAddStudent}
            className="text-gray-600 hover:text-green-500 font-medium transition-colors"
          >
            Add Student
          </button>
          <button 
            className="text-green-500 font-semibold border-b-2 border-green-500 pb-1"
          >
            All Students
          </button>
        </nav>
      ) : (
        // For Landing Page - simple navigation
        <nav className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-green-500 font-semibold">
            Home
          </a>
          <a href="#services" className="text-gray-600 hover:text-green-500 font-medium transition-colors">
            Add Student
          </a>
          <button 
            onClick={() => onNavigate && onNavigate('students')}
            className="px-6 py-2 border-2 border-green-500 text-green-500 rounded-lg hover:bg-green-50 font-medium transition-all"
          >
            All Students
          </button>
        </nav>
      )}
      
      {/* Mobile Menu */}
      <button className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors">
        <Menu className="w-6 h-6 text-gray-600" />
      </button>
    </header>
  );
};

export default Header;