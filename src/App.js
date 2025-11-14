import React from 'react'
import Home from './pages/Home'
import {Router , Routes , Route } from 'react-router-dom'
import { Search } from 'lucide-react'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/search" element={<Search />} />
      </Routes>
    </div>
  ) 
}

export default App