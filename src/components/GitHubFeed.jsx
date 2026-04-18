import React, { useEffect, useState } from 'react';
import { Github, Star, GitBranch, ExternalLink } from 'lucide-react';

const GitHubFeed = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        // Fetching repositories from GitHub API
        const response = await fetch('https://api.github.com/users/muhammedsabith2/repos?sort=updated&per_page=6');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        // Filter out forks and sort to show best ones
        const filtered = data.filter(repo => !repo.fork).slice(0, 4);
        setRepos(filtered);
      } catch (error) {
        console.error('Error fetching GitHub repos:', error);
        // Fallback data in case API fails
        setRepos([
          {
            id: 1,
            name: 'Network-Anomaly-Detector',
            description: 'A Python-based tool utilizing machine learning to detect anomalous network traffic patterns in pcap files.',
            html_url: 'https://github.com/muhammedsabith2',
            stargazers_count: 12,
            language: 'Python'
          },
          {
            id: 2,
            name: 'SIEM-Alert-Automation',
            description: 'Scripts to automate alert triage and initial response actions for common SIEM alerts.',
            html_url: 'https://github.com/muhammedsabith2',
            stargazers_count: 8,
            language: 'Bash'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  return (
    <section id="projects" className="py-10">
      <div className="flex items-center mb-8">
        <h2 className="text-3xl font-bold font-mono text-white flex items-center">
          <span className="text-primary mr-3">02.</span> Intelligence_Logs
        </h2>
        <div className="h-[1px] bg-primary/30 flex-grow ml-6"></div>
        <a href="https://github.com/muhammedsabith2" target="_blank" rel="noopener noreferrer" className="ml-4 text-gray-400 hover:text-primary transition-colors flex items-center text-sm font-mono">
          View All <ExternalLink size={14} className="ml-1" />
        </a>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {repos.map(repo => (
            <a 
              key={repo.id} 
              href={repo.html_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#111] terminal-border rounded-xl p-6 box-shadow-glow-hover transition-all group flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-4">
                <Github size={24} className="text-primary" />
                <div className="flex space-x-3 text-xs font-mono text-gray-500">
                  <span className="flex items-center"><Star size={14} className="mr-1" /> {repo.stargazers_count}</span>
                  <span className="flex items-center"><GitBranch size={14} className="mr-1" /> {repo.forks_count || 0}</span>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors font-mono">
                {repo.name}
              </h3>
              
              <p className="text-gray-400 text-sm mb-6 flex-grow">
                {repo.description || 'No description provided.'}
              </p>
              
              <div className="flex items-center mt-auto pt-4 border-t border-gray-800">
                <span className="text-xs font-mono px-2 py-1 bg-black rounded text-gray-300">
                  {repo.language || 'Documentation'}
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
};

export default GitHubFeed;
