import React from 'react';
import { 
  Droplets, 
  Wind, 
  Compass, 
  Sun, 
  Sunset, 
  Gauge, 
  CloudRain, 
  ArrowUpRight 
} from 'lucide-react';
import { getWindDirection, formatTime } from '../utils/weatherUtils';

export default function WeatherDetailsGrid({ weatherData }) {
  const { current, daily } = weatherData;

  const humidity = current.relative_humidity_2m;
  const windSpeed = current.wind_speed_10m;
  const windDirDegree = current.wind_direction_10m;
  const windDirection = getWindDirection(windDirDegree);
  const pressure = current.pressure_msl;
  const uvIndex = daily?.uv_index_max ? daily.uv_index_max[0] : null;
  const sunrise = daily?.sunrise ? daily.sunrise[0] : null;
  const sunset = daily?.sunset ? daily.sunset[0] : null;
  const precipitation = daily?.precipitation_sum ? daily.precipitation_sum[0] : 0;

  // UV rating category
  const getUVRating = (uv) => {
    if (uv === null) return 'N/A';
    if (uv <= 2) return { label: 'Low', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
    if (uv <= 5) return { label: 'Moderate', color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' };
    if (uv <= 7) return { label: 'High', color: 'text-orange-400 bg-orange-500/10 border-orange-500/20' };
    if (uv <= 10) return { label: 'Very High', color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' };
    return { label: 'Extreme', color: 'text-violet-400 bg-violet-500/10 border-violet-500/20' };
  };

  const uvRating = getUVRating(uvIndex);

  const detailItems = [
    {
      title: 'Humidity',
      value: `${humidity}%`,
      subtitle: humidity < 40 ? 'Dry air' : humidity <= 60 ? 'Comfortable' : 'Sticky / Humid',
      icon: Droplets,
      iconColor: 'text-cyan-400',
    },
    {
      title: 'Wind Speed',
      value: `${windSpeed} km/h`,
      subtitle: `Direction: ${windDirection}`,
      icon: Wind,
      iconColor: 'text-teal-400',
      customElement: (
        <div className="flex items-center gap-1 mt-1 text-xs text-white/50">
          <Compass className="w-3.5 h-3.5" />
          <span>{windDirDegree}°</span>
          <div 
            className="w-3.5 h-3.5 bg-white/10 rounded-full flex items-center justify-center border border-white/20 transition-transform duration-500"
            style={{ transform: `rotate(${windDirDegree}deg)` }}
          >
            <ArrowUpRight className="w-2.5 h-2.5 text-teal-400" />
          </div>
        </div>
      )
    },
    {
      title: 'UV Index',
      value: uvIndex !== null ? uvIndex.toFixed(1) : 'N/A',
      subtitle: uvRating.label || 'N/A',
      icon: Sun,
      iconColor: 'text-amber-400',
      customElement: uvIndex !== null && (
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border mt-1.5 inline-block ${uvRating.color}`}>
          {uvRating.label}
        </span>
      )
    },
    {
      title: 'Air Pressure',
      value: `${Math.round(pressure)} hPa`,
      subtitle: pressure > 1013 ? 'High pressure' : 'Low pressure',
      icon: Gauge,
      iconColor: 'text-indigo-400',
    },
    {
      title: 'Sunrise & Sunset',
      value: sunrise ? formatTime(sunrise) : 'N/A',
      subtitle: sunset ? `Sunset: ${formatTime(sunset)}` : 'N/A',
      icon: Sunset,
      iconColor: 'text-orange-400',
      customElement: (
        <div className="flex items-center gap-3 mt-1.5 text-xs text-white/50 bg-white/5 border border-white/5 py-1 px-2.5 rounded-lg">
          <span className="flex items-center gap-1">
            <Sun className="w-3 h-3 text-amber-400" /> {sunrise ? formatTime(sunrise) : ''}
          </span>
          <span className="w-[1px] h-3 bg-white/10"></span>
          <span className="flex items-center gap-1">
            <Sunset className="w-3 h-3 text-orange-400" /> {sunset ? formatTime(sunset) : ''}
          </span>
        </div>
      )
    },
    {
      title: 'Precipitation',
      value: `${precipitation} mm`,
      subtitle: precipitation > 0 ? 'Rain expected today' : 'No rain today',
      icon: CloudRain,
      iconColor: 'text-blue-400',
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full">
      {detailItems.map((item, index) => {
        const ItemIcon = item.icon;
        return (
          <div 
            key={index}
            className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-md p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:scale-[1.01]"
          >
            {/* Soft grid item overlay glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

            <div className="flex items-start justify-between w-full">
              <span className="text-xs font-semibold text-white/50 tracking-wider">
                {item.title}
              </span>
              <div className={`p-2 rounded-xl bg-white/5 border border-white/10 shadow-inner group-hover:scale-105 transition-transform duration-300`}>
                <ItemIcon className={`w-4 h-4 sm:w-5 sm:h-5 ${item.iconColor}`} />
              </div>
            </div>

            <div className="mt-4 flex flex-col">
              <span className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {item.value}
              </span>
              {item.customElement ? (
                item.customElement
              ) : (
                <span className="text-[10px] sm:text-xs text-white/50 mt-1 font-medium leading-none">
                  {item.subtitle}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
