import { 
  Sun, 
  CloudSun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudDrizzle, 
  CloudLightning, 
  CloudFog 
} from 'lucide-react';

export const getWeatherDetails = (code, isDay = 1) => {
  // WMO Weather interpretation codes (WW)
  // https://open-meteo.com/en/docs
  switch (code) {
    case 0:
      return {
        label: 'Clear Sky',
        icon: Sun,
        gradient: isDay ? 'from-amber-400 via-orange-500 to-rose-600' : 'from-slate-900 via-indigo-950 to-slate-950',
        bgClass: isDay ? 'weather-sunny' : 'weather-clear-night',
        textColor: 'text-amber-500',
        animateClass: 'animate-spin-slow',
      };
    case 1:
      return {
        label: 'Mainly Clear',
        icon: CloudSun,
        gradient: isDay ? 'from-sky-400 via-amber-200 to-orange-400' : 'from-slate-900 via-slate-800 to-indigo-950',
        bgClass: isDay ? 'weather-mostly-sunny' : 'weather-clear-night',
        textColor: 'text-yellow-400',
        animateClass: 'animate-pulse-slow',
      };
    case 2:
      return {
        label: 'Partly Cloudy',
        icon: CloudSun,
        gradient: isDay ? 'from-blue-400 via-indigo-300 to-slate-200' : 'from-slate-900 via-slate-800 to-zinc-950',
        bgClass: isDay ? 'weather-cloudy-day' : 'weather-cloudy-night',
        textColor: 'text-blue-300',
        animateClass: 'animate-bounce-slow',
      };
    case 3:
      return {
        label: 'Overcast',
        icon: Cloud,
        gradient: 'from-slate-500 via-slate-600 to-zinc-800',
        bgClass: 'weather-overcast',
        textColor: 'text-slate-400',
        animateClass: 'animate-pulse-slow',
      };
    case 45:
    case 48:
      return {
        label: 'Foggy',
        icon: CloudFog,
        gradient: 'from-zinc-500 via-slate-400 to-zinc-600',
        bgClass: 'weather-foggy',
        textColor: 'text-zinc-300',
        animateClass: 'animate-pulse-slow',
      };
    case 51:
    case 53:
    case 55:
      return {
        label: 'Drizzle',
        icon: CloudDrizzle,
        gradient: 'from-blue-600 via-cyan-600 to-slate-800',
        bgClass: 'weather-drizzle',
        textColor: 'text-cyan-400',
        animateClass: 'animate-bounce-slow',
      };
    case 56:
    case 57:
      return {
        label: 'Freezing Drizzle',
        icon: CloudSnow,
        gradient: 'from-cyan-700 via-blue-800 to-slate-900',
        bgClass: 'weather-snowy',
        textColor: 'text-cyan-200',
        animateClass: 'animate-pulse-slow',
      };
    case 61:
    case 63:
    case 65:
      return {
        label: 'Rain',
        icon: CloudRain,
        gradient: 'from-blue-700 via-indigo-800 to-slate-900',
        bgClass: 'weather-rainy',
        textColor: 'text-blue-400',
        animateClass: 'animate-bounce-slow',
      };
    case 66:
    case 67:
      return {
        label: 'Freezing Rain',
        icon: CloudSnow,
        gradient: 'from-cyan-800 via-indigo-900 to-slate-950',
        bgClass: 'weather-snowy',
        textColor: 'text-teal-300',
        animateClass: 'animate-pulse-slow',
      };
    case 71:
    case 73:
    case 75:
      return {
        label: 'Snowfall',
        icon: CloudSnow,
        gradient: 'from-sky-300 via-blue-100 to-zinc-400',
        bgClass: 'weather-snowy',
        textColor: 'text-white',
        animateClass: 'animate-bounce-slow',
      };
    case 77:
      return {
        label: 'Snow Grains',
        icon: CloudSnow,
        gradient: 'from-sky-400 via-slate-300 to-slate-500',
        bgClass: 'weather-snowy',
        textColor: 'text-white',
        animateClass: 'animate-pulse-slow',
      };
    case 80:
    case 81:
    case 82:
      return {
        label: 'Rain Showers',
        icon: CloudRain,
        gradient: 'from-blue-800 via-indigo-900 to-zinc-950',
        bgClass: 'weather-rainy',
        textColor: 'text-blue-500',
        animateClass: 'animate-bounce-slow',
      };
    case 85:
    case 86:
      return {
        label: 'Snow Showers',
        icon: CloudSnow,
        gradient: 'from-sky-500 via-blue-200 to-slate-600',
        bgClass: 'weather-snowy',
        textColor: 'text-blue-100',
        animateClass: 'animate-bounce-slow',
      };
    case 95:
      return {
        label: 'Thunderstorm',
        icon: CloudLightning,
        gradient: 'from-slate-900 via-purple-950 to-indigo-950',
        bgClass: 'weather-thunderstorm',
        textColor: 'text-purple-400',
        animateClass: 'animate-pulse-slow',
      };
    case 96:
    case 99:
      return {
        label: 'Thunderstorm with Hail',
        icon: CloudLightning,
        gradient: 'from-zinc-900 via-violet-950 to-neutral-950',
        bgClass: 'weather-thunderstorm',
        textColor: 'text-fuchsia-400',
        animateClass: 'animate-bounce-slow',
      };
    default:
      return {
        label: 'Unknown Weather',
        icon: Cloud,
        gradient: 'from-slate-600 via-zinc-700 to-slate-900',
        bgClass: 'weather-overcast',
        textColor: 'text-slate-300',
        animateClass: 'animate-pulse-slow',
      };
  }
};

export const getWindDirection = (degree) => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(((degree % 360) / 22.5)) % 16;
  return directions[index];
};

export const formatTime = (timeStr) => {
  if (!timeStr) return '';
  const date = new Date(timeStr);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' });
};
