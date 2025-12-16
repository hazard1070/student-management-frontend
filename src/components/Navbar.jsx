import React from 'react';

const Navbar = ({ studentId }) => {
  return (
    <header className="bg-white border-b px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-bold">S</span>
        </div>
        <span className="font-bold text-gray-800">STUDENTSYNC</span>
      </div>
    </header>
  );
};

export default Navbar;
