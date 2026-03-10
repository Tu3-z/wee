import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MainContainer } from './components/MainContainer.tsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <MainContainer />
    </BrowserRouter>
  </StrictMode>,
)