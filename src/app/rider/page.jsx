import React from 'react';

const BeRider = () => {
    return (
        <div className='w-11/12 mx-auto px-10 py-6 rounded-2xl bg-white'>
            <div className='md:grid grid-cols-2 gap-x-3 text-black'>
                <div className='col-span-2 md:col-span-1'>
                    <h1 className='text-4xl font-bold'>Be a Rider</h1>
                    <p>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
            </div>
            <div className=''>
                <div className='text-black'>
                    <div className='mt-7 md:grid justiy grid-cols-2 w-full'>
                        <div>
                            <h1 className='text-2xl'>Tell us about yourself</h1>
                            <form action="" className='mt-3'>
                                <div className='flex gap-y-1 my-2 text-gray-500/80 flex-col'>
                                    <label htmlFor="" className='text-black'>Your Name</label>
                                    <input type="text" placeholder='Your Name' className='border border-gray-400/80 rounded px-2 py-1' />
                                </div>
                                <div className='flex gap-y-1 my-2 text-gray-500/80 flex-col'>
                                    <label htmlFor="" className='text-black'>Driving License Number</label>
                                    <input type="text" placeholder='Driving License Number' className='border border-gray-400/80 rounded px-2 py-1' />
                                </div>
                                <div className='flex gap-y-1 my-2 text-gray-500/80 flex-col'>
                                    <label htmlFor="" className='text-black'>Your Email</label>
                                    <input type="text" placeholder='Your Email' className='border border-gray-400/80 rounded px-2 py-1' />
                                </div>
                                <div className='flex gap-y-1 my-2 text-gray-500/80 flex-col'>
                                    <label htmlFor="" className='text-black'>Your Region</label>
                                    <select defaultValue="Pick a color" className="select bg-white  text-gray-500 border border-gray-400/80 w-full">
                                        <option disabled={true}>Select your Region</option>
                                        <option className=''>Crimson</option>
                                        <option className=''>Amber</option>
                                        <option className=''>Velvet</option>
                                    </select>
                                </div>
                                <div className='flex gap-y-1 my-2 text-gray-500/80 flex-col'>
                                    <label htmlFor="" className='text-black'>Your District</label>
                                    <select defaultValue="Pick a color" className="select bg-white  text-gray-500 border border-gray-400/80 w-full">
                                        <option disabled={true}>Select your District</option>
                                        <option className=''>Crimson</option>
                                        <option className=''>Amber</option>
                                        <option className=''>Velvet</option>
                                    </select>
                                </div>
                                <div className='flex gap-y-1 my-2 text-gray-500/80 flex-col'>
                                    <label htmlFor="" className='text-black'>NID No</label>
                                    <input type="text" placeholder='NID' className='border border-gray-400/80 rounded px-2 py-1' />
                                </div>
                                <div className='flex gap-y-1 my-2 text-gray-500/80 flex-col'>
                                    <label htmlFor="" className='text-black'>Phone Number</label>
                                    <input type="text" placeholder='Phone Number' className='border border-gray-400/80 rounded px-2 py-1' />
                                </div>
                                <div className='flex gap-y-1 my-2 text-gray-500/80 flex-col'>
                                    <label htmlFor="" className='text-black'>Bike Brand Model and Year</label>
                                    <input type="text" placeholder='Bike Brand Model and Year' className='border border-gray-400/80 rounded px-2 py-1' />
                                </div>
                                <div className='flex gap-y-1 my-2 text-gray-500/80 flex-col'>
                                    <label htmlFor="" className='text-black'>Bike Registration Number</label>
                                    <input type="text" placeholder='Bike Registration Number' className='border border-gray-400/80 rounded px-2 py-1' />
                                </div>
                                <div className='flex gap-y-1 my-2 text-gray-500/80 flex-col'>
                                    <label htmlFor="" className='text-black'>Tell Us About Yourself</label>
                                    <input type="text" placeholder='Tell Us About Yourself' className='border border-gray-400/80 rounded px-2 py-1' />
                                </div>
                                <div className='flex gap-y-1 my-5 text-gray-500/80 flex-col'>
                                    <button className='bg-[#caeb66] text-black p-2 rounded'>Submit</button>
                                </div>
                            </form>
                        </div>
                        <div className=' float-right'>
                            <img src="https://i.ibb.co.com/jZ8SgjWp/agent-pending.png" alt="" />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BeRider;