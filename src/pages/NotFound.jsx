import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NOT_FOUND_IMG from './../assets/NOT_FOUND_IMG.png';

const NotFound = () => {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [boxPos, setBoxPos] = useState({ top: 100, left: 100 });

  // Move the box randomly every 1.5s
  useEffect(() => {
    const interval = setInterval(() => {
      const top = Math.floor(Math.random() * 70) + 10; // between 10% - 80%
      const left = Math.floor(Math.random() * 80) + 10;
      setBoxPos({ top, left });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const handleClickBox = () => {
    setScore(score + 1);
  };

  return (
    <div className="bg-gray-900 text-white flex flex-col items-center justify-center min-h-screen px-4 relative overflow-hidden">
      <h1 className="text-6xl font-bold text-yellow-400 mb-2">404</h1>
      <h2 className="text-2xl font-semibold mb-1">Oops! Page Not Found</h2>
      <p className="text-gray-300 text-center mb-4">
        But hey, try catching the box to kill time! 🎮
      </p>

      <div className="text-white mb-4 text-lg font-medium">Score: {score}</div>

      <button
        onClick={() => navigate('/')}
        className="btn btn-primary btn-wide mb-6"
      >
        Go Back Home
      </button>

      <div className="mt-4">
        <img
          src={NOT_FOUND_IMG}
          alt="Page not found"
          className="w-72 opacity-20"
        />
      </div>

      {/* The game box */}
      <div
        className="absolute w-14 h-14 bg-yellow-400 rounded-md cursor-pointer transition-all duration-300"
        style={{
          top: `${boxPos.top}%`,
          left: `${boxPos.left}%`,
        }}
        onClick={handleClickBox}
      >
        <span className=" w-full h-full flex items-center justify-center text-black font-bold">
          🎯
        </span>
      </div>
    </div>
  );
};

export default NotFound;
