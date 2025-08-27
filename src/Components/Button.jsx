import React from "react";

const Button = () => {
  return (
    <>
    <div>
      <button className="bg-[#6C25FF] w-[335px] h-[46px]  flex items-center justify-center  rounded-[6px] text-[#ffffff] font-semibold mb-[10px] ">
        {" "}
        Create Account{" "}
      </button>

      <button className="bg-[#6C25FF4B] w-[335px] h-[46px]  flex items-center justify-center rounded-[6px] text-[#1d2226ce] font-bold ">
        Already Registered? Login
      </button>
    </div>
      
    </>
  );
};

export default Button;
