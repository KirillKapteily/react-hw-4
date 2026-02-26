import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import styles from './components/App.module.css'
import styless from './components/index.module.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
