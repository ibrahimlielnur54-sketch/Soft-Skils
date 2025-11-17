
import React from 'react';

interface SectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, icon, children }) => {
  return (
    <section className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 md:p-8 shadow-xl">
      <div className="flex items-center mb-6">
        <div className="text-cyan-400 mr-4">{icon}</div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-100">{title}</h2>
      </div>
      <div className="prose prose-invert max-w-none text-gray-300">
        {children}
      </div>
    </section>
  );
};

export default Section;
