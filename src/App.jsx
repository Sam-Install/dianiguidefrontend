import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Explore from './pages/Explore'
import SingleListing from './pages/SingleListing'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AirbnbDetails from './components/AirbnbDetails'
import ExploreDetails from './components/ExploreDetails'


const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:[-9vw]'>

      <Navbar/>

    <Routes>

<Route path ='' element={<Home/>} />
<Route path='/explore' element={<Explore/>} />
<Route path='/single' element={<SingleListing/>} />
<Route path='/about' element={<About/>} />
<Route path='/contact' element={<Contact/>} />
<Route path='/airbnb/:id' element={<AirbnbDetails/>} /> 
<Route path='/explore-details/:id' element={<ExploreDetails/>} />

    </Routes>

    <Footer/>

    </div>
  )
}

export default App