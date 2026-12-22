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
      <div className="w-100 h-20 border bg-white border-yellow-500 px-12 py-2">
        <li>
          <div className="flex justify-between items-center gap-4">
            <div className="bg-yellow-500">
              <Image
                src={imageObj.image}
                width={100}
                height={100}
                alt={altObj.alt}
                className="w-10 h-10 rounded-full"
              />
            </div>
            <div className="flex flex-col justify-start items-center gap-4 text-black font-bold">
              <span>{nameObj.name}</span>
              <p>{valueObj.value}</p>
            </div>
          </div>
        </li>
      </div>
    </>
  );
}
