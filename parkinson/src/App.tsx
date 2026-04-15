import { Route, Routes } from 'react-router-dom'
import CongratulationPage from './assets/congratulation'
import DownloadPage from './assets/download'
import HomePage from './assets/home'
import NotFoundPage from './assets/notFound'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/congratulation" element={<CongratulationPage />} />
      <Route path="/download" element={<DownloadPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
