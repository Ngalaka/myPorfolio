import Image from "next/image";
import React from "react";

export default function SkillsList({ imageObj, skillTypeObj, progressObj }) {
  return (
    <div className="w-full">
      <div className="w-full flex flex-col justify-center items-center gap-5 sm:gap-6 lg:gap-8 py-6 px-3 shadow-xl scale-100 hover:scale-105 transition-transform duration-300">
        {/* Skill Image */}
        <div>
          <Image
            src={imageObj.image}
            width={100}
            height={100}
            alt={skillTypeObj.skillType}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover"
          />
        </div>

        {/* Skill Name */}
        <p className="font-bold text-base sm:text-lg lg:text-xl text-blue-900 text-center">
          {skillTypeObj.skillType}
        </p>

        {/* Skill Progress */}
        <button className="w-full max-w-60 min-h-10 px-3 py-2 rounded-2xl bg-yellow-500 text-white font-bold text-sm sm:text-base">
          {progressObj.progress}
        </button>
      </div>
    </div>
  );
}
