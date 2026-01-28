import React from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Phone, MapPin, Calendar } from 'lucide-react'

const Profile = () => {
  // Mock user data
  const userData = {
    name: 'Rajendhar',
    email: 'Rajendhar78@gmail.com',
    phone: '+91 98768 03868',
    location: 'Hyderabad, Telangana',
    joinDate: 'January 2025',
    totalPredictions: 45,
    successRate: '92%',
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-farm-green-900 mb-2">
          Profile
        </h1>
        <p className="text-gray-600 text-lg">
          Manage your account and view your farming statistics
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-2 glass-card glass-card-hover p-6"
        >
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-farm-green-500 to-farm-green-600 rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-farm-green-900 mb-2">
                {userData.name}
              </h2>
              <p className="text-gray-600">Active Farmer</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-farm-green-100 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-farm-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Email</div>
                <div className="font-semibold text-farm-green-900">{userData.email}</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-farm-green-100 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-farm-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Phone</div>
                <div className="font-semibold text-farm-green-900">{userData.phone}</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-farm-green-100 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-farm-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Location</div>
                <div className="font-semibold text-farm-green-900">{userData.location}</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-farm-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-farm-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-600">Member Since</div>
                <div className="font-semibold text-farm-green-900">{userData.joinDate}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4"
        >
          <div className="glass-card glass-card-hover p-6">
            <h3 className="text-lg font-bold text-farm-green-900 mb-4">
              Statistics
            </h3>
            <div className="space-y-4">
              <div>
                <div className="text-sm text-gray-600 mb-1">Total Predictions</div>
                <div className="text-3xl font-bold text-farm-green-700">
                  {userData.totalPredictions}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Success Rate</div>
                <div className="text-3xl font-bold text-farm-green-700">
                  {userData.successRate}
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card glass-card-hover p-6">
            <button className="btn-primary w-full">Edit Profile</button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Profile
