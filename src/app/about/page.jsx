import React from 'react';

const page = () => {
    return (
        <div  className='w-11/12 mx-auto text-black px-10 py-6 rounded-2xl bg-white'>
            <div className='grid grid-cols-1 md:grid-cols-2'>
                <div>
                    <h1 className='text-4xl font-semibold'>About Us</h1>
                    <p className='mt-3 text-gray-600'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
            </div>
            <div className='border-t border-gray-400 mt-10 pt-10'>
                <div>
                    <div>
                        <ul className='flex gap-6 text-2xl '>
                            <li>Story</li>
                            <li>Mission</li>
                            <li>Success</li>
                            <li>Team & Others</li>
                            <li>Story</li>
                        </ul>

                        <div className='mt-4 text-gray-600'>
                            <div>
                                <p>We started with a simple promise — to make parcel delivery fast, reliable, and stress-free. Over the years, our commitment to real-time tracking, efficient logistics, and customer-first service has made us a trusted partner for thousands. Whether it&apos;s a personal gift or a time-sensitive business delivery, we ensure it reaches its destination — on time, every time.</p>
                                <p>We started with a simple promise — to make parcel delivery fast, reliable, and stress-free. Over the years, our commitment to real-time tracking, efficient logistics, and customer-first service has made us a trusted partner for thousands. Whether it&apos;s a personal gift or a time-sensitive business delivery, we ensure it reaches its destination — on time, every time.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default page;