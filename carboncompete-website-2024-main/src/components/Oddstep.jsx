/* eslint-disable react/prop-types */
import React from 'react'

const Oddstep = ({ data }) => {
    return (
        <div className=' relative grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-10 items-center'>
            <div className='flex items-center justify-center p-5 lg:p-24'>
                <img src={data.image} alt="" className='pr-10 mt-10 w-10/12' />
            </div>
            <div className='relative flex flex-col'>
                <div className='relative flex w-full p-0 m-0'>
                    <strong className='text-[128px]  text-secondary'>0{data.id}</strong>
                    <h3 className=' absolute text-2xl md:text-3xl font-[600] w-full h-full flex items-center'>{data.title}</h3>
                </div>

                <ul
                    className='flex flex-col flex-wrap gap-5 md:gap-8'
                // variants={containerVariants}
                // initial="hidden"
                // whileInView="visible"

                >
                    {data.points.map((p, index) => (
                        <p key={index} className={`text-[16px] cursor-pointer font-[500] `} initial="hidden"
                            whileInView="visible">
                            {p.point}
                        </p>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Oddstep
