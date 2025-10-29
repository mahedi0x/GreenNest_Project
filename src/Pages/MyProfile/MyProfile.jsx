import React, { useContext } from 'react';
import { AuthContext } from '../../Provider/AuthProvider/AuthProvider';
import { useNavigate } from 'react-router';

const MyProfile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleUpdateProfile = () => {
    navigate('/updateProfile');
  };

  return (
    <div className="mx-3">
        <div className="relative w-full my-10 max-w-md mx-auto mt-20 bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Header background */}
      <div className="h-36 bg-[#e7ece7]"></div>

      {/* Profile Image */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2">
        <img
          src={user?.photoURL || 'https://i.ibb.co/YZVw5s9/default-avatar.png'}
          alt={user?.displayName || 'User'}
          className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
        />
      </div>

      {/* User Info */}
      <div className="pt-28 pb-8 text-center px-6">
        <h2 className="text-2xl font-bold text-gray-800">{user?.displayName || 'Anonymous User'}</h2>
        <p className="text-gray-500 mt-1">{user?.email || 'No email provided'}</p>

        <div className="my-6 border-t border-gray-200"></div>

        <button
          onClick={handleUpdateProfile}
          className="w-full py-3 bg-[#2e4a33] hover:bg-green-800 text-white font-semibold rounded-xl shadow-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          Update Profile
        </button>
      </div>
    </div>
    </div>
  );
};

export default MyProfile;
