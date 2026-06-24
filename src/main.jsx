import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
import View from './View'
import "./style/estructura.css"
import "./style/color.css"
import "./style/boton.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <View />
  </StrictMode>,
)
