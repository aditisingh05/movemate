import React from 'react';

const FeaturesBlock = () => {
  return (
    <div className='pb-10 pt-2 bg-slate-100 shadow-[0_-4px_12px_rgba(0,0,0,0.55)] rounded-[40px] sm:rounded-[50px] md:rounded-[60px]'>
      <section className="mt-10 px-2 sm:px-4 md:px-10 lg:px-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-10 text-center text-gray-800">
          Features That Make You Shine
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {[ 
            {
              title: "Speed",
              desc: "Fast & secure product delivery",
              color: "from-green-400 to-blue-500",
            },
            {
              title: "Availability",
              desc: "Real-time tracking and updates",
              color: "from-purple-400 to-pink-500",
            },
            {
              title: "Trust",
              desc: "Verified transporters only",
              color: "from-yellow-400 to-red-500",
            },
            {
              title: "Support",
              desc: "24/7 customer support",
              color: "from-indigo-400 to-blue-600",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white shadow-[0_-4px_12px_rgba(0,0,0,0.55)] p-2 sm:p-4 md:p-6 rounded-2xl md:rounded-3xl border-lg hover:shadow-[0_-4px_12px_rgba(0,0,0,1)] transition duration-300 transform hover:-translate-y-1 hover:scale-[1.02]"
            >
              <div
                className={`w-8 h-8 sm:w-10 sm:h-10 mb-3 rounded-full bg-gradient-to-tr ${item.color} flex items-center justify-center text-white text-sm sm:text-base font-bold`}
              >
                {item.title[0]}
              </div>
              <h3 className="text-sm sm:text-lg md:text-xl font-semibold text-gray-800 mb-1">
                {item.title}
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm md:text-base">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FeaturesBlock;
