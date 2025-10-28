import React from "react";
import housePlant from "../../assets/Images/housePlant.jpg";

const HousePlant = () => {
  return (
    <div>
      <div className="min-h-screen bg-white flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="relative flex justify-center items-center">
            {/* <div
              className="absolute w-full h-full bg-green-200 rounded-full opacity-50 filter blur-3xl"
              
            ></div> */}
            <div class="relative z-10 border-none flex flex-col md:flex-row items-end space-y-8 md:space-y-0 md:space-x-8 p-4">
              <img
                src={housePlant}
                alt="Plant 1"
                className="w-full h-auto object-cover transform -translate-y-4"
              />
            </div>
          </div>

          <div className="p-8">
            <p className="text-sm text-gray-500 mb-2">New Collection 2025</p>
            <h1 className="text-5xl font-bold mb-6">House Shape Plant</h1>
            <p className="text-gray-600 leading-relaxed mb-8">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum been the industry's standard dummy text ever
              since the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book. Lorem ipsum
              consectetuer adipiscing elit. Aenean commodo ligula eget dolor...
            </p>
            <div className="h-1 bg-gray-300 w-16 mb-8"></div>
            <button className="flex items-center space-x-2 px-6 py-3 border bg-[#2e4a33] text-white font-bold rounded-md hover:bg-[#2e4a33] hover:text-white transition-colors duration-200">
              <span>SHOP NOW</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HousePlant;
