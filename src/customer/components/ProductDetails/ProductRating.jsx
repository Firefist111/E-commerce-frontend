import Avatar from '@mui/material/Avatar'
import Grid from '@mui/material/Grid'
import Rating from '@mui/material/Rating'
import React from 'react'

const ProductRating = () => {
  return (
    <div className='mx-6 lg:mx-0'>
      <Grid container spacing={10}>
        
        {/* Avatar column */}
        <Grid size={{ xs:1 }}>
          <div className='mx-3'>
            <Avatar 
              className='text-white' 
              sx={{ width: 50, height: 50, bgcolor: 'yellow' }}
            >
              R
            </Avatar>
          </div>
        </Grid>

        {/* Text column */}
        <Grid size={{ xs: 8}}>
          <div className='space-y-1 font-medium leading-tight text-sm'>
            <p className='font-semibold'>Randy</p>
            <p className='opacity-50'>April 20,2025</p>
            <Rating value={4} name='read-only' readOnly />
            <p>Nice Product</p>
          </div>
        </Grid>

      </Grid>
    </div>
  )
}

export default ProductRating
