import { useRef, useState } from "react";

import { motion } from "framer-motion";
import useCardVideoObserver from "../hooks/cardVideoObserver";

const VideoCard = ({ video, onClick }) => {
  const videoRef = useRef(null);
  const isVisible = useCardVideoObserver(videoRef);

  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        y: -8,
      }}
      transition={{
        duration: 0.3,
      }}
      onClick={onClick}
      className="group relative w-full max-w-[430px] mx-auto rounded-3xl overflow-hidden h-[500px] bg-zinc-900 cursor-grab active:cursor-grabbing"
    >
      {/* VIDEO */}
      <video
        ref={videoRef}
        className={`w-full h-full object-cover transition-all duration-700 ${
          loaded ? "scale-100 blur-0" : "scale-110 blur-xl"
        }`}
        src={isVisible ? video.videoUrl : ""}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        onLoadedData={() => setLoaded(true)}
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent backdrop-blur-[1px]" />

      {/* CONTENT */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <h2 className="font-bold text-xl text-white">{video.title}</h2>

        <p className="text-gray-300 text-sm mt-1 line-clamp-2">
          {video.description}
        </p>

        <div className="flex gap-3 mt-3 text-sm text-gray-400">
          <span>❤️ {video.likes}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default VideoCard;
