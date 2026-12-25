import React from "react";

export default function FooterNev() {
  return (
    <>
      <div className="w-full sm:w-auto">
        <h1 className="text-white font-bold text-xl">Quick Links</h1>

        <div className="flex justify-start items-center gap-8 py-2">
          <span className="w-[8px] h-[3px] block rounded-full bg-white"></span>
          <span className="text-white font-bold text-sm">About</span>
        </div>

        <div className="flex justify-start items-center gap-8 py-2">
          <span className="w-[8px] h-[3px] block rounded-full bg-white"></span>
          <span className="text-white font-bold text-sm">Services</span>
        </div>

        <div className="flex justify-start items-center gap-8 py-2">
          <span className="w-[8px] h-[3px] block rounded-full bg-white"></span>
          <span className="text-white font-bold text-sm">Testimonial</span>
        </div>

        <div className="flex justify-start items-center gap-8 py-2">
          <span className="w-[8px] h-[3px] block rounded-full bg-white"></span>
          <span className="text-white font-bold text-sm">Contact</span>
        </div>
      </div>
    </>
  );
}
