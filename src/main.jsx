import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom';
import { CarProvider } from './context/GarageContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
 <React.StrictMode>
  <BrowserRouter>
    <CarProvider>
      <App />
    </CarProvider>
  </BrowserRouter>
 </React.StrictMode>
)