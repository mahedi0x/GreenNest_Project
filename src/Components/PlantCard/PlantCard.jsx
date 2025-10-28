import React from 'react';
import { IoStar } from 'react-icons/io5';

const PlantCard = ({plantData}) => {
    console.log(plantData);
    const { plantName, price, rating, image } = plantData;
    return (
    
     <div className="max-w-sm w-full bg-white rounded-lg border border-gray-200 shadow-md overflow-hidden font-sans mx-auto hover:bg-gray-50 mb-10">
      
        {/* Image Container */}
        <div className="relative py-10">
          <img
            className="w-full h-74 object-cover"
            src={image}
            alt={plantName}
          />

          <span className="absolute top-3 left-3 bg-[#2e4a33] text-white text-xs font-semibold px-2 py-1 rounded">
            10% OFF
          </span>
        </div>
  
        <h3 className="text-xl font-semibold text-center text-gray-800 truncate mt-3" title={plantName}>
            {plantName}
        </h3>

        <div className="p-3">

          <div className="px-5 flex items-center justify-between pb-5">
          <p className="text-xl font-bold text-center text-[#2e4a33] mt-2">
            price : ${price.toFixed(2)}
          </p>
          <div className="flex items-center justify-between font-bold p">
          <p className='px-2'>{rating} </p> <IoStar color='orange'/>
          </div>
         </div>           
          
          <button
            className="w-full bg-[#2e4a33] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#243c29] transition-all mt-4 "
          >
            View Details
          </button>
        </div>
      </div>
    );
};

export default PlantCard;