// index.js
import { Provider } from 'react-redux'
import { legacy_createStore } from 'redux'
import reducer from './config/reducer.jsx'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const store = legacy_createStore(reducer)

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <Provider store={store}>
       <App />
     </Provider>
  </StrictMode>,
)



