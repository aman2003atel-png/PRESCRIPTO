import React from 'react'
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        {/* ------ Left Section -----*/}
        <div>
          <img className='mb-5 w-40' src={assets.logo} alt="" />
          <p className='w-full md:w-2/3 text-gray-600 leading-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium deserunt fuga asperiores, fugiat repellat dolorem voluptatibus rem debitis consequatur quod magnam nemo illo, saepe eligendi itaque nesciunt perspiciatis sequi? Dolores.</p>
        </div>

         {/* -----Center Section ------*/}
        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Contact Us</li>
                <li>Privacy policy</li>
            </ul>
        </div>

         {/*------ Right Section------- */}
        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>+91-9319549472</li>
                <li>amanpatel12887@gmail.com</li>
            </ul>
        </div>
      </div>
      {/* ----Copyright-Text ------- */}
      <div>
    <hr />
    <p className='py-5 text-sm text-center'>Copyright 2025@ Prescripto- All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer;
