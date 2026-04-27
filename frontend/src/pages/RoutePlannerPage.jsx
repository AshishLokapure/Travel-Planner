import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Map, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { planRoute } from '../services/api';
import RouteResultCard from '../components/RouteResultCard';
import DsaInfoCard from '../components/DsaInfoCard';

const CITIES = ['Pune', 'Mumbai', 'Nashik', 'Goa', 'Bengaluru', 'Hyderabad', 'Delhi', 'Jaipur', 'Kochi', 'Chennai'];

const ROUTE_TYPES = [
  {
    value: 'shortest',
    label: 'Shortest Distance',
    description: 'Dijkstra by km',
    icon: '📍',
    color: 'border-blue-500/50 bg-blue-500/10 text-blue-400',
    activeColor: 'border-blue-500 bg-blue-500/20 text-blue-300',
  },
  {
    value: 'cheapest',
    label: 'Cheapest Route',
    description: 'Dijkstra by cost',
    icon: '💰',
    color: 'border-green-500/50 bg-green-500/10 text-green-400',
    activeColor: 'border-green-500 bg-green-500/20 text-green-300',
  },
  {
    value: 'leastStops',
    label: 'Fewest Stops',
    description: 'BFS traversal',
    icon: '🛣️',
    color: 'border-purple-500/50 bg-purple-500/10 text-purple-400',
    activeColor: 'border-purple-500 bg-purple-500/20 text-purple-300',
  },
];

export default function RoutePlannerPage() {
  const [searchParams] = useSearchParams();
  const destParam = searchParams.get('destination');
  
  const [source, setSource] = useState('Pune');
  const [destination, setDestination] = useState(destParam || 'Goa');
  const [routeType, setRouteType] = useState('shortest');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (destParam) {
      setDestination(destParam);
    }
  }, [destParam]);

  const handlePlanRoute = async () => {
    if (source === destination) {
      setError('Source and destination cannot be the same city.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await planRoute(source, destination, routeType);
      setResult(res.data);
    } catch (err) {
      setError('Failed to fetch route. Make sure the Spring Boot backend is running on port 8080.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium mb-4">
            <Map className="w-4 h-4" />
            Graph + Dijkstra / BFS
          </div>
          <h1 className="text-4xl font-black text-white mb-3">Route Planner</h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            The city network is modeled as a weighted Graph. Pick your algorithm and find the optimal path.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Form */}
          <div className="lg:col-span-2 space-y-5">
            <div className="glass rounded-2xl p-5">
              <h2 className="font-bold text-white mb-4">Plan Your Journey</h2>

              {/* Source */}
              <div className="mb-4">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                  From (Source)
                </label>
                <select
                  id="source-select"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-2.5
                    text-white text-sm outline-none focus:border-teal-500/50 transition-colors">
                  {CITIES.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              {/* Swap button */}
              <div className="flex justify-center mb-4">
                <button
                  onClick={() => { const tmp = source; setSource(destination); setDestination(tmp); }}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10
                    text-slate-400 hover:text-white transition-all rotate-90">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Destination */}
              <div className="mb-5">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                  To (Destination)
                </label>
                <select
                  id="destination-select"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-2.5
                    text-white text-sm outline-none focus:border-teal-500/50 transition-colors">
                  {CITIES.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                  {!CITIES.includes(destination) && (
                    <option key={destination} value={destination}>{destination}</option>
                  )}
                </select>
              </div>

              {/* Route Type */}
              <div className="mb-5">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Route Type
                </label>
                <div className="space-y-2">
                  {ROUTE_TYPES.map((type) => (
                    <button
                      key={type.value}
                      id={`route-type-${type.value}`}
                      onClick={() => setRouteType(type.value)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left
                        ${routeType === type.value ? type.activeColor : type.color}`}>
                      <span className="text-lg">{type.icon}</span>
                      <div>
                        <p className="text-sm font-semibold">{type.label}</p>
                        <p className="text-xs opacity-70">{type.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                id="plan-route-btn"
                onClick={handlePlanRoute}
                disabled={loading}
                className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r
                  from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400
                  disabled:opacity-50 disabled:cursor-not-allowed
                  transition-all duration-200 flex items-center justify-center gap-2">
                {loading
                  ? <><Loader2 className="w-4 h-4 animate-spin" /> Finding Route...</>
                  : <><Map className="w-4 h-4" /> Plan Route</>}
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3 space-y-4">
            {error && (
              <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-300">{error}</p>
              </div>
            )}

            {!result && !loading && !error && (
              <div className="glass rounded-2xl p-10 text-center">
                <Map className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                <p className="text-slate-500">Select cities and click <strong className="text-slate-400">Plan Route</strong> to see results</p>
              </div>
            )}

            {result && (
              <>
                <RouteResultCard result={result} request={{ type: routeType }} />
                <DsaInfoCard dsaInfo={result.dsaInfo} />
              </>
            )}

            {/* Graph explanation */}
            <div className="glass rounded-2xl p-5">
              <h3 className="font-bold text-white mb-3 text-sm">City Graph Edges (Sample)</h3>
              <div className="space-y-1.5">
                {[
                  ['Pune', 'Mumbai', '148km', '₹350', '2.5h'],
                  ['Mumbai', 'Goa', '590km', '₹1200', '9.5h'],
                  ['Goa', 'Bengaluru', '559km', '₹1000', '9h'],
                  ['Delhi', 'Jaipur', '280km', '₹600', '5h'],
                  ['Bengaluru', 'Kochi', '566km', '₹1050', '9h'],
                ].map(([from, to, dist, cost, time], i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-400
                    p-2 rounded-lg bg-white/5 font-mono">
                    <span className="text-teal-400">{from}</span>
                    <span className="text-slate-600">→</span>
                    <span className="text-cyan-400">{to}</span>
                    <span className="ml-auto flex gap-2">
                      <span className="text-blue-400">{dist}</span>
                      <span className="text-green-400">{cost}</span>
                      <span className="text-orange-400">{time}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
