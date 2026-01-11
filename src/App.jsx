
import { BrowserRouter, Route, Routes} from 'react-router'
import './App.css'

import Home from './Pages/Home/Home'
import About from './Pages/About/About'
import Contact from './Pages/Contact/Contact'
import Portfolio from './Pages/Portfolio/Portfolio'
import Notfound from './Pages/Notfound/Notfound'

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/portfolio' element={<Portfolio/>} />
        <Route path='*' element={<Notfound/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
