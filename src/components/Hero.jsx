import { button } from "@/lib/button";
import React from "react";
import Button from "./Button";
import Image from "next/image";

export default function Hero() {
  return (
    <>
      <div className="w-full h-auto">
        <div className="w-full h-auto flex flex-col md:flex-col lg:flex-row justify-between items-center gap-8 lg:gap-4 px-6 md:px-12 lg:px-24">
          {/* Hero Content */}
          <div className="w-full lg:w-auto text-center lg:text-left">
            <h2 className="font-bold text-xl text-yellow-600">
              HELLO I&apos;M
            </h2>

            <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-yellow-600">
              NGALAKA <span className="text-blue-950"> GIFT</span>
            </h1>

            <p className="font-semibold text-xl sm:text-2xl md:text-3xl py-4 text-blue-950">
              FULL-STACK DEVELOPER
            </p>

            <p className="w-full lg:w-120 h-auto text-base md:text-lg lg:text-xl text-black py-4">
              I am a passionate Full-Stack Developer who builds modern,
              responsive, and user-friendly web applications. I turn creative
              ideas into functional digital solutions using modern technologies
              and clean code.
            </p>

            <div className="flex justify-center lg:justify-start">
              <Button />
            </div>
          </div>

          {/* Hero Image */}
          <div className="w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] rounded-full shrink-0">
            <Image
              src="/image/pic.jpeg"
              width={300}
              height={300}
              alt="Picture"
              className="w-full h-full object-cover my-8"
            />
          </div>
        </div>
      </div>
    </>
  );
}
