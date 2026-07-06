import React, { useEffect, useState } from "react";
import Navbar from "./HomePageNav.jsx";
import Footer from "./footerPage.jsx";
const Gallery = () => {
  // Hero slider images
  const images = ["/pppp.jpeg"];

  // Grid gallery images (from public folder)
  const galleryPhotos = [
    "/Home1.jpg",
    "/Home2.jpg",
    "/gallery3.jpeg",
    "/gallery4.jpeg",
    "/gallery6.jpeg",
    "/WeddingImage.jpg",
    "/gallery2.jpeg",
    "/HouseWarmingImage.jpg",
    "/gallery5.jpeg",
    "/gallery7.jpeg",
    "/gallery8.jpeg",
    "/gallery9.jpeg",
    "/gallery10.jpeg",
    "/gallery11.jpeg",
    "/gallery12.jpeg",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="w-full">
      {/* ================= HERO SECTION ================= */}
      <div className="relative h-[650px] w-full overflow-hidden">
        {images.map((img, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"
              }`}
          >
            <img src={img} className="w-full h-full object-cover" />
          </div>
        ))}

        <div className="absolute inset-0 bg-black/50"></div>

        <Navbar />

        <div className="absolute inset-0 flex items-center justify-center text-center z-10">
          <h1 className="text-4xl sm:text-4xl md:text-4xl font-bold text-white">
            Explore our <span className="text-pink-400">Gallery</span>
            <br />
            Beautiful event moments
          </h1>
        </div>
      </div>

      {/* ================= UNEQUAL GRID GALLERY ================= */}
      <div className="bg-white py-20 px-6 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Our <span className="text-pink-500">Events</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] gap-4">

          <div className="col-span-2 row-span-2">
            <img src="/Home1.jpg" className="w-full h-full object-cover rounded-xl" />
          </div>

          <div className="row-span-2">
            <img src="/Home2.jpg" className="w-full h-full object-cover rounded-xl" />
          </div>

          <div className="row-span-2">
            <img src="/gallery3.jpeg" className="w-full h-full object-cover rounded-xl" />
          </div>

          <div className="col-span-2">
            <img src="/gallery4.jpeg" className="w-full h-full object-cover rounded-xl" />
          </div>

          <div className="row-span-2">
            <img src="/gallery6.jpeg" className="w-full h-full object-cover rounded-xl" />
          </div>

          <div>
            <img src="/WeddingImage.jpg" className="w-full h-full object-cover rounded-xl" />
          </div>

          <div className="col-span-2 row-span-2">
            <img src="/gallery2.jpeg" className="w-full h-full object-cover rounded-xl" />
          </div>

          <div>
            <img src="/HouseWarmingImage.jpg" className="w-full h-full object-cover rounded-xl" />
          </div>

          <div className="col-span-2 row-span-2">
            <img src="/gallery5.jpeg" className="w-full h-full object-cover rounded-lg" />
          </div>

          <div className="row-span-2">
            <img src="/gallery8.jpeg" className="w-full h-full object-cover rounded-lg" />
          </div>

          <div>
            <img src="/gallery9.jpeg" className="w-full h-full object-cover rounded-lg" />
          </div>

          <div className="col-span-2">
            <img src="/gallery7.jpeg" className="w-full h-full object-cover rounded-lg" />
          </div>

          <div>
            <img src="/gallery12.jpeg" className="w-full h-full object-cover rounded-lg" />
          </div>

          <div className="col-span-2 row-span-2">
            <img src="/gallery10.jpeg" className="w-full h-full object-cover rounded-lg" />
          </div>

          <div className="col-span-2 row-span-2">
            <img src="/gallery11.jpeg" className="w-full h-full object-cover rounded-lg" />
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Gallery;
