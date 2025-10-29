import React from 'react';
import Carousel from '../../Components/Carousel/Carousel';
import PlantCareTips from '../../Components/PlantCareTips/PlantCareTips';
import { Link, NavLink, useLoaderData } from 'react-router';
import PlantCard from '../../Components/PlantCard/PlantCard';
import HousePlant from '../../Components/HousePlant/HousePlant';
import HomeFourCard from '../../Components/HomeFourCard/HomeFourCard';
import PlantOfTheWeek from '../../Components/PlantOfTheWeek/PlantOfTheWeek';
import GreenExperts from '../../Components/GreenExperts/GreenExperts';
import { FaLongArrowAltRight } from 'react-icons/fa';

const Home = () => {
    const data = useLoaderData();
    return (
        <div>
            <Carousel></Carousel>
            <HomeFourCard></HomeFourCard>
            <PlantCareTips></PlantCareTips>

             <div className="text-center mt-10">
             <h2 className="md:text-5xl text-3xl font-bold text-[#2e4a33] mb-12">
                Top Rated Indoor Plants
                <hr className='pt-5 text-gray-300 w-1/2 mx-auto mt-5 font-bold'/>
              </h2>
             </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-4 gap-10 pt-5 container mx-auto">
            {
                data.slice(0,6).map(plantData => <PlantCard plantData={plantData}></PlantCard>)
            }
            </div>
            <div className="mx-3">
            <Link to="/plants"className="flex mx-5 items-center justify-center gap-2 w-full sm:w-auto md:w-3/12  mx-auto my-3 px-5 py-3 text-center font-bold text-black border border-green-700 rounded-md hover:bg-[#2e4a33] hover:text-white transition-colors duration-200">
            <span>See All Plants</span>
            <FaLongArrowAltRight />
            </Link>
            </div>


            <HousePlant></HousePlant>
            <PlantOfTheWeek></PlantOfTheWeek>
            <GreenExperts></GreenExperts>
            
        </div>
    );
};

export default Home;