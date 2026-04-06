import React, { useEffect, useState } from 'react';
import { CloudRain, Wind, Thermometer, AlertTriangle, Sun, Cloud, CloudSnow, Zap, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WMO_CODES = {
  0: { label: 'Clear sky', icon: Sun, alert: false },
  1: { label: 'Mainly clear', icon: Sun, alert: false },
  2: { label: 'Partly cloudy', icon: Cloud, alert: false },
  3: { label: 'Overcast', icon: Cloud, alert: false },
  45: { label: 'Foggy', icon: Cloud, alert: true },
  48: { label: 'Icy fog', icon: Cloud, alert: true },
  51: { label: 'Light drizzle', icon: CloudRain, alert: false },
  53: { label: 'Drizzle', icon: CloudRain, alert: false },
  55: { label: 'Heavy drizzle', icon: CloudRain, alert: true },
  61: { label: 'Light rain', icon: CloudRain, alert: false },
  63: { label: 'Rain', icon: CloudRain, alert: false },
  65: { label: 'Heavy rain', icon: CloudRain, alert: true },
  71: { label: 'Light snow', icon: CloudSnow, alert: false },
  73: { label: 'Snow', icon: CloudSnow, alert: true },
  75: { label: 'Heavy snow', icon: CloudSnow, alert: true },
  80: { label: 'Rain showers', icon: CloudRain, alert: false },
  81: { label: 'Heavy showers', icon: CloudRain, alert: true },
  82: { label: 'Violent showers', icon: CloudRain, alert: true },
  95: { label: 'Thunderstorm', icon: Zap, alert: true },
  99: { label: 'Thunderstorm & hail', icon: Zap, alert: true },
};

export default function WeatherBanner() {
  const [weather, setWeather] = useState(null);
  const [dismissed, setDismissed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mornington Peninsula coordinates
    fetch('https://api.open-meteo.com/v1/forecast?latitude=-38.35&longitude=145.0&current=temperature_2m,wind_speed_10m,weathercode&wind_speed_unit=kmh&timezone=Australia%2FSydney')
      .then(r => r.json())
      .then(data => {
        setWeather(data.current);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading || !weather || dismissed) return null;

  const code = weather.weathercode;
  const info = WMO_CODES[code] || { label: 'Unknown', icon: Cloud, alert: false };
  const Icon = info.icon;
  const isAlert = info.alert || weather.wind_speed_10m > 50;
  const windAlert = weather.wind_speed_10m > 50;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        className={`relative flex items-center gap-3 px-4 py-2.5 text-sm ${
          isAlert
            ? 'bg-amber-50 border-b border-amber-200 text-amber-900'
            : 'bg-primary/5 border-b border-primary/10 text-foreground'
        }`}
      >
        {isAlert && <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />}
        <Icon className={`w-4 h-4 flex-shrink-0 ${isAlert ? 'text-amber-500' : 'text-primary'}`} />
        <div className="flex-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
          <span className="font-medium">{info.label}</span>
          <span className="flex items-center gap-1 text-xs opacity-70">
            <Thermometer className="w-3 h-3" />{Math.round(weather.temperature_2m)}°C
          </span>
          <span className="flex items-center gap-1 text-xs opacity-70">
            <Wind className="w-3 h-3" />{Math.round(weather.wind_speed_10m)} km/h
          </span>
          {isAlert && (
            <span className="text-xs font-semibold text-amber-700">
              {windAlert ? '⚠️High winds  check activity safety' : '⚠️Adverse weather  plan accordingly'}
            </span>
          )}
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="ml-auto p-1 rounded-full hover:bg-black/10 transition-colors select-none"
        >
          <X className="w-3.5 h-3.5 opacity-50" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}