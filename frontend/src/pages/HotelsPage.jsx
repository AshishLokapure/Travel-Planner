import React, { useState, useEffect } from 'react';
import { Hotel, SlidersHorizontal, Loader2, AlertCircle } from 'lucide-react';
import { getHotels } from '../services/api';
import HotelCard from '../components/HotelCard';
import DsaInfoCard from '../components/DsaInfoCard';

const CITIES = ['Pune', 'Mumbai', 'Nashik', 'Goa', 'Bengaluru', 'Hyderabad', 'Delhi', 'Jaipur', 'Kochi', 'Chennai'];

const SORT_OPTIONS = [
  { value: 'cheapest', label: 'Cheapest First', icon: '💰', dsa: 'Min-Heap (by Price)', color: 'text-green-400' },
  { value: 'toprated', label: 'Top Rated', icon: '⭐', dsa: 'Max-Heap (by Rating)', color: 'text-yellow-400' },
  { value: 'nearest', label: 'Nearest First', icon: '📍', dsa: 'Min-Heap (by Distance)', color: 'text-blue-400' },
];

export default function HotelsPage() {
  const [city, setCity] = useState('Pune');
  const [sort, setSort] = useState('cheapest');
  const [hotels, setHotels] = useState([]);
  const [dsaInfo, setDsaInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchHotels = async (selectedCity, selectedSort) => {
    setLoading(true);
    setError(null);
    try {
      const res = await getHotels(selectedCity, selectedSort);
      setHotels(res.data.hotels || []);
      setDsaInfo(res.data.dsaInfo);
    } catch (err) {
      setError('Failed to load hotels. Make sure Spring Boot backend is running on port 8080.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels(city, sort);
  }, [city, sort]);

  const activeSortOption = SORT_OPTIONS.find(s => s.value === sort);

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm font-medium mb-4">
            <Hotel className="w-4 h-4" />
            Min-Heap / Max-Heap Sorting
          </div>
          <h1 className="text-4xl font-black text-white mb-3">Hotel Finder</h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Hotels are sorted using Min/Max Heap data structures for O(log n) insertion and guaranteed optimal ordering.
          </p>
        </div>

        {/* Filters */}
        <div className="glass rounded-2xl p-5 mb-8">
          <div className="flex flex-col md:flex-row gap-5 items-center">
            {/* City selector */}
            <div className="flex-1 w-full">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Select City
              </label>
              <div className="flex flex-wrap gap-2">
                {CITIES.map(c => (
                  <button
                    key={c}
                    id={`city-${c.toLowerCase()}`}
                    onClick={() => setCity(c)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all
                      ${city === c
                        ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30'
                        : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/10'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort selector */}
            <div className="w-full md:w-64">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Sort By (Heap Type)
              </label>
              <div className="space-y-2">
                {SORT_OPTIONS.map(option => (
                  <button
                    key={option.value}
                    id={`sort-${option.value}`}
                    onClick={() => setSort(option.value)}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-xl border transition-all text-left
                      ${sort === option.value
                        ? 'border-teal-500/50 bg-teal-500/10'
                        : 'border-white/10 bg-white/5 hover:bg-white/10'}`}>
                    <span>{option.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-white">{option.label}</p>
                      <p className="text-xs text-slate-500">{option.dsa}</p>
                    </div>
                    {sort === option.value && (
                      <span className="text-xs text-teal-400">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results header */}
        {!loading && hotels.length > 0 && (
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-bold text-white">
                {hotels.length} Hotels in <span className="text-teal-400">{city}</span>
              </h2>
              <p className="text-sm text-slate-400">
                Sorted by{' '}
                <span className={activeSortOption?.color}>{activeSortOption?.dsa}</span>
              </p>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 mb-6">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-sm text-red-300">{error}</p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="w-10 h-10 text-teal-400 animate-spin" />
              <p className="text-slate-400 text-sm">Sorting hotels with Heap...</p>
            </div>
          </div>
        )}

        {/* Hotel grid */}
        {!loading && hotels.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
            {hotels.map((hotel, idx) => (
              <HotelCard key={hotel.id} hotel={hotel} rank={idx + 1} />
            ))}
          </div>
        )}

        {/* No results */}
        {!loading && hotels.length === 0 && !error && (
          <div className="text-center py-20">
            <Hotel className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-500">No hotels found for {city}</p>
          </div>
        )}

        {/* DSA Info */}
        {dsaInfo && <DsaInfoCard dsaInfo={dsaInfo} />}
      </div>
    </div>
  );
}
