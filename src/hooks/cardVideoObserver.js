import { useEffect, useState } from "react";

const useCardVideoObserver = (videoRef) => {
  const [isVisible, setIsVisible] =
    useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          video.play().catch(() => {});
        } else {
          setIsVisible(false);

          video.pause();
        }
      },
      {
        threshold: 0.4,
      }
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, [videoRef]);

  return isVisible;
};

export default useCardVideoObserver;