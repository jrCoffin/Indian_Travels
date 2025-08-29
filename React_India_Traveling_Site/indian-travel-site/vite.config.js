import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/

export default defineConfig({
  plugins: [react()],
  server: {allowedHosts: ['c0edd3e6e76ccb.lhr.life','localhost:5000']}
})


// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   server: {allowedHosts: ['978caeeaab856a.lhr.life']}
// })
