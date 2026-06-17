import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search, MapPin, X, History, Loader2 } from 'lucide-react';

export default function SearchBar({
  onSearch,
  onCoordsSearch,
  getSuggestions,
  recentSearches,
  onClearRecent
}) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearchingSuggestions, setIsSearchingSuggestions] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const containerRef = useRef(null);

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setShowSuggestions(false);
        setShowHistory(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounce autocomplete suggestions
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    setIsSearchingSuggestions(true);
    const delayDebounce = setTimeout(async () => {
      try {
        const results = await getSuggestions(query);
        setSuggestions(results);
      } catch (err) {
        console.error(err);
      } finally {
        setIsSearchingSuggestions(false);
      }
    }, 450); // 450ms debounce

    return () => clearTimeout(delayDebounce);
  }, [query, getSuggestions]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() === '') return;
    onSearch(query);
    setShowSuggestions(false);
    setShowHistory(false);
  };

  const handleSuggestionClick = (item) => {
    onSearch(item.name);
    setQuery(item.name);
    setShowSuggestions(false);
    setShowHistory(false);
  };

  const handleRecentClick = (item) => {
    if (item.lat && item.lon) {
      onCoordsSearch(item.lat, item.lon);
      setQuery(item.name);
    } else {
      onSearch(item.name);
      setQuery(item.name);
    }
    setShowHistory(false);
  };

  const handleGeolocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        onCoordsSearch(position.coords.latitude, position.coords.longitude);
        setQuery('');
      },
      (error) => {
        let msg = 'Could not get your position.';
        if (error.code === error.PERMISSION_DENIED) {
          msg = 'Location access denied. Please enable location permissions in your browser.';
        }
        alert(msg);
      }
    );
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xl mx-auto z-50">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1 group">
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
              setShowHistory(false);
            }}
            onFocus={() => {
              setShowSuggestions(query.trim().length >= 2);
              setShowHistory(query.trim().length < 2 && recentSearches.length > 0);
            }}
            placeholder="Search for cities worldwide..."
            className="w-full pl-12 pr-10 py-3.5 bg-white/10 hover:bg-white/15 focus:bg-white/20 text-white placeholder-white/60 backdrop-blur-md rounded-2xl border border-white/20 focus:border-white/40 shadow-lg outline-none transition-all duration-300 text-base"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 group-focus-within:text-white transition-colors duration-300 w-5 h-5" />
          
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSuggestions([]);
                setShowSuggestions(false);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-1 rounded-full hover:bg-white/10 transition-all duration-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleGeolocation}
          className="flex items-center justify-center p-3.5 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md rounded-2xl border border-white/20 hover:border-white/40 shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 group"
          title="Use current location"
        >
          <MapPin className="w-5 h-5 group-hover:animate-bounce-slow" />
        </button>
      </form>

      {/* Autocomplete suggestions dropdown */}
      {showSuggestions && (query.trim().length >= 2) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900/90 border border-white/10 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 z-50">
          {isSearchingSuggestions ? (
            <div className="flex items-center justify-center py-6 text-white/60">
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              <span>Looking up cities...</span>
            </div>
          ) : suggestions.length > 0 ? (
            <ul className="divide-y divide-white/5">
              {suggestions.map((item) => (
                <li key={`${item.id}-${item.latitude}`}>
                  <button
                    type="button"
                    onClick={() => handleSuggestionClick(item)}
                    className="w-full text-left px-5 py-3 hover:bg-white/10 text-white transition-colors duration-200 flex flex-col"
                  >
                    <span className="font-medium text-sm sm:text-base">{item.name}</span>
                    <span className="text-xs text-white/50 mt-0.5">
                      {item.admin1 ? `${item.admin1}, ` : ''}{item.country || ''}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-6 text-center text-white/50 text-sm">
              No matching cities found
            </div>
          )}
        </div>
      )}

      {/* Recent searches history dropdown */}
      {showHistory && recentSearches.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900/90 border border-white/10 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 z-50">
          <div className="flex justify-between items-center px-4 py-2 border-b border-white/5 bg-white/5">
            <span className="text-xs font-semibold tracking-wider text-white/40 flex items-center">
              <History className="w-3.5 h-3.5 mr-1" />
              RECENT SEARCHES
            </span>
            <button
              type="button"
              onClick={onClearRecent}
              className="text-[10px] text-rose-400 hover:text-rose-300 font-medium transition-colors"
            >
              Clear All
            </button>
          </div>
          <ul className="divide-y divide-white/5">
            {recentSearches.map((item, index) => (
              <li key={`history-${index}`}>
                <button
                  type="button"
                  onClick={() => handleRecentClick(item)}
                  className="w-full text-left px-5 py-3.5 hover:bg-white/10 text-white transition-colors duration-200 flex items-center justify-between group"
                >
                  <div className="flex flex-col">
                    <span className="font-medium text-sm">{item.name}</span>
                    <span className="text-[10px] text-white/40">
                      {item.state ? `${item.state}, ` : ''}{item.country || ''}
                    </span>
                  </div>
                  <History className="w-3.5 h-3.5 opacity-0 group-hover:opacity-40 text-white transition-opacity duration-200" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
