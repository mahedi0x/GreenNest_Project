import React from 'react';
import { IoStar } from 'react-icons/io5';
import { NavLink } from 'react-router';

const PlantCard = ({ plantData }) => {
  const { plantId, plantName, price, rating, image } = plantData;

  return (
    <div className="max-w-sm w-full bg-white rounded-lg border border-gray-200 shadow-md overflow-hidden font-sans mx-auto 
                    transform transition-transform duration-300 hover:scale-105 hover:shadow-xl hover:bg-gray-50 mb-10">
      
      {/* Image Container */}
      <div className="relative py-10 overflow-hidden">
        <img
          className="max-w-full h-50 object-cover p-3 rounded-2xl mx-auto transform transition-transform duration-500 hover:scale-110"
          src={image}
          alt={plantName}
        />

        {/* Discount Badge */}
        <span className="absolute top-3 left-3 bg-[#2e4a33] text-white text-xs font-semibold px-2 py-1 rounded shadow-md">
          10% OFF
        </span>
      </div>

      {/* Plant Name */}
      <h3
        className="text-xl font-semibold text-center text-gray-800 truncate mt-3 transition-colors duration-300 hover:text-green-700"
        title={plantName}
      >
        {plantName}
      </h3>

      {/* Price & Rating */}
      <div className="p-3">
        <div className="px-5 flex items-center justify-between pb-5 transition-colors duration-300">
          <p className="text-xl font-bold text-center text-[#2e4a33] mt-2">
            ${price.toFixed(2)}
          </p>
          <div className="flex items-center font-bold">
            <p className="px-2">{rating}</p>
            <IoStar color="orange" />
          </div>
        </div>

        {/* View Details Button */}
        <NavLink to={`/plantDetails/${plantId}`}>
          <button
            className="w-full bg-[#2e4a33] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#243c29] 
                       transition-all cursor-pointer duration-300 transform hover:-translate-y-1 hover:shadow-lg"
          >
            View Details
          </button>
        </NavLink>
      </div>
    </div>
  );
};

export default PlantCard;
