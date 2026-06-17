import React from 'react';

export default function LoadingSkeleton() {
  return (
    <div className="w-full flex flex-col gap-6 animate-pulse">
      {/* SearchBar sits outside, but let's make sure the rest coordinates smoothly */}
      
      {/* Current Weather Card Placeholder */}
      <div className="w-full rounded-3xl bg-white/5 border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12 min-h-[220px]">
        <div className="flex-1 flex flex-col items-center md:items-start w-full">
          <div className="h-7 w-48 bg-white/15 rounded-xl"></div>
          <div className="h-4 w-32 bg-white/10 rounded-lg mt-2"></div>
          <div className="h-3 w-24 bg-white/10 rounded-lg mt-2"></div>
          <div className="h-20 w-36 bg-white/15 rounded-2xl mt-6"></div>
          <div className="h-8 w-28 bg-white/10 rounded-full mt-4"></div>
        </div>
        <div className="flex flex-col items-center justify-center md:w-60 w-full">
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-white/15"></div>
          <div className="h-6 w-36 bg-white/15 rounded-xl mt-4"></div>
          <div className="h-4 w-28 bg-white/10 rounded-lg mt-2"></div>
        </div>
      </div>

      {/* Grid details placeholder */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i} 
            className="rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5 flex flex-col justify-between min-h-[120px]"
          >
            <div className="flex items-start justify-between w-full">
              <div className="h-3.5 w-16 bg-white/10 rounded-md"></div>
              <div className="w-8 h-8 rounded-xl bg-white/10"></div>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <div className="h-6 w-20 bg-white/15 rounded-lg"></div>
              <div className="h-3 w-24 bg-white/10 rounded-md"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Hourly forecast placeholder */}
      <div className="w-full rounded-3xl bg-white/5 border border-white/10 p-5 sm:p-6 min-h-[200px] flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="h-4 w-44 bg-white/15 rounded-md"></div>
          <div className="h-3.5 w-20 bg-white/10 rounded-md"></div>
        </div>
        <div className="h-28 w-full bg-white/10 rounded-2xl"></div>
        <div className="flex justify-between items-center w-full mt-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className="w-4.5 h-4.5 rounded-full bg-white/15"></div>
              <div className="h-3 w-8 bg-white/10 rounded-md"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
