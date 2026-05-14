import { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";

import { FreeMode, Mousewheel } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";

import VideoCard from "./VideoCard";
import InnerModal from "./InnerModal";

const OuterCarousel = ({ videos }) => {
  const [open, setOpen] = useState(false);

  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <>
      <div className="px-5 py-10">
        <Swiper
          modules={[FreeMode, Mousewheel]}
          freeMode={{
            enabled: true,
            momentum: true,
            momentumRatio: 0.7,
            momentumVelocityRatio: 0.7,
          }}
          mousewheel={{
            forceToAxis: true,
            sensitivity: 0.8,
          }}
          grabCursor={true}
          watchSlidesProgress={true}
          speed={800}
          resistanceRatio={0.85}
          centeredSlides={false}
          slidesPerView={3}
          spaceBetween={15}
          breakpoints={{
            320: {
              slidesPerView: 1.1,
              spaceBetween: 16,
            },

            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },

            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
          className="select-none"
        >
          {videos.map((video, index) => (
            <SwiperSlide key={video._id}>
              <VideoCard
                video={video}
                onClick={() => {
                  setSelectedIndex(index);

                  setOpen(true);
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {open && (
        <InnerModal
          videos={videos}
          selectedIndex={selectedIndex}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
};

export default OuterCarousel;
