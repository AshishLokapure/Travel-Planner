import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plane, Map, Hotel, BookOpen, Code, ArrowRight,
  GitBranch, Binary, BarChart2, Search, List, Database, CheckCircle
} from 'lucide-react';
import { testBackend } from '../services/api';

const features = [
  {
    icon: GitBranch,
    title: 'Graph Route Planning',
    description: 'Dijkstra & BFS algorithms find shortest, cheapest, or fewest-stop routes across Indian cities.',
    dsa: 'Graph',
    color: 'from-blue-500 to-cyan-500',
    link: '/routes',
    complexity: 'O((V+E) log V)',
  },
  {
    icon: Binary,
    title: 'Destination Tree',
    description: 'N-ary Tree hierarchy: Country → State → City → Attraction for structured exploration.',
    dsa: 'Tree',
    color: 'from-emerald-500 to-teal-500',
    link: '/destinations',
    complexity: 'O(n) traversal',
  },
  {
    icon: BarChart2,
    title: 'Heap-Sorted Hotels',
    description: 'MinHeap for cheapest/nearest. MaxHeap for top-rated. Always O(log n) insertions.',
    dsa: 'Heap',
    color: 'from-orange-500 to-amber-500',
    link: '/hotels',
    complexity: 'O(n log n)',
  },
  {
    icon: Search,
    title: 'Trie Search Engine',
    description: 'Prefix tree gives live suggestions as you type. O(L) lookup regardless of city count.',
    dsa: 'Trie',
    color: 'from-pink-500 to-rose-500',
    link: '/routes',
    complexity: 'O(L) prefix lookup',
  },
  {
    icon: List,
    title: 'Queue Booking System',
    description: 'FIFO Queue ensures bookings are processed fairly in the order they were submitted.',
    dsa: 'Queue',
    color: 'from-indigo-500 to-blue-500',
    link: '/bookings',
    complexity: 'O(1) enqueue/dequeue',
  },
  {
    icon: Database,
    title: 'HashMap Lookups',
    description: 'Java HashMap used for O(1) city filtering, adjacency lists, and Trie children storage.',
    dsa: 'HashMap',
    color: 'from-violet-500 to-purple-500',
    link: '/dsa',
    complexity: 'O(1) average',
  },
];

const stats = [
  { value: '10+', label: 'Indian Cities' },
  { value: '6', label: 'DSA Concepts' },
  { value: '7', label: 'REST APIs' },
  { value: '∞', label: 'Learning' },
];

export default function HomePage() {
  const [backendStatus, setBackendStatus] = useState(null);

  useEffect(() => {
    testBackend()
      .then(() => setBackendStatus('connected'))
      .catch(() => setBackendStatus('disconnected'));
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 px-4">
        {/* Background blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-teal-500/10 border border-teal-500/30 text-teal-400 text-sm font-medium mb-6">
            <Code className="w-4 h-4" />
            The only travel planner you need
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className="gradient-text">RAVA</span>{' '}
            <span className="text-white">Smart</span>
            <br />
            <span className="text-white">Travel </span>
            <span className="gradient-text">Planner</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-4 leading-relaxed">
            A <strong className="text-teal-400">Data Structures first</strong> travel planner built with
            {' '}<strong className="text-cyan-400">Graph, Tree, Heap, Trie & Queue</strong>{' '}
            algorithms powering every feature — wrapped in a premium React UI.
          </p>

          {/* Backend status */}
          <div className="flex items-center justify-center gap-2 mb-10">
            <div className={`w-2 h-2 rounded-full animate-pulse
              ${backendStatus === 'connected' ? 'bg-green-400' : backendStatus === 'disconnected' ? 'bg-red-400' : 'bg-yellow-400'}`} />
            <span className="text-xs text-slate-500">
              Backend:{' '}
              <span className={backendStatus === 'connected' ? 'text-green-400' : backendStatus === 'disconnected' ? 'text-red-400' : 'text-yellow-400'}>
                {backendStatus === 'connected' ? 'Connected ✓' : backendStatus === 'disconnected' ? 'Disconnected — start Spring Boot' : 'Checking...'}
              </span>
            </span>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <Link to="/routes" id="hero-plan-route"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white
                bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400
                transition-all duration-200 btn-glow shadow-lg">
              <Plane className="w-4 h-4" />
              Plan a Route
              <ArrowRight className="w-4 h-4" />
            </Link>
           
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {stats.map((stat, idx) => (
              <div key={idx} className="glass rounded-xl p-4 text-center">
                <p className="text-3xl font-black gradient-text">{stat.value}</p>
                <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-slate-900/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">DSA-Powered Features</h2>
            <p className="text-slate-400">Every feature maps directly to a data structure concept</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Link key={idx} to={feature.link}
                  className="card-hover glass rounded-2xl p-5 block group">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color}
                    flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* DSA badge */}
                  <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded-full mb-2
                    bg-gradient-to-r ${feature.color} text-white`}>
                    {feature.dsa}
                  </span>

                  <h3 className="font-bold text-white text-base mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-3">{feature.description}</p>

                  {/* Complexity */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-500 bg-white/5 px-2 py-0.5 rounded">
                      {feature.complexity}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-teal-400
                      group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
