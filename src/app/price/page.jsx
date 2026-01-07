import React from 'react';

const PriceCalculation = () => {
    return (
        <div className='w-11/12 mx-auto text-black px-10 py-6 rounded-2xl bg-white'>
            <div className='grid grid-cols-1 md:grid-cols-2'>
                <div>
                    <h1 className='text-4xl font-semibold'>Pricing Calculator</h1>
                    <p className='mt-3 text-gray-600'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From  personal packages to business shipments — we deliver on time, every time.</p>
                </div>
            </div>
            <div className='border-t border-gray-400 mt-10 pt-10'>
                <div className='w-10/12 mx-auto'>
                    <h1 className='text-center text-2xl'>Calculate Your Cost</h1>
                    <div className='md:grid grid-cols-2'>
                        <div>
                            <div className='flex gap-y-1 my-2 text-gray-500/80 flex-col'>
                                <label htmlFor="" className='text-black'>Parcel type</label>
                                <select defaultValue="Select Parcel type" className="select bg-white  text-gray-500 border border-gray-400/80 w-full">
                                    <option disabled={true}>Select Parcel type</option>
                                    <option className=''>Crimson</option>
                                    <option className=''>Amber</option>
                                    <option className=''>Velvet</option>
                                </select>
                            </div>
                            <div className='flex gap-y-1 my-2 text-gray-500/80 flex-col'>
                                <label htmlFor="" className='text-black'>Delivery Destination</label>
                                <select defaultValue="Select Delivery Destination" className="select bg-white  text-gray-500 border border-gray-400/80 w-full">
                                    <option disabled={true}>Select Delivery Destination</option>
                                    <option className=''>Crimson</option>
                                    <option className=''>Amber</option>
                                    <option className=''>Velvet</option>
                                </select>
                            </div>
                            <div className='flex gap-y-1 my-2 text-gray-500/80 flex-col'>
                                <label htmlFor="" className='text-black'>Weight (KG)</label>
                                <input type="text" placeholder='0 KG' className='border border-gray-400/80 rounded px-2 py-1' />
                            </div>
                            <div className='flex gap-4'>
                                <button className='basis-1/3 border cursor-pointer border-[#bdee29] px-5 py-2 rounded'>Reset</button>
                                <button className='basis-2/3 cursor-pointer bg-[#bdee29] px-5 rounded'>Calculate</button>
                            </div>
                        </div>
                        <div className='flex justify-center items-center'>
                            <span className='text-6xl font-bold text-gray-500'>0 TK</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PriceCalculation;