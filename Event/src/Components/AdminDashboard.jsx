import React, { useState } from 'react';
import { TiHomeOutline } from "react-icons/ti";
import { CiSettings } from "react-icons/ci";
import { RiCustomerServiceFill } from "react-icons/ri";
import { MdOutlinePreview, MdOutlineMail } from "react-icons/md";
import { MdOutlineEventAvailable } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import { BsFillBellFill, BsFillEnvelopeFill, BsPersonCircle, BsSearch, BsJustify, BsFillArchiveFill, BsFillGrid3X3GapFill, BsPeopleFill } from 'react-icons/bs';
import NavAdmin from './NavAdmin';


const AdminDashboard = () => {
  const [navbarVisible, setNavbarVisible] = useState(false);

  // List  for Home cards
  const homeCards = [
    { title: 'Event Done', value: 300, icon: <BsFillArchiveFill className="text-2xl text-gray-700"/>},
    { title: 'CATEGORIES', value: 12, icon: <BsFillGrid3X3GapFill className="text-2xl text-gray-700"/>},
    { title: 'CUSTOMERS', value: 250, icon: <BsPeopleFill className="text-2xl text-gray-700"/>},
    { title: 'ALERTS', value: 42, icon: <BsFillBellFill className="text-2xl text-gray-700"/> },
    { title: 'Upcoming Events', value: 40, icon: <MdOutlineEventAvailable className="text-2xl text-gray-700"/>},
    { title: 'Ratings', value: 4.4, icon: <FaStar className="text-2xl text-gray-700"/>} 
  ];

  return (

    <div className="min-h-screen  relative flex flex-col md:flex-row">
      <div>
         <NavAdmin/>
      </div>
      
      {/* Home content */}
      <div className="flex-1 p-8 pt-20">
        <div className="space-y-8">
          <div className="main-title">
            <h3 className="text-3xl font-semibold text-yellow-600">DASHBOARD</h3>
          </div>
         
          {/*navbarVisible */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${navbarVisible ? 'lg:grid-cols-3 lg:ml-64':'lg:grid-cols-3 lg:ml-0'} gap-6 `}>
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
    </div>  
  );
};

export default AdminDashboard