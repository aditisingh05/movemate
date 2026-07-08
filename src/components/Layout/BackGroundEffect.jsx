import { useState, useEffect } from 'react';

const BackgroundEffect = () => {
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 768); // md: 768px

  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!isLargeScreen) {
    // For screen sizes smaller than md
    return (
      <div className="absolute w-full min-h-screen flex inset-0 opacity-60 z-0">
        {/* Empty background */}
      </div>
    );
  }

  // For screen sizes md and above
  return (
    <div className="absolute w-full min-h-screen flex inset-0 opacity-60 z-0">
      <div className="w-[25%] bg-gray-600"></div>
      <div className="w-[75%] bg-white"></div>
    </div>
  );
};

export default BackgroundEffect;
