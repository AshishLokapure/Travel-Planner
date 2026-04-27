import React from 'react';
import { Code, GitBranch, Binary, BarChart2, Search, List, Database, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const DSA_CONCEPTS = [
  {
    icon: GitBranch,
    name: 'Graph',
    emoji: '🕸️',
    useCase: 'Route Planning',
    description: 'Cities are vertices, routes are weighted edges. Adjacency list stores connections. Dijkstra explores nodes by lowest cost first using a min-priority queue.',
    algorithms: ['Dijkstra (shortest/cheapest)', 'BFS (fewest stops)'],
    link: '/routes',
    color: 'from-blue-500 to-cyan-500',
    borderColor: 'border-blue-500/30',
    bgColor: 'bg-blue-500/5',
    complexity: { time: 'O((V+E) log V)', space: 'O(V+E)' },
    vivaPoints: [
      'Why adjacency list over adjacency matrix?',
      'Why Dijkstra fails with negative weights',
      'How BFS guarantees minimum hops',
    ],
  },
  {
    icon: Binary,
    name: 'N-ary Tree',
    emoji: '🌳',
    useCase: 'Destination Hierarchy',
    description: 'Destinations are organized hierarchically: Country → State → City → Attraction. Each node can have multiple children (N-ary). DFS traversal renders the full tree.',
    algorithms: ['DFS (tree rendering)', 'BFS (level order)'],
    link: '/destinations',
    color: 'from-emerald-500 to-teal-500',
    borderColor: 'border-emerald-500/30',
    bgColor: 'bg-emerald-500/5',
    complexity: { time: 'O(n)', space: 'O(n)' },
    vivaPoints: [
      'Difference between binary tree and N-ary tree',
      'Why tree is better than nested arrays for hierarchy',
      'DFS vs BFS for tree traversal',
    ],
  },
  {
    icon: BarChart2,
    name: 'Heap',
    emoji: '⛰️',
    useCase: 'Hotel Sorting',
    description: 'MinHeap for cheapest/nearest hotels. MaxHeap for top-rated. Heap property guarantees the optimal element is always at root, extracted in O(log n).',
    algorithms: ['MinHeap (price/distance)', 'MaxHeap (rating)'],
    link: '/hotels',
    color: 'from-orange-500 to-amber-500',
    borderColor: 'border-orange-500/30',
    bgColor: 'bg-orange-500/5',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    vivaPoints: [
      'Heap property: parent ≤ children (min) or parent ≥ children (max)',
      'Why heap is better than sorting for streaming data',
      'Heapify up vs heapify down',
    ],
  },
  {
    icon: Search,
    name: 'Trie',
    emoji: '🔍',
    useCase: 'Search Suggestions',
    description: 'All city/attraction names are inserted into a Trie at startup. Each character in the query traverses the tree. DFS from the prefix node collects all matching words.',
    algorithms: ['Insert: O(L)', 'Prefix search: O(L + matches)'],
    link: '/routes',
    color: 'from-pink-500 to-rose-500',
    borderColor: 'border-pink-500/30',
    bgColor: 'bg-pink-500/5',
    complexity: { time: 'O(L)', space: 'O(ALPHABET × L × N)' },
    vivaPoints: [
      'Why Trie is faster than linear search for prefixes',
      'How Trie handles overlapping prefixes',
      'Space-time tradeoff of Trie vs HashMap',
    ],
  },
  {
    icon: List,
    name: 'Queue',
    emoji: '📋',
    useCase: 'Booking Requests',
    description: 'Bookings follow FIFO (First In, First Out) using a LinkedList-backed Queue. New requests are enqueued at the rear. Processing happens from the front, ensuring fairness.',
    algorithms: ['Enqueue: O(1)', 'Dequeue: O(1)'],
    link: '/bookings',
    color: 'from-indigo-500 to-blue-500',
    borderColor: 'border-indigo-500/30',
    bgColor: 'bg-indigo-500/5',
    complexity: { time: 'O(1) operations', space: 'O(n)' },
    vivaPoints: [
      'FIFO vs LIFO — Queue vs Stack',
      'Why LinkedList over Array for Queue',
      'Real-world applications: OS scheduling, print queue',
    ],
  },
  {
    icon: Database,
    name: 'HashMap',
    emoji: '🗄️',
    useCase: 'Fast Lookups',
    description: 'Java HashMap is used extensively: Graph adjacency list (city → edges), Trie children (char → TrieNode), city filtering, and Dijkstra distance maps. All O(1) average.',
    algorithms: ['put/get: O(1) avg', 'Handles collisions via chaining'],
    link: '/',
    color: 'from-violet-500 to-purple-500',
    borderColor: 'border-violet-500/30',
    bgColor: 'bg-violet-500/5',
    complexity: { time: 'O(1) avg, O(n) worst', space: 'O(n)' },
    vivaPoints: [
      'Hash function and collision resolution',
      'Load factor and rehashing',
      'HashMap vs TreeMap for sorted vs unsorted keys',
    ],
  },
];

export default function DsaOverviewPage() {
  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-teal-500/10 border border-teal-500/30 text-teal-400 text-sm font-medium mb-4">
            <Code className="w-4 h-4" />
            Data Structures Reference
          </div>
          <h1 className="text-4xl font-black text-white mb-3">DSA Overview</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Complete reference for all 6 data structures used in RAVA Smart Travel Planner.
            Use this for viva preparation.
          </p>
        </div>

        {/* Concept Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {DSA_CONCEPTS.map((concept, idx) => {
            const Icon = concept.icon;
            return (
              <div key={idx} className={`rounded-2xl p-6 border ${concept.borderColor} ${concept.bgColor} 
                card-hover backdrop-blur-sm`}>

                {/* Top row */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${concept.color}
                    flex items-center justify-center flex-shrink-0 shadow-lg text-2xl`}>
                    {concept.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h2 className="text-xl font-black text-white">{concept.name}</h2>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full
                        bg-gradient-to-r ${concept.color} text-white`}>
                        {concept.useCase}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">{concept.description}</p>
                  </div>
                </div>

                {/* Algorithms */}
                <div className="mb-3 p-3 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Algorithms / Operations</p>
                  <div className="flex flex-wrap gap-2">
                    {concept.algorithms.map((algo, i) => (
                      <span key={i} className="text-xs font-mono px-2 py-1 rounded-lg bg-white/5 text-slate-300">
                        {algo}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Complexity */}
                <div className="flex gap-3 mb-3">
                  <div className="flex-1 p-2.5 rounded-xl bg-white/5 border border-white/5 text-center">
                    <p className="text-xs text-slate-500 mb-0.5">Time</p>
                    <p className="text-xs font-mono font-bold text-purple-400">{concept.complexity.time}</p>
                  </div>
                  <div className="flex-1 p-2.5 rounded-xl bg-white/5 border border-white/5 text-center">
                    <p className="text-xs text-slate-500 mb-0.5">Space</p>
                    <p className="text-xs font-mono font-bold text-blue-400">{concept.complexity.space}</p>
                  </div>
                </div>

                {/* Viva points */}
                <div className="mb-4 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10">
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">🎓 Viva Questions</p>
                  <ul className="space-y-1">
                    {concept.vivaPoints.map((point, i) => (
                      <li key={i} className="text-xs text-slate-400 flex items-start gap-1.5">
                        <span className="text-amber-400 mt-0.5">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Link */}
                <Link to={concept.link}
                  className={`flex items-center justify-center gap-2 w-full py-2 rounded-xl text-sm font-semibold
                    bg-gradient-to-r ${concept.color} text-white hover:opacity-90 transition-opacity`}>
                  Try {concept.useCase}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Summary table */}
        <div className="glass rounded-2xl p-6">
          <h2 className="font-bold text-white text-lg mb-4">Quick Reference Summary</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-2 px-3 text-slate-400 font-semibold">DSA</th>
                  <th className="text-left py-2 px-3 text-slate-400 font-semibold">Feature</th>
                  <th className="text-left py-2 px-3 text-slate-400 font-semibold">Algorithm</th>
                  <th className="text-left py-2 px-3 text-slate-400 font-semibold">Time</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Graph', 'Route Planning', 'Dijkstra / BFS', 'O((V+E) log V)'],
                  ['N-ary Tree', 'Destinations', 'DFS Traversal', 'O(n)'],
                  ['Min-Heap', 'Cheapest Hotels', 'Extract-Min', 'O(n log n)'],
                  ['Max-Heap', 'Top Rated Hotels', 'Extract-Max', 'O(n log n)'],
                  ['Trie', 'Search', 'Prefix Traversal', 'O(L)'],
                  ['Queue', 'Bookings', 'Enqueue/Dequeue', 'O(1)'],
                  ['HashMap', 'Lookups', 'Hash Function', 'O(1) avg'],
                ].map(([dsa, feature, algo, time], i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-3">
                      <span className="text-teal-400 font-semibold">{dsa}</span>
                    </td>
                    <td className="py-2.5 px-3 text-slate-300">{feature}</td>
                    <td className="py-2.5 px-3 font-mono text-slate-400 text-xs">{algo}</td>
                    <td className="py-2.5 px-3 font-mono text-purple-400 text-xs">{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {/* Tech Stack */}
        <section className="py-16 mt-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-white mb-8">Tech Stack</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { label: 'Spring Boot 3.2', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
                { label: 'Java 17', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
                { label: 'React 18', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
                { label: 'Vite', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
                { label: 'Tailwind CSS', color: 'bg-teal-500/20 text-teal-400 border-teal-500/30' },
                { label: 'Axios', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
                { label: 'React Router v6', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
                { label: 'lucide-react', color: 'bg-pink-500/20 text-pink-400 border-pink-500/30' },
              ].map((tech, i) => (
                <span key={i} className={`px-4 py-2 rounded-full text-sm font-semibold border ${tech.color}`}>
                  {tech.label}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
