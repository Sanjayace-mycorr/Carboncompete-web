import { useState, useEffect } from 'react';
import DeviceMockup from './DeviceMockup';
import { motion } from 'framer-motion';

const WhyChooseUs = () => {
  const [activeId, setActiveId] = useState(1);
  const [isManualSelection, setIsManualSelection] = useState(false);

  const data = [
    {
      id: 1,
      icon: "/icons/WCU1.png",
      name: "AI-Driven Data Mapping",
      image: "/images/whychooseus/canvas.png", 
    },
    {
      id: 2,
      icon: "/icons/WCU3.png",
      name: "Automated Carbon Advice",
      image: "/images/whychooseus/advice.png",
    },
    {
      id: 3,
      icon: "/icons/WCU2.png",
      name: "Intuitive Value Chain Visualization",
      image: "/images/whychooseus/canvas.png", 
    },
    {
      id: 4,
      icon: "/icons/WCU5.png",
      name: "AI-Powered Decarbonization Tools",
      image: "/images/whychooseus/dashboard.png",
    },
    {
      id: 5,
      icon: "/icons/WCU4.png",
      name: "Trusted Data Veracity",
      image: "/images/whychooseus/productinfo.png",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Delay between each child animation
      },
    },
  };

  const itemVariants = {
    hidden: { x: 100, opacity: 0 },
    visible: { x: 0, opacity: 1 },
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isManualSelection) {
        setActiveId((prevActiveId) => {
          const nextId = prevActiveId >= data.length ? 1 : prevActiveId + 1;
          return nextId;
        });
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isManualSelection, data.length]);

  const activeItem = data.find(item => item.id === activeId);

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-10">
      <div className="flex items-center justify-center">
        <DeviceMockup image={activeItem.image} /> {/* Pass the active image */}
      </div>
      <div className="">
        <h3 className="text-[30px] font-[600] mb-4">Why Choose Us?</h3>
        <motion.ul
          className="items-center space-y-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
        >
          {data.map((item, index) => (
            <motion.li
              key={item.id + index}
              className="flex space-x-6 items-center"
            >
              <button
                className={`${activeId === item.id ? 'icon-button-active' : 'icon-button'}`}
                onClick={() => {
                  setActiveId(item.id);
                  setIsManualSelection(true);
                }}
              >
                <img src={item.icon} alt={item.name} className="h-6 w-6" />
              </button>
              <p
                className={`text-[16px] max-w-[200px] sm:max-w-[240px] lg:max-w-[400px] cursor-pointer ${activeId === item.id ? 'font-[700] text-[#149BA1]' : 'font-[500]'}`}
              >
                {item.id}.{item.name}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  );
}

export default WhyChooseUs;




{/* <div className='px-4 py-16  sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 xl:px-0 lg:py-20 grid grid-cols-6 lg:grid-cols-12 lg:gap-20 space-y-10 gap-y-20 mx-auto'>
      <div className='col-span-6 lg:col-span-8 flex items-center justify-center'>
        <DeviceMockup />
      </div>
      <div className='col-span-6 lg:col-span-4'>
        <h3 className='text-[30px] font-[600] mb-4'>Why Choose Us?</h3>
        <motion.ul
          className='items-center space-y-6'
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
        >
          {data.map((item, index) => (
            <motion.li key={item.id + index} className='flex space-x-6 items-center' variants={itemVariants} initial="hidden"
            whileInView="visible">
              <button className={`${activeId === item.id ? 'icon-button-active' : 'icon-button'}`}
                onClick={() => {
                    setActiveId(item.id);
                    setIsManualSelection(true); // Set manual selection to true when a button is clicked
                }}
              >
                <img src={item.icon} alt={item.name} className='h-6 w-6'/>
              </button>
              <motion.p className={`text-[16px] max-w-[200px] sm:max-w-[240px] lg:max-w-[400px] cursor-pointer ${activeId === item.id ? 'font-[700] text-[#149BA1]' :'font-[500] '}`} initial="hidden"
                    whileInView="visible">
                {item.id}.{item.name}
              </motion.p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div> */}