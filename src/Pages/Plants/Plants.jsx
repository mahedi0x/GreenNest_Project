import React, { use } from 'react';
import { useLoaderData } from 'react-router';
import PlantCard from '../../Components/PlantCard/PlantCard';
import Loading from '../../Components/Loading/Loading';
import { AuthContext } from '../../Provider/AuthProvider/AuthProvider';

const Plants = () => {
    const data = useLoaderData();
    const { loading } = use(AuthContext)
    // const location = useLocation();

    if(loading){
        return <Loading></Loading>
    }

    return (
        <div className="">

        <div className="bg-[#e7ece7] py-20 px-4 sm:px-10 lg:px-20 mb-10">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumbs */}
          <div className="text-sm text-gray-600 mb-2">
            <span className='font-semibold text-[#2e4a33]'>Home</span>
            <span className="mx-2 font-semibold">&gt;&gt;</span>
            <span className="font-semibold text-[#2e4a33]">Plants</span>
          </div>
          
          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-bold text-[#2e4a33] mb-4">
            OUR ALL PLANTS
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg text-gray-700">
            Transform Your Garden into a Personal Paradise!
          </p>
        </div>
        </div>
        


        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-4 gap-10 py-10 container mx-auto">
            {
                data.map(plantData => <PlantCard plantData={plantData}></PlantCard>)
            }
        </div>

        
     
      </div>
    );
};

export default Plants;