"use client";

import React from "react";

export default function SkillsSpecialList({ skillspecialObj }) {
  const Icon = skillspecialObj.icon;

  return (
    <li className="w-full border-t border-yellow-500 py-4">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {/* Skill Specialization Title */}
        <div className="flex justify-start items-center gap-3 sm:gap-4 p-2 sm:p-4">
          <span className="text-yellow-500 font-bold shrink-0">
            <Icon size={22} />
          </span>

          <span className="font-serif font-bold text-lg sm:text-xl lg:text-2xl">
            {skillspecialObj.skillspecial}
          </span>
        </div>

        {/* Skill Description */}
        <p className="text-sm sm:text-base leading-7 px-2 sm:px-4 md:py-4">
          {skillspecialObj.skillcomponent}
        </p>
      </div>
    </li>
  );
}
