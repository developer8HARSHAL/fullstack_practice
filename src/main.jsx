import React ,{ StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import { FormProvider } from './context/Form.jsx';
import Weather from './component/weatherapp/Weather';
import Parent from './component/reactPract/Parent'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   
   <Parent/>
 
  </StrictMode>
)
