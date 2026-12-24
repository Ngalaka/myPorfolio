import Image from "next/image";
import React from "react";

export default function SkillsList({ imageObj, skillTypeObj, progressObj }) {
  return (
    <div>
      <div className=" flex flex-col justify-center items-center gap-8 py-4 shadow-xl scale-x-100 hover:scale-x-110 transition-transform duration-300">
        <div>
          <Image
            src={imageObj.image}
            width={100}
            height={100}
            alt={imageObj.image}
            className="w-20 h-20 rounded-full"
          />
        </div>
        <p className="font-bold text-xl text-blue-900 text-center">
          {skillTypeObj.skillType}
        </p>
        <button className="w-60 h-auto rounded-2xl bg-yellow-500 text-white font-bold text-[16px]">
          {progressObj.progress}
        </button>
      </div>
    </div>
  );
}
