import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sprout, Cloud, TrendingUp } from 'lucide-react'
import WeatherWidget from '../components/WeatherWidget'

const Dashboard = () => {
  const quickActions = [
    {
      icon: Sprout,
      title: 'Crop Recommendation',
      description: 'Get AI-powered crop suggestions based on your location and soil conditions',
      link: '/crop-recommend',
      color: 'from-farm-green-500 to-farm-green-600',
    },
    {
      icon: Cloud,
      title: 'Weather Forecast',
      description: 'Check real-time weather conditions and forecasts for your area',
      link: '/weather',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: TrendingUp,
      title: 'Market Prices',
      description: 'View current market prices and trends for various crops',
      link: '/market-prices',
      color: 'from-earth-500 to-earth-600',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-farm-green-900 mb-2">
          Welcome to Precision Farming
        </h1>
        <p className="text-gray-600 text-lg">
          Make data-driven decisions for better crop yields
        </p>
      </motion.div>

      {/* Weather Widget */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <WeatherWidget />
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quickActions.map((action, index) => {
          const Icon = action.icon
          return (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Link to={action.link}>
                <div className="glass-card glass-card-hover p-6 h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-farm-green-900 mb-2">
                    {action.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{action.description}</p>
                  <div className="flex items-center text-farm-green-600 font-semibold">
                    <span>Explore</span>
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </div>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="glass-card glass-card-hover p-6"
        >
          <div className="text-3xl font-bold text-farm-green-700 mb-2">95%</div>
          <div className="text-gray-600">Prediction Accuracy</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="glass-card glass-card-hover p-6"
        >
          <div className="text-3xl font-bold text-farm-green-700 mb-2">10K+</div>
          <div className="text-gray-600">Active Farmers</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="glass-card glass-card-hover p-6"
        >
          <div className="text-3xl font-bold text-farm-green-700 mb-2">50+</div>
          <div className="text-gray-600">Crop Varieties</div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard
