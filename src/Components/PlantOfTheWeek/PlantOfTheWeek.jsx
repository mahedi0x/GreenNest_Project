import React from "react";
import { GoSun } from "react-icons/go";
import {  FaHandHoldingHeart, FaLeaf } from "react-icons/fa6";
import plantoftheweek from "../../assets/Images/plantoftheweek.jpg"
import { IoWaterOutline } from "react-icons/io5";

const PlantOfTheWeek = () => {
  const plant = {
    name: "Monstera Deliciosa",
    scientificName: "Monstera deliciosa",
    description:
      "Known as the 'Swiss Cheese Plant' for its unique leaf holes, Monstera Deliciosa thrives in bright, indirect sunlight. It’s a symbol of growth, abundance, and creativity — perfect for plant lovers!",
    careTips: [
      { icon: <GoSun size={20} />, text: "Indirect sunlight" },
      { icon: <IoWaterOutline size={20} />, text: "Water once a week" },
      { icon: <FaHandHoldingHeart size={20} />, text: "Keep humidity high" },
    ],
  };

  return (
    <section className="bg-[#e7ece7] container mx-auto rounded-2xl py-16 px-6 text-center mb-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h2 className="md:text-5xl text-4xl font-bold text-green-800 mb-2 flex justify-center items-center gap-2">
          <FaLeaf className="text-green-600" size={26} />
          Plant of the Week
        </h2>
        <p className="text-gray-600 mb-10">
          Discover a new plant every week — learn its story and how to care for it 🌱
        </p>

        {/* Plant Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col p-3 md:flex-row items-center hover:shadow-2xl transition duration-300">
          {/* Image */}
          <img
            src={plantoftheweek}
            alt={plant.name}
            className="w-full md:w-2/3 h-80 object-cover rounded"
          />

          {/* Content */}
          <div className="p-8 text-left">
            <h3 className="text-2xl font-semibold text-green-800">
              {plant.name}
            </h3>
            <p className="italic text-sm text-gray-500 mb-3">
              {plant.scientificName}
            </p>
            <p className="text-gray-700 mb-6">{plant.description}</p>

            {/* Care Tips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {plant.careTips.map((tip, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-green-100 text-green-800 px-4 py-4 rounded-xl font-bold"
                >
                  {tip.icon} {tip.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlantOfTheWeek;
