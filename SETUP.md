# Quick Setup Guide

## Step 1: Install Dependencies

### Python Dependencies
```bash
pip install -r requirements.txt
```

### Node.js Dependencies
```bash
npm install
```

## Step 2: Build React App

```bash
npm run build
```

This will create a `static/` folder with the built React application.

## Step 3: Run the Application

```bash
python app.py
```

The application will be available at `http://localhost:5000`

## Development Mode (Optional)

If you want hot-reload during development:

**Terminal 1 - React Dev Server:**
```bash
npm run dev
```
Runs on `http://localhost:3000`

**Terminal 2 - Flask Backend:**
```bash
python app.py
```
Runs on `http://localhost:5000`

Note: In development mode, the React app will proxy API requests to the Flask backend.

## Troubleshooting

### Port Already in Use
If port 5000 is already in use, you can change it in `app.py`:
```python
app.run(debug=True, port=5001)  # Change to any available port
```

### CORS Errors
Make sure `flask-cors` is installed:
```bash
pip install flask-cors
```

### Leaflet Map Not Loading
The map uses OpenStreetMap tiles. Make sure you have an internet connection.

### Voice Input Not Working
Voice input requires:
- Google Chrome or Edge browser
- Microphone permissions
- HTTPS (in production) or localhost (in development)
