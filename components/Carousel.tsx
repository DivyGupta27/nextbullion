"use client";
import Image from "next/image";
import dynamic from "next/dynamic";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Navbar from "./Navbar";

const Slider = dynamic(() => import("react-slick"), { ssr: false });

const images = [
  "/assets/carousel_img1.webp",
  "/assets/carousel_img2.webp",
];

export default function Carousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: false,
  };

  return (
    <div className="relative w-full h-[75vh] sm:h-[45vh] md:h-[100vh] lg:h-[85vh] overflow-hidden">
      
      <div className="md:absolute top-0 left-0 z-50 w-full">
        <Navbar />
      </div>
      
      <Slider {...settings}>
        {images.map((src, index) => (
          <div key={index} className="relative w-full h-[50vh] sm:h-[45vh] md:h-[70vh] lg:h-[85vh]">
            <Image
              src={src}
              alt={`Slide ${index + 1}`}
              fill
              priority={index === 0}
              className="object-cover"
              sizes="100vw"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}