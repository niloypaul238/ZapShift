import React from 'react';

const Footer = () => {

    const navLinks = [
        "Services",
        "Coverage",
        "About Us",
        "Pricing",
        "Be a Rider"
    ];



    return (
        <div className='pb-20'>
            <div className='w-11/12 mt-20 pb-20 mx-auto bg-black rounded-2xl p-5'>
                <div className=''>
                    <div className='md:w-[70%] mx-auto'>
                        <div className="flex mb-4 justify-center items-end rounded relative" >
                            <img className='-rotate-30 h-[100%] ' src="logo.png" alt="" />
                            <span className="text-2xl font-semibold  text-white">
                                Zap<span className="">Shift</span>
                            </span>
                        </div>

                        <p className='text-center'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.</p>
                    </div>

                    <div className=''>
                        <ul className="hidden border-y border-dashed lg:flex justify-center py-3 my-4 items-center gap-8 text-sm font-medium text-gray-700">
                            {navLinks.map((item) => (
                                <li
                                    key={item}
                                    className="cursor-pointer text-white hover:text-white/50 transition"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className='md:w-[70%] flex justify-center gap-x-4 mx-auto'>
                        <img className='w-10 h-10  rounded-full' src="https://i.ibb.co.com/SXywwkSv/download.jpg" alt="" />
                        <img className='w-10 h-10  rounded-full' src="https://i.ibb.co.com/842J7y30/images.png" alt="" />
                        <img className='w-10 h-10  rounded-full' src="https://i.ibb.co.com/ZRWzVqFw/download.jpg" alt="" />
                        <img className='w-10 h-10  rounded-full' src="https://i.ibb.co.com/35jjg64F/images.png" alt="" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;