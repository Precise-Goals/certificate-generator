import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Safari and Firefox accept url() in backdrop-filter but draw nothing, so detect Chromium instead.
document.documentElement.classList.toggle('refracts', 'userAgentData' in navigator)
// The motion switch lives on the home page
document.documentElement.classList.toggle('still', localStorage.getItem('cerit-motion') === 'off')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
