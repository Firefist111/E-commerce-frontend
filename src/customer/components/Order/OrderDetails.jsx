import React from 'react'
import AddressCard from '../CheckOut/AddressCard'
import OrderTracking from './OrderTracking'
import Grid from '@mui/material/Grid'
import { Link } from 'react-router-dom'
// import { StarIcon } from '@heroicons/react/24/outline'
// import { fontSize } from '@mui/system'
import StarIcon from '@mui/icons-material/Star';
const OrderDetails = () => {
  return (
    <div className='py-15 px-10 lg:mx-20 shadow-md shadow-gray-500'>
      <div className='space-y-7'>
        <h1 className='font-bold text-lg'>Delivery Address</h1>
      <AddressCard/>
      </div>

      <div className='my-20 px-5'>
        <OrderTracking activeStep={3}/>
      </div>

      <div>
        <Grid container spacing={1}>
          <Grid  container size={{xs:12}} className='rounded-lg p-2 border shadow-xl'>
            <Grid item size={{xs:2}}> 
              <img src="https://readymadeui.com/images/sunglass6.webp" alt="specs" className='h-[8rem] w-[8rem] object-contain'  />
            </Grid>
            <Grid item size={{xs:7}}>
              <div className='flex flex-col gap-2'>
                <h1 className='font-semibold text-lg'>Mens Slim Mid Rise Black Jeans </h1>
                <p className='text-sm opacity-50'>Color : <span>Pink</span></p>
                <p  className='text-sm opacity-50'>Size : <span>M</span></p>
                <p className='font-semibold'>Seller : <span>ilenria</span></p>
                <p className='text-lg'>$1099</p>
              </div>
            </Grid>
            <Grid item size={{xs:3}} sx={{display:'flex',alignItems:'center'}} >
              <div className='flex gap-2 text-purple-500 align-center'>
                <StarIcon  className='text-xl'/>
                <p>Rate and Review Product</p>
              </div>
            </Grid>
          </Grid>
        </Grid>
      </div>
    </div>
  )
}

export default OrderDetails