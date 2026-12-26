"use client";
import { skillservice } from "@/lib/skillservice";
import Image from "next/image";
import React, { useState } from "react";

export default function ServiceCard() {
  const [selectedId, setSelectedId] = useState(null);

  // Function to handle click
  function handleClick(id) {
    setSelectedId(id !== selectedId ? id : null);
  }

  return (
    <>
      <div
        className="w-[80%] m-auto h-auto grid grid-cols-4 gap-2
                      lg:grid-cols-4
                      md:grid-cols-2
                      sm:grid-cols-2
                      max-sm:grid-cols-1
                      max-sm:w-[90%]"
      >
        {skillservice.map((item) => (
          <div
            key={item.id}
            onClick={() => handleClick(item.id)}
            className={`${
              item.id === selectedId
                ? "bg-white text-black"
                : "bg-white text-yellow-500"
            } w-full h-50 shadow-lg flex flex-col justify-center items-center gap-2 p-4
               max-sm:h-auto max-sm:min-h-[180px]
               md:h-50`}
          >
            {item.id === selectedId ? (
              <div>
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex flex-col justify-center items-center">
                  <Image
                    src={item.image}
                    width={100}
                    height={100}
                    alt="course"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </div>

                <p className="text-center font-bold text-xl max-sm:text-lg">
                  {item.course}
                </p>
              </div>
            ) : (
              <div>
                <div className="w-10 h-10 bg-yellow-500 rounded-full flex flex-col justify-center items-center">
                  <Image
                    src={item.image1}
                    width={100}
                    height={100}
                    alt="course"
                    className="w-10 h-10 rounded-full object-cover text-center"
                  />
                </div>

                <p className="text-center font-bold text-xl max-sm:text-lg">
                  {item.course2}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
