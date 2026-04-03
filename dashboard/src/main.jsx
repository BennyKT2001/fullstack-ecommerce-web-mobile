/* eslint-disable react-refresh/only-export-components */

import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
// import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import store from './store/index.js'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'

{/* lazy loading. Meaning that this component will only be loaded when   it is needed, which can improve the performance of the application by reducing the initial load time. */}
const App = lazy(() => import('./App.jsx'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Suspense fallback={<div>Loading...</div>}>
          <App />
          <Toaster
            toastOptions={{
              position: 'top-right',
              style :{
                background : 'red',
                color: 'white'
              }
            }}
          />
        </Suspense>
      </BrowserRouter>
    </Provider>
  </StrictMode>
)