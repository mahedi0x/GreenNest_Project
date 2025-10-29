import React from "react";
import { FaCanadianMapleLeaf } from "react-icons/fa";
import { FaLeaf, FaSeedling } from "react-icons/fa6";
import { GiLeafSkeleton, GiOakLeaf } from "react-icons/gi";
import expert1 from "../../assets/Images/expert12.jpeg"
import expert2 from "../../assets/Images/expert2.jpeg"
import expert3 from "../../assets/Images/expert3.jpeg"

const GreenExperts = () => {
  const experts = [
    {
      name: "Mahmudul Hasan",
      image: expert1,
      specialization: "Indoor Plants & Aesthetic Gardening",
      icon: <FaLeaf className="text-green-600" size={22} />,
    },
    
    {
      name: "Mahedi Hasan",
      image: expert2,
      specialization: "Tropical Plant Specialist",
      icon: <FaCanadianMapleLeaf  className="text-green-600" size={22} />,
    },
    {
      name: "Obaidur Rahman",
      image: expert3,
      specialization: "Organic Soil & Fertilizer Expert",
      icon: <GiOakLeaf className="text-green-600" size={22} />,
    },
    {
        name: "Saiful Islam",
        image:
          "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=600&q=60",
        specialization: "Succulent & Cactus Expert",
        icon: <GiLeafSkeleton className="text-green-600" size={22} />,
      }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-green-50 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Header */}
        <h2 className="md:text-3xl text-2xl font-bold text-green-800 mb-2 flex justify-center items-center gap-2">
          <FaLeaf className="text-green-600" size={26} />
          Meet Our Green Experts
        </h2>
        <p className="text-gray-600 mb-10">
          Our passionate team of plant lovers is here to help you grow greener,
          healthier, and happier plants 🌱
        </p>

        {/* Experts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {experts.map((expert, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition duration-300 p-6 flex flex-col items-center text-center"
            >
              <img
                src={expert.image}
                alt={expert.name}
                className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-green-100"
              />
              <h3 className="text-xl font-semibold text-green-800">
                {expert.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {expert.specialization}
              </p>
              <div className="mt-3">{expert.icon}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GreenExperts;
