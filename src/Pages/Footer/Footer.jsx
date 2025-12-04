import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp, FaFacebook, FaTwitter } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdAccessTime, MdEmail, MdLocationOn } from "react-icons/md";
import footerbg from '../../assets/Images/footerbg.webp';

const Footer = () => {
  return (
    <footer className="bg-[#2d4a36] text-gray-200 py-12 px-6 md:px-20 relative">
     <div style={{ backgroundImage: `url(${footerbg})` }} className="absolute bottom-0 left-0 w-full h-full bg-repeat-x opacity-20 bg-cover bg-center"></div>


      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 relative z-10 items-center">
        {/* Brand and Description */}
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="text-green-400">🌱</span> GreenNest
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-300">
            Transform your outdoor space with our expert garden services! From design to
            maintenance, we create beautiful, thriving gardens tailored to your vision.
            Let us bring your dream garden to life—professional, reliable, and passionate
            about nature.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-6 text-xl">
            <a href="#" className="hover:text-green-400"><FaFacebookF /></a>
            <a href="#" className="hover:text-green-400"><FaXTwitter /></a>
            <a href="#" className="hover:text-green-400"><FaInstagram /></a>
            <a href="#" className="hover:text-green-400"><FaYoutube /></a>
            <a href="#" className="hover:text-green-400"><FaWhatsapp /></a>
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-green-400">Home</a></li>
            <li><a href="#" className="hover:text-green-400">Our Services</a></li>
            <li><a href="#" className="hover:text-green-400">Projects</a></li>
            <li><a href="#" className="hover:text-green-400">About Us</a></li>
            <li><a href="#" className="hover:text-green-400">Blog</a></li>
            <li><a href="#" className="hover:text-green-400">Contact</a></li>
          </ul>
        </div>

        {/* Our Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Our Services</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-green-400">Garden Design</a></li>
            <li><a href="#" className="hover:text-green-400">Garden Maintenance</a></li>
            <li><a href="#" className="hover:text-green-400">Planting Services</a></li>
            <li><a href="#" className="hover:text-green-400">Tree Care</a></li>
            <li><a href="#" className="hover:text-green-400">Irrigation Services</a></li>
            <li><a href="#" className="hover:text-green-400">Specialty Services</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">We're Open</h3>
          <p className="flex items-center gap-2 text-sm mb-3">
            <MdAccessTime className="text-green-400 text-lg" /> Monday - Friday 08.00 - 18.00
          </p>
          <h4 className="text-lg font-semibold mb-2">Office Location</h4>
          <p className="flex items-center gap-2 text-sm mb-3">
            <MdLocationOn className="text-green-400 text-lg" /> 100 S Main St, Sylhet, NY
          </p>
          <h4 className="text-lg font-semibold mb-2">Send a Message</h4>
          <p className="flex items-center gap-2 text-sm mb-3">
            <MdEmail className="text-green-400 text-lg" /> contact@GreenNest.com
          </p>
           {/* Social Icons */}
                 
           <div>
                    
                    <div className="flex space-x-4">
                      <FaFacebook className="w-7 h-7 text-blue-600 hover:text-blue-600 transition duration-200 cursor-pointer" />
                      <FaTwitter className="w-7 h-7 text-blue-300 hover:text-blue-400 transition duration-200 cursor-pointer" />
                      <FaInstagram className="w-7 h-7 text-pink-600 hover:text-pink-500 transition duration-200 cursor-pointer" />
                    </div>
                  </div>
        </div>
      </div>
      
                 

      {/* Bottom line */}
      <div className="border-t border-gray-600 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} GreenNest. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
