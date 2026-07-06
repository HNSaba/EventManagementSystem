import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {

  const [openGallery, setOpenGallery] = useState(false);
  const [openServices, setOpenServices] = useState(false);

  const toggleGallery = () => {
    setOpenGallery(!openGallery);
    setOpenServices(false);

  };

  const toggleServices = () => {
    setOpenServices(!openServices);
    setOpenGallery(false);
    
  };

  return (
    <nav className="fixed top-0 left-0 w-full flex flex-col sm:flex-row items-center justify-between px-6 sm:px-12 py-4 text-white z-[9999]">

      {/* Logo */}
      <div className="flex items-center mb-4 sm:mb-0 z-[10000] gap-2">
        <img src="/spark.jpg" alt="Logo" className="h-12 w-12 rounded-full ring-2 ring-white/80 shadow-lg transition-transform duration-300 ease-in-out hover:scale-125"/>
        <p className="text-2xl sm:text-2xl md:text-2xl italic font-bold">
          Spark Movement
        </p>
      </div>

      {/* Menu */}
      <ul className="flex gap-4 md:gap-10 text-sm sm:text-lg uppercase relative z-[10000] ">

        <li>
          <Link to="/home" className="hover:text-blue-400">Home</Link>
        </li>

        <li><Link to="/about" className="hover:text-blue-400 cursor-pointer">About</Link></li>

        {/* SERVICES  */}
        <li className="relative">
          <button
            onClick={toggleServices}
            className="hover:text-pink-400 uppercase"
          >
            Services 
          </button>

          {openServices && (
            <div className="absolute top-8 left-0 w-56 bg-black/10 backdrop-blur-md rounded-md shadow-lg normal-case z-[10001]">
              <Link to="/weddingPlanning" className="block px-4 py-3 hover:bg-white/10">
                Wedding planning
              </Link>
              <Link to="/cateringservices" className="block px-4 py-3 hover:bg-white/10">
                catrering services
              </Link>
              <Link to="/corparativeEvent" className="block px-4 py-3 hover:bg-white/10">
                Corporate Event Management
              </Link>
              <Link to="/PrivateParties" className="block px-4 py-3 hover:bg-white/10">
                Private parties 
              </Link>
              <Link to="/FestivalEvent" className="block px-4 py-3 hover:bg-white/10">
                 FestivalEvents
              </Link>
            </div>
          )}
        </li>

        <li>
          <Link to="/venue" className="hover:text-blue-400">Venue</Link>
        </li>

        {/* GALLERY */}
        <li className="relative">
          <button
            onClick={toggleGallery}
            className="hover:text-pink-400 uppercase"
          >
            Gallery 
          </button>

          {openGallery && (
            <div className="absolute top-8 left-0 w-56 bg-black/10 backdrop-blur-md rounded-md shadow-lg normal-case z-[10001]">
              <Link to="/gallery/photos" className="block px-4 py-3 hover:bg-white/10">
                Photo Gallery
              </Link>
              <Link to="/gallery/videos" className="block px-4 py-3 hover:bg-white/10">
                Video Gallery
              </Link>
              <Link to="/gallery/shorts" className="block px-4 py-3 hover:bg-white/10">
                Shorts Gallery
              </Link>

            </div>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
