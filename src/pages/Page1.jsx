

import React from 'react';
import setCurrentPage from '../App'

const Page1 = ({setCurrentPage}) => {
  return (
    <div className='w-[375px] min-h-[812px] border border-[#dfe1e2] bg-[#F7F8F9] px-5 pb-10 flex flex-col justify-end'>
      <h5 className='font-medium text-[28px] text-[#1D2226]'>Welcome to PopX</h5>

      <p className="w-[232px] text-left font-normal text-lg leading-[26px] text-[#1D2226] opacity-60 my-4">
        Lorem ipsum dolor sit amet, <br /> consecteteur adipiscing elit,
      </p>

      <div className="flex flex-col gap-3">
        <button className="bg-[#6C25FF] w-full h-12 flex items-center justify-center rounded-md text-white font-semibold" 
        onClick={() => setCurrentPage(3)}
        >
          Create Account
        </button>

        <button className="bg-[#6C25FF4B] w-full h-12 flex items-center justify-center rounded-md text-[#1D2226] font-bold opacity-80"
        onClick={() => setCurrentPage(2)}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
};

export default Page1;












