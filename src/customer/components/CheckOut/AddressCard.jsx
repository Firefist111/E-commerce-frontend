import React from 'react'

const AddressCard = () => {
  return (
    <div className='p-3'>
      <div className='flex flex-col gap-3 '>

        <p className='font-bold'>Aniket Naik</p>
        <div>
        <p className='font-bold'>Address : </p>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi?</p>
        </div>
        <div className='flex gap-2'>
          <p className='font-bold'>Phone Number :</p>
          <p>123456789</p>
        </div>
        

      </div>
    </div>
  )
}

export default AddressCard