import React from 'react';
import home1 from "../../assets/Images/home1.webp"
import home2 from "../../assets/Images/home2.webp"
import home3 from "../../assets/Images/home3.webp"
import home4 from "../../assets/Images/home4.webp"
import { Link } from 'react-router';

const HomeFourCard = () => {
    return (
        <div>


    <section class="bg-white py-16 lg:py-24">
        <div class="container mx-auto px-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                
                <div class="bg-[#c8d6d0] rounded-lg p-6 sm:p-8 flex items-center justify-around overflow-hidden">
                    <img src={home1} alt="Natural Plants" class="w-40 md:w-60 sm:w-48 h-auto object-contain "/>
                    <div class="text-left">
                        <p class="md:text-xl text-gray-600">Up to 50% Off</p>
                        <h3 class="text-2xl sm:text-2xl font-bold text-gray-900 my-2">Natural Plants</h3>
                        <Link to="/plants" class="inline-block mt-2 px-5 py-2 bg-brand-green-dark bg-green-900 text-white text-sm font-medium rounded-md hover:bg-opacity-90 transition-colors">
                            SHOP NOW
                        </Link>
                    </div>
                </div>

                <div class="bg-[#fef0c6] rounded-lg p-6 sm:p-8 flex items-center justify-around overflow-hidden">
                    <div class="text-left mr-4">
                        <p class="md:text-xl text-gray-600">Up to 50% Off</p>
                        <h3 class="text-xl sm:text-2xl font-bold  text-gray-900 my-2">Shop Gifts</h3>
                        <Link to="/plants" class="inline-block mt-2 px-5 py-2 bg-brand-green-dark bg-green-900 text-white text-sm font-medium rounded-md hover:bg-opacity-90 transition-colors">
                            SHOP NOW
                        </Link>
                    </div>
                    <img src={home2} alt="Shop Gifts" class="w-40 md:w-60 sm:w-48 h-auto object-contain "/>
                </div>

                <div class="bg-[#e5caca]  rounded-lg p-6 sm:p-8 flex items-center justify-around overflow-hidden">
                    <img src={home3} alt="Garden Care" class="w-40 md:w-60  sm:w-48 h-auto object-contain "/>
                    <div class="text-start">
                        <p class="md:text-xl text-gray-600">Up to 50% Off</p>
                        <h3 class="text-xl sm:text-2xl font-bold text-gray-900 my-2">Garden Care</h3>
                        <Link to="/plants" class="inline-block mt-2 px-5 py-2 bg-brand-green-dark bg-green-900 text-white text-sm font-medium rounded-md hover:bg-opacity-90 transition-colors">
                            SHOP NOW
                        </Link>
                    </div>
                </div>

                <div class="bg-[#aadea2] rounded-lg p-6 sm:p-8 flex items-center justify-around overflow-hidden">
                    <div class="text-left mr-4">
                        <p class="text-sm">
                            <span class=" text-white px-2 py-0.5 md:text-xl font-medium">Up to 50% Off</span>
                        </p>
                        <h3 class="text-xl sm:text-2xl font-bold my-2">
                            <span class=" text-white px-2 py-1 inline-block">Garden Accesories</span>
                        </h3>
                        <Link to="/plants" class="inline-block mt-2 px-5 py-2 bg-brand-green-dark bg-green-900 text-white text-sm font-medium rounded-md hover:bg-opacity-90 transition-colors">
                            SHOP NOW
                        </Link>
                    </div>
                    <img src={home4} alt="Garden Accessories" class="w-40 md:w-60 sm:w-48 h-auto object-cover "/>
                </div>

            </div>
        </div>
    </section>
        </div>
    );
};

export default HomeFourCard;