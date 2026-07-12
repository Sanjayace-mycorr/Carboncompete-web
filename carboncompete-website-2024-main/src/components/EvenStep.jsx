/* eslint-disable react/prop-types */
import React, { useState } from 'react';
import DeviceMockup from './DeviceMockup';
import { motion } from 'framer-motion';

const EvenStep = ({ data }) => {
    // const data = [
    //     {
    //         id: 1,
    //         icon: "/icons/WCU1.png",
    //         name: "Accurate emissions calculation & accounting.",
    //         image: "",
    //     },
    //     {
    //         id: 2,
    //         icon: "/icons/WCU2.png",
    //         name: "Track & Trace product emissions across the supply chain.",
    //         image: "",
    //     },
    //     {
    //         id: 3,
    //         icon: "/icons/WCU3.png",
    //         name: "Management of carbon footprint and insights both upstream and downstream.",
    //         image: "",
    //     },
    //     {
    //         id: 4,
    //         icon: "/icons/WCU4.png",
    //         name: "Reporting of product life cycle assessment instantly with an intelligent data driven model.",
    //         image: "",
    //     },
    // ];





    return (
        <div className=' relative flex flex-col-reverse md:grid gap-3 md:grid-cols-2 md:gap-10 items-center'>
            <div className='relative flex flex-col '>
                <div className='relative flex w-full'>
                    <strong className='text-[128px]  text-secondary'>0{data.id}</strong>
                    <h3 className=' absolute text-2xl md:text-3xl font-[600] w-full h-full flex items-center'>{data.title}</h3>
                </div>

                <ul
                    className='flex flex-col flex-wrap  gap-10'
                // variants={containerVariants}
                // initial="hidden"
                // whileInView="visible"
                >
                    {data.points.map((p, index) => (
                        <p key={index} className={`text-[16px] cursor-pointer font-[500] `} initial="hidden" whileInView="visible">
                            {p.point}
                        </p>

                    ))}
                </ul>
            </div>
            <div className='flex items-center justify-center p-5 lg:p-24'>
                <img src={data.image} alt="" className='' />
            </div>

        </div>
    );
}

export default EvenStep;
