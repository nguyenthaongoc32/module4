import React from 'react'
import Banner from '../component/home/banner'
import CryptoSelection from '../component/home/CryptoSelection'
import CreateProfile from '../component/home/CreateProfile'
import BestService from '../component/home/BestService'

const HomePage = () => {
  return (
    <div>
      <Banner/>
      <CryptoSelection/>
      <CreateProfile/>
      <BestService/>
    </div>
  )
}

export default HomePage
