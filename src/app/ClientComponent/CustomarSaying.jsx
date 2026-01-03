"use client"
import React, { useEffect } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";

import { useRef, useState } from "react";



const CustomarSaying = () => {
    const [reviewData, setReviewData] = useState([])

    useEffect(() => {
        const Review = async () => {
            const responsive = await fetch('reviews.json')
            const review = await responsive.json()
            setReviewData(review)
        }
        Review()
    }, [])

    return (
        <div >
            <div >
                <div className='w-8/12 mx-auto flex flex-col justify-center items-center gap-y-3'>
                    <img src="https://i.ibb.co.com/VYsV0zCK/customer-top.png" alt="" />
                    <p className='text-3xl text-[#032e33]'>What our customers are sayings</p>
                    <p className='text-center text-gray-500'>Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!</p>
                </div>
            </div>
            <div className='w-11/12 mx-auto'>
                <div className="w-full mt-20 max-w-6xl mx-auto">
                    {/* Slider */}
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        slidesPerView={3}
                        centeredSlides={true}
                        loop={true}                 // ✅ infinite loop
                        spaceBetween={30}
                        pagination={false} // ✅ pagination dots
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        className="pb-12"
                    >
                        {reviewData.map((item) => (
                            <SwiperSlide key={item.id}>
                                {({ isActive }) => (
                                    <div
                                        className={`transition-all duration-400 p-6 rounded-2xl shadow-lg bg-white ${isActive ? "opacity-100 scale-115" : "opacity-20 scale-95"}`}
                                    >
                                        <p className="text-gray-600 border-b border-dashed pb-4 mb-3 text-lg">{item.review}</p>
                                        <div className='flex gap-x-3 items-center'>
                                            <img className='h-10 rounded-full' src={item.user_photoURL} alt="" />
                                            <div  className='text-sm text-black'>
                                                <p>{item.userName}</p>
                                                <p >{item.review}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </SwiperSlide>
                        ))}
                    </Swiper>


                </div>
                <div className='mt-30 '> 
                    <div className="text-black flex flex-col justify-center mb-15 items-center">
                        <h1 className='text-4xl mb-4 '>Frequently Asked Question (FAQ)</h1>
                        <p className='text-gray-500'>Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!</p>
                    </div>
                    <div className='flex flex-col gap-y-3'>
                        <div className="collapse text-black border border-gray-300">
                            <input type="radio" name="my-accordion-1" defaultChecked />
                            <div className="collapse-title font-semibold">How do I create an account?</div>
                            <div className="collapse-content text-sm">Click the &quot;Sign Up&quot; button in the top right corner and follow the registration process.</div>
                        </div>
                        <div className="collapse text-black border border-gray-300">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title font-semibold">I forgot my password. What should I do?</div>
                            <div className="collapse-content text-sm">Click on &quot;Forgot Password&quot; on the login page and follow the instructions sent to your email.</div>
                        </div>
                        <div className="collapse text-black border border-gray-300">
                            <input type="radio" name="my-accordion-1" />
                            <div className="collapse-title font-semibold">How do I update my profile information?</div>
                            <div className="collapse-content text-sm">Go to &quot;My Account&quot; settings and select &quot;Edit Profile&quot; to make changes.</div>
                        </div>
                        <div className=' text-center '>
                            <button className='bg-yellow-600 px-4 py-2 text-xl  rounded'>See More FAQ’s</button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default CustomarSaying;