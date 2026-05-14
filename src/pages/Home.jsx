import { useEffect, useState } from "react";
import API from "../services/api";
import OuterCarousel from "../components/OuterCarousel";

const Home = () => {
  const [videos, setVideos] = useState([]);

useEffect(() => {
  let isMounted = true;

  const fetchVideos = async () => {
    try {
      const { data } = await API.get("/videos");
      if (isMounted) {
        setVideos(data);
      }
    } catch (error) {
      console.error("Failed to fetch videos:", error);
    }
  };

  fetchVideos();

  return () => {
    isMounted = false; // Prevents setting state if user leaves page quickly
  };
}, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex justify-center flex-col items-center p-5">
        <h1 className="text-4xl font-bold">
          Socially Approved
        </h1>

        <p className="text-gray-400 mt-2">
          Smooth optimized video carousel
        </p>
      </div>

      <OuterCarousel videos={videos} />
    </div>
  );
};

export default Home;