import { button } from "@/lib/button";
import React from "react";
import Button from "./Button";
import Image from "next/image";

export default function Hero() {
  return (
    <>
      <div className="background">
        <div className="hero-overlay"></div>
        {/* content */}
        <div className="w-full h-auto flex justify-between items-center gap-4  px-24">
          <div className="">
            <h2 className="font-bold text-xl text-white"> HELLO I&apos;M</h2>
            <h1 className="font-bold text-6xl text-yellow-600">
              NGALAKA <span className="text-white"> GIFT</span>
            </h1>
            <p className="font-semibold text-3xl py-4 text-white">
              FULL-STACK DEVELOPER
            </p>
            <p className="w-120 h-auto text-xl  text-white py-4">
              I am a passionate Full-Stack Developer who builds modern,
              responsive, and user-friendly web applications. I turn creative
              ideas into functional digital solutions using modern technologies
              and clean code.
            </p>

            <div>
              <Button />
            </div>
          </div>

          <div className="w-[500px]  h-[500px] rounded-full">
            <Image
              src="/image/pic.jpeg"
              width={300}
              height={300}
              alt="Picture"
              className="w-[100%] h-[100%] object-cover my-8 "
            />
          </div>
        </div>
      </div>
    </>
  );
}
