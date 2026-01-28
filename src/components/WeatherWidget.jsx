import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Cloud, Droplets, Thermometer, Wind } from 'lucide-react'

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)

  // Mock weather data - replace with real API call
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setWeather({
        temperature: 28,
        humidity: 65,
        windSpeed: 12,
        condition: 'Partly Cloudy',
        location: 'Hyderabad, Telangana',
      })
      setLoading(false)
    }, 500)
  }, [])

  if (loading) {
    return (
      <div className="glass-card glass-card-hover p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/3"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card glass-card-hover p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-farm-green-900">Live Weather</h2>
        <Cloud className="w-8 h-8 text-blue-500" />
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <Thermometer className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-farm-green-900">{weather.temperature}°C</div>
            <div className="text-sm text-gray-600">Temperature</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">
            <Droplets className="w-6 h-6 text-cyan-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-farm-green-900">{weather.humidity}%</div>
            <div className="text-sm text-gray-600">Humidity</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
            <Wind className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-farm-green-900">{weather.windSpeed} km/h</div>
            <div className="text-sm text-gray-600">Wind Speed</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
            <Cloud className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <div className="text-lg font-bold text-farm-green-900">{weather.condition}</div>
            <div className="text-sm text-gray-600">Condition</div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          📍 {weather.location}
        </p>
      </div>
    </motion.div>
  )
}

export default WeatherWidget
