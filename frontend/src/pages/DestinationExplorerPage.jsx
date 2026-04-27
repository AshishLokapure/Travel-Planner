import React, { useEffect, useState } from 'react';
import { TreePine, ChevronDown, ChevronRight, MapPin, Globe, Loader2, AlertCircle } from 'lucide-react';
import { getDestinationTree } from '../services/api';
import DsaInfoCard from '../components/DsaInfoCard';

const TYPE_CONFIG = {
  country: { icon: '🌏', color: 'text-teal-400', bg: 'bg-teal-500/10 border-teal-500/20', indent: 'ml-0' },
  state: { icon: '📍', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20', indent: 'ml-6' },
  city: { icon: '🏙️', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20', indent: 'ml-12' },
  attraction: { icon: '⭐', color: 'text-amber-400', bg: 'bg-amber-500/5 border-amber-500/10', indent: 'ml-18' },
};

function TreeNode({ node, depth = 0 }) {
  const [isOpen, setIsOpen] = useState(depth < 1);
  const config = TYPE_CONFIG[node.type] || TYPE_CONFIG.country;
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className={`${depth > 0 ? 'ml-5' : ''}`}>
      <div
        onClick={() => hasChildren && setIsOpen(!isOpen)}
        className={`flex items-center gap-2.5 p-2.5 rounded-xl border mb-1 transition-all duration-200
          ${config.bg}
          ${hasChildren ? 'cursor-pointer hover:opacity-80' : 'cursor-default'}`}>

        {/* Toggle arrow */}
        <span className="w-4 flex-shrink-0">
          {hasChildren
            ? isOpen ? <ChevronDown className="w-4 h-4 text-slate-500" />
              : <ChevronRight className="w-4 h-4 text-slate-500" />
            : null}
        </span>

        <span className="text-lg">{config.icon}</span>

        <div className="flex-1 min-w-0">
          <span className={`font-semibold ${config.color} text-sm`}>{node.name}</span>
          <span className="ml-2 text-xs text-slate-600 capitalize">{node.type}</span>
        </div>

        {hasChildren && (
          <span className="text-xs text-slate-600 flex-shrink-0">
            {node.children.length} {node.children.length === 1 ? 'child' : 'children'}
          </span>
        )}
      </div>

      {/* Children */}
      {isOpen && hasChildren && (
        <div className="animate-fade-in">
          {node.children.map((child, idx) => (
            <TreeNode key={idx} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function DestinationExplorerPage() {
  const [treeData, setTreeData] = useState(null);
  const [dsaInfo, setDsaInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getDestinationTree()
      .then(res => {
        setTreeData(res.data.tree);
        setDsaInfo(res.data.dsaInfo);
      })
      .catch(() => setError('Failed to load. Make sure Spring Boot backend is running on port 8080.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium mb-4">
            <TreePine className="w-4 h-4" />
            N-ary Tree — DFS/BFS Traversal
          </div>
          <h1 className="text-4xl font-black text-white mb-3">Destination Explorer</h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Destinations are structured as an N-ary Tree: Country → State → City → Attraction.
            Click nodes to expand the tree.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {Object.entries(TYPE_CONFIG).map(([type, config]) => (
            <div key={type} className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium ${config.bg} ${config.color}`}>
              <span>{config.icon}</span>
              <span className="capitalize">{type}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Tree View */}
          <div className="lg:col-span-2">
            <div className="glass rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-5 h-5 text-teal-400" />
                <h2 className="font-bold text-white">Destination Hierarchy</h2>
              </div>

              {loading && (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="w-8 h-8 text-teal-400 animate-spin" />
                </div>
              )}

              {error && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                  <p className="text-sm text-red-300">{error}</p>
                </div>
              )}

              {treeData && <TreeNode node={treeData} depth={0} />}
            </div>
          </div>

          {/* Info Panel */}
          <div className="space-y-4">
            {/* Tree info */}
            <div className="glass rounded-2xl p-5">
              <h3 className="font-bold text-white mb-3 text-sm">Tree Structure</h3>
              <div className="space-y-2">
                {[
                  { level: 'Level 0', type: 'Country', example: 'India', icon: '🌏' },
                  { level: 'Level 1', type: 'State', example: 'Maharashtra, Goa...', icon: '📍' },
                  { level: 'Level 2', type: 'City', example: 'Pune, Mumbai...', icon: '🏙️' },
                  { level: 'Level 3', type: 'Attraction', example: 'Shaniwar Wada...', icon: '⭐' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/5">
                    <span>{item.icon}</span>
                    <div>
                      <p className="text-xs font-bold text-white">{item.level} — {item.type}</p>
                      <p className="text-xs text-slate-500">{item.example}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {dsaInfo && <DsaInfoCard dsaInfo={dsaInfo} />}
          </div>
        </div>
      </div>
    </div>
  );
}
