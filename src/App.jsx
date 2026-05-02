import React from 'react'
import Hero from './components/Hero'
import Retailers from './components/Retailers'
import Banner from './components/Banner'
import Video from './components/Video'
import Flavor from './components/Flavor'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='w-full overflow-x-hidden flex flex-col gap-20 items-center justify-center'>

      <Hero />
      <div className="w-full p-10 flex items-center justify-center">
        <span className="rammetto font-[900] inset-text text-[clamp(1.5rem,10vw,10rem)] ">FLAVORS</span>
      </div>
      <Flavor />
      <Retailers />
      <Banner />
      <Video />
      <Footer />

      
    </div>
  )
}

export default App
