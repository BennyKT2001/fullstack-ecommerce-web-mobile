/* eslint-disable react-refresh/only-export-components */

import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
// import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import './index.css'

{/* lazy loading. Meaning that this component will only be loaded when   it is needed, which can improve the performance of the application by reducing the initial load time. */}
const App = lazy(() => import('./App.jsx'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <App />
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
)