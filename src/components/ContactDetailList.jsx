"use client";
import Image from "next/image";
import React from "react";

export default function ContactDetailList({
  nameObj,
  valueObj,
  imageObj,
  altObj,
}) {
  return (
    <>
      <div className="w-full sm:w-100 h-auto min-h-20 border bg-white border-yellow-500 px-4 sm:px-8 lg:px-12 py-2">
        <li>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <div className="bg-yellow-500 shrink-0">
              <Image
                src={imageObj.image}
                width={100}
                height={100}
                alt={altObj.alt}
                className="w-10 h-10 rounded-full"
              />
            </div>

            <div className="w-full flex flex-col justify-start items-center sm:items-start gap-2 sm:gap-4 text-black font-bold text-sm md:text-base">
              <span className="text-center sm:text-left">{nameObj.name}</span>

              <p className="text-center sm:text-left break-words">
                {valueObj.value}
              </p>
            </div>
          </div>
        </li>
      </div>
    </>
  );
}
