import { useEffect, useState } from "react";

const useIntersectionVideo = (videoRef) => {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!videoRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;

        if (entry.isIntersecting) {
          videoRef.current.play();
          setPlaying(true);
        } else {
          videoRef.current.pause();
          setPlaying(false);
        }
      },
      {
        threshold: 0.7,
      }
    );

    observer.observe(videoRef.current);

    return () => {
      observer.disconnect();
    };
  }, [videoRef]);

  return {
    playing,
    setPlaying,
  };
};

export default useIntersectionVideo;