import React from 'react';
import { ExternalLink, Globe, FolderGit2 } from 'lucide-react';
import { projects } from '../data/portfolioData';

const Projects = () => {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-900">
      <h2 className="text-3xl font-bold text-white mb-4">Featured Projects</h2>
      <p className="text-slate-400 mb-12 max-w-xl">
        A selection of full-stack applications, AI systems, and cloud deployments I've engineered.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div 
            key={index} 
            className="group p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-indigo-500/50 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 bg-indigo-500/10 rounded-lg text-indigo-400">
                  <FolderGit2 className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-3">
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-slate-400 hover:text-white transition-colors"
                    title="Source Code"
                  >
                    <Globe className="w-5 h-5" />
                  </a>
                  {project.liveUrl !== "#" && (
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-slate-400 hover:text-white transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors mb-2">
                {project.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {project.description}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/60">
              {project.tech.map((tag, idx) => (
                <span key={idx} className="text-xs font-medium text-indigo-300 bg-indigo-500/10 px-2.5 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;