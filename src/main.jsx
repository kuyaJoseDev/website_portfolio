import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './my.portfolio.css'
import App from './my.portfolio.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
