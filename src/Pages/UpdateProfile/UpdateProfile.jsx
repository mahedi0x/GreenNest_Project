import React, { useContext, useState } from 'react';
import { AuthContext } from '../../Provider/AuthProvider/AuthProvider';
import { updateProfile } from 'firebase/auth';
import { useNavigate } from 'react-router';

const UpdateProfile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Controlled input states
  const [name, setName] = useState(user?.displayName || '');
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Handle update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await updateProfile(user, {
        displayName: name,
        photoURL: photoURL,
      });

      setMessage('✅ Profile updated successfully!');
      setTimeout(() => navigate('/myProfile'), 1000);
    } catch (error) {
      console.error(error);
      setMessage('❌ Failed to update profile. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 mx-3">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Update Your Profile
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-400 focus:outline-none"
              placeholder="Enter your name"
              required
            />
          </div>

          {/* Photo URL Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Photo URL
            </label>
            <input
              type="text"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-400 focus:outline-none"
              placeholder="Enter your photo URL"
              required
            />
          </div>

          {/* Live Preview */}
          {photoURL && (
            <div className="flex justify-center mt-4">
              <img
                src={photoURL}
                alt="Profile Preview"
                className="w-24 h-24 rounded-full border-2 border-green-400 object-cover"
              />
            </div>
          )}

          {/* Message */}
          {message && (
            <p
              className={`text-center mt-2 ${
                message.startsWith('✅')
                  ? 'text-green-600'
                  : 'text-red-500'
              }`}
            >
              {message}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 text-white font-semibold py-2 rounded-lg shadow-md hover:bg-green-800 transition duration-300 disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Update Profile'}
          </button>
        </form>

        {/* Back Button */}
        <button
          onClick={() => navigate('/myProfile')}
          className="w-full mt-4 text-green-700 font-medium hover:underline"
        >
          ← Back to My Profile
        </button>
      </div>
    </div>
  );
};

export default UpdateProfile;
