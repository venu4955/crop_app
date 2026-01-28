# Precision Farming Web Application

A modern, interactive web application for crop recommendation and precision farming management.

## Features

- 🌱 **AI-Powered Crop Recommendation** - Get crop suggestions based on location, soil, and weather conditions
- 🌤️ **Live Weather Integration** - Real-time weather data and forecasts
- 🗺️ **Interactive Map** - Select location visually using Leaflet.js
- 🎤 **Voice Input** - Fill forms using voice commands with visual feedback
- 📊 **Market Prices** - View current market prices and trends
- 📱 **Fully Responsive** - Works seamlessly on mobile and desktop
- 🎨 **Modern UI** - Glassmorphism design with green/earth-tone palette

## Tech Stack

- **Frontend**: React 18, Tailwind CSS, Framer Motion, Leaflet.js
- **Backend**: Flask, Flask-CORS
- **Icons**: Lucide React
- **Build Tool**: Vite

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- Python 3.8 or higher
- pip

### Installation

1. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Build the React application:**
   ```bash
   npm run build
   ```

### Running the Application

**Development Mode (with hot reload):**

1. Start the React dev server (in one terminal):
   ```bash
   npm run dev
   ```
   This will run on `http://localhost:3000`

2. Start the Flask backend (in another terminal):
   ```bash
   python app.py
   ```
   This will run on `http://localhost:5000`

**Production Mode:**

1. Build the React app:
   ```bash
   npm run build
   ```

2. Start the Flask server:
   ```bash
   python app.py
   ```

   The app will be available at `http://localhost:5000`

## Project Structure

```
crop_app/
├── app.py                 # Flask backend
├── requirements.txt       # Python dependencies
├── package.json          # Node.js dependencies
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── index.html            # HTML entry point
├── src/
│   ├── main.jsx          # React entry point
│   ├── App.jsx           # Main app component
│   ├── index.css         # Global styles
│   ├── components/       # Reusable components
│   │   ├── Sidebar.jsx
│   │   ├── WeatherWidget.jsx
│   │   ├── VoiceInput.jsx
│   │   ├── LocationMap.jsx
│   │   └── CropResult.jsx
│   └── pages/            # Page components
│       ├── Dashboard.jsx
│       ├── CropRecommend.jsx
│       ├── Weather.jsx
│       ├── MarketPrices.jsx
│       └── Profile.jsx
└── static/               # Built React app (generated)
```

## API Endpoints

- `POST /api/predict` - Get crop recommendation
- `GET /api/weather` - Get weather data
- `GET /api/market-prices` - Get market prices

## Features in Detail

### 1. Sidebar Navigation
- Responsive sidebar with smooth animations
- Active route highlighting
- Mobile-friendly with overlay

### 2. Dashboard
- Quick action cards
- Live weather widget
- Statistics overview

### 3. Crop Recommendation
- Interactive form with voice input
- Map-based location selection
- Visual audio wave animation during voice input
- Enhanced result display with crop images and detailed stats

### 4. Weather
- Real-time weather data
- 5-day forecast
- Visual weather icons

### 5. Market Prices
- Current crop prices
- Price trends with indicators
- Responsive grid layout

## Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
- `farm-green` - Primary green colors
- `earth` - Earth-tone colors

### API Integration
Replace mock data in:
- `app.py` - Backend API endpoints
- `src/components/WeatherWidget.jsx` - Weather API
- `src/components/LocationMap.jsx` - Geocoding API

## Browser Support

- Chrome (recommended for voice input)
- Firefox
- Safari
- Edge

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
