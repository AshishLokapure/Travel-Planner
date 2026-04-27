import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, MapPin, Loader2 } from 'lucide-react';
import { searchPlaces } from '../services/api';

export default function SearchBar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [dsaInfo, setDsaInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const debounceRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Close dropdown on outside click
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (value) => {
    setQuery(value);
    clearTimeout(debounceRef.current);

    if (value.trim().length < 1) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    setLoading(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await searchPlaces(value);
        setSuggestions(res.data.suggestions || []);
        setDsaInfo(res.data.dsaInfo);
        setShowDropdown(true);
      } catch (err) {
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 300);
  };

  const handleSelect = (place) => {
    setQuery(place);
    setShowDropdown(false);
    navigate(`/routes?destination=${encodeURIComponent(place)}`);
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    setShowDropdown(false);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all duration-200
        ${showDropdown ? 'border-teal-500/60 shadow-lg shadow-teal-500/10' : 'border-white/10'}
        bg-white/5 backdrop-blur-sm`}>
        {loading
          ? <Loader2 className="w-4 h-4 text-teal-400 animate-spin flex-shrink-0" />
          : <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />}
        <input
          id="search-input"
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
          placeholder="Search cities, places..."
          className="flex-1 bg-transparent text-white text-sm placeholder-slate-500 outline-none"
        />
        {query && (
          <button onClick={clearSearch} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Suggestions dropdown */}
      {showDropdown && (
        <div className="absolute top-full mt-2 left-0 right-0 z-50 rounded-xl border border-white/10
          bg-slate-900/95 backdrop-blur-xl shadow-2xl overflow-hidden animate-fade-in">

          {/* Trie badge */}
          <div className="px-3 py-2 border-b border-white/5 flex items-center gap-2">
            <span className="text-xs font-semibold text-pink-400">🔍 Trie Prefix Search</span>
            <span className="text-xs text-slate-500">— O(L) lookup</span>
          </div>

          {suggestions.length > 0 ? (
            <ul className="max-h-60 overflow-y-auto">
              {suggestions.map((place, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleSelect(place)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left
                      hover:bg-teal-500/10 transition-colors duration-150">
                    <MapPin className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                    <span className="text-sm text-white">{place}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-3 text-sm text-slate-400 text-center">
              No results found for "{query}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}
