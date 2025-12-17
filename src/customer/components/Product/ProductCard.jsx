import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="
      group relative lg:w-[15rem] lg:h-[24rem] h-[20rem] w-[] bg-white rounded-lg 
      shadow hover:shadow-lg transition-all duration-300 cursor-pointer 
      border border-gray-100 overflow-hidden
    ">

      {/* Discount Badge */}
      <span className="
        absolute top-2 left-2 bg-green-600 text-white text-xs 
        px-2 py-1 rounded-md font-semibold z-10
      ">
        {product.discountPersent}% OFF
      </span>

      {/* Image Section */}
      <div className="
        w-full h-[15rem] bg-gray-50 flex items-center justify-center 
        overflow-hidden rounded-t-lg
      ">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="
            h-full object-cover group-hover:scale-105 
            transition-transform duration-300
          "
        />
      </div>

      {/* Content Section */}
      <div className="p-3">
        <h3 className="text-sm font-semibold text-gray-800 truncate">
          {product.brand}
        </h3>

        <p className="text-xs text-gray-500 mt-1 h-8 overflow-hidden leading-tight">
          {product.title}
        </p>

        <div className="flex gap-2 items-center justify-center mt-2 tracking-wider">
          <p className="font-bold text-gray-900">₹{product.discountedPrice}</p>
          <p className="text-gray-400 line-through text-sm">
            ₹{product.price}
          </p>
          <p className="text-green-700 text-sm font-semibold">
            {product.discountPersent}%
          </p>
        </div>
      </div>

    </div>
  );
};

export default ProductCard;
