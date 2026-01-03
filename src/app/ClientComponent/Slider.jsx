"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useRef } from "react";

import "swiper/css";
import "swiper/css/pagination";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";

const data = [
    {
        id: 1,
        name: "Imtiaz Ali",
        img: "https://i.ibb.co.com/GQjNrx4S/banner1.png",
    },
    {
        id: 2,
        name: "Daniel Wu",
        img: "https://i.ibb.co.com/1Ghqs1hQ/banner2.png",

    },
    {
        id: 3,
        name: "Imtiaz Ali",
        img: "https://i.ibb.co.com/F4wpb5LB/banner3.png",
    },
];

export default function CustomArrowSlider() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    return (
        <div className="w-11/12 mx-auto mt-3">
            <div className="  mx-auto relative">

                {/* Custom Arrows */}
                <button
                    ref={prevRef}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10
        w-12 h-12 rounded-full bg-lime-100 flex items-center justify-center
        hover:bg-lime-200 transition"
                >
                    <GoArrowLeft className="text-black" />
                </button>

                <button
                    ref={nextRef}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10
        w-12 h-12 rounded-full bg-lime-100 flex items-center justify-center
        hover:bg-lime-200 transition"
                >
                    <GoArrowRight className="text-black" />
                </button>

                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    pagination={false}
                    slidesPerView={1}
                    spaceBetween={30}
                    loop
                    autoplay={{ delay: 4000 }}
                    onBeforeInit={(swiper) => {
                        swiper.params.navigation.prevEl = prevRef.current;
                        swiper.params.navigation.nextEl = nextRef.current;
                    }}
                    navigation={{
                        prevEl: prevRef.current,
                        nextEl: nextRef.current,
                    }}
                >
                    {data.map((item) => (
                        <SwiperSlide key={item.id}>
                            <div className="grid grid-cols-1 lg:grid-cols-1   items-center">

                                {/* Left Image */}
                                <img
                                    src={item.img}
                                    className=" h-120 w-full rounded-3xl object-cover mx-auto"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
}
