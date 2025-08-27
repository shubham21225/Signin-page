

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















// import React from 'react'
// import Button from '../Components/Button';

// const Page1 = () => {
//   return (
//     <>

//     <div className='w-[375px] h-[812px] border-1 border-[#dfe1e2] bg-[#F7F8F9]  px-[20px] pb-[41px]  flex flex-col justify-end '>

//     <h5 className=' tracking-[0px] font-medium text-[28px] ' >Welcome to PopX</h5>

//     <p className=" w-[232px] h-[48px] text-left font-normal text-[18px] leading-[26px] font-rubik tracking-normal text-[#1D2226] opacity-60 mb-[29px] mt-[10px]" >Lorem ipsum dolor sit amet, <br /> consecteteur adipiscing elit, </p>

//     <div>
//       <button className="bg-[#6C25FF] w-[335px] h-[46px]  flex items-center justify-center  rounded-[6px] text-[#ffffff] font-semibold mb-[10px] ">
//         {" "}
//         Create Account{" "}
//       </button>

//       <button className="bg-[#6C25FF4B] w-[335px] h-[46px]  flex items-center justify-center rounded-[6px] text-[#1d2226ce] font-bold ">
//         Already Registered? Login
//       </button>
//     </div>
          

//     </div>
    
//     </>
//   )
// }

// export default Page1;