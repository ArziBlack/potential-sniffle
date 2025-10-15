import React from "react";

const SectionHeader = () => {
  return (
    <div className="relative w-full h-screen bg-white overflow-hidden">

      {/* Logo */}
      <div className="absolute top-16 left-16">
        <svg
          width="180"
          height="180"
          viewBox="0 0 180 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer circle */}
          <ellipse
            cx="60"
            cy="90"
            rx="48"
            ry="70"
            stroke="#1e40af"
            strokeWidth="3"
            fill="none"
          />

          {/* Diagonal line inside circle */}
          <line
            x1="32"
            y1="50"
            x2="88"
            y2="130"
            stroke="#1e40af"
            strokeWidth="3"
          />

          {/* Number "1" */}
          <path
            d="M140 40 L140 140 M120 60 L140 40"
            stroke="#1e40af"
            strokeWidth="3"
            fill="none"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      </div>

      {/* Main heading */}
      <div className="absolute left-16 top-1/2 -translate-y-1/2">
        <h1 className="text-[15rem] font-bold text-blue-900 leading-none tracking-tight">
          BRANDING
        </h1>
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 left-16 right-16 flex justify-between items-center text-sm text-blue-900">
        <span>dchy.design</span>
        <div className="flex-1 mx-8 h-px bg-blue-900 opacity-30"></div>
        <span>© 2024</span>
      </div>

      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-purple-200/30 pointer-events-none"></div>
    </div>
  );
};

export default SectionHeader;
