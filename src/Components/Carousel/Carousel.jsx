import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Sample images (replace with your plant images)
import carousel_1 from "../../assets/Images/carousel_1.webp";
import carousel_2 from "../../assets/Images/carousel_2.webp";
import carousel_3 from "../../assets/Images/carousel_3.webp";
import { GiTakeMyMoney } from 'react-icons/gi';
import { CiDeliveryTruck } from 'react-icons/ci';
import { PiHandshakeFill } from 'react-icons/pi';

const Carousel = () => {
  return (
    <div className="relative bg-[#e7ece7] py-20 overflow-hidden 2xl:px-20">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        effect={'fade'}
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000, // 3 seconds per slide
          disableOnInteraction: false,
        }}
        modules={[EffectFade, Navigation, Pagination, Autoplay]}
        className="mySwiper"
        fadeEffect={{ crossFade: true }} // smooth fade transition
      >
        {/* ---------- SLIDE 1 ---------- */}
        <SwiperSlide>
          <div className="flex flex-col-reverse md:flex-row justify-between items-center px-6 md:px-20 py-10">
            {/* Left Content */}
            <div className="max-w-xl text-left mt-8 md:mt-0">
              <span className="bg-[#d9e3d9] px-4 py-1 rounded-full text-sm font-semibold text-[#2e4a33] tracking-wider">
                BEST QUALITY PLANTS
              </span>

              <h1 className="text-4xl md:text-5xl font-bold text-[#2e4a33] mt-4 leading-tight">
                DISCOVER AMAZING <br /> VARIETY OF PLANTS
              </h1>

              <p className="text-[#3b5533] mt-5 mb-6">
                From vibrant flowering plants to lush tropical greens, we offer
                an incredible variety to turn your space into a living paradise.
              </p>

              {/* Feature Icons */}
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="bg-white flex shadow-md px-5 py-3 rounded-md text-center items-center justify-center">
                <GiTakeMyMoney size={30} /> 
                  <p className="text-[#2e4a33] font-semibold mx-1">Special Price</p>
                </div>
                <div className="bg-white flex shadow-md px-5 py-3 rounded-md text-center items-center justify-center">
                <CiDeliveryTruck size={30} color='orange' className=''/>
                  <p className="text-[#2e4a33] font-semibold mx-1">Free Delivery</p>
                </div>
                <div className="bg-white flex shadow-md px-5 py-3 rounded-md text-center items-center justify-center">
                <PiHandshakeFill size={30} color='#016B61' className=''/>
                  <p className="text-[#2e4a33] font-semibold mx-1">Guarantee</p>
                </div>
              </div>

              <button className="bg-[#2e4a33] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#243c29] transition-all">
                SHOP NOW
              </button>
            </div>

            {/* Right Image */}
            <div className="relative">
              <img
                src={carousel_1}
                alt="Plant"
                className="w-[300px] md:w-[400px] lg:w-[550px] drop-shadow-xl select-none"
                draggable="false"
              />

              <div className="absolute bottom-8 left-6 bg-white/80 backdrop-blur-md p-3 rounded-md shadow-md">
                <p className="font-semibold text-[#2e4a33]">
                  Algonema Plant with <br /> Teracotta Pot With fresh Plant.
                </p>
                <p className="text-yellow-500 mt-1">★★★★★</p>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* ---------- SLIDE 2 ---------- */}
        <SwiperSlide>
          <div className="flex flex-col-reverse md:flex-row justify-between items-center px-6 md:px-20 py-20">
            <div className="max-w-xl text-left mt-8 md:mt-0">
              <span className="bg-[#d9e3d9] px-4 py-1 rounded-full text-sm font-semibold text-[#2e4a33] tracking-wider">
                BEST QUALITY PLANTS
              </span>

              <h1 className="text-4xl md:text-5xl font-bold text-[#2e4a33] mt-4 leading-tight">
               REFRESH MOOD WITH   <br /> INDOOR PLANTS
              </h1>

              <p className="text-[#3b5533] mt-5 mb-6">
              incredible variety to turn your space into a living paradise.
                From vibrant flowering plants to lush tropical greens, we offer
                an incredible variety to turn your space into a living paradise.
                
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <div className="bg-white flex shadow-md px-5 py-3 rounded-md text-center items-center justify-center">
                <GiTakeMyMoney size={30} /> 
                  <p className="text-[#2e4a33] font-semibold mx-1">Special Price</p>
                </div>
                <div className="bg-white flex shadow-md px-5 py-3 rounded-md text-center items-center justify-center">
                <CiDeliveryTruck size={30} color='orange' className=''/>
                  <p className="text-[#2e4a33] font-semibold mx-1">Free Delivery</p>
                </div>
                <div className="bg-white flex shadow-md px-5 py-3 rounded-md text-center items-center justify-center">
                <PiHandshakeFill size={30} color='#016B61' className=''/>
                  <p className="text-[#2e4a33] font-semibold mx-1">Guarantee</p>
                </div>
              </div>

              <button className="bg-[#2e4a33] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#243c29] transition-all">
                SHOP NOW
              </button>
            </div>

            <div className="relative">
              <img
                src={carousel_2}
                alt="Plant"
                className="w-[300px] md:w-[400px] lg:w-[550px] drop-shadow-xl select-none"
                draggable="false"
              />

              <div className="absolute bottom-8 left-6 bg-white/80 backdrop-blur-md p-3 rounded-md shadow-md">
                <p className="font-semibold text-[#2e4a33]">
                  Algonema Plant with <br /> Teracotta Pot
                </p>
                <p className="text-yellow-500 mt-1">★★★★★</p>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* ---------- SLIDE 3 ---------- */}
        <SwiperSlide>
          <div className="flex flex-col-reverse md:flex-row justify-between items-center px-6 md:px-20 py-10">
            <div className="max-w-xl text-left mt-8 md:mt-0">
              <span className="bg-[#d9e3d9] px-4 py-1 rounded-full text-sm font-semibold text-[#2e4a33] tracking-wider">
                BEST QUALITY PLANTS
              </span>

              <h1 className="text-4xl md:text-5xl font-bold text-[#2e4a33] mt-4 leading-tight">
               CREATE YOUR OWN  <br />URBAN JUNGLE
              </h1>

              <p className="text-[#3b5533] mt-5 mb-6">
                From vibrant flowering plants to lush tropical greens, we offer
                an incredible variety to turn your space into a living paradise.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <div className="bg-white flex shadow-md px-5 py-3 rounded-md text-center items-center justify-center">
                <GiTakeMyMoney size={30} /> 
                  <p className="text-[#2e4a33] font-semibold mx-1">Special Price</p>
                </div>
                <div className="bg-white flex shadow-md px-5 py-3 rounded-md text-center items-center justify-center">
                <CiDeliveryTruck size={30} color='orange' className=''/>
                  <p className="text-[#2e4a33] font-semibold mx-1">Free Delivery</p>
                </div>
                <div className="bg-white flex shadow-md px-5 py-3 rounded-md text-center items-center justify-center">
                <PiHandshakeFill size={30} color='#016B61' className=''/>
                  <p className="text-[#2e4a33] font-semibold mx-1">Guarantee</p>
                </div>
              </div>

              <button className="bg-[#2e4a33] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#243c29] transition-all">
                SHOP NOW
              </button>
            </div>

            <div className="relative">
              <img
                src={carousel_3}
                alt="Plant"
                className="w-[300px] md:w-[400px] lg:w-[550px]  drop-shadow-xl select-none"
                draggable="false"
              />

              <div className="absolute bottom-8 left-6 bg-white/80 backdrop-blur-md p-3 rounded-md shadow-md">
                <p className="font-semibold text-[#2e4a33]">
                Algonema Plant with  Algonema Plant with <br /> Teracotta Pot
                </p>
                <p className="text-yellow-500 mt-1">★★★★★</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Carousel;
