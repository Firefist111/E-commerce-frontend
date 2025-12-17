import HomeSectionCard from "../HomeSectionCard/HomeSectionCard";
import React, { useRef } from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { mens_kurta } from "../../../assets/Men/men_kurta";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";

const HomeSectionSectionCorusel = ({data,title}) => {
  const carouselRef = useRef(null); 

  const responsive = {
    0: { items: 1 },
    568: { items: 3 },
    1024: { items: 5 },
  };
  const productInfo = data.slice(0,10)
  const items = productInfo.map((item, index) => (
    <HomeSectionCard
      key={index}
      image={item.imageUrl}
      title={item.title}
      brand={item.brand}
    />
  ));

  return (
    <div className="relative px-4 lg:px-10">
      <button
        onClick={() => carouselRef.current?.slidePrev()}
        className="absolute left-0 top-[200px] z-50 bg-white shadow-md rounded-full p-2"
      >
        <ArrowLeftIcon sx={{ fontSize: 40 }} />
      </button>

      <div className="relative my-4 text-2xl font-bold py-2 px-0">
        <p>{title}</p>
      </div>

      <AliceCarousel
        ref={carouselRef}
        mouseTracking
        items={items}
        responsive={responsive}
        disableDotsControls
        disableButtonsControls
      />

      <button
        onClick={() => carouselRef.current?.slideNext()}
        className="absolute right-0 top-[200px] z-50 bg-white shadow-md rounded-full p-2"
      >
        <ArrowRightIcon sx={{ fontSize: 40 }} />
      </button>
    </div>
  );
};

export default HomeSectionSectionCorusel;
