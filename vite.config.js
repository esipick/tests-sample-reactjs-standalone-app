import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // server: {
  //   proxy: {
  //     '/api/graphiql': {
  //       target: 'https://sample-elixir-phoenix-graphql.herokuapp.com',
  //       secure: false,
  //       ws: true,
  //     },
  //   }
  // },
})
