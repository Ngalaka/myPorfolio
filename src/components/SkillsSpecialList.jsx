"use client";
import React from "react";
export default function SkillsSpecialList({ skillspecialObj }) {
  const Icon = skillspecialObj.icon;
  return (
    <>
      <div className="">
        <li className="border-t border-yellow-500 py-4 flex flex-col justify-center items-stretch">
          <div className="grid grid-cols-2">
            <div className="flex justify-start items-center gap-4 p-4">
              <span className="text-yellow-500 font-bold">
                <Icon />
              </span>
              <span className="font-serif font-bold text-2xl text-center">
                {skillspecialObj.skillspecial}
              </span>
            </div>
            <p>{skillspecialObj.skillcomponent}</p>
          </div>
        </li>
      </div>
    </>
  );
}
