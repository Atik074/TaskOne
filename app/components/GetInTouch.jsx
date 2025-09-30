"use client"   
import { IoMdArrowForward } from "react-icons/io";


const GetInTouch = () => {
  return (
    <div className="bg-white my-12 p-8 md:px-[120px] rounded mx-auto max-w-6xl">
      <div className="bg-[#0058FF] border rounded">
        <h2 className="text-[18px] md:text-4xl text-center mb-16 font-bold text-[#1B1743]">
          Get In Touch
        </h2>
        <p className="text-[#FFFFFF] font-normal text-[18px]">Contact us now to enquire our plumbing services, whether you have a commercial project that requires support, or a domestic plumbing task that needs the attention of a trusted professional.</p>
        <button className="w-[210px] h-[30px] font-bold leading-[30px] tracking-[-1%] text-[#0058FF]">Book a Professional Plumber <IoMdArrowForward className="text-[#0058FF]"/>
 </button>

      </div>
    </div>
  );
};

export default GetInTouch;
