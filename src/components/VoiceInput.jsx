import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, AlertCircle } from 'lucide-react'

const VoiceInput = ({ lang, onFill, className }) => {
  const [isListening, setIsListening] = useState(false)
  const [error, setError] = useState(null)
  const [supportError, setSupportError] = useState(null)

  // Check browser support on component mount
  React.useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      setSupportError('Voice input requires Chrome, Edge, or Safari browser.')
    }
  }, [])

  const pickAfter = (text, keyword) => {
    const idx = text.toLowerCase().indexOf(keyword.toLowerCase())
    if (idx === -1) return ''
    const part = text.substring(idx + keyword.length).trim()
    return part.split(' ')[0] || ''
  }

  const applyVoice = (text) => {
    const data = {
      village: pickAfter(text, 'village'),
      mandal: pickAfter(text, 'mandal'),
      district: pickAfter(text, 'district'),
      state: pickAfter(text, 'state'),
      soil: pickAfter(text, 'soil'),
      rainfall: pickAfter(text, 'rainfall'),
      temperature: pickAfter(text, 'temperature'),
      acres: pickAfter(text, 'acres'),
      season: '',
    }

    if (text.toLowerCase().includes('kharif')) data.season = 'Kharif'
    if (text.toLowerCase().includes('rabi')) data.season = 'Rabi'
    if (text.toLowerCase().includes('zaid')) data.season = 'Zaid'

    // Convert numeric strings to numbers
    if (data.rainfall && !isNaN(data.rainfall)) data.rainfall = parseFloat(data.rainfall)
    if (data.temperature && !isNaN(data.temperature)) data.temperature = parseFloat(data.temperature)
    if (data.acres && !isNaN(data.acres)) data.acres = parseFloat(data.acres)

    onFill(data)
  }

  const startVoice = async () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    
    if (!SpeechRecognition) {
      setError('Voice input not supported. Please use Chrome, Edge, or Safari.')
      return
    }

    // Check microphone permission
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      // Stop the stream after getting permission
      stream.getTracks().forEach(track => track.stop())
    } catch (err) {
      console.error('Microphone permission error:', err)
      setError('Microphone access denied. Please enable microphone permissions in your browser.')
      return
    }

    setError(null)
    setIsListening(true)

    const recognition = new SpeechRecognition()
    recognition.lang = lang
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    recognition.continuous = false

    try {
      // Speak prompt
      const utterance = new SpeechSynthesisUtterance('Speak now.')
      utterance.lang = lang
      window.speechSynthesis.speak(utterance)

      recognition.start()

      recognition.onresult = (e) => {
        if (e.results && e.results.length > 0) {
          const spoken = e.results[0][0].transcript
          console.log('Recognized text:', spoken)
          applyVoice(spoken)
          
          const confirmUtterance = new SpeechSynthesisUtterance('Form filled. Please check and submit.')
          confirmUtterance.lang = lang
          window.speechSynthesis.speak(confirmUtterance)
        }
        setIsListening(false)
      }

      recognition.onerror = (e) => {
        console.error('Speech recognition error:', e.error)
        setError(`Voice recognition failed: ${e.error}. Please try again.`)
        setIsListening(false)
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      // Add a timeout to stop listening after 10 seconds
      setTimeout(() => {
        if (isListening) {
          recognition.stop()
          setIsListening(false)
        }
      }, 10000)
    } catch (err) {
      console.error('Speech recognition error:', err)
      setError('Failed to start voice recognition. Please try again.')
      setIsListening(false)
    }
  }

  return (
    <div className={className}>
      {supportError && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex gap-2"
        >
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-yellow-700">{supportError}</p>
        </motion.div>
      )}

      <button
        type="button"
        onClick={startVoice}
        disabled={isListening || !!supportError}
        className={`btn-secondary w-full flex items-center justify-center gap-2 transition-all ${
          isListening ? 'bg-red-500 text-white' : ''
        } ${supportError ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <Mic className={`w-5 h-5 ${isListening ? 'animate-pulse text-white' : ''}`} />
        {isListening ? 'Listening... (Click to stop)' : 'Tap to Speak'}
      </button>

      <AnimatePresence>
        {isListening && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 flex justify-center"
          >
            <div className="audio-wave">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="audio-wave-bar"
                  style={{
                    height: `${20 + Math.random() * 20}px`,
                    backgroundColor: '#16a34a',
                  }}
                  animate={{
                    height: [
                      `${20 + Math.random() * 20}px`,
                      `${30 + Math.random() * 30}px`,
                      `${20 + Math.random() * 20}px`,
                    ],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-2 text-sm text-red-600 flex gap-2"
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </motion.p>
      )}
    </div>
  )
}

export default VoiceInput
