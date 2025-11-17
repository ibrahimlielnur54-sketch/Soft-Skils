
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-12 py-8 bg-gray-800 rounded-xl shadow-2xl border border-gray-700">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500 drop-shadow-lg">
        Soft Skills Təlim Planı
      </h1>
      <p className="mt-4 text-lg text-gray-400">
        Gamifikasiya ilə İnteraktiv Öyrənmə Təcrübəsi
      </p>
    </header>
  );
};

export default Header;
