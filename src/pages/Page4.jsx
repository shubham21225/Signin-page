
import React from 'react';

import ellipse from '../assets/Ellipse 114@2x.png';
import group from '../assets/group.png';

const Page4 = () => {
  return (
    <>
      <div className="w-[375px] h-[812px] border border-[#dfe1e2] bg-[#F7F8F9] text-[#1D2226] pb-[41px] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#FFFFFF] h-[68px] w-full pl-[15px] pt-[27px] pb-[19px] text-[18px] px-[20px] font-medium shadow-[0px_3px_6px_#00000007] ">
          <h5>Account Setting</h5>
        </div>

        {/* Profile Section */}
        <div className="px-[20px]  pb-[30px] border-b-3 border-[#c4c4c44d] border-dotted ">
          <div>
            <div className="flex gap-5 py-[30px]">
              
              <div className="relative">
                {/* Profile Image */}
                <img
                  className="h-[76px] w-[76px] rounded-full "
                  src={ellipse}
                  alt="Profile"
                />

                {/* Small Group Icon */}
                <img
                  className="h-[23px] w-[21px] rounded-full  absolute right-0 bottom-1"
                  src={group}
                  alt="Group Icon"
                />
              </div>

              <div>
                <h4 className="font-medium">Maeey Doe</h4>
                <p>Marry@Gmail.com</p>
              </div>
            </div>

            <p className="text-sm  ">
              Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing <br /> Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut <br /> Labore Et Dolore Magna Aliquyam Erat, Sed Diam
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page4;
