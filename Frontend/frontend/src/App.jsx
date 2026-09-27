import React from 'react'
import {BrowserRouter as Router, Routes , Route} from 'react-router-dom'
import Upload from './pages/upload'
import Feed from './pages/feed'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Upload/>} />
        <Route path='/feed' element={<Feed/>} />
      </Routes>
    </Router>
  )
}

export default App
