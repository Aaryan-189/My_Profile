import React from 'react';
import { skills } from '../data/portfolioData';

const Skills = () => {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-900">
      <h2 className="text-3xl font-bold text-white mb-4">Technical Stack</h2>
      <p className="text-slate-400 mb-12 max-w-xl">
        Technologies and tools I use to architect, build, and deploy full-stack applications.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skills.map((skillGroup, index) => (
          <div 
            key={index} 
            className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-indigo-500/40 transition-colors"
          >
            <h3 className="text-lg font-semibold text-indigo-400 mb-4">
              {skillGroup.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map((item, idx) => (
                <span 
                  key={idx} 
                  className="px-3 py-1.5 text-sm bg-slate-950 text-slate-300 border border-slate-800 rounded-lg"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;