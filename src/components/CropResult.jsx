import React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle, TrendingUp, Package, DollarSign, MapPin, AlertCircle } from 'lucide-react'

const CropResult = ({ result, onReset }) => {
  // Safety check: if result is undefined or null, show fallback
  if (!result) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card glass-card-hover p-6 md:p-8 bg-yellow-50 border border-yellow-200"
      >
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="w-6 h-6 text-yellow-600" />
          <h2 className="text-xl font-bold text-yellow-900">No Data Received</h2>
        </div>
        <p className="text-yellow-800 mb-6">
          The prediction result was empty. Please try again with valid input data.
        </p>
        <button onClick={onReset} className="btn-secondary flex items-center gap-2">
          <ArrowLeft className="w-5 h-5" />
          New Prediction
        </button>
      </motion.div>
    )
  }

  // Extract recommendations array safely using optional chaining
  const recommendations = result?.recommendations || []
  
  // Determine if this is a new format (array) or old format (single prediction)
  const hasRecommendations = Array.isArray(recommendations) && recommendations.length > 0
  const primaryCrop = hasRecommendations ? recommendations[0]?.crop : result?.recommended_crop

  if (!primaryCrop) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card glass-card-hover p-6 md:p-8 bg-yellow-50 border border-yellow-200"
      >
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="w-6 h-6 text-yellow-600" />
          <h2 className="text-xl font-bold text-yellow-900">No Crop Recommendation</h2>
        </div>
        <p className="text-yellow-800 mb-6">
          Could not generate a crop recommendation. Please check your input parameters.
        </p>
        <button onClick={onReset} className="btn-secondary flex items-center gap-2">
          <ArrowLeft className="w-5 h-5" />
          New Prediction
        </button>
      </motion.div>
    )
  }

  // Mock crop images
  const cropImages = {
    Rice: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
    Wheat: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
    Cotton: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
    Maize: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
    Sugarcane: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
    Groundnut: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
  }

  const cropImage = cropImages[primaryCrop] || cropImages.Rice
  const confidence = hasRecommendations ? recommendations[0]?.confidence : 85.5

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="glass-card glass-card-hover p-6 md:p-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-farm-green-500 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-farm-green-900">
                Crop Recommendation Result
              </h2>
              <p className="text-gray-600">AI-powered analysis complete</p>
            </div>
          </div>
          <button
            onClick={onReset}
            className="btn-secondary flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            New Prediction
          </button>
        </div>
      </div>

      {/* Primary Recommendation Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card glass-card-hover p-6 md:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Crop Image */}
          <div className="relative h-64 rounded-xl overflow-hidden">
            <img
              src={cropImage}
              alt={primaryCrop}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-3xl font-bold text-white mb-2">{primaryCrop}</h3>
              <p className="text-white/90">Best suited for your farming conditions</p>
            </div>
            {hasRecommendations && (
              <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg font-bold">
                {confidence}% Confidence
              </div>
            )}
          </div>

          {/* Primary Stats */}
          <div className="space-y-4">
            <div className="glass-card glass-card-hover p-6 bg-green-50">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-green-200 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600">Expected Yield</div>
                  <div className="text-2xl font-bold text-farm-green-900">
                    {result?.expected_yield || 'N/A'}
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card glass-card-hover p-6 bg-blue-50">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-200 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600">Estimated Profit</div>
                  <div className="text-2xl font-bold text-farm-green-900">
                    {result?.estimated_profit ? `₹${result.estimated_profit.toLocaleString()}` : 'N/A'}
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card glass-card-hover p-6 bg-yellow-50">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-yellow-200 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600">Market Price</div>
                  <div className="text-2xl font-bold text-farm-green-900">
                    {result?.market_price || 'N/A'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Alternative Recommendations (if available) */}
      {hasRecommendations && recommendations.length > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card glass-card-hover p-6 md:p-8"
        >
          <h3 className="text-xl font-bold text-farm-green-900 mb-4">
            Alternative Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.slice(1).map((rec, idx) => (
              <div
                key={idx}
                className="glass-card p-4 border border-farm-green-200 hover:border-farm-green-400 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-farm-green-900">
                      {rec?.crop || 'Unknown'}
                    </h4>
                    <p className="text-gray-600 text-sm mt-1">
                      Confidence: {rec?.confidence || 0}%
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="inline-block bg-farm-green-100 text-farm-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                      {rec?.confidence || 0}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Location and Input Details */}
      {result?.inputs && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card glass-card-hover p-6"
          >
            <h4 className="text-lg font-bold text-farm-green-900 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Location
            </h4>
            <div className="space-y-2 text-gray-700">
              <p>
                <span className="font-semibold">Village:</span>{' '}
                {result?.inputs?.village || 'N/A'}
              </p>
              <p>
                <span className="font-semibold">Mandal:</span>{' '}
                {result?.inputs?.mandal || 'N/A'}
              </p>
              <p>
                <span className="font-semibold">District:</span>{' '}
                {result?.inputs?.district || 'N/A'}
              </p>
              <p>
                <span className="font-semibold">State:</span>{' '}
                {result?.inputs?.state || 'N/A'}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card glass-card-hover p-6"
          >
            <h4 className="text-lg font-bold text-farm-green-900 mb-4">
              Input Parameters
            </h4>
            <div className="space-y-2 text-gray-700">
              <p>
                <span className="font-semibold">Soil:</span>{' '}
                {result?.inputs?.soil || 'N/A'}
              </p>
              <p>
                <span className="font-semibold">Rainfall:</span>{' '}
                {result?.inputs?.rainfall ? `${result.inputs.rainfall} mm` : 'N/A'}
              </p>
              <p>
                <span className="font-semibold">Temperature:</span>{' '}
                {result?.inputs?.temperature ? `${result.inputs.temperature}°C` : 'N/A'}
              </p>
              <p>
                <span className="font-semibold">Acres:</span>{' '}
                {result?.inputs?.acres || 'N/A'}
              </p>
              <p>
                <span className="font-semibold">Season:</span>{' '}
                {result?.inputs?.season || 'N/A'}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  )
}

export default CropResult
