import React, { useState } from 'react';
import { getWeatherDetails, formatDate } from '../utils/weatherUtils';
import { Calendar, ChevronDown, ChevronUp, Droplets } from 'lucide-react';

export default function DailyForecast({ weatherData }) {
  const { daily } = weatherData;
  const [expandedIndex, setExpandedIndex] = useState(null);

  if (!daily || !daily.time) return null;

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const getDayName = (dateStr, index) => {
    if (index === 0) return 'Today';
    const date = new Date(dateStr);
    return date.toLocaleDateString([], { weekday: 'long' });
  };

  return (
    <div className="w-full rounded-3xl bg-white/5 border border-white/10 p-5 sm:p-6 backdrop-blur-md shadow-lg flex flex-col justify-between transition-all duration-300 hover:border-white/15">
      <div className="flex items-center gap-1.5 border-b border-white/10 pb-3 mb-4">
        <Calendar className="w-4 h-4 text-emerald-400" />
        <span className="text-sm font-semibold tracking-wider text-white/70">
          7-DAY FORECAST
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {daily.time.map((time, index) => {
          const wCode = daily.weather_code[index];
          const maxTemp = Math.round(daily.temperature_2m_max[index]);
          const minTemp = Math.round(daily.temperature_2m_min[index]);
          const rainSum = daily.precipitation_sum ? daily.precipitation_sum[index] : 0;
          const details = getWeatherDetails(wCode, 1);
          const DayIcon = details.icon;
          const isExpanded = expandedIndex === index;

          return (
            <div 
              key={time}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isExpanded 
                  ? 'bg-white/10 border-white/20 shadow-md' 
                  : 'bg-white/0 border-white/0 hover:bg-white/5 hover:border-white/5'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleExpand(index)}
                className="w-full flex items-center justify-between px-4 py-3 text-left transition-colors duration-200"
              >
                {/* Day name & Date */}
                <div className="w-28 flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                  <span className="font-semibold text-sm sm:text-base text-white">
                    {getDayName(time, index)}
                  </span>
                  <span className="text-[10px] text-white/40 font-medium">
                    {index === 0 ? '' : formatDate(time).split(',')[1]?.trim() || ''}
                  </span>
                </div>

                {/* Weather icon & label */}
                <div className="flex items-center gap-2 flex-1 pl-2">
                  <div className={`p-1.5 rounded-lg bg-white/5 border border-white/5 shadow-inner`}>
                    <DayIcon className={`w-4.5 h-4.5 ${details.textColor}`} />
                  </div>
                  <span className="text-xs sm:text-sm text-white/70 font-medium hidden sm:inline">
                    {details.label}
                  </span>
                </div>

                {/* Temperatures */}
                <div className="flex items-center gap-3 sm:gap-5 justify-end">
                  {rainSum > 0 && (
                    <span className="text-[10px] text-sky-300 font-medium flex items-center gap-0.5">
                      <Droplets className="w-3 h-3" />
                      {rainSum.toFixed(1)} mm
                    </span>
                  )}
                  <div className="flex items-baseline gap-2 text-right">
                    <span className="font-bold text-sm sm:text-base text-white">
                      {maxTemp}°
                    </span>
                    <span className="text-[10px] sm:text-xs text-white/40 font-semibold">
                      {minTemp}°
                    </span>
                  </div>
                  <div>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-white/40" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-white/40 hover:text-white transition-colors" />
                    )}
                  </div>
                </div>
              </button>

              {/* Expandable detailed drawer */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-1 border-t border-white/5 bg-slate-950/30 text-white/80 transition-all duration-300 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div className="flex flex-col py-1.5 px-3 bg-white/5 rounded-xl border border-white/5">
                    <span className="text-white/40 text-[9px] font-semibold tracking-wide">CONDITION</span>
                    <span className="font-semibold text-white/95 mt-0.5">{details.label}</span>
                  </div>
                  <div className="flex flex-col py-1.5 px-3 bg-white/5 rounded-xl border border-white/5">
                    <span className="text-white/40 text-[9px] font-semibold tracking-wide">PRECIPITATION SUM</span>
                    <span className="font-semibold text-white/95 mt-0.5">{rainSum.toFixed(2)} mm</span>
                  </div>
                  {daily.uv_index_max && (
                    <div className="flex flex-col py-1.5 px-3 bg-white/5 rounded-xl border border-white/5 col-span-2 sm:col-span-1">
                      <span className="text-white/40 text-[9px] font-semibold tracking-wide">UV INDEX LIMIT</span>
                      <span className="font-semibold text-white/95 mt-0.5">{daily.uv_index_max[index].toFixed(1)}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
