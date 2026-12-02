import React from 'react';
import { Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-xl font-bold text-white">
          <Code2 className="w-6 h-6 text-indigo-500" />
          <span>{personalInfo.name}</span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#skills" className="hover:text-indigo-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-indigo-400 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a>
        </div>
        <a 
          href="#contact" 
          className="px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
        >
          Hire Me
        </a>
      </div>
    </nav>
  );
};

export default Navbar;