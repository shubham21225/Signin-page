
import React from "react";

const Page2 = () => {
  return (
    <div className="w-[375px] min-h-[812px] border border-[#dfe1e2] bg-[#F7F8F9] px-5 pt-10 flex flex-col justify-start">
      <h5 className="font-semibold text-[28px] leading-[35px] text-[#1D2226] mb-4">
        Signin to your <br /> popX account
      </h5>

      <p className="w-[232px] text-left font-normal text-lg leading-[26px] text-[#1D2226] opacity-60 mb-8">
        Lorem ipsum dolor sit amet, <br /> consecteteur adipiscing elit,
      </p>

      <form className="flex flex-col gap-5">
        {/* Email Address Input */}
        <div className="flex flex-col">
          <label className="text-[#6C25FF] bg-[#F7F8F9] w-max ml-1.5 px-1 mb-[-8px] z-10 text-sm font-medium">
            Email Address
          </label>
          <input
            className="border border-[#CBCBCB] rounded-md px-4 h-10 w-full"
            type="email"
            placeholder="Enter email address"
          />
        </div>

        {/* Password Input */}
        <div className="flex flex-col">
          <label className="text-[#6C25FF] bg-[#F7F8F9] w-max ml-1.5 px-1 mb-[-8px] z-10 text-sm font-medium">
            Password
          </label>
          <input
            className="border border-[#CBCBCB] rounded-md px-4 h-10 w-full"
            type="password"
            placeholder="Enter Password"
          />
        </div>

        <button className="bg-[#CBCBCB] w-full h-12 flex items-center justify-center rounded-md text-white font-bold">
          Login
        </button>
      </form>
    </div>
  );
};

export default Page2;


















// import React from "react";
// import Button from "../Components/Button";

// const Page2 = () => {
//   return (
//     <>
//       <div className="w-[375px] h-[812px] border-1 border-[#dfe1e2] bg-[#F7F8F9]  px-[20px] pt-[40px]  flex flex-col justify-start  ">
//         <h5 className=" tracking-[0px] font-semibold text-[28px] leading-[35px] text-[#1D2226] mb-[14px]">
//           {" "}
//           Signin to your <br /> popX account{" "}
//         </h5>

//         <p className=" w-[232px] h-[48px] text-left font-normal text-[18px] leading-[26px] font-rubik tracking-normal text-[#1D2226] opacity-60 mb-[33px] ">
//           Lorem ipsum dolor sit amet, <br /> consecteteur adipiscing elit,{" "}
//         </p>

//         <form className="flex flex-col gap-[18px]">
//           <div className=" flex flex-col ">
//             <label
//               className="text-[#6C25FF] bg-[#F7F8F9]
//           w-[103px] ml-[7px] h-[17px] pl-[5px]
//            mb-[-7px] z-2 flex  items-start text-sm font-medium "
//             >
//               Email Address
//             </label>

//             <input
//               className="border-1 z-1 
//               border-[#CBCBCB] 
//               rounded-[6px] 
//               px-[15px]
//               h-[40px] 
//               w-[335px]
//               overflow-hidden 
//                 "
//               type="text"
//               placeholder="Enter email address  "
//             />
//           </div>

//           <div className=" flex flex-col ">
//             <label
//               className="text-[#6C25FF] bg-[#F7F8F9]
//           w-[103px] ml-[7px] h-[17px] pl-[5px]
//            mb-[-7px] z-2 flex  items-start text-sm font-medium "
//             >
//               Password
//             </label>

//             <input
//               className="border-1 z-1 
//               border-[#CBCBCB] 
//               rounded-[6px] 
//               px-[15px]
//               h-[40px] 
//               w-[335px]
//               overflow-hidden 
//                 "
//               type="text"
//               placeholder="Enter Password  "
//             />
//           </div>

//            <button className="bg-[#CBCBCB] w-[335px] h-[46px]  flex items-center justify-center rounded-[6px] text-[#FFFFFF] font-bold ">
//            Login
//           </button>

          


//         </form>
//       </div>
//     </>
//   );
// };

// export default Page2;
