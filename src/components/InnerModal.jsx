import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade, Mousewheel } from "swiper/modules";
import { IoClose, IoChevronBack, IoChevronForward } from "react-icons/io5";
import VideoPlayer from "./VideoPlayer";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade"; // Required for fade transition

const InnerModal = ({ videos, selectedIndex, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(selectedIndex);
  const [isBeginning, setIsBeginning] = useState(selectedIndex === 0);
  const [isEnd, setIsEnd] = useState(selectedIndex === videos.length - 1);

  return (
    <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-[110] text-white/50 hover:text-white transition-all hover:scale-110"
      >
        <IoClose size={40} />
      </button>

      {/* Navigation Arrows */}
      {!isBeginning && (
        <button className="prev-btn absolute left-8 z-[110] text-white/50 hover:text-white transition-all">
          <IoChevronBack size={50} />
        </button>
      )}
      {!isEnd && (
        <button className="next-btn absolute right-8 z-[110] text-white/50 hover:text-white transition-all">
          <IoChevronForward size={50} />
        </button>
      )}

      <div className="w-full h-full max-w-[450px] max-h-[90vh]">
        <Swiper
          initialSlide={selectedIndex}
          modules={[Navigation, EffectFade, Mousewheel]}
          effect="fade" // Enforce fade transition
          fadeEffect={{ crossFade: true }} // Smoother overlap
          speed={600} // Duration of the fade
          navigation={{
            prevEl: ".prev-btn",
            nextEl: ".next-btn",
          }}
          mousewheel={true}
          slidesPerView={3}
          centeredSlides={true}
          spaceBetween={20}
          centeredSlides={true}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.activeIndex);
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          className="h-full w-full rounded-3xl overflow-hidden"
        >
          {videos.map((video, index) => (
            <SwiperSlide key={video.id} className="bg-black">
              <VideoPlayer
                video={video}
                isCurrent={index === activeIndex}
                isActive={Math.abs(index - activeIndex) <= 2}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default InnerModal;
