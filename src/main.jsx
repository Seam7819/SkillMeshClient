import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div  className='font-urbanist max-w-7xl mx-auto'>
      <App></App>
    </div>
  </StrictMode>,
)
