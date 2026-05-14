import { useEffect, useState } from "react";

const useVideoProgress = (
  videoRef,
  isCurrent
) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !isCurrent) {
      setProgress(0);
      return;
    }

    const updateProgress = () => {
      if (!video.duration) return;

      const percent =
        (video.currentTime / video.duration) * 100;

      setProgress(percent);
    };

    video.addEventListener(
      "timeupdate",
      updateProgress
    );

    return () => {
      video.removeEventListener(
        "timeupdate",
        updateProgress
      );
    };
  }, [videoRef, isCurrent]);

  return progress;
};

export default useVideoProgress;