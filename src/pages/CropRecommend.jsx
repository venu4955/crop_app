import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Mic, Volume2, Loader2 } from 'lucide-react'
import LocationMap from '../components/LocationMap'
import VoiceInput from '../components/VoiceInput'
import CropResult from '../components/CropResult'

const CropRecommend = () => {
  const [formData, setFormData] = useState({
    village: '',
    mandal: '',
    district: '',
    state: '',
    soil: '',
    rainfall: '',
    temperature: '',
    acres: '',
    season: '',
  })

  const [selectedLocation, setSelectedLocation] = useState(null)
  const [showMap, setShowMap] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [lang, setLang] = useState('en-IN')

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleLocationSelect = (location) => {
    setFormData({
      ...formData,
      village: location.village || '',
      mandal: location.mandal || '',
      district: location.district || '',
      state: location.state || '',
    })
    setSelectedLocation(location)
    setShowMap(false)
  }

  const handleVoiceFill = (data) => {
    setFormData({
      ...formData,
      ...data,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Use relative path in production, absolute in development
      const apiUrl = import.meta.env.PROD ? '/predict' : 'http://localhost:5000/predict'
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          N: 50, // Default soil nitrogen
          P: 40, // Default soil phosphorus
          K: 42, // Default soil potassium
          temperature: parseFloat(formData.temperature) || 27,
          humidity: 60, // Default humidity
          ph: 6.8, // Default pH
          rainfall: parseFloat(formData.rainfall) || 500,
        }),
      })

      if (!response.ok) {
        throw new Error('Prediction failed')
      }

      const data = await response.json()
      setResult({
        ...data,
        inputs: formData,
        expected_yield: `${parseFloat(formData.acres) * 2.5} tons`,
        estimated_profit: parseFloat(formData.acres) * 10000,
        market_price: '₹2,500 per quintal',
      })
    } catch (error) {
      console.error('Error:', error)
      // Fallback to mock data if API fails
      const mockResult = {
        recommendations: [
          { crop: 'Rice', confidence: 85.5 },
          { crop: 'Wheat', confidence: 12.3 },
          { crop: 'Maize', confidence: 2.2 }
        ],
        inputs: formData,
        expected_yield: `${parseFloat(formData.acres) * 2.5} tons`,
        estimated_profit: parseFloat(formData.acres) * 10000,
        market_price: '₹2,500 per quintal',
      }
      setResult(mockResult)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-farm-green-900 mb-2">
          Crop Recommendation
        </h1>
        <p className="text-gray-600 text-lg">
          Get AI-powered crop suggestions based on your location and farming conditions
        </p>
      </motion.div>

      {!result ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card glass-card-hover p-6 md:p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Language Selection */}
            <div>
              <label className="block text-sm font-semibold text-farm-green-900 mb-2">
                Language
              </label>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="input-field"
              >
                <option value="en-IN">English</option>
                <option value="te-IN">Telugu</option>
                <option value="hi-IN">Hindi</option>
              </select>
            </div>

            {/* Voice Input Section */}
            <div className="flex flex-col sm:flex-row gap-4">
              <VoiceInput
                lang={lang}
                onFill={handleVoiceFill}
                className="flex-1"
              />
              <button
                type="button"
                onClick={() => {
                  // Read form function
                  const utterance = new SpeechSynthesisUtterance(
                    'Please fill the form. Village, Mandal, District, State, Soil type, Rainfall, Temperature, Acres and Season.'
                  )
                  utterance.lang = lang
                  window.speechSynthesis.speak(utterance)
                }}
                className="btn-secondary flex items-center justify-center gap-2"
              >
                <Volume2 className="w-5 h-5" />
                Read Form
              </button>
            </div>

            {/* Location Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-farm-green-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Location
                </h3>
                <button
                  type="button"
                  onClick={() => setShowMap(!showMap)}
                  className="btn-secondary text-sm"
                >
                  {showMap ? 'Hide Map' : 'Select on Map'}
                </button>
              </div>

              {showMap && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4"
                >
                  <LocationMap onLocationSelect={handleLocationSelect} />
                </motion.div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-farm-green-900 mb-2">
                    Village
                  </label>
                  <input
                    type="text"
                    name="village"
                    value={formData.village}
                    onChange={handleInputChange}
                    placeholder="Enter village name"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-farm-green-900 mb-2">
                    Mandal
                  </label>
                  <input
                    type="text"
                    name="mandal"
                    value={formData.mandal}
                    onChange={handleInputChange}
                    placeholder="Enter mandal name"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-farm-green-900 mb-2">
                    District
                  </label>
                  <input
                    type="text"
                    name="district"
                    value={formData.district}
                    onChange={handleInputChange}
                    placeholder="Enter district name"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-farm-green-900 mb-2">
                    State
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    placeholder="Enter state name"
                    className="input-field"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Farming Details Section */}
            <div>
              <h3 className="text-xl font-bold text-farm-green-900 mb-4">
                Farming Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-farm-green-900 mb-2">
                    Soil Type
                  </label>
                  <select
                    name="soil"
                    value={formData.soil}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  >
                    <option value="">Select Soil Type</option>
                    <option value="black">Black Soil</option>
                    <option value="loamy">Loamy Soil</option>
                    <option value="red">Red Soil</option>
                    <option value="sandy">Sandy Soil</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-farm-green-900 mb-2">
                    Rainfall (mm)
                  </label>
                  <input
                    type="number"
                    name="rainfall"
                    value={formData.rainfall}
                    onChange={handleInputChange}
                    placeholder="Enter rainfall in mm"
                    step="0.1"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-farm-green-900 mb-2">
                    Temperature (°C)
                  </label>
                  <input
                    type="number"
                    name="temperature"
                    value={formData.temperature}
                    onChange={handleInputChange}
                    placeholder="Enter temperature"
                    step="0.1"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-farm-green-900 mb-2">
                    Acres
                  </label>
                  <input
                    type="number"
                    name="acres"
                    value={formData.acres}
                    onChange={handleInputChange}
                    placeholder="Enter land area in acres"
                    step="0.1"
                    className="input-field"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-farm-green-900 mb-2">
                    Season
                  </label>
                  <select
                    name="season"
                    value={formData.season}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  >
                    <option value="">Select Season</option>
                    <option value="Kharif">Kharif</option>
                    <option value="Rabi">Rabi</option>
                    <option value="Zaid">Zaid</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              className="btn-primary w-full flex items-center justify-center gap-2 text-lg py-4"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  Predict Crop
                  <span className="text-xl">✅</span>
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      ) : (
        <CropResult result={result} onReset={() => setResult(null)} />
      )}
    </div>
  )
}
// Inside CropRecommend.jsx

const handleSubmit = async (e) => {
  e.preventDefault()
  setLoading(true)

  try {
      const apiUrl = import.meta.env.PROD ? '/api/predict' : 'http://localhost:5000/predict'
      const response = await fetch(apiUrl, {
          // ... (keep headers and body same as before) ...
      })

      if (!response.ok) throw new Error('Prediction failed')

      const data = await response.json()
      
      // Update state with the list of recommendations
      setResult({
          recommendations: data.recommendations, // Expecting array: [{crop: 'Rice', confidence: 95}, ...]
          inputs: formData
      })

  } catch (error) {
      console.error('Error:', error)
      
      // --- UPDATED MOCK DATA FOR MULTIPLE CROPS ---
      const mockResult = {
          recommendations: [
              { crop: 'Rice', confidence: 92.5 },
              { crop: 'Cotton', confidence: 78.3 },
              { crop: 'Maize', confidence: 65.0 }
          ],
          inputs: formData,
      }
      setResult(mockResult)
  } finally {
      setLoading(false)
  }
}
export default CropRecommend
