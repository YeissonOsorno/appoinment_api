
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DoctorsPage from '@/pages/DoctorsPage'
function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DoctorsPage />} />
      </Routes>
    </BrowserRouter>
    
  )
}

export default App
