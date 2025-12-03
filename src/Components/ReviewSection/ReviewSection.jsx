import React from 'react';
import { FaStar, FaUserCircle } from 'react-icons/fa';
import { FaRegCircleCheck } from 'react-icons/fa6';
// Static Review Data
const staticReviews = [
    {
        id: 1,
        userName: 'Aisha K.',
        rating: 5,
        comment: "Absolutely gorgeous! The plant arrived in perfect condition, well-packaged, and is thriving. I highly recommend this shop.",
        date: 'October 15, 2025',
    },
    {
        id: 2,
        userName: 'Ben M.',
        rating: 4,
        comment: "Healthy plant, exactly as described. Shipping was a little slow, but the quality of the plant makes up for it. Would buy again.",
        date: 'November 01, 2025',
    },
    {
        id: 3,
        userName: 'Chloe P.',
        rating: 5,
        comment: "This plant is stunning! It looks even better in person. The care guide was very helpful. Five stars all around!",
        date: 'November 28, 2025',
    },
];


const ReviewSection = () => (
    <div className="mt-12 bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-3xl font-bold text-gray-900 mb-4 border-b pb-2">
            Customer Reviews ({staticReviews.length})
        </h3>
        <div className="space-y-8">
            {staticReviews.map(review => (
                <div key={review.id} className="border-b pb-2 last:border-b-0">
                    <div className="flex items-center space-x-3 mb-2">
                        <FaUserCircle className="text-gray-400 text-3xl" />
                        <div>
                            <p className="font-semibold text-gray-800">{review.userName}</p>
                            <div className="flex items-center text-sm text-gray-500">
                                <div className="flex text-yellow-500 mr-2">
                                    {[...Array(5)].map((_, index) => (
                                        <FaStar
                                            key={index}
                                            className={index < review.rating ? "text-yellow-400" : "text-gray-300"}
                                            size={14}
                                        />
                                    ))}
                                </div>
                                <span>{review.date}</span>
                            </div>
                        </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed italic">"{review.comment}"</p>
                </div>
            ))}
        </div>
    </div>
);

export default ReviewSection;