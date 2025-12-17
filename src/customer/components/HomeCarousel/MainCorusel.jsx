import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import homeCarouselData from './HomeCarouselData';



const items = homeCarouselData.map((item)=>{
  return (
    <img src={item.image} role='presentation' className='cursor-pointer my-2' />
  )
})

const MainCorusel = () => (
    <AliceCarousel
    disableButtonsControls
        items={items}
       autoPlay
       autoPlayInterval={1000}
       infinite
    />
);

export default MainCorusel