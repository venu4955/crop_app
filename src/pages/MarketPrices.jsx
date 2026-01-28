import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react'

const MarketPrices = () => {
  const [prices, setPrices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock market price data
    setTimeout(() => {
      setPrices([
        { crop: 'Rice', price: 2500, change: 5.2, trend: 'up' },
        { crop: 'Wheat', price: 2200, change: -2.1, trend: 'down' },
        { crop: 'Cotton', price: 6800, change: 8.5, trend: 'up' },
        { crop: 'Sugarcane', price: 3200, change: 3.2, trend: 'up' },
        { crop: 'Corn', price: 1800, change: -1.5, trend: 'down' },
        { crop: 'Soybean', price: 4200, change: 6.8, trend: 'up' },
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
          Market Prices
        </h1>
        <p className="text-gray-600 text-lg">
          Current market prices and trends for major crops
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="glass-card glass-card-hover p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-farm-green-900">
            Current Prices (per quintal)
          </h2>
          <div className="text-sm text-gray-600">
            Last updated: {new Date().toLocaleString()}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-farm-green-600 mx-auto"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {prices.map((item, index) => (
              <motion.div
                key={item.crop}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card glass-card-hover p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-farm-green-900">
                    {item.crop}
                  </h3>
                  <DollarSign className="w-6 h-6 text-farm-green-600" />
                </div>
                <div className="text-3xl font-bold text-farm-green-700 mb-2">
                  ₹{item.price.toLocaleString()}
                </div>
                <div
                  className={`flex items-center gap-1 text-sm font-semibold ${
                    item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {item.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {item.change > 0 ? '+' : ''}
                  {item.change}%
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default MarketPrices
