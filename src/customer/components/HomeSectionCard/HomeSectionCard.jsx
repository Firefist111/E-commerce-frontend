const HomeSectionCard = ({ image, brand, title }) => {
  return (
    <div className="w-[14rem] h-[23rem] bg-white rounded-md shadow-sm hover:shadow-md transition cursor-pointer m-auto flex flex-col">

      <div className="w-full h-[18rem] flex items-center justify-center bg-gray-50 rounded-t-md overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full object-contain"
        />
      </div>

      <div className="p-3 text-center">
        <h3 className="text-sm font-semibold text-gray-800">
          {brand}
        </h3>
        <p className="text-sm text-gray-500 mt-1 leading-tight">
          {title}
        </p>
      </div>
       
    </div>
  );
};

export default HomeSectionCard;
