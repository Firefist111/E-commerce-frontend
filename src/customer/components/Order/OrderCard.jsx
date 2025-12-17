import Grid from '@mui/material/Grid'
import React from 'react'

const OrderCard = () => {
  return (
    <div className='shadow-xl shadow-slate-300'>
      <Grid container sx={{justifyContent:'space-between',marginY:4} }>
        <Grid item size={{xs:6}}>
          <div className='flex bg-white rounded-lg p-4 '>
              <img className='h-[7rem] w-[8rem] object-contain object-top' src="https://rukminim1.flixcart.com/image/612/612/l5h2xe80/kurta/x/6/n/xl-kast-tile-green-majestic-man-original-imagg4z33hu4kzpv.jpeg?q=70" alt="kurta" />
              <div className=' leading-tight font-medium '>
                <h1 className='font-medium text-lg'>Men Slim Mid Rise Jeans</h1>
                <p className='text-sm opacity-30'>Size : <span>M</span></p>
                <p className='text-sm opacity-30'>Color : <span>Black</span></p>
              </div>
          </div>
        </Grid>
        <Grid item size={{xs:1}} > 
          <div className='flex items-center py-4'>
            <h1>$1399</h1>
          </div>
        </Grid>
        <Grid item size={{xs:4}}>
            <div className='p-4'>
              <h1 className='font-bold'>Delivered on March 03</h1>
              <p className='text-sm'>Your item has been delivered</p>
            </div>
        </Grid>
      </Grid>
    </div>
  )
}

export default OrderCard