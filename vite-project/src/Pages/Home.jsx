import React from 'react'
import Header from '../core/Header'
import Footer from '../core/Footer'
import HeroSection from '../components/HeroSection'
import Feature from '../components/Feature'
import TrackManageAndDelight from '../components/TrackManageAndDelight'
import Integrations from '../components/Integrations'
import Feedback from '../components/Feedback'

const Home = () => {
  return (
    <div>
      <Header/>
      <HeroSection/>
      <Feature/>
      <TrackManageAndDelight/>
      <Integrations/>
      <Feedback/>
      <Footer/>
    </div>
  )
}

export default Home
