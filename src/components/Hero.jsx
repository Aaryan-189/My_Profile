import React from 'react';
import { ArrowRight, Globe, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Hero = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24 md:py-32 flex flex-col items-start">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
        Available for Software Engineering Roles
      </div>
      
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
        Hi, I'm {personalInfo.name}. <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
          {personalInfo.role}
        </span>
      </h1>
      
      <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
        {personalInfo.tagline}
      </p>
      
      <div className="flex flex-wrap items-center gap-4">
        <a 
          href="#projects" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-all"
        >
          View Projects
          <ArrowRight className="w-4 h-4" />
        </a>
        
        <a 
          href="/resume.pdf" 
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-medium rounded-lg transition-all"
        >
          <FileText className="w-4 h-4" />
          Resume
        </a>

        <div className="flex items-center gap-3 ml-2">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
            <Globe className="w-5 h-5" />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;