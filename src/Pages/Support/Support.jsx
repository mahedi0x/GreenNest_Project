import React, { useState } from 'react';
import { FaChevronDown, FaRegQuestionCircle, FaEnvelope, FaPhone, FaSearch } from 'react-icons/fa';
import { FaLeaf, FaTruck, FaComments } from 'react-icons/fa6'; 

// IMPORTANT: This line is crucial for displaying your image.
// Make sure the path '../../assets/Images/supportHero.jpg' is correct in your project.
import supportHero from "../../assets/Images/supportHero.jpg" 

// --- Quick Links Data ---
const quickLinks = [
    { 
        icon: FaRegQuestionCircle, 
        title: "FAQs", 
        description: "Find answers to common questions.", 
        color: 'text-gray-800' 
    },
    { 
        icon: FaLeaf, 
        title: "Plant Care Guides", 
        description: "Tips to keep your plants thriving.", 
        color: 'text-green-600' 
    },
    { 
        icon: FaTruck, 
        title: "Shipping & Returns", 
        description: "Learn about our shipping and return policies.", 
        color: 'text-amber-600' 
    },
    { 
        icon: FaEnvelope, 
        title: "Contact Us", 
        description: "Reach our support team directly.", 
        color: 'text-red-500' 
    },
];

// --- FAQ Items Data ---
const faqItems = [
    { 
        id: 1, 
        question: "How do I track my order?", 
        answer: "Once your order has shipped, you'll receive a tracking number via email. Please allow up to 24 hours for tracking information to be updated by the carrier." 
    },
    { 
        id: 2, 
        question: "What is your return policy?", 
        answer: "We offer a 30-day return policy for non-plant products. For plants, if they arrive damaged or unhealthy, please contact us within 48 hours of delivery with photos, and we will arrange a replacement or refund." 
    },
    { 
        id: 3, 
        question: "My plant's leaves are yellowing, what should I do?", 
        answer: "Yellow leaves may indicate overwatering, lack of light, or nutrient deficiency. Check the soil moisture first—if wet, reduce watering frequency. Consult our Plant Care Guides for specific needs." 
    },
];

// --- Contact Methods Data ---
const contactMethods = [
    { 
        icon: FaComments, 
        title: "Live Chat", 
        schedule: "Mon-Fri, 9am - 5pm EST", 
        buttonText: "Start Chat", 
        buttonClass: "bg-green-700 hover:bg-green-600" 
    },
    { 
        icon: FaEnvelope, 
        title: "Email Support", 
        schedule: "We'll reply within 24 hours", 
        buttonText: "Send Email", 
        buttonClass: "bg-red-500 hover:bg-red-600" 
    },
    { 
        icon: FaPhone, 
        title: "Phone Support", 
        schedule: "Mon-Fri, 9am - 5pm EST", 
        buttonText: "Call Us", 
        buttonClass: "bg-green-700 hover:bg-green-600" 
    },
];

// --- FAQ Accordion Component ---
const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-200">
            <button
                className="flex justify-between cursor-pointer items-center w-full py-4 px-6 text-left text-gray-800 font-medium hover:text-green-600 transition duration-200"
                onClick={() => setIsOpen(!isOpen)}
            >
                {question}
                <FaChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-green-600' : ''}`} />
            </button>
            <div className={`overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-96 opacity-100 pb-4' : 'max-h-0 opacity-0'}`}
                 style={{ maxHeight: isOpen ? '999px' : '0' }} // Ensures smooth transition
            >
                <p className="px-6 text-gray-700">{answer}</p>
            </div>
        </div>
    );
};

// --- Main Help Center Component ---
const HelpCenter = () => {
    return (
        // Matches the light background color from the image
        <div className="bg-[#f2f5e3] min-h-screen font-sans"> 
            <div className=" mx-auto px-2 sm:px-4 lg:px-2 pt-12 container">

                {/* --- 1. Hero Section (FIXED BACKGROUND IMAGE) --- */}
                <div className="relative rounded-2xl shadow-2xl mb-12 transform hover:scale-[1.005] transition duration-500 h-96 sm:h-[28rem] md:h-[32rem]">
                    
                    {/* Background Image Div */}
                    <div 
                        className="absolute inset-0 bg-cover bg-center rounded-2xl transition-all duration-700"
                        style={{ backgroundImage: `url(${supportHero})`, backgroundPosition: 'center 40%' }}
                    >
                        {/* Dark Overlay */}
                        <div className=" inset-0 bg-gray-900 bg-opacity-90 rounded-2xl"></div>
                    </div>
                    
                    {/* Content Div (FIXED: Text is now white, no conflicting background color) */}
                    <div className="relative z-10 py-24 text-center text-white flex flex-col justify-center items-center h-full">
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3 tracking-tight">
                            How can we help?
                        </h1>
                        <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                            Find answers to your questions and contact our dedicated support team.
                        </p>
                        <div className="max-w-xl mx-auto px-4 w-full">
                            <form className="flex bg-white rounded-xl shadow-xl p-1 w-full">
                                <FaSearch className="w-5 h-5 text-gray-400 my-auto ml-4" />
                                <input
                                    type="text"
                                    placeholder="Search for answers..."
                                    className="w-full px-4 py-3 text-gray-800 rounded-l-lg focus:outline-none focus:ring-0"
                                />
                                <button
                                    type="submit"
                                    className="flex-shrink-0 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-xl transition duration-300 shadow-md"
                                >
                                    Search
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* --- 2. Quick Links Section --- */}
                <h2 className="text-xl font-bold text-gray-800 mb-6 mt-10 tracking-wide">
                    Find Help Quickly
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {quickLinks.map((link, index) => (
                        <div 
                            key={index} 
                            className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-transparent hover:border-green-700 transition duration-300 cursor-pointer transform hover:-translate-y-1"
                        >
                            <link.icon className={`w-12 h-12 mb-3 ${link.color}`} />
                            <h3 className="text-lg font-bold text-gray-900 mb-1">
                                {link.title}
                            </h3>
                            <p className="text-sm text-gray-600">
                                {link.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* --- 3. FAQ Accordion Section --- */}
                <h2 className="text-2xl font-bold text-gray-800 mb-6 tracking-tight">
                    Frequently Asked Questions
                </h2>
                <div className="bg-white rounded-xl shadow-2xl p-0 mb-16">
                    {faqItems.map(item => (
                        <FAQItem key={item.id} question={item.question} answer={item.answer} />
                    ))}
                </div>

                {/* --- 4. Contact Support Section --- */}
                <h2 className="text-2xl font-bold text-gray-800 mb-6 tracking-tight">
                    Still need help? Get in touch.
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-16">
                    {contactMethods.map((method, index) => (
                        <div 
                            key={index} 
                            className="bg-white p-6 rounded-xl shadow-lg text-center border border-gray-100 transition duration-300 hover:shadow-xl hover:border-green-700 transform hover:scale-[1.01]"
                        >
                            <method.icon className="w-8 h-8 mx-auto text-gray-500 mb-3" />
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                                {method.title}
                            </h3>
                            <p className="text-sm text-gray-600 mb-4 h-10 flex items-center justify-center">
                                {method.schedule}
                            </p>
                            <button className={`w-full text-white font-medium py-3 rounded-lg transition duration-300 shadow-md ${method.buttonClass}`}>
                                {method.buttonText}
                            </button>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default HelpCenter;