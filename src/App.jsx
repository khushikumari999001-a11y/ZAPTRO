import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Cart from './pages/Cart'
import Products from './pages/Products'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import { useEffect, useState } from 'react'
import axios from 'axios'
// import {axios} from 'axios'

function App() {
  const [location , setLocation] = useState()
  const [openDropdown , setOpenDropdown] = useState(false);

    const getLocation = async() =>{
      navigator.geolocation.getCurrentPosition(async pos => {
        const {latitude , longitude} = pos.coords
        // console.log(latitude , longitude)

        const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
        try {
          const location = await axios.get(url)
          const exactLocation = location.data.address;
          setOpenDropdown(false)
          // setLocation(exactLocation);
        } catch (error) {
          console.log(error);
        }
      })
    }

    useEffect(()=>{
      getLocation();
    },[])

  return (
    <BrowserRouter>
    <Navbar location={location} getLocation={getLocation} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/products" element={<Products />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>

    </BrowserRouter>
  )
}

export default App
