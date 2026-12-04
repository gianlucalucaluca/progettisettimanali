import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// 1. prima il CSS di Bootstrap...
import 'bootstrap/dist/css/bootstrap.min.css'
// 2. ...poi il nostro, così può sovrascrivere Bootstrap
import './App.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
