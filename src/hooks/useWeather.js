import { useState, useEffect, useCallback } from 'react';

const RECENT_SEARCHES_KEY = 'weather_app_recent_searches';

export const useWeather = (initialCity = 'Tokyo') => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);

  // Load recent searches from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
      if (stored) {
        setRecentSearches(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error loading search history:', e);
    }
  }, []);

  // Save a successful search to history
  const saveSearch = useCallback((cityObj) => {
    setRecentSearches((prev) => {
      // Remove duplicates
      const filtered = prev.filter((item) => item.name.toLowerCase() !== cityObj.name.toLowerCase());
      const updated = [cityObj, ...filtered].slice(0, 5); // keep last 5
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Clear search history
  const clearRecentSearches = useCallback(() => {
    localStorage.removeItem(RECENT_SEARCHES_KEY);
    setRecentSearches([]);
  }, []);

  // Main weather retrieval logic
  const fetchWeather = useCallback(async (lat, lon, cityName, country, state) => {
    setLoading(true);
    setError(null);
    try {
      // Weather parameters needed:
      // Current: temperature, humidity, apparent temp, day/night status, precipitation, wind speed & direction, pressure, weather code
      // Daily: min/max temp, sunrise/sunset, UV index max, precipitation sum, weather code
      // Hourly: temperature, humidity, rain probability (for chart)
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code&timezone=auto`;

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to retrieve weather data from server.');
      }

      const data = await response.json();
      
      setWeatherData({
        location: {
          name: cityName,
          country: country || '',
          state: state || '',
          latitude: lat,
          longitude: lon
        },
        current: data.current,
        daily: data.daily,
        hourly: data.hourly,
      });

      // Save to recent searches
      saveSearch({ name: cityName, lat, lon, country, state });
    } catch (err) {
      console.error('Error fetching weather:', err);
      setError(err.message || 'An unexpected error occurred while fetching weather.');
    } finally {
      setLoading(false);
    }
  }, [saveSearch]);

  // Fetch weather using a city name string
  const fetchWeatherByCity = useCallback(async (cityQuery) => {
    if (!cityQuery || cityQuery.trim() === '') return;
    
    setLoading(true);
    setError(null);
    try {
      const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityQuery.trim())}&count=1&language=en&format=json`;
      const response = await fetch(geocodingUrl);
      if (!response.ok) {
        throw new Error('Geocoding server error. Please check your network connection.');
      }

      const data = await response.json();
      
      if (!data.results || data.results.length === 0) {
        throw new Error(`We couldn't find "${cityQuery}". Check the spelling and try again.`);
      }

      const topResult = data.results[0];
      const { latitude, longitude, name, country, admin1 } = topResult;
      
      await fetchWeather(latitude, longitude, name, country, admin1);
    } catch (err) {
      console.error('Geocoding error:', err);
      setError(err.message || 'Failed to search for city.');
      setLoading(false);
    }
  }, [fetchWeather]);

  // Fetch weather using coordinate pairs (Geolocation API)
  const fetchWeatherByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      // We can reverse geocode using Nominatim (open-street-map) or Open-Meteo geocoding isn't reverse.
      // But we can do a quick free reverse geocoding to display the actual city name!
      // Nominatim reverse API:
      const reverseUrl = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=en`;
      let name = 'Your Location';
      let country = '';
      let state = '';
      
      try {
        const res = await fetch(reverseUrl, {
          headers: { 'User-Agent': 'PremiumWeatherApp/1.0' }
        });
        if (res.ok) {
          const locationData = await res.json();
          const addr = locationData.address;
          name = addr.city || addr.town || addr.village || addr.suburb || addr.municipality || 'Your Location';
          country = addr.country || '';
          state = addr.state || '';
        }
      } catch (geocodeErr) {
        console.warn('Reverse geocoding failed, falling back to coordinates name:', geocodeErr);
      }

      await fetchWeather(lat, lon, name, country, state);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather for your coordinates.');
      setLoading(false);
    }
  }, [fetchWeather]);

  // Autocomplete search suggestions (returns a list of suggestions)
  const getCitySuggestions = async (query) => {
    if (!query || query.trim().length < 2) return [];
    try {
      const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query.trim())}&count=5&language=en&format=json`;
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        return data.results || [];
      }
    } catch (err) {
      console.error('Suggestion fetch failed:', err);
    }
    return [];
  };

  // Run initial city search on mount
  useEffect(() => {
    fetchWeatherByCity(initialCity);
  }, []);

  return {
    weatherData,
    loading,
    error,
    recentSearches,
    clearRecentSearches,
    fetchWeatherByCity,
    fetchWeatherByCoords,
    getCitySuggestions,
  };
};
