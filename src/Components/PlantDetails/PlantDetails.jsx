import React, { use, useEffect, useRef, useState } from 'react';
import { FaShoppingCart, FaStar, FaUserCircle } from 'react-icons/fa'; // Added FaUserCircle for avatars
import { FaRegCircleCheck } from 'react-icons/fa6';
import { useLoaderData, useParams } from 'react-router';
import { AuthContext } from '../../Provider/AuthProvider/AuthProvider';
import { Bounce, toast, ToastContainer } from 'react-toastify';
import ReviewSection from '../ReviewSection/ReviewSection';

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


    const addToCart = () =>{
        toast.success(`Added to Cart: ${plantName}`);
    }
    const handleBookConsultation = (e) =>{
        e.preventDefault();
        const name = nameRef.current.value;
        // The BookConsultation function call remains for context/demonstration
        BookConsultation(name); 
        toast.info(`Consultation booked for: ${name}`); 
        e.target.reset();
    }


    return (
        <div className="max-w-5xl mx-auto my-20"> {/* Changed main container for full-width reviews */}
            <div className="bg-gray-50 p-6 rounded-2xl grid md:grid-cols-2 gap-8 shadow-sm">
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
                        <p className="text-gray-600 mt-2 leading-relaxed">{description ? description.slice(0,150) + '...' : description}</p> {/* Added ellipsis */}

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
                                ({rating})
                            </span>
                            </div>

                           <div className="">
                           <span
                            className={`text-sm font-medium flex items-center justify-center gap-2 ${
                              availableStock > 0 ? "text-green-600" : "text-red-500"
                            }`}
                          >
                            <FaRegCircleCheck size={15}/> {availableStock > 0 ?  <span>In Stock ({availableStock})</span> : "Out of Stock"} {/* Added parenthesis around availableStock */}
                          </span>
                           </div>
                        </div>
                    </div>

                    {/* Price and Stock */}
                    <div className="flex items-center justify-between pt-8">
                        <p className="text-3xl font-semibold text-gray-900">${price}.00</p>

                        <button onClick={addToCart} disabled={availableStock <= 0} className={`flex w-[150px] cursor-pointer items-center justify-center gap-2 text-white font-semibold py-2 rounded-xl transition ${availableStock > 0 ? 'bg-green-700 hover:bg-green-600' : 'bg-gray-400 cursor-not-allowed'}`}>
                        <FaShoppingCart /> {availableStock > 0 ? 'Add to Cart' : 'Out of Stock'}
                      </button>
                    </div>
                   </div>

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
                                className="w-full cursor-pointer bg-amber-600 hover:bg-amber-700 text-white py-2 rounded-lg font-medium transition"
                            >
                                Book Now
                            </button>
                        </form>
                    </div>

                </div>
            </div>
            
            <ReviewSection /> 
            
        </div>
      );
};

export default PlantDetails;