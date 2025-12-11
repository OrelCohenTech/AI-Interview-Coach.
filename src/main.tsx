import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css' // <-- רק את השורה הזו! וודא שאין ייבוא ל-App.css!
import App from './App.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)