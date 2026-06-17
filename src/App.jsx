import React from 'react';
import { useWeather } from './hooks/useWeather';
import SearchBar from './components/SearchBar';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import WeatherDetailsGrid from './components/WeatherDetailsGrid';
import HourlyForecastChart from './components/HourlyForecastChart';
import DailyForecast from './components/DailyForecast';
import LoadingSkeleton from './components/LoadingSkeleton';
import ErrorState from './components/ErrorState';
import { getWeatherDetails } from './utils/weatherUtils';
import { CloudSun } from 'lucide-react';

export default function App() {
  const {
    weatherData,
    loading,
    error,
    recentSearches,
    clearRecentSearches,
    fetchWeatherByCity,
    fetchWeatherByCoords,
    getCitySuggestions,
  } = useWeather('Tokyo');

  // Dynamically resolve theme details based on current weather condition
  const weatherDetails = weatherData && !loading && !error
    ? getWeatherDetails(weatherData.current.weather_code, weatherData.current.is_day)
    : getWeatherDetails(0, 1); // fall back to sunny day clear sky

  return (
    <div className={`min-h-screen bg-gradient-to-br ${weatherDetails.gradient} transition-all duration-1000 ease-out text-white flex flex-col items-center py-6 px-4 sm:px-6 md:px-8 selection:bg-white/20 selection:text-white`}>
      {/* Immersive overlay texture */}
      <div className="absolute inset-0 bg-noise opacity-[0.015] pointer-events-none z-0"></div>

      <div className="w-full max-w-6xl mx-auto flex flex-col gap-6 z-10">
        
        {/* Brand Header */}
        <header className="flex flex-col items-center justify-center text-center mt-2 mb-1 gap-1">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="p-2 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md shadow-lg group-hover:scale-105 transition-transform duration-300">
              <CloudSun className="w-7 h-7 text-sky-300 group-hover:animate-bounce-slow" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]">
              AURA<span className="text-sky-300 font-light">WEATHER</span>
            </h1>
          </div>
          <p className="text-[10px] sm:text-xs font-semibold tracking-widest text-white/50 uppercase">
            Real-time Ambient Dashboard
          </p>
        </header>

        {/* Search Bar section */}
        <section className="w-full">
          <SearchBar
            onSearch={fetchWeatherByCity}
            onCoordsSearch={fetchWeatherByCoords}
            getSuggestions={getCitySuggestions}
            recentSearches={recentSearches}
            onClearRecent={clearRecentSearches}
          />
        </section>

        {/* Dashboard Content */}
        <main className="w-full mt-2">
          {loading ? (
            <LoadingSkeleton />
          ) : error ? (
            <ErrorState 
              errorMessage={error} 
              onRetry={fetchWeatherByCity} 
              defaultCity="Tokyo"
            />
          ) : weatherData ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-start animate-fade-in">
              
              {/* Left Column - Current Weather & Secondary metrics details */}
              <div className="lg:col-span-7 flex flex-col gap-6 w-full">
                <section aria-label="Current Weather">
                  <CurrentWeatherCard weatherData={weatherData} />
                </section>
                <section aria-label="Detailed Weather Metrics">
                  <WeatherDetailsGrid weatherData={weatherData} />
                </section>
              </div>

              {/* Right Column - Hourly temperature trends & 7-day forecast */}
              <div className="lg:col-span-5 flex flex-col gap-6 w-full">
                <section aria-label="Hourly Weather Trend">
                  <HourlyForecastChart weatherData={weatherData} />
                </section>
                <section aria-label="7-Day Weather Forecast">
                  <DailyForecast weatherData={weatherData} />
                </section>
              </div>

            </div>
          ) : null}
        </main>

        {/* Footer */}
        <footer className="text-center py-4 mt-8 text-[10px] text-white/30 border-t border-white/5 font-medium tracking-wide">
          Powered by free, open-source Open-Meteo & OpenStreetMap API Services.
        </footer>

      </div>
    </div>
  );
}
