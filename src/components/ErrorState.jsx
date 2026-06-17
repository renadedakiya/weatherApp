import React from 'react';
import { HelpCircle, RefreshCw, Search } from 'lucide-react';

export default function ErrorState({ errorMessage, onRetry, defaultCity = 'Tokyo' }) {
  return (
    <div className="w-full rounded-3xl bg-white/5 border border-white/10 shadow-2xl backdrop-blur-md p-8 sm:p-12 flex flex-col items-center justify-center text-center transition-all duration-300">
      <div className="p-5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 mb-6 flex items-center justify-center shadow-inner relative animate-bounce-slow">
        <HelpCircle className="w-12 h-12" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
        </span>
      </div>

      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
        Search Unsuccessful
      </h3>
      
      <p className="text-sm text-white/60 mt-3 max-w-md mx-auto leading-relaxed">
        {errorMessage || "We couldn't locate that city. Please verify the spelling or try searching for another region."}
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <button
          type="button"
          onClick={() => onRetry(defaultCity)}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold backdrop-blur-md rounded-2xl border border-white/10 hover:border-white/20 shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reset to Tokyo</span>
        </button>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-sky-400 to-indigo-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <button
            type="button"
            onClick={() => {
              const inputEl = document.querySelector('input[type="text"]');
              if (inputEl) {
                inputEl.value = '';
                inputEl.focus();
              }
            }}
            className="relative flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold rounded-2xl shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95"
          >
            <Search className="w-4 h-4" />
            <span>Search New City</span>
          </button>
        </div>
      </div>
    </div>
  );
}
