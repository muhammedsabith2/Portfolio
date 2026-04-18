import React from 'react';
import { Network, ShieldAlert, Target, Code2 } from 'lucide-react';

const SkillMatrix = () => {
  return (
    <section id="skills" className="py-10">
      <div className="flex items-center mb-8">
        <h2 className="text-3xl font-bold font-mono text-white flex items-center">
          <span className="text-primary mr-3">01.</span> Skill_Matrix
        </h2>
        <div className="h-[1px] bg-primary/30 flex-grow ml-6"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Network Security */}
        <div className="col-span-1 md:col-span-2 bg-[#111] terminal-border rounded-xl p-6 box-shadow-glow-hover transition-all group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-6 text-primary">
              <Network size={28} />
              <h3 className="text-xl font-bold font-mono">Network Security</h3>
            </div>
            <p className="text-gray-400 mb-6 text-sm">Monitoring, analyzing, and protecting network infrastructure from unauthorized access and anomalies.</p>
            <div className="flex flex-wrap gap-3">
              {['Nmap', 'Wireshark', 'Firewalls', 'IDS/IPS', 'TCP/IP', 'VPNs'].map(skill => (
                <span key={skill} className="px-3 py-1 bg-black border border-gray-800 text-gray-300 rounded text-sm font-mono hover:border-primary/50 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Defensive Operations */}
        <div className="col-span-1 bg-[#111] terminal-border rounded-xl p-6 box-shadow-glow-hover transition-all group relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-bl-full -z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-6 text-blue-400">
              <ShieldAlert size={28} />
              <h3 className="text-xl font-bold font-mono text-white">Defensive Ops</h3>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">SIEM</p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-black border border-gray-800 text-xs rounded font-mono text-gray-300">Splunk</span>
                  <span className="px-2 py-1 bg-black border border-gray-800 text-xs rounded font-mono text-gray-300">Sentinel</span>
                </div>
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">Operations</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-black border border-gray-800 text-xs rounded font-mono text-gray-300">Incident Response</span>
                  <span className="px-2 py-1 bg-black border border-gray-800 text-xs rounded font-mono text-gray-300">Threat Hunting</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Offensive Knowledge */}
        <div className="col-span-1 bg-[#111] terminal-border rounded-xl p-6 box-shadow-glow-hover transition-all group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-bl-full -z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-6 text-red-500">
              <Target size={28} />
              <h3 className="text-xl font-bold font-mono text-white">Offensive Sec</h3>
            </div>
            <p className="text-gray-400 mb-6 text-sm">Understanding attacker methodologies to build better defenses.</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-black border border-gray-800 text-xs rounded font-mono text-red-400/80">Penetration Testing</span>
              <span className="px-2 py-1 bg-black border border-gray-800 text-xs rounded font-mono text-red-400/80">Metasploit</span>
              <span className="px-2 py-1 bg-black border border-gray-800 text-xs rounded font-mono text-red-400/80">Vulnerability Assessment</span>
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="col-span-1 md:col-span-2 bg-[#111] terminal-border rounded-xl p-6 box-shadow-glow-hover transition-all group relative overflow-hidden flex items-center">
           <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-bl-full -z-0 transition-transform group-hover:scale-110"></div>
           <div className="relative z-10 w-full flex flex-col sm:flex-row items-start sm:items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 sm:mb-0 text-yellow-500">
              <Code2 size={28} />
              <h3 className="text-xl font-bold font-mono text-white">Languages</h3>
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center bg-black mb-2 text-yellow-500 font-mono font-bold">Py</div>
                <span className="text-xs text-gray-500 font-mono">Python</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center bg-black mb-2 text-gray-300 font-mono font-bold">sh</div>
                <span className="text-xs text-gray-500 font-mono">Bash</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center bg-black mb-2 text-blue-400 font-mono font-bold">SQL</div>
                <span className="text-xs text-gray-500 font-mono">SQL</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SkillMatrix;
