import Grid from "@mui/material/Grid";
import React from "react";
import OrderCard from "./OrderCard";

const OrderHistory = () => {
  const orderStatus = [
    {
      label: "On the way",
      value: "on_the_way",
    },
    {
      label: "Delivered",
      value: "delivered",
    },
    {
      label: "Cancelled",
      value: "cancelled",
    },
    {
      label: "Returned",
      value: "returned",
    },
  ];

  return (
    <div className="px-10">
      <Grid container spacing={4}>
        <Grid item size={{ xs: 3 }} sx={{marginY:4}}>
          <div className="bg-white p-5 sticky top-5 mx-4 shadow-[0_10px_30px_rgba(0,0,0,0.12)]
 border-slate-400">
            <h1 className="font-bold text-lg">Filter</h1>
            <div className="space-y-4 mt- p-5 ">
              <div className="text-center">
                <h1 className="font-bold">ORDER STATUS</h1>
              </div>

              {orderStatus.map((option) => {
                return (
                  <div className="px-4 py-2 space-x-3 text-slate-700 text-lg">
  <input
    type="radio"
    id={option.value}
    className="h-4 w-4"
    value={option.value}
    name="deliveryOption"   // SAME name for all
  />
  <label htmlFor={option.value}>
    {option.label}
  </label>
</div>

                );
              })}
            </div>
          </div>
        </Grid>
        <Grid item size={{ xs: 9 }}>
          <OrderCard/>
          <OrderCard/>
          <OrderCard/>
          <OrderCard/>
        </Grid>
      </Grid>
    </div>
  );
};

export default OrderHistory;
