import React from 'react';
import { MapPin, Clock, IndianRupee, Navigation, ArrowRight } from 'lucide-react';

export default function RouteResultCard({ result, request }) {
  if (!result || !result.path || result.path.length === 0) {
    return (
      <div className="rounded-2xl p-6 bg-red-500/10 border border-red-500/30 text-center">
        <p className="text-red-400">No route found. Try different cities or route type.</p>
      </div>
    );
  }

  const routeTypeLabels = {
    shortest: { label: 'Shortest Distance', color: 'text-blue-400', bg: 'bg-blue-500/20' },
    cheapest: { label: 'Cheapest Route', color: 'text-green-400', bg: 'bg-green-500/20' },
    leastStops: { label: 'Least Stops', color: 'text-purple-400', bg: 'bg-purple-500/20' },
  };

  const typeInfo = routeTypeLabels[request?.type] || routeTypeLabels.shortest;

  return (
    <div className="animate-slide-up rounded-2xl overflow-hidden border border-white/10"
      style={{ background: 'rgba(15,23,42,0.9)', backdropFilter: 'blur(12px)' }}>

      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Navigation className="w-5 h-5 text-white" />
            <span className="font-bold text-white text-lg">Route Found!</span>
          </div>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full bg-white/20 text-white`}>
            {typeInfo.label}
          </span>
        </div>
      </div>

      <div className="p-5">
        {/* Path visualization */}
        <div className="mb-5">
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-3">
            Route Path
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {result.path.map((city, idx) => (
              <React.Fragment key={idx}>
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold
                  ${idx === 0
                    ? 'bg-teal-500/30 text-teal-300 border border-teal-500/50'
                    : idx === result.path.length - 1
                    ? 'bg-cyan-500/30 text-cyan-300 border border-cyan-500/50'
                    : 'bg-white/10 text-slate-300 border border-white/10'
                  }`}>
                  <MapPin className="w-3 h-3" />
                  {city}
                </div>
                {idx < result.path.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl p-3 bg-blue-500/10 border border-blue-500/20 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Navigation className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs text-blue-400 font-semibold">Distance</span>
            </div>
            <p className="text-xl font-bold text-white">{result.distance?.toFixed(0)}</p>
            <p className="text-xs text-slate-400">km</p>
          </div>

          <div className="rounded-xl p-3 bg-green-500/10 border border-green-500/20 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <IndianRupee className="w-3.5 h-3.5 text-green-400" />
              <span className="text-xs text-green-400 font-semibold">Cost</span>
            </div>
            <p className="text-xl font-bold text-white">₹{result.cost?.toFixed(0)}</p>
            <p className="text-xs text-slate-400">approx.</p>
          </div>

          <div className="rounded-xl p-3 bg-orange-500/10 border border-orange-500/20 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Clock className="w-3.5 h-3.5 text-orange-400" />
              <span className="text-xs text-orange-400 font-semibold">Time</span>
            </div>
            <p className="text-xl font-bold text-white">{result.time?.toFixed(1)}</p>
            <p className="text-xs text-slate-400">hours</p>
          </div>
        </div>

        {/* Stops info */}
        <div className="mt-3 text-center">
          <span className="text-xs text-slate-400">
            {result.path.length - 2 > 0
              ? `${result.path.length - 2} intermediate stop${result.path.length - 2 > 1 ? 's' : ''}`
              : 'Direct route — no intermediate stops'}
          </span>
        </div>
      </div>
    </div>
  );
}
