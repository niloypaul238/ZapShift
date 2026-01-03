import React from 'react';
import { servicData } from '../../../public/servicData'

const Service = () => {
    return (
        <div className='bg-[#03373d] w-11/12 mx-auto rounded-2xl'>
            <div className="w-11/12 mx-auto px-4 py-12">
                {/* Section Title */}
                <div className='w-8/12 mx-auto text-center text-white mb-10'>
                    <h2 className="text-3xl font-bold text-center ">
                        Our Services
                    </h2>
                    <p className=' my-4'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.</p>
                </div>


                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {servicData.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white  dark:border-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition duration-300"
                        >
                            {/* Number / Icon */}
                            <div className=" flex items-center justify-center rounded-full  font-bold text-lg mb-4">
                                <div className='w-16 h-16  flex justify-center items-center bg-linear-to-t from-white to-gray-100 p-3 border-r-gray-500 rounded-full'>
                                    <img src="https://i.ibb.co.com/ynH57vFy/service.png" className='mx-auto h-[70%] w-[70%]' alt="" />
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="text-xl text-center text-black font-semibold mb-3">
                                {item.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Service;