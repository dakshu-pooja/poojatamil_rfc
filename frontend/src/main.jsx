import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import 'leaflet/dist/leaflet.css'
import './index.css'

try {
    const root = document.getElementById('root');
    if (!root) throw new Error('Root element not found');
    
    ReactDOM.createRoot(root).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>,
    )
} catch (error) {
    console.error('Application failed to start:', error);
    document.body.innerHTML = `<div style="padding: 20px; color: red;"><h1>Failed to load app</h1><pre>${error.message}</pre><p>Check console for details.</p></div>`;
}
