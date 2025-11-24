import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import UniversityApp from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UniversityApp />
  </StrictMode>,
)
