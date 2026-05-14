import {
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";

import { motion, AnimatePresence } from "framer-motion";

import Loader from "./Loader";
import ProgressBar from "./ProgressBar";
import VideoControls from "./VideoControls";

import useVideoProgress from "../hooks/useVideoProgress";

import API from "../services/api";

const VideoPlayer = ({
  video,
  isActive,
  isCurrent,
}) => {
  const videoRef = useRef(null);

  const [loading, setLoading] = useState(true);

  const [muted, setMuted] = useState(true);

  const [playing, setPlaying] = useState(false);

  const [likes, setLikes] = useState(video.likes);
  const [liked, setLiked] = useState(false);

  const progress = useVideoProgress(
    videoRef,
    isCurrent
  );

  // PLAY / PAUSE ONLY CURRENT VIDEO
  useEffect(() => {
    const vid = videoRef.current;

    if (!vid) return;

    if (isCurrent) {
      vid.play().catch(() => {});

      setPlaying(true);
    } else {
      vid.pause();

      vid.currentTime = 0;

      setPlaying(false);
    }
  }, [isCurrent]);

  // TOGGLE PLAY
  const togglePlay = useCallback(() => {
    const vid = videoRef.current;

    if (!vid) return;

    if (vid.paused) {
      vid.play();

      setPlaying(true);
    } else {
      vid.pause();

      setPlaying(false);
    }
  }, []);

  // TOGGLE MUTE
  const toggleMute = useCallback(() => {
    const vid = videoRef.current;

    if (!vid) return;

    const newMuted = !vid.muted;

    vid.muted = newMuted;

    setMuted(newMuted);
  }, []);

  // LIKE API
const handleLike = async () => {
  if (liked) return;

  try {
    setLiked(true);

    setLikes((prev) => prev + 1);

    await API.post("/like", {
      videoId: video._id,
    });

    setTimeout(() => {
      setLiked(false);
    }, 900);
  } catch (error) {
    console.log(error);
  }
};

  // SHARE API
const handleShare = async () => {
  try {
    const shareData = {
      title: video.title,
      text: video.description,
      url: window.location.href,
    };

    // MOBILE SHARE API
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      // FALLBACK COPY LINK
      await navigator.clipboard.writeText(
        window.location.href
      );

      alert("Link copied to clipboard");
    }

    // TRACK SHARE
    await API.post("/share", {
      videoId: video._id,
      platform: navigator.share
        ? "native-share"
        : "copy-link",
    });
  } catch (error) {
    console.log(error);
  }
};

  // ONLY KEEP NEARBY VIDEOS ACTIVE
  if (!isActive) {
    return (
      <img
        src={video.thumbnail}
        alt={video.title}
        loading="lazy"
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isCurrent ? 1 : 0.6 }}
      transition={{ duration: 0.4 }}
      className="relative w-full h-full overflow-hidden bg-black"
    >
      {/* LOADER */}
      {loading && <Loader />}

      {/* VIDEO */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        src={isActive ? video.videoUrl : ""}
        loop
        muted={muted}
        playsInline
        preload="metadata"
        onLoadedData={() => setLoading(false)}
        onWaiting={() => setLoading(true)}
        onPlaying={() => setLoading(false)}
        onClick={togglePlay}
      />

      {/* PROGRESS */}
      <div className="absolute top-0 left-0 right-0 z-30 p-2">
        <ProgressBar progress={progress} />
      </div>

      {/* CONTENT */}
      <AnimatePresence>
        {isCurrent && (
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: 30,
            }}
            className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
          >
            <h2 className="text-xl font-bold text-white">
              {video.title}
            </h2>

            <p className="text-sm text-gray-300 mt-2 mb-5">
              {video.description}
            </p>

            <VideoControls
              playing={playing}
              muted={muted}
              togglePlay={togglePlay}
              toggleMute={toggleMute}
              likes={likes}
              onLike={handleLike}
              onShare={handleShare}
              liked={liked}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default VideoPlayer;