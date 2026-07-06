import React, { useState } from 'react'; 
import { TiHomeOutline } from "react-icons/ti";
import { CiSettings } from "react-icons/ci";
import {  RiCustomerServiceFill } from "react-icons/ri";
import { MdOutlinePreview, MdOutlineMail } from "react-icons/md";
import { MdOutlineEventAvailable } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import { BsFillBellFill , BsFillEnvelopeFill, BsPersonCircle, BsSearch,  BsJustify,BsFillArchiveFill, BsFillGrid3X3GapFill, BsPeopleFill} from 'react-icons/bs';

// Header 
function Header({ OpenSidebar }) {
  return (
    <header className="bg-white shadow-md fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-3">
      <div className="menu-icon">
        <BsJustify className="text-gray-700 hover:text-blue-600 text-2xl cursor-pointer" onClick={OpenSidebar} />
      </div>
      <div className="header-left flex-1 px-4">
        <BsSearch className="text-gray-700 hover:text-blue-600 text-xl cursor-pointer" />
      </div>
      <div className="header-right flex items-center space-x-4">
        <BsFillBellFill className="text-gray-700 hover:text-blue-600 text-xl cursor-pointer" />
        <BsFillEnvelopeFill className="text-gray-700 hover:text-blue-600 text-xl cursor-pointer" />
        <BsPersonCircle className="text-gray-700 hover:text-blue-600 text-xl cursor-pointer" />
      </div>
    </header>
  )
}

const NavAdmin = () => {
  const [navbarVisible, setNavbarVisible] = useState(false);

  // List  for Home cards
  const homeCards = [
    { title: 'Event Done', value: 300, icon: <BsFillArchiveFill className="text-2xl text-gray-700" /> },
    { title: 'CATEGORIES', value: 12, icon: <BsFillGrid3X3GapFill className="text-2xl text-gray-700" /> },
    { title: 'CUSTOMERS', value: 250, icon: <BsPeopleFill className="text-2xl text-gray-700" /> },
    { title: 'ALERTS', value: 42, icon: <BsFillBellFill className="text-2xl text-gray-700" /> },
    { title: 'Upcoming Events', value: 40, icon: <MdOutlineEventAvailable className="text-2xl text-gray-700" />  },
    { title: 'Ratings', value: 4.4, icon: <FaStar  className="text-2xl text-gray-700" />  }
  ];

  return (
    <div className="min-h-screen bg-gray-100 relative flex flex-col md:flex-row">
      
      {/* Header */}
      <Header OpenSidebar={() => setNavbarVisible(true)} />

      {/* Sidebar */}
      <div className={`hidden md:fixed md:top-12 md:left-0 md:h-full md:w-64 md:bg-white md:shadow-lg md:transform md:transition-transform md:duration-300 md:block ${navbarVisible ? 'md:translate-x-0' : 'md:-translate-x-full'}`}>
        <div className="p-4 flex justify-between items-center border-b ">
          <div className="text-xl font-bold">My Sidebar</div>
          <button onClick={() => setNavbarVisible(false)} className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 focus:outline-none">
            Close
          </button>
        </div>

        <div className="p-4 space-y-2">
          <div className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-200 cursor-pointer">
            <TiHomeOutline /> Home
          </div>
          <div className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-200 cursor-pointer">
            <CiSettings /> Event Details
          </div>
          <div className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-200 cursor-pointer">
            <RiCustomerServiceFill /> Service
          </div>
          <div className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-200 cursor-pointer">
            <MdOutlinePreview /> Review
          </div>
          <div className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-200 cursor-pointer">
            <MdOutlineMail /> Email
          </div>
        </div>
      </div>

      {/* Home content */}
      <div className="flex-1 p-8 pt-20">
        <div className="space-y-8">
          <div className="main-title">
            <h3 className="text-3xl font-semibold text-yellow-500">DASHBOARD</h3>
          </div>

          {/*navbarVisible */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${navbarVisible ? 'lg:grid-cols-3 lg:ml-64' : 'lg:grid-cols-4 lg:ml-0'} gap-6`}>
            {homeCards.map((card, index) => (
              <div key={index} className="card bg-white shadow rounded-lg p-4 flex flex-col justify-between hover:shadow-lg transition-shadow duration-200">
                <div className="card-inner flex justify-between items-center">
                  <h3 className="text-lg font-medium text-blue-700">{card.title}</h3>
                  {card.icon}
                </div>
                <h1 className="mt-4 text-3xl font-bold text-gray-900">{card.value}</h1>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navebar for mobile*/}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-t px-4 py-2 border-t md:hidden flex justify-around items-center z-10">
        <button className="flex flex-col items-center text-gray-700 hover:text-blue-600">
          <TiHomeOutline size={24} />
          <span className="text-xs">Home</span>
        </button>
        <button className="flex flex-col items-center text-gray-700 hover:text-blue-600">
          <CiSettings size={24} />
          <span className="text-xs">Events</span>
        </button>
        <button className="flex flex-col items-center text-gray-700 hover:text-blue-600">
          <RiCustomerServiceFill size={24} />
          <span className="text-xs">Service</span>
        </button>
        <button className="flex flex-col items-center text-gray-700 hover:text-blue-600">
          <MdOutlinePreview size={24} />
          <span className="text-xs">Review</span>
        </button>
        <button className="flex flex-col items-center text-gray-700 hover:text-blue-600">
          <MdOutlineMail size={24} />
          <span className="text-xs">Email</span>
        </button>
      </div>
    </div>
  );
};

export default NavAdmin;