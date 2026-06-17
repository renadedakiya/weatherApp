import React from 'react';
import { getWeatherDetails, formatDate } from '../utils/weatherUtils';
import { ArrowUp, ArrowDown } from 'lucide-react';

export default function CurrentWeatherCard({ weatherData }) {
  const { current, location, daily } = weatherData;
  
  const weatherCode = current.weather_code;
  const isDay = current.is_day;
  const details = getWeatherDetails(weatherCode, isDay);
  const IconComponent = details.icon;

  const currentTemp = Math.round(current.temperature_2m);
  const apparentTemp = Math.round(current.apparent_temperature);
  
  // Today's max and min temp from daily forecast array
  const maxTemp = daily && daily.temperature_2m_max ? Math.round(daily.temperature_2m_max[0]) : null;
  const minTemp = daily && daily.temperature_2m_min ? Math.round(daily.temperature_2m_min[0]) : null;

  return (
    <div className="relative w-full overflow-hidden rounded-3xl bg-white/10 border border-white/20 shadow-2xl backdrop-blur-md p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12 transition-all duration-500 hover:shadow-white/5">
      {/* Decorative dynamic ambient glow */}
      <div className={`absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br ${details.gradient} opacity-20 blur-3xl pointer-events-none rounded-full`}></div>
      
      {/* Text Info */}
      <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left z-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-wide">
          {location.name}
        </h2>
        <p className="text-xs sm:text-sm text-white/70 mt-1 font-medium">
          {location.state ? `${location.state}, ` : ''}{location.country}
        </p>
        <p className="text-xs text-white/50 mt-1">
          {formatDate(current.time)}
        </p>

        {/* Temperature layout */}
        <div className="mt-6 flex items-baseline">
          <span className="text-7xl sm:text-8xl font-extrabold text-white tracking-tighter">
            {currentTemp}
          </span>
          <span className="text-3xl sm:text-4xl font-semibold text-white/80 select-none">°C</span>
        </div>

        {/* High/Low Temperature Tag */}
        {maxTemp !== null && minTemp !== null && (
          <div className="flex items-center gap-4 mt-3 text-sm text-white/85 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md">
            <span className="flex items-center gap-1 font-medium">
              <ArrowUp className="w-4 h-4 text-emerald-400" />
              {maxTemp}°
            </span>
            <span className="w-[1px] h-3 bg-white/20"></span>
            <span className="flex items-center gap-1 font-medium">
              <ArrowDown className="w-4 h-4 text-rose-400" />
              {minTemp}°
            </span>
          </div>
        )}
      </div>

      {/* Weather Icon and Description */}
      <div className="flex flex-col items-center justify-center text-center md:w-60 z-10">
        <div className={`relative p-5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-inner flex items-center justify-center w-28 h-28 sm:w-36 sm:h-36 ${details.animateClass}`}>
          <IconComponent className={`w-16 h-16 sm:w-20 sm:h-20 ${details.textColor} filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)]`} />
        </div>
        <h3 className="text-xl sm:text-2xl font-semibold text-white mt-4 tracking-wide">
          {details.label}
        </h3>
        <p className="text-xs sm:text-sm text-white/60 mt-1.5 font-medium">
          Feels like <span className="text-white font-semibold">{apparentTemp}°C</span>
        </p>
      </div>
    </div>
  );
}
