import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper'
import React from 'react'

const OrderTracking = ({activeStep}) => {
  const steps = ['Placed', 'Order Confirmed', 'Shipped','Out of Delivery','Delivered'];

  return (
    <div>
      <div>
        <Stepper activeStep={activeStep}>
          {steps.map((label)=>{
            return (
              <Step>
                <StepLabel sx={{fontSize:'44px'}}>
                  {label}
                </StepLabel>
              </Step>
            )
          })}
        </Stepper>
      </div>
    </div>
  )
}

export default OrderTracking