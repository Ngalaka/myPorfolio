"use client";
import React from "react";

export default function InformList({ contactObj }) {
  const Icon = contactObj.icon;

  return (
    <>
      <div className="w-full h-auto bg-white border border-yellow-500 shadow-sm shadow-yellow-600 p-4">
        <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          {/* Contact Icon and Information */}
          <div className="w-full sm:w-[300px] flex items-center gap-3">
            <Icon className="text-2xl text-yellow-600 shrink-0" />

            <span className="text-yellow-600 font-bold break-words">
              {contactObj.contact}
            </span>
          </div>

          {/* Contact Details */}
          <p className="w-full sm:w-auto text-black break-words">
            {contactObj.inform}
          </p>
        </li>
      </div>
    </>
  );
}
