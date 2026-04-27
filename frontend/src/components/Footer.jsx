import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Github, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-auto"
      style={{ background: 'rgba(15,23,42,0.95)' }}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600
              flex items-center justify-center">
              <Plane className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-white">RAVA Smart Travel Planner</span>
              <p className="text-xs text-slate-500">Advanced Data Structures Project</p>
            </div>
          </div>

          {/* DSA tags */}
          <div className="flex flex-wrap justify-center gap-2">
            {['Graph', 'Tree', 'Heap', 'Trie', 'Queue', 'HashMap'].map(dsa => (
              <span key={dsa} className="text-xs px-2 py-1 rounded-full bg-teal-500/10
                border border-teal-500/20 text-teal-400 font-medium">
                {dsa}
              </span>
            ))}
          </div>

          {/* Credit */}
          <p className="text-sm text-slate-500 flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-red-400 fill-current" />
          </p>
        </div>

        <div className="mt-6 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-slate-600">
            © 2026 RAVA Smart Travel Planner
          </p>
        </div>
      </div>
    </footer>
  );
}
