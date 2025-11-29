import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { UserProvider } from './context/userContext';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <UserProvider>
      <Toaster />
      <App />
    </UserProvider>
  </BrowserRouter>,
)
