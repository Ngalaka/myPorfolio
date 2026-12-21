"use client";
import React from "react";
export default function InformList({ contactObj }) {
  const Icon = contactObj.icon;
  return (
    <>
      <div className="w-full h-auto bg-white border border-gray-200  p-4 ">
        <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 ">
          {/* Contact Icon and Information */}
          <div className="w-[300px] flex items-center gap-3">
            <span className="flex items-center justify-center w-10 h-auto"></span>
            <Icon className="text-2xl text-blue-600" />
            <span className="text-black  ">{contactObj.contact}</span>
          </div>

          {/* Contact Details */}
          <p className="text-black ">{contactObj.inform}</p>
        </li>
      </div>
    </>
  );
}
