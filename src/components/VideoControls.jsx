import {
  FaPlay,
  FaPause,
  FaVolumeMute,
  FaVolumeUp,
  FaHeart,
  FaShare,
} from "react-icons/fa";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

const VideoControls = ({
  playing,
  muted,
  togglePlay,
  toggleMute,
  likes,
  onLike,
  onShare,
  liked,
}) => {
  return (
    <div className="absolute bottom-5 left-0 right-0 px-5">
      <div className="flex items-center justify-between">
        {/* LEFT */}
        <div className="flex gap-4 text-2xl">
          <button
            onClick={togglePlay}
            className="text-white active:scale-90 transition"
          >
            {playing ? (
              <FaPause />
            ) : (
              <FaPlay />
            )}
          </button>

          <button
            onClick={toggleMute}
            className="text-white active:scale-90 transition"
          >
            {muted ? (
              <FaVolumeMute />
            ) : (
              <FaVolumeUp />
            )}
          </button>
        </div>

        {/* RIGHT */}
        <div className="flex gap-6 text-2xl items-center">
          {/* LIKE */}
          <motion.button
            whileTap={{ scale: 0.7 }}
            onClick={onLike}
            className="relative flex items-center gap-2"
          >
            <motion.div
              animate={
                liked
                  ? {
                      scale: [1, 1.4, 1],
                    }
                  : {}
              }
              transition={{
                duration: 0.4,
              }}
            >
              <FaHeart
                className={`transition-all duration-300 ${
                  liked
                    ? "text-red-500 drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]"
                    : "text-white"
                }`}
              />
            </motion.div>

            <span className="text-white text-lg">
              {likes}
            </span>

            {/* FLOATING HEART */}
            <AnimatePresence>
              {liked && (
                <motion.div
                  initial={{
                    opacity: 1,
                    y: 0,
                    scale: 0.8,
                  }}
                  animate={{
                    opacity: 0,
                    y: -40,
                    scale: 1.8,
                  }}
                  exit={{
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.8,
                  }}
                  className="absolute left-0 right-0 mx-auto text-red-500"
                >
                  ❤️
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* SHARE */}
          <motion.button
            whileTap={{ scale: 0.8 }}
            onClick={onShare}
            className="text-white"
          >
            <FaShare />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default VideoControls;