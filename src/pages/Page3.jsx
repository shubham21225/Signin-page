import React from "react";
import setCurrentPage from '../App'

const Page3 = ({setCurrentPage}) => {

  return (
    <div className="w-[375px] min-h-[812px] border border-[#dfe1e2] bg-[#F7F8F9] px-5 pt-10 pb-8 flex flex-col justify-between">
      <div>
        <h5 className="font-semibold text-[28px] leading-[35px] text-[#1D2226] mb-4">
          Create your <br /> popX account
        </h5>

        <form className="flex flex-col gap-3">
          {/* Full Name Input */}
          <div className="flex flex-col">
            <label className="text-[#6C25FF] bg-[#F7F8F9] w-max ml-1.5 px-1 mb-[-8px] z-10 text-sm font-medium">
              Full Name <span className="text-[#DD4A3D]">*</span>
            </label>
            <input
              className="border border-[#CBCBCB] rounded-md px-4 h-10 w-full"
              type="text"
              placeholder="Enter Full Name"
            />
          </div>

          {/* Phone Number Input */}
          <div className="flex flex-col">
            <label className="text-[#6C25FF] bg-[#F7F8F9] w-max ml-1.5 px-1 mb-[-8px] z-10 text-sm font-medium">
              Phone number <span className="text-[#DD4A3D]">*</span>
            </label>
            <input
              className="border border-[#CBCBCB] rounded-md px-4 h-10 w-full"
              type="text"
              placeholder="Enter Phone Number"
            />
          </div>

          {/* Email Address Input */}
          <div className="flex flex-col">
            <label className="text-[#6C25FF] bg-[#F7F8F9] w-max ml-1.5 px-1 mb-[-8px] z-10 text-sm font-medium">
              Email address <span className="text-[#DD4A3D]">*</span>
            </label>
            <input
              className="border border-[#CBCBCB] rounded-md px-4 h-10 w-full"
              type="text"
              placeholder="Enter Email address"
            />
          </div>

          {/* Password Input */}
          <div className="flex flex-col">
            <label className="text-[#6C25FF] bg-[#F7F8F9] w-max ml-1.5 px-1 mb-[-8px] z-10 text-sm font-medium">
              Password <span className="text-[#DD4A3D]">*</span>
            </label>
            <input
              className="border border-[#CBCBCB] rounded-md px-4 h-10 w-full"
              type="text"
              placeholder="Enter Password"
            />
          </div>

          {/* Company Name Input */}
          <div className="flex flex-col">
            <label className="text-[#6C25FF] bg-[#F7F8F9] w-max ml-1.5 px-1 mb-[-8px] z-10 text-sm font-medium">
              Company name <span className="text-[#DD4A3D]">*</span>
            </label>
            <input
              className="border border-[#CBCBCB] rounded-md px-4 h-10 w-full"
              type="text"
              placeholder="Enter Company name"
            />
          </div>

          {/* Agency Selection */}
          <div>
            <label className="text-sm text-[#1D2226]">
              Are you an Agency?<span className="text-[#DD4A3D]">*</span>
            </label>
            <div className="mt-2 flex items-center">
              <div className="flex items-center mr-4">
                <input
                  className="h-4 w-4 text-[#6C25FF] focus:ring-[#6C25FF] border-gray-300"
                  type="radio"
                  name="agency"
                />
                <label className="ml-2 text-sm">Yes</label>
              </div>
              <div className="flex items-center">
                <input
                  className="h-4 w-4 text-[#6C25FF] focus:ring-[#6C25FF] border-gray-300"
                  type="radio"
                  name="agency"
                />
                <label className="ml-2 text-sm">No</label>
              </div>
            </div>
          </div>
        </form>
      </div>

      <button className="bg-[#6C25FF] w-full h-12 flex items-center justify-center rounded-md text-white font-semibold" 
      onClick= {()=> setCurrentPage(4) }
      >
        Create Account
      </button>
    </div>
  );
};

export default Page3;



