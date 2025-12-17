import { useState } from "react";
import { StarIcon } from "@heroicons/react/20/solid";
import { HeartIcon, MinusIcon } from "@heroicons/react/24/outline";
import Rating from "@mui/material/Rating";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Grid from "@mui/material/Grid";
import ProductRating from "./ProductRating";
import LinearProgress from "@mui/material/LinearProgress";
import { mens_kurta } from "../../../assets/Men/men_kurta";
import ProductCard from "../Product/ProductCard";

const product = {
  name: "Basic Tee 6-Pack",
  price: "$192",
  href: "#",
  breadcrumbs: [
    { id: 1, name: "Men", href: "#" },
    { id: 2, name: "Clothing", href: "#" },
  ],
  images: [
    {
      id: 1,
      src: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-secondary-product-shot.jpg",
      alt: "Two each of gray, white, and black shirts laying flat.",
    },
    {
      id: 2,
      src: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-01.jpg",
      alt: "Model wearing plain black basic tee.",
    },
    {
      id: 3,
      src: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-02.jpg",
      alt: "Model wearing plain gray basic tee.",
    },
    {
      id: 4,
      src: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-featured-product-shot.jpg",
      alt: "Model wearing plain white basic tee.",
    },
  ],
  colors: [
    { id: "white", name: "White", classes: "bg-white ring-gray-200" },
    { id: "gray", name: "Gray", classes: "bg-gray-200 ring-gray-200" },
    { id: "black", name: "Black", classes: "bg-gray-900 ring-gray-900" },
  ],
  sizes: [
    { name: "XS", inStock: true },
    { name: "S", inStock: true },
    { name: "M", inStock: true },
    { name: "L", inStock: true },
    { name: "XL", inStock: true },
  ],
  description:
    'The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.',
  highlights: [
    "Hand cut and sewn locally",
    "Dyed with our proprietary colors",
    "Pre-washed & pre-shrunk",
    "Ultra-soft 100% cotton",
  ],
  details:
    'The 6-Pack includes two black, two white, and two heather gray Basic Tees. Sign up for our subscription service and be the first to get new, exciting colors, like our upcoming "Charcoal Gray" limited release.',
};

// const reviews = { average: 4, totalCount: 117 }

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function ProductDetail() {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[2]); // Default to S
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-15 lg:max-w-7xl lg:px-4 ">
        <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8">
          {/* Image Gallery (Left Side) */}
          <div className="flex flex-col-reverse">
            {/* Image Selector (Thumbnails) */}
            <div className="mx-auto mt-6 w-full max-w-2xl block lg:max-w-none">
              <div
                className="grid grid-cols-4 gap-6"
                aria-orientation="horizontal"
                role="tablist"
              >
                {product.images.map((image) => (
                  <button
                    key={image.id}
                    className="relative flex h-24 cursor-pointer items-center justify-center rounded-md bg-white text-sm font-medium uppercase text-gray-900 hover:bg-gray-50 focus:outline-none focus:ring focus:ring-opacity-50 focus:ring-offset-4"
                    onClick={() => setSelectedImage(image)}
                  >
                    <span className="sr-only">View {image.alt}</span>
                    <span className="absolute inset-0 overflow-hidden rounded-md">
                      <img
                        alt=""
                        src={image.src}
                        className="h-full w-full object-cover object-center"
                      />
                    </span>
                    <span
                      className={classNames(
                        selectedImage.src === image.src
                          ? "ring-indigo-500"
                          : "ring-transparent",
                        "pointer-events-none absolute inset-0 rounded-md ring-2 ring-offset-2"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Main Image */}
            <div className="w-[90%] h-[400px] sm:h-[400px] lg:h-[500px] m-auto">
              <img
                alt={selectedImage.alt}
                src={selectedImage.src}
                className="h-full w-full rounded-lg object-center object-contain sm:rounded-lg"
              />
            </div>
          </div>

          {/* Product Info (Right Side) */}
          <div className="mt-10 px-4 sm:mt-16 sm:px-0 lg:mt-0">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              {product.name}
            </h1>

            <div className="mt-3 flex gap-3 items-center">
              <p className="text-2xl tracking-tight text-gray-900">
                {product.price}
              </p>
              <p className="text-2xl tracking-tight line-through text-gray-700 opacity-65">
                $440
              </p>
              <p className="text-2xl text tracking-tight text-green-600">
                56% Off
              </p>
            </div>

            {/* Reviews */}
            <div className="mt-3">
              <div className="flex items-center gap-4">
                <Rating name="read-only" value={3.9} readOnly />
                <p className="opacity-50 text-sm"> 123 Ratings</p>
                <p className=" text-sm text-indigo-600 font-semibold">
                  {" "}
                  30 Reviews
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="sr-only">Description</h3>
              <p className="text-base text-gray-700">{product.description}</p>
            </div>

            <form className="mt-6">
              {/* Colors */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 ">Color</h3>
                <div className="mt-2 flex items-center space-x-7">
                  {product.colors.map((color) => (
                    <div
                      key={color.id}
                      onClick={() => setSelectedColor(color)}
                      className={classNames(
                        selectedColor.id === color.id
                          ? "ring ring-offset-1"
                          : "",
                        // We use the simplified color classes here
                        color.name === "White"
                          ? "ring-gray-300"
                          : `ring-${color.id}-300`,
                        "relative -m-0.5 flex cursor-pointer items-center justify-center rounded-full  "
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={classNames(
                          color.classes,
                          "h-8 w-8 rounded-full border mx-2"
                        )}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Sizes (Added back in because Basic Tee data requires it) */}
              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-900">Size</h3>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-3 sm:grid-cols-8">
                  {product.sizes.map((size) => (
                    <div
                      key={size.name}
                      onClick={() => size.inStock && setSelectedSize(size)}
                      className={classNames(
                        size.inStock
                          ? "cursor-pointer bg-white text-gray-900 shadow-sm"
                          : "cursor-not-allowed bg-gray-50 text-gray-200",
                        selectedSize.name === size.name
                          ? "ring-2 ring-indigo-500"
                          : "ring-1 ring-gray-200",
                        "group relative flex items-center justify-center rounded-md border py-3 text-sm font-medium uppercase hover:bg-gray-50 sm:flex-1"
                      )}
                    >
                      <span>{size.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex">
                <button
                  type="submit"
                  className="flex max-w-xs flex-1 items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-50 sm:w-full"
                >
                  Add to bag
                </button>

                <button
                  type="button"
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="ml-4 flex items-center justify-center rounded-md px-3 py-3 text-gray-400 hover:bg-gray-100 hover:text-gray-500"
                >
                  {isFavorite ? (
                    <FavoriteIcon
                      className="h-6 w-6 shrink-0 text-red-500"
                      aria-hidden="true"
                    />
                  ) : (
                    <HeartIcon
                      className="h-6 w-6 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="sr-only">Add to favorites</span>
                </button>
              </div>
            </form>

            {/* Features / Highlights Section */}
            <section aria-labelledby="features-heading" className="mt-12">
              <h2 id="features-heading" className="sr-only">
                Features
              </h2>

              <div className="border-t border-gray-200 py-6">
                <div className="-my-3 flow-root">
                  <div className="flex w-full items-center justify-between bg-white py-3 text-sm text-gray-400 hover:text-gray-500">
                    <span className="font-medium text-indigo-600">
                      Highlights
                    </span>
                    <span className="ml-6 flex items-center">
                      <MinusIcon
                        className="h-5 w-5 text-indigo-400"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
                <div className="pt-6">
                  <ul role="list" className="space-y-4 text-sm text-gray-600">
                    {product.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center">
                        <span className="h-1.5 w-1.5 rounded-full bg-gray-300 mr-3" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <p className="text-sm text-gray-500">{product.details}</p>
              </div>
            </section>
          </div>
        </div>

        {/* Reviews and Rating */}
        <section className="mt-7">
          <h1 className="font-bold text-2xl my-7">Recent Reviews and Rating</h1>

          <div className="border-gray-700 ">
            <Grid container spacing={7}>
              <Grid size={{ xs: 7 }}>
                <div className="space-y-10">
                  <ProductRating />
                  <ProductRating />
                  <ProductRating />
                </div>
              </Grid>
              <Grid size={{ xs: 5 }} gap={4}>
                <h1 className="text-xl font-semibold pb-2">Product Rating</h1>
                <div className="flex gap-3">
                  <Rating readOnly value={4} />
                  <p className="opacity-60 pb-5"> 5463 Ratings</p>
                </div>
                <div>
                  <Grid container margin={1} alignItems={"center"} gap={2}>
                    <Grid item size={{ xs: 2 }}>
                      <p>Excellent</p>
                    </Grid>
                    <Grid item size={{ xs: 5 }}>
                      <LinearProgress
                        variant="determinate"
                        value={40}
                        color="success"
                      />
                    </Grid>
                  </Grid>
                  <Grid container margin={1} alignItems={"center"} gap={2}>
                    <Grid item size={{ xs: 2 }}>
                      <p>Good</p>
                    </Grid>
                    <Grid item size={{ xs: 5 }}>
                      <LinearProgress
                        variant="determinate"
                        value={40}
                        sx={{
                          "& .MuiLinearProgress-bar": {
                            backgroundColor: "yellow",
                          },
                          backgroundColor: "#f5f5f5",
                        }}
                      />
                    </Grid>
                  </Grid>
                  <Grid container margin={1} alignItems={"center"} gap={2}>
                    <Grid item size={{ xs: 2 }}>
                      <p>Average</p>
                    </Grid>
                    <Grid item size={{ xs: 5 }}>
                      <LinearProgress
                        variant="determinate"
                        value={40}
                        color="warning"
                      />
                    </Grid>
                  </Grid>
                  <Grid container margin={1} alignItems={"center"} gap={2}>
                    <Grid item size={{ xs: 2 }}>
                      <p>Poor</p>
                    </Grid>
                    <Grid item size={{ xs: 5 }}>
                      <LinearProgress
                        variant="determinate"
                        value={40}
                        color="error"
                      />
                    </Grid>
                  </Grid>
                </div>
              </Grid>
            </Grid>
          </div>
        </section>

        <section>
  <div className="my-10 font-bold text-2xl">
    <h1>Similar Searches</h1>
  </div>

  <div className="lg:col-span-6">
    <div className="
      grid 
      grid-cols-2 
      sm:grid-cols-2 
      md:grid-cols-3 
      lg:grid-cols-5   /* Force 5 columns */
      xl:grid-cols-5   /* Keep 5 columns on XL also */
      gap-4
    ">
      {mens_kurta.slice(0, 15).map((elem) => (
        <ProductCard key={elem?.id} product={elem} />
      ))}
    </div>
  </div>
</section>

      </div>
    </div>
  );
}
