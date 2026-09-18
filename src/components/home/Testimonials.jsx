import React from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
// Import Swiper React components and modules
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';

const reviews = [
  {
    id: 1,
    role: "Founder & CEO, Dental Brand",
    text: `Vinita's genuine talent shines through in her top-notch Google Ads campaigns that have delivered impressive ROI for our business. She not only understood our requirements but also crafted effective strategies that consistently surpassed our expectations.

Her punctuality, responsiveness, and exceptional work ethic made our collaboration seamless. Her excellence is evident in every aspect – from the quality of her work to her communication and proactive approach.`,
  },
  {
    id: 2,
    role: "Head of Marketing",
    text: `Vinita is super knowledgeable on Google advertising. She pointed me to many metrics, bid strategies, and general ad best practices that were helpful.

She did a great job of evaluating our account, finding areas to improve on, and optimizing various segments. Highly recommended. :) :) Many Thanks!!`,
  },
  {
    id: 3,
    role: "Founder, Apparel Brand",
    text: `The team at GrowVia has gone above and beyond when it comes to delivering results across Google and Meta Ads. They not only helped us achieve exceptional performance but also enabled us to hit our revenue targets for the entire year. We’re extremely happy with the results and the impact they’ve made on our business. Highly recommended!`,
  }
];

// Reusable Single Review Card
const ReviewCard = ({ review }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const maxLength = 130;
  const isLong = review.text.length > maxLength;

  const displayText = !isLong || isExpanded
    ? review.text
    : review.text.slice(0, maxLength).trim() + '...';

  return (
    <div className="w-full h-full bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl backdrop-blur-sm hover:bg-white/10 hover:border-white/30 transition-all duration-300 cursor-grab active:cursor-grabbing group flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-6">
          <div className="flex gap-1 text-yellow-500 text-sm">
            {[...Array(5)].map((_, i) => <FaStar key={i} />)}
          </div>
          <FaQuoteLeft className="text-2xl text-white/20 group-hover:text-blue-500 transition-colors" />
        </div>

        <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-4 whitespace-pre-line group-hover:text-white transition-colors">
          "{displayText}"
        </p>

        {isLong && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            className="text-blue-400 hover:text-blue-300 font-semibold text-xs md:text-sm mb-4 transition-colors cursor-pointer underline decoration-blue-500/40 underline-offset-4 hover:decoration-blue-400"
          >
            {isExpanded ? 'Read Less' : 'Read More'}
          </button>
        )}
      </div>

      <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/10">
        <div className="w-10 h-10 rounded-full bg-blue-600/30 border border-blue-500/50 flex items-center justify-center font-bold text-white text-sm">
          GV
        </div>
        <div>
          <h4 className="text-white font-bold text-sm md:text-base">{review.role}</h4>
          <p className="text-[11px] text-blue-400 font-medium uppercase tracking-wider">Verified Client Review</p>
        </div>
      </div>
    </div>
  );
};

const Testimonials = () => {
  return (
    <section className="w-full py-10 md:py-24 bg-black text-white overflow-hidden relative">
      
      {/* HEADER SECTION */}
      <div className="container mx-auto px-6 md:px-12 mb-16 md:mb-24 flex flex-col items-start text-left max-w-7xl relative z-10">
        <span className="text-blue-500 font-bold tracking-[0.2em] uppercase text-sm mb-4">
          Testimonials
        </span>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight text-white">
          Client Stories.
        </h2>
        <p className="text-gray-400 max-w-2xl text-lg md:text-xl leading-relaxed">
          Don't just take our word for it. Here is what industry leaders have to say about our craft, strategy, and commitment to driving scale.
        </p>
      </div>

      {/* SWIPER CONTAINER - ROW 1 (Moves Left) */}
      <div className="relative w-full mb-8">
         {/* Fade Gradients for smooth edge blending */}
         <div className="absolute top-0 left-0 w-16 md:w-48 h-full bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
         <div className="absolute top-0 right-0 w-16 md:w-48 h-full bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

        <Swiper
          modules={[Autoplay, FreeMode]}
          spaceBetween={24}
          slidesPerView="auto" 
          loop={true}
          freeMode={{
            enabled: true,
            momentum: true, 
          }}
          autoplay={{
            delay: 0,
            disableOnInteraction: false, 
            pauseOnMouseEnter: true, 
          }}
          speed={5000} 
          grabCursor={true}
          breakpoints={{
            320: {
              slidesPerView: 1.2, 
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 2.5, 
            },
            1024: {
              slidesPerView: 3.5, 
            },
            1536: {
              slidesPerView: 4.5, 
            }
          }}
          className="w-full swiper-linear-easing px-6 md:px-0"
        >
          {reviews.map((review, i) => (
            <SwiperSlide key={i} className="h-auto"> 
              <ReviewCard review={review} />
            </SwiperSlide>
          ))}
          {/* Duplicate for smoother looping visually */}
          {reviews.map((review, i) => (
            <SwiperSlide key={`dup-${i}`} className="h-auto"> 
              <ReviewCard review={review} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>


      {/* SWIPER CONTAINER - ROW 2 (Moves Right / Reverse) */}
      <div className="relative w-full">
         <div className="absolute top-0 left-0 w-16 md:w-48 h-full bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
         <div className="absolute top-0 right-0 w-16 md:w-48 h-full bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

        <Swiper
          modules={[Autoplay, FreeMode]}
          spaceBetween={24}
          slidesPerView="auto"
          loop={true}
          freeMode={{
            enabled: true,
            momentum: true,
          }}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
            reverseDirection: true, 
          }}
          speed={5000}
          grabCursor={true}
          breakpoints={{
            320: {
              slidesPerView: 1.2,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 2.5,
            },
            1024: {
              slidesPerView: 3.5,
            },
            1536: {
              slidesPerView: 4.5,
            }
          }}
          className="w-full swiper-linear-easing px-6 md:px-0"
        >
          {/* We reverse the array here just so the cards don't line up perfectly with row 1 vertically */}
          {[...reviews].reverse().map((review, i) => (
            <SwiperSlide key={i} className="h-auto"> 
              <ReviewCard review={review} />
            </SwiperSlide>
          ))}
          {[...reviews].reverse().map((review, i) => (
            <SwiperSlide key={`dup2-${i}`} className="h-auto"> 
              <ReviewCard review={review} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* CSS to make the autoplay smooth and not "snap" to next slides */}
      <style>{`
        .swiper-linear-easing .swiper-wrapper {
          transition-timing-function: linear !important;
        }
      `}</style>

    </section>
  );
};

export default Testimonials;