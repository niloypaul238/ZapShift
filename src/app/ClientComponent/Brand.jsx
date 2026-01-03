import React from 'react';
import { BrandLogo } from '../../../public/servicData'
import { deliverArry } from '../../../public/works';


const Brand = () => {
    return (
        <div className='w-10/12 mx-auto'>
            <div className=' my-16 border-b border-dashed pb-10 border-green-900 '>
                <div className='text-center'>
                    <h1 className='text-2xl mb-7 text-black font-semibold'>We&apos;ve helped thousands of sales teams</h1>
                    <div className='flex justify-between items-center'>
                        {
                            BrandLogo[0].map(iter => <img key={iter.id} src={`${iter.img}`} />)
                        }
                    </div>
                </div>
            </div>

            <div>
                <div className='flex flex-col gap-10 border-b border-dashed pb-15'>
                    {
                        deliverArry.map(deliver => {
                            return (
                                <div key={deliver.id} className='bg-white text-black rounded-2xl p-5 sm:grid grid-cols-4'>
                                    <div>
                                        <img src={deliver.img} className='h-35 mx-auto' alt="" />
                                    </div>
                                    <div className='col-span-3 py-4  '>
                                        <div className='sm:border-l flex flex-col  py-2 justify-center  h-full  border-dashed  pl-7'>
                                            <p className='text-2xl'>{deliver.title}</p>
                                            <p>{deliver.dis}</p>
                                        </div>
                                    </div>

                                </div>
                            )
                        })
                    }
                </div>
            </div>
            
            <div className='bg-[#03373d] relative rounded-2xl my-15 p-17 sm:grid justify-center items-center grid-cols-3 w-full'>
                <img className='absolute w-full  top-0' src="https://i.ibb.co.com/QjmwP35q/be-a-merchant-bg.png" alt="" />
               <div className='text-white col-span-2'>
                    <h1 className='text-4xl leading-12'>Merchant and Customer Satisfaction is Our First Priority</h1>
                    <p className='mt-4'>We offer the lowest delivery charge with the highest value along with 100% safety of your product. Pathao courier delivers your parcels in every corner of Bangladesh right on time.</p>
                    <button>Become a Merchant</button>
                    <button>Earn with ZapShift Courier</button>
                </div>
                <img className='basis-1/3' src="https://i.ibb.co.com/zhqZQvq3/location-merchant.png" alt="" />
            </div>
        </div>
    );
};

export default Brand;