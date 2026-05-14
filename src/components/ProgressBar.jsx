const ProgressBar = ({ progress }) => {
  return (
     <div className="h-1 w-full bg-white/20">
    <div 
      className="h-full bg-red-500 transition-all duration-100 ease-linear" 
      style={{ width: `${progress}%` }} 
    />
  </div>
  );
};

export default ProgressBar;