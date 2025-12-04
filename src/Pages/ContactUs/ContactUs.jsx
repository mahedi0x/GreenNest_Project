import React from 'react';
import { FaEnvelope, FaPhone, FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';

const ContactPage = () => {
  const backgroundImageUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-wGA0V1J54_kUA0yY0hx-ZuLYhFFXim74dnx9fBzg1c9sJQ36P_M-PVxw9cQ4nhtif_jhwCCsWBEanxqgEz4MLuuSemcUlHFN2iwOqyReSX9rEw3Mp4Wft8CZ5g3WzTrQnCjGyEgN54OxQQzD7rH-ge4OtWW0CA7GoiATIxnT8aYHWsJYmCiiaeqGSFpxDK8TiRsjkaCml_mB1lGRSFd9rreNujpgLca5xeTwu2u_vf8LHh4wUQk1Be7LYSe9q1rjoZk_m8JU_Gg';

  return (
    <div className="bg-gray-50 px-2 font-sans">

      {/* Hero Section */}
      <div className="relative h-[400px] md:h-[400px] lg:h-[400px] w-full overflow-hidden container mx-auto mt-10 rounded-2xl ">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImageUrl})` }}
        >
          <div className=" inset-10 bg-opacity-50"></div>
        </div>
        <div className="relative z-10 flex flex-col justify-center items-center text-center h-full">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 tracking-tight animate-fadeIn">
            Get in Touch
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 max-w-2xl animate-fadeIn delay-200">
            Have a question about your order, a specific plant, or just want to say hello? Drop us a line! We're here to help you cultivate your green space.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto py-16 px-2 sm:px-6 lg:px-2">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-10 rounded-2xl shadow-xl hover:shadow-2xl transition duration-300">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full border border-gray-300 p-4 rounded-xl focus:ring-green-500 focus:border-green-500 outline-none placeholder-gray-400 transition duration-200" 
                />
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full border border-gray-300 p-4 rounded-xl focus:ring-green-500 focus:border-green-500 outline-none placeholder-gray-400 transition duration-200" 
                />
              </div>
              <select 
                className="w-full border border-gray-300 p-4 rounded-xl focus:ring-green-500 focus:border-green-500 outline-none cursor-pointer transition duration-200"
                defaultValue=""
              >
                <option value="" disabled>Select a Subject</option>
                <option>Order Inquiry</option>
                <option>Plant Care Question</option>
                <option>General Feedback</option>
                <option>Other</option>
              </select>
              <textarea 
                rows="6" 
                placeholder="Your Message" 
                className="w-full border border-gray-300 p-4 rounded-xl focus:ring-green-500 focus:border-green-500 outline-none placeholder-gray-400 resize-none transition duration-200"
              />
              <button 
                type="submit" 
                className="w-full cursor-pointer bg-lime-600 hover:bg-lime-700 text-white font-bold py-4 rounded-xl shadow-md transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Details & Map */}
          <div className="space-y-10 px-4">

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Other Ways to Reach Us</h2>

              {/* Cards */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <FaLocationDot className="text-green-600 w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Our Store</h3>
                    <p className="text-gray-700">123 GreenLeaf Lane, Sylhet, CA 90210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaEnvelope className="text-green-600 w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Email Us</h3>
                    <p className="text-gray-700">hello@plantify.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaPhone className="text-green-600 w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Call Us</h3>
                    <p className="text-gray-700">(555) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
              <iframe
                title="Plantify Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.123456789!2d-122.419415!3d37.774929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808e1234567%3A0x123456789abcdef!2s123%20GreenLeaf%20Lane%2C%20Bloomville%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="300"
                className="border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Social Icons */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Follow Us</h3>
              <div className="flex space-x-4">
                <FaFacebook className="w-7 h-7 text-blue-600 hover:text-blue-600 transition duration-200 cursor-pointer" />
                <FaTwitter className="w-7 h-7 text-blue-300 hover:text-blue-400 transition duration-200 cursor-pointer" />
                <FaInstagram className="w-7 h-7 text-pink-600 hover:text-pink-500 transition duration-200 cursor-pointer" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
