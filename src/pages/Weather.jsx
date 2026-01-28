import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Cloud, Droplets, Thermometer, Wind, Sun, CloudRain } from 'lucide-react'
import WeatherWidget from '../components/WeatherWidget'

const Weather = () => {
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock forecast data
    setTimeout(() => {
      setForecast([
        { day: 'Today', temp: 28, condition: 'Partly Cloudy', icon: Cloud, humidity: 65 },
        { day: 'Tomorrow', temp: 30, condition: 'Sunny', icon: Sun, humidity: 60 },
        { day: 'Day 3', temp: 27, condition: 'Rainy', icon: CloudRain, humidity: 75 },
        { day: 'Day 4', temp: 29, condition: 'Cloudy', icon: Cloud, humidity: 70 },
        { day: 'Day 5', temp: 31, condition: 'Sunny', icon: Sun, humidity: 58 },
      ])
      setLoading(false)
    }, 500)
  }, [])

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-farm-green-900 mb-2">
          Weather Forecast
        </h1>
        <p className="text-gray-600 text-lg">
          Real-time weather conditions and 5-day forecast for your location
        </p>
      </motion.div>

      <WeatherWidget />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="glass-card glass-card-hover p-6"
      >
        <h2 className="text-2xl font-bold text-farm-green-900 mb-6">
          5-Day Forecast
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {loading ? (
            <div className="col-span-5 text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-farm-green-600 mx-auto"></div>
            </div>
          ) : (
            forecast.map((day, index) => {
              const Icon = day.icon
              return (
                <motion.div
                  key={day.day}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="glass-card glass-card-hover p-4 text-center"
                >
                  <div className="text-lg font-semibold text-farm-green-900 mb-2">
                    {day.day}
                  </div>
                  <Icon className="w-12 h-12 mx-auto mb-3 text-farm-green-600" />
                  <div className="text-2xl font-bold text-farm-green-900 mb-1">
                    {day.temp}°C
                  </div>
                  <div className="text-sm text-gray-600 mb-2">{day.condition}</div>
                  <div className="flex items-center justify-center gap-1 text-sm text-gray-600">
                    <Droplets className="w-4 h-4" />
                    {day.humidity}%
                  </div>
                </motion.div>
              )
            })
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default Weather
