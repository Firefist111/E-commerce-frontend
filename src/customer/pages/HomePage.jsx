import React from 'react'
import MainCorusel from '../components/HomeCarousel/MainCorusel'
import HomeSectionSectionCorusel from '../components/HomeSectionCorusel/HomeSectionCorusel'
import { mens_kurta } from '../../assets/Men/men_kurta'

const HomePage = () => {
  return (
    <div>
      <MainCorusel/>
      <div className='flex flex-col justify-center py-10 space-y-10'>
      <HomeSectionSectionCorusel title={`Men's Kurta`} data={mens_kurta} />
      <HomeSectionSectionCorusel title={`Men's Kurta`} data={mens_kurta} />
      <HomeSectionSectionCorusel title={`Men's Kurta`} data={mens_kurta} />
      <HomeSectionSectionCorusel title={`Men's Kurta`} data={mens_kurta} />
  
      

      </div>
    </div>
  )
}

export default HomePage