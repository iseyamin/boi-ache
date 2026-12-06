import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { RouterProvider } from "react-router/dom";
import { router } from './Routes/Routes.jsx';
import { HelmetProvider } from 'react-helmet-async';
import { APIProvider } from '@vis.gl/react-google-maps';
import { apiss } from './map-api.js';



createRoot(document.getElementById('root')).render(
  <StrictMode>
   <HelmetProvider>
   <APIProvider apiKey={apiss}>
    <RouterProvider router={router} />
   </APIProvider>
   </HelmetProvider>
  </StrictMode>,
)
