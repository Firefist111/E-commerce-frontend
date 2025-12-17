import Grid from '@mui/material/Grid'
import TextField from '@mui/material/TextField'
import React from 'react'
import AddressCard from './AddressCard'
import { Button } from '@headlessui/react'

const AddDeliveryAddress = () => {
  function handleSubmit(e){
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const address = {
      firstName : formData.get('firstName'),
      lastName : formData.get('lastName'),
      city : formData.get('city'),
      phoneNo : formData.get('phoneNo'),
      zipCode : formData.get('zipCode'),
      state : formData.get('state'),
      phoneNo : formData.get('phoneNO')
    }
    console.log(address)
  }
  return (
    <div >
      <Grid container spacing={4} >


        <Grid item size={{xs:12,lg:5}} className='border rounded-lg shadow-md h-[33rem] overflow-y-scroll'>
          <AddressCard/>
        </Grid>


        <Grid item size={{xs:12,lg:7}}>
          <div className='border rounded-lg shadow-md p-5'>
            <form onSubmit={(e)=>{
              handleSubmit(e)
              
            }} >
              <Grid container spacing={4}>
                  <Grid item size={{xs:12,sm:6}} >
                    <TextField
                    name='firstName'
                    label='First Name'
                    required
                    id='firstName'
                    autoComplete='given-name'
                    fullWidth
                    />
                  </Grid>
                  <Grid item size={{xs:12,sm:6}} >
                    <TextField
                    name='lastName'
                    label='Last Name'
                    required
                    id='lastName'
                    autoComplete='given-name'
                    fullWidth
                    />
                  </Grid>
                  <Grid item size={{xs:12}} >
                    <TextField
                    name='address'
                    label='Address'
                    required
                    multiline
                    rows={4}
                    id='address'
                    fullWidth
                    />
                  </Grid>
                  <Grid item size={{xs:12,sm:6}} >
                    <TextField
                    name='zipCode'
                    label='Zip Code'
                    required
                    id='zipCode'
                    fullWidth
                    />
                  </Grid>
                  <Grid item size={{xs:12,sm:6}} >
                    <TextField
                    name='city'
                    label='City'
                    required
                    id='city'
                    autoComplete='given-name'
                    fullWidth
                    />
                  </Grid>
                  <Grid item size={{xs:12,sm:6}} >
                    <TextField
                    name='state'
                    label='State/Province/Region'
                    required
                    id='city'
                    autoComplete='given-name'
                    fullWidth
                    />
                  </Grid>
                  <Grid item size={{xs:12,sm:6}} >
                    <TextField
                    name='phoneNO'
                    label='Phone Number'
                    required
                    id='phoneNo'
                    autoComplete='given-name'
                    fullWidth
                    />
                  </Grid>
                  <Grid item size={{xs:12}} sx={{display:'flex',justifyContent:'center',marginTop:2}}>
                  <Button className='px-4 py-2 bg-purple-600  rounded-lg self-center' size='large' type='submit' >
                    Deliver Here
                  </Button>
                  </Grid>
                   
              </Grid>
            </form>
          </div>
        </Grid>
      </Grid>
    </div>
  )
}

export default AddDeliveryAddress