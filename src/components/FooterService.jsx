import React from "react";

export default function FooterService() {
  return (
    <>
      <div className="w-full sm:w-auto">
        <h1 className="text-white font-bold text-xl">Services</h1>

        <div className="flex justify-start items-center gap-8 py-2">
          <span className="w-[8px] h-[3px] block rounded-full bg-white"></span>
          <span className="text-white font-bold text-sm">Web Development</span>
        </div>

        <div className="flex justify-start items-center gap-8 py-2">
          <span className="w-[8px] h-[3px] block rounded-full bg-white"></span>
          <span className="text-white font-bold text-sm">Web Design</span>
        </div>

        <div className="flex justify-start items-center gap-8 py-2">
          <span className="w-[8px] h-[3px] block rounded-full bg-white"></span>
          <span className="text-white font-bold text-sm">Figma</span>
        </div>

        <div className="flex justify-start items-center gap-8 py-2">
          <span className="w-[8px] h-[3px] block rounded-full bg-white"></span>
          <span className="text-white font-bold text-sm">WordPress</span>
        </div>
      </div>
    </>
  );
}
