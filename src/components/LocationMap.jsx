import React, { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import { MapPin, Loader } from 'lucide-react'

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

const LocationMap = ({ onLocationSelect }) => {
  const [position, setPosition] = useState([17.3850, 78.4867]) // Default: Hyderabad
  const [marker, setMarker] = useState(null)
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords
          setPosition([latitude, longitude])
          setMarker([latitude, longitude])
        },
        (err) => {
          console.log('Geolocation not available:', err.message)
        }
      )
    }
  }, [])

  // Reverse geocoding using OpenStreetMap Nominatim API
  const reverseGeocode = async (lat, lng) => {
    setLoading(true)
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      )
      
      if (!response.ok) {
        throw new Error('Nominatim API request failed')
      }

      const data = await response.json()
      console.log('Nominatim response:', data)

      // Extract location details from the response
      const address = data.address || {}
      const locationData = {
        village: address.village || address.hamlet || address.town || address.suburb || '',
        mandal: address.county || address.district || '', // In India, county is sometimes used for taluk/mandal
        district: address.state_district || address.county || '',
        state: address.state || '',
      }

      // Format address for display
      const addressStr = [
        locationData.village || address.village,
        locationData.district || address.county,
      ]
        .filter(Boolean)
        .join(', ')

      setAddress(addressStr || `${lat.toFixed(4)}, ${lng.toFixed(4)}`)
      setLoading(false)

      return locationData
    } catch (error) {
      console.error('Reverse geocoding error:', error)
      // Fallback: just show coordinates if API fails
      const fallbackData = {
        village: '',
        mandal: '',
        district: '',
        state: '',
      }
      setAddress(`${lat.toFixed(4)}, ${lng.toFixed(4)} (Coordinates)`)
      setLoading(false)
      return fallbackData
    }
  }

  function MapClickHandler() {
    useMapEvents({
      click: async (e) => {
        const { lat, lng } = e.latlng
        setPosition([lat, lng])
        setMarker([lat, lng])
        
        // Reverse geocode to get address
        const locationData = await reverseGeocode(lat, lng)
        
        if (locationData) {
          onLocationSelect(locationData)
        }
      },
    })
    return null
  }

  return (
    <div className="w-full space-y-3">
      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden border-2 border-farm-green-200">
        <MapContainer
          center={position}
          zoom={10}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapClickHandler />
          {marker && <Marker position={marker} />}
        </MapContainer>
        
        {loading && (
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center rounded-xl">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg">
              <Loader className="w-4 h-4 animate-spin text-farm-green-600" />
              <span className="text-sm font-medium">Getting location details...</span>
            </div>
          </div>
        )}
      </div>

      {address && (
        <div className="bg-white border border-farm-green-200 rounded-lg p-3 flex items-start gap-2">
          <MapPin className="w-5 h-5 text-farm-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-farm-green-900">{address}</p>
            <p className="text-xs text-gray-500 mt-1">Click on the map to select a different location</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default LocationMap
