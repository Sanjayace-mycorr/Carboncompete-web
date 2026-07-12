import React from 'react';

const DeviceMockup = ({ image }) => {
  return (
    <div className="relative mx-auto rounded-xl w-full max-w-[350px] md:max-w-[600px]">
      <div className="rounded-lg overflow-hidden bg-white dark:bg-gray-800">
        <img
          src={image}
          className="block w-full h-auto rounded-lg"
          alt="Device Mockup"
        />
      </div>
    </div>
  );
};

export default DeviceMockup;
