import React, { use, useEffect, useRef, useState } from 'react';
import { FaShoppingCart, FaStar } from 'react-icons/fa';
import { FaRegCircleCheck } from 'react-icons/fa6';
import { useLoaderData, useParams } from 'react-router';
import { AuthContext } from '../../Provider/AuthProvider/AuthProvider';
import { Bounce, toast, ToastContainer } from 'react-toastify';
const PlantDetails = () => {
    const {BookConsultation} = use(AuthContext);
    const [plant, setPlant] = useState({});
    const data = useLoaderData();
    const {id} = useParams();
    const nameRef = useRef(null);

    useEffect(() =>{
        const singlePlantInfo = data.find(plantInfo => plantInfo.plantId == id);
        setPlant(singlePlantInfo);
    },[data, id]);

    const {
        plantName,
        description,
        price,
        rating,
        availableStock,
        image,
      } = plant;
    // console.log(id);
    // console.log(plant);


    const addToCart = () =>{
        toast.success(`Add to Cart.. ${plantName}`);
    }
    const handleBookConsultation = (e) =>{
        e.preventDefault();
        const name = nameRef.current.value;
        // console.log(name);
        BookConsultation(name);
        e.target.reset();
    }


  
    return (
        <div className="max-w-5xl mx-auto bg-gray-50 p-6 rounded-2xl grid md:grid-cols-2 gap-8 shadow-sm my-20">
          {/* Image Section */}
          <div className="flex flex-col items-center">
            <img
              src={image}
              alt={plantName}
              className="w-full h-fit object-cover rounded-xl"
            />
          <ToastContainer  position="top-center" autoClose={5000} hideProgressBar={false} newestOnTop={false} closeOnClick={false} rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="light" transition={Bounce} />
          </div>

    
          {/* Details Section */}

          <div className="flex flex-col justify-between space-y-6">
            {/* Title and Description */}
           <div className="bg-white p-5 rounded-xl shadow-sm py-10">
           <div >
              <h2 className="text-2xl font-bold text-gray-900">{plantName}</h2>
              <p className="text-gray-600 mt-2 leading-relaxed">{description ? description.slice(0,150) : description}</p>
    
              {/* Rating & Stock */}
              <div className="flex items-center justify-between mt-3 text-yellow-500">
                <div className="flex">
                {[...Array(5)].map((_, index) => (
                  <FaStar
                    key={index}
                    className={index < Math.round(rating) ? "text-yellow-400" : "text-gray-300"}
                  />
                ))}
                <span className="ml-2 text-sm text-gray-500">
                  ({rating} rating)
                </span>
                </div>

               <div className="">
               <span
                className={`text-sm font-medium flex items-center justify-center gap-2 ${
                  availableStock > 0 ? "text-green-600" : "text-red-500"
                }`}
              >
                <FaRegCircleCheck size={15}/> {availableStock > 0 ? "In Stock" : "Out of Stock"}
              </span>
               </div>
              </div>
            </div>
    
            {/* Price and Stock */}
            <div className="flex items-center justify-between pt-5">
              <p className="text-3xl font-semibold text-gray-900">${price}.00</p>
              

              <button onClick={addToCart} className="flex w-[150px] items-center justify-center gap-2 bg-green-700 hover:bg-green-600 text-white font-semibold py-2 rounded-xl transition">
              <FaShoppingCart /> Add to Cart
            </button>
            </div>
           </div>
    
            {/* Add to Cart Button */}
            
    
            {/* Consultation Form */}
            <div className="bg-white p-5 rounded-xl shadow-sm mt-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Book a Consultation
              </h3>
              <form onSubmit={handleBookConsultation} className="space-y-3">
                <input
                  type="text"
                  ref={nameRef}
                  placeholder="Your Name"
                  required
                  className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  className="w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
                />
                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-2 rounded-lg font-medium transition"
                >
                  Book Now
                </button>
              </form>
            </div>
    
          </div>
        </div>
      );
};

export default PlantDetails;