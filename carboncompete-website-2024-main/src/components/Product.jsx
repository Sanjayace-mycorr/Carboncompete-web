import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, Element } from 'react-scroll';
const Product = () => {
    const [activeId, setActiveId] = useState(null);
    const data = [
        {
            id: 1,
            icon: "/icons/WCU1.png",
            name: "Accurate emissions calculation & accounting.",
            image: "",
        },
        {
            id: 2,
            icon: "/icons/WCU2.png",
            name: "Track & Trace product emissions across the supply chain.",
            image: "",
        },
        {
            id: 3,
            icon: "/icons/WCU3.png",
            name: "Management of carbon footprint and insights both upstream and downstream.",
            image: "",
        },
        {
            id: 4,
            icon: "/icons/WCU4.png",
            name: "Reporting of product life cycle assessment instantly with an intelligent data driven model.",
            image: "",
        },
    ];
 
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 1, // Delay between each child animation
            },
        },
    };
 
    const itemVariants = {
        hidden: { x: 100, opacity: 0 },
        visible: { x: 0, opacity: 1 },
    };
    
        const mobileImageVariants = {
            hidden: { y: 100, opacity: 0 }, // Start from 100 pixels below
            visible: {
                y: 0,
                opacity: 1,
                transition: {
                    type: "spring", // Use a spring animation for a smooth effect
                    stiffness: 100,
                },
            },
        };
    
    return (
        <Element name="targetElement" id="product-container" className='grid grid-cols-1 items-center gap-3 md:grid-cols-2 md:gap-10'>
            <div className='flex flex-col space-y-10'>
                <h3 className='text-xl font-semibold md:text-2xl md:font-semibold'>Our Product</h3>
                {/* <p>CarbonCompete is an innovative SaaS platform, addressing carbon emissions across supply chains at a product-level. Equipped with dynamic features</p> */}
                <ul
                    className='flex flex-col flex-wrap  gap-4'
                    // variants={containerVariants}
                    // initial="hidden"
                    // whileInView="visible"
                    
                >
                    {data.map((item, index) => (
                        <li key={item.id} className='flex space-x-6 items-center' variants={itemVariants} 
                        // initial="hidden"
                        // whileInView="visible"
                        >
                            <button className='icon-button'>
                                <img src={item.icon} alt={item.name} className='h-6 w-6' />
                            </button>
                            <p className={`text-sm md:text-[16px] cursor-pointer max-w-[200px] sm:max-w-[240px] lg:max-w-[400px] font-[500] `} 
                    //         initial="hidden"
                    // whileInView="visible"
                    >
                                {item.name}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
            <div className='relative'>
                    <img src="/images/Tablet.png" alt="" className='pr-10 mt-10' />
                    <motion.img src="/images/Mobile.png" alt="" className='absolute top-0 right-0 w-[100px] lg:w-[180px]' variants={mobileImageVariants}
                    initial="hidden"
                    whileInView="visible" />
            </div>
        </Element>
    );
}
 
export default Product;