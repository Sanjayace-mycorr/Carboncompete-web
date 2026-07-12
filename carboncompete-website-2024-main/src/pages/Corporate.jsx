import React from "react";

const Corporate = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Corporate Module Coming Soon
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          We are working hard to bring you something amazing. Stay tuned!
        </p>
        <div className="flex justify-center mb-8">
          <div className="w-48 h-48 bg-gray-200 rounded-full flex items-center justify-center">
            <p className="text-5xl font-bold text-gray-600">00:00</p>
          </div>
        </div>
        <p className="text-gray-600 mb-4">Follow us for updates:</p>
        <div className="flex justify-center space-x-4">
          <a
            href="https://www.linkedin.com/company/carboncompete/"
            rel="noreferrer"
            target="_blank"
            className="text-gray-700 transition hover:text-gray-700/75"
          >
            <span className="sr-only">LinkedIn</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              className="h-6 w-6"
              viewBox="0 0 28 28"
            >
              <path d="M24,4H6C4.895,4,4,4.895,4,6v18c0,1.105,0.895,2,2,2h18c1.105,0,2-0.895,2-2V6C26,4.895,25.105,4,24,4z M10.954,22h-2.95 v-9.492h2.95V22z M9.449,11.151c-0.951,0-1.72-0.771-1.72-1.72c0-0.949,0.77-1.719,1.72-1.719c0.948,0,1.719,0.771,1.719,1.719 C11.168,10.38,10.397,11.151,9.449,11.151z M22.004,22h-2.948v-4.616c0-1.101-0.02-2.517-1.533-2.517 c-1.535,0-1.771,1.199-1.771,2.437V22h-2.948v-9.492h2.83v1.297h0.04c0.394-0.746,1.356-1.533,2.791-1.533 c2.987,0,3.539,1.966,3.539,4.522V22z"></path>
            </svg>
          </a>
        </div>
        <p className="text-gray-600 mt-4">
          Copyright 2024 CarbonCompete. All right reserved.
        </p>
      </div>
    </div>
  );
};

export default Corporate;
