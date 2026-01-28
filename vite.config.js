import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // This may vary based on your framework

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      'uncoddled-unjarring-sharee.ngrok-free.dev' // The host from your screenshot
    ]
  }
})
