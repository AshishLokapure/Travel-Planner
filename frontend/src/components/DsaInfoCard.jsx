import React from 'react';
import { Cpu, Clock, Zap } from 'lucide-react';

const DSA_COLORS = {
  'Graph': 'from-blue-500 to-cyan-500',
  'N-ary Tree': 'from-emerald-500 to-teal-500',
  'Min-Heap': 'from-orange-500 to-amber-500',
  'Max-Heap': 'from-purple-500 to-violet-500',
  'Trie': 'from-pink-500 to-rose-500',
  'Queue': 'from-indigo-500 to-blue-500',
  'default': 'from-teal-500 to-cyan-500',
};

const DSA_ICONS = {
  'Graph': '🕸️',
  'N-ary Tree': '🌳',
  'Min-Heap': '⬇️',
  'Max-Heap': '⬆️',
  'Trie': '🔍',
  'Queue': '📋',
  'default': '💡',
};

export default function DsaInfoCard({ dsaInfo }) {
  if (!dsaInfo) return null;

  const dsaKey = Object.keys(DSA_COLORS).find(k =>
    dsaInfo.dsaUsed && dsaInfo.dsaUsed.includes(k)
  ) || 'default';

  const gradient = DSA_COLORS[dsaKey];
  const icon = DSA_ICONS[dsaKey];

  return (
    <div className="animate-slide-up mt-6">
      {/* Header label */}
      <div className="flex items-center gap-2 mb-3">
        <div className={`h-0.5 flex-1 bg-gradient-to-r ${gradient} opacity-50`} />
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
          DSA Intelligence
        </span>
        <div className={`h-0.5 flex-1 bg-gradient-to-l ${gradient} opacity-50`} />
      </div>

      <div className={`relative rounded-2xl p-5 overflow-hidden border border-white/10`}
        style={{ background: 'rgba(15,23,42,0.8)', backdropFilter: 'blur(12px)' }}>

        {/* Background glow */}
        <div className={`absolute -top-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br ${gradient} opacity-10 blur-2xl`} />

        {/* Top row */}
        <div className="flex items-start gap-4 mb-4">
          <div className={`text-3xl p-3 rounded-xl bg-gradient-to-br ${gradient} bg-opacity-20`}
            style={{ background: 'rgba(255,255,255,0.05)' }}>
            {icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Cpu className="w-4 h-4 text-teal-400" />
              <span className="text-xs text-teal-400 font-semibold uppercase tracking-wider">
                DSA Used
              </span>
            </div>
            <h3 className={`text-lg font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
              {dsaInfo.dsaUsed}
            </h3>
          </div>
        </div>

        {/* Algorithm */}
        <div className="mb-3 p-3 rounded-xl bg-white/5 border border-white/5">
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-3.5 h-3.5 text-yellow-400" />
            <span className="text-xs text-yellow-400 font-semibold uppercase tracking-wider">
              Algorithm
            </span>
          </div>
          <p className="text-sm font-semibold text-white">{dsaInfo.algorithmUsed}</p>
        </div>

        {/* Explanation */}
        <div className="mb-3 p-3 rounded-xl bg-white/5 border border-white/5">
          <p className="text-xs text-slate-400 font-medium mb-1">Why this DSA?</p>
          <p className="text-sm text-slate-300 leading-relaxed">{dsaInfo.explanation}</p>
        </div>

        {/* Time Complexity */}
        {dsaInfo.timeComplexity && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5">
            <Clock className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
            <div>
              <span className="text-xs text-purple-400 font-semibold uppercase tracking-wider">
                Time Complexity:{' '}
              </span>
              <span className="text-xs text-slate-300 font-mono">{dsaInfo.timeComplexity}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
