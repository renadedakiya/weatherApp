import React, { useMemo } from 'react';
import { getWeatherDetails, formatTime } from '../utils/weatherUtils';
import { Clock } from 'lucide-react';

export default function HourlyForecastChart({ weatherData }) {
  const { hourly, current } = weatherData;

  // Filter next 12 hourly intervals starting from the current hour index
  const hourlyData = useMemo(() => {
    if (!hourly || !hourly.time) return [];

    const currentTimeString = current?.time;
    let startIndex = 0;

    if (currentTimeString) {
      const currentEpoch = new Date(currentTimeString).getTime();
      // Find the index closest to current time
      const index = hourly.time.findIndex((t) => new Date(t).getTime() >= currentEpoch);
      if (index !== -1) {
        startIndex = index;
      }
    }

    const items = [];
    const limit = 12; // Show next 12 hours (e.g. 12 data points, standard dashboard scale)

    for (let i = 0; i < limit && (startIndex + i) < hourly.time.length; i++) {
      const idx = startIndex + i;
      const wCode = hourly.weather_code[idx];
      const details = getWeatherDetails(wCode, 1); // assume day icon for general charts
      items.push({
        time: hourly.time[idx],
        temp: hourly.temperature_2m[idx],
        humidity: hourly.relative_humidity_2m[idx],
        precipitationProb: hourly.precipitation_probability ? hourly.precipitation_probability[idx] : 0,
        weatherDetails: details,
      });
    }
    return items;
  }, [hourly, current]);

  // Generate SVG coordinates for temperatures
  const svgData = useMemo(() => {
    if (hourlyData.length === 0) return null;

    const temps = hourlyData.map((d) => d.temp);
    const maxTemp = Math.max(...temps);
    const minTemp = Math.min(...temps);
    const tempRange = maxTemp - minTemp === 0 ? 1 : maxTemp - minTemp;

    // SVG Layout properties
    const width = 800;
    const height = 140;
    const padding = 20;

    const points = hourlyData.map((item, index) => {
      const x = padding + (index * (width - 2 * padding)) / (hourlyData.length - 1);
      // Invert Y so higher temperature sits at the top of the chart
      const y = height - padding - ((item.temp - minTemp) / tempRange) * (height - 2 * padding);
      return { x, y, temp: item.temp };
    });

    // Construct SVG Line path (Smooth curve using cubic-bezier or straight lines)
    // Straight lines are cleaner for compact dashboards
    let linePath = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      linePath += ` L ${points[i].x} ${points[i].y}`;
    }

    // Construct Area path closed at bottom to fill with gradient
    const areaPath = `${linePath} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

    return { points, linePath, areaPath, width, height };
  }, [hourlyData]);

  if (hourlyData.length === 0 || !svgData) return null;

  return (
    <div className="w-full rounded-3xl bg-white/5 border border-white/10 p-5 sm:p-6 backdrop-blur-md shadow-lg flex flex-col justify-between transition-all duration-300 hover:border-white/15">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <span className="text-sm font-semibold tracking-wider text-white/70 flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-sky-400" />
          HOURLY TEMPERATURE TREND
        </span>
        <span className="text-[10px] sm:text-xs text-white/40">
          Next 12 Hours
        </span>
      </div>

      {/* SVG Canvas wrapped inside a responsive horizontal scroller */}
      <div className="w-full overflow-x-auto no-scrollbar scroll-smooth">
        <div className="min-w-[800px] select-none relative pb-2 pr-4">
          
          {/* Temperature Labels overlay directly above points */}
          <div className="absolute top-0 left-0 w-full h-[140px] pointer-events-none">
            {svgData.points.map((pt, idx) => (
              <div 
                key={idx}
                className="absolute text-xs font-bold text-white/95"
                style={{ 
                  left: `${pt.x - 14}px`, 
                  top: `${pt.y - 18}px` 
                }}
              >
                {Math.round(pt.temp)}°
              </div>
            ))}
          </div>

          <svg 
            width={svgData.width} 
            height={svgData.height} 
            className="overflow-visible"
          >
            <defs>
              <linearGradient id="chart-area-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(56, 189, 248, 0.4)" />
                <stop offset="100%" stopColor="rgba(56, 189, 248, 0.0)" />
              </linearGradient>
              <linearGradient id="chart-line-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#f43f5e" />
              </linearGradient>
            </defs>

            {/* Grid Helper Lines */}
            <line x1="20" y1="20" x2="780" y2="20" stroke="rgba(255,255,255,0.05)" strokeDasharray="3,3" />
            <line x1="20" y1="70" x2="780" y2="70" stroke="rgba(255,255,255,0.05)" strokeDasharray="3,3" />
            <line x1="20" y1="120" x2="780" y2="120" stroke="rgba(255,255,255,0.05)" strokeDasharray="3,3" />

            {/* Shaded Area under Curve */}
            <path d={svgData.areaPath} fill="url(#chart-area-grad)" />

            {/* Connecting Stroke Line */}
            <path 
              d={svgData.linePath} 
              fill="none" 
              stroke="url(#chart-line-grad)" 
              strokeWidth="3.5" 
              strokeLinecap="round"
            />

            {/* Interactive Data Nodes */}
            {svgData.points.map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r="4.5"
                className="fill-slate-950 stroke-sky-400 stroke-[2] shadow-xl hover:r-[6] transition-all duration-150 cursor-pointer"
              />
            ))}
          </svg>

          {/* Time & Weather icon categories directly below chart */}
          <div className="flex justify-between items-center w-full mt-2 pl-[18px] pr-[18px]">
            {hourlyData.map((item, idx) => {
              const HourIcon = item.weatherDetails.icon;
              return (
                <div 
                  key={idx} 
                  className="flex flex-col items-center justify-center text-center w-[60px]"
                >
                  <HourIcon className={`w-4 h-4 ${item.weatherDetails.textColor} mt-1`} />
                  <span className="text-[10px] text-white/50 mt-1 font-semibold">
                    {formatTime(item.time)}
                  </span>
                  {item.precipitationProb > 0 && (
                    <span className="text-[9px] text-sky-300 font-medium mt-0.5">
                      ☔ {item.precipitationProb}%
                    </span>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
}
