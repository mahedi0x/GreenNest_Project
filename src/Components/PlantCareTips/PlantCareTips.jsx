import React from 'react';
import { FaLeaf } from 'react-icons/fa';
import { IoWaterOutline } from 'react-icons/io5';
import { LuSunMoon } from 'react-icons/lu';

const PlantCareTips = () => {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-[#2e4a33] mb-12">
          Plant Care Tips
        </h2>

        <div className="flex flex-col md:flex-row justify-center items-start gap-10">
          {/* Watering Guide */}
          <div className="flex-1 flex flex-col items-center max-w-sm border border-base-300 hover:border-green-800 rounded-2xl p-5">
            <div className="bg-[#e7ece7] rounded-full p-4 mb-4">
              {/* Replace with your watering icon */}
              <IoWaterOutline className='h-7 w-8 text-blue-400' />
            </div>
            <h3 className="text-xl font-semibold text-[#2e4a33] mb-2">
              Watering Guide
            </h3>
            <p className="text-gray-600">
              Learn the right amount of water for your plants to thrive, not
              just survive.
            </p>
          </div>

          {/* Sunlight Needs */}
          <div className="flex-1 flex flex-col items-center max-w-sm border border-base-300 hover:border-green-800 rounded-2xl p-5">
            <div className="bg-[#e7ece7] rounded-full p-4 mb-4">
              {/* Replace with your sunlight icon */}
              
              <LuSunMoon className='h-7 w-8 text-orange-500'/>
            </div>
            <h3 className="text-xl font-semibold text-[#2e4a33] mb-2">
              Sunlight Needs
            </h3>
            <p className="text-gray-600">
              Find the perfect spot with the ideal amount of sunlight for each
              of your plants.
            </p>
          </div>

          {/* Common Mistakes */}
          <div className="flex-1 flex flex-col items-center max-w-sm border border-base-300 hover:border-green-800 rounded-2xl p-5">
            <div className="bg-[#e7ece7] rounded-full p-4 mb-4">
              {/* Replace with your common mistakes icon */}
              <FaLeaf className='h-7 w-8 text-green-900' />
            </div>
            <h3 className="text-xl font-semibold text-[#2e4a33] mb-2">
              Common Mistakes
            </h3>
            <p className="text-gray-600">
              Avoid common pitfalls to ensure your green friends stay happy and
              healthy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlantCareTips;
