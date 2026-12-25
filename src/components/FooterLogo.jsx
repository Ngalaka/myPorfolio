import Image from "next/image";
import React from "react";
import { CiLinkedin } from "react-icons/ci";
import { FaInstagramSquare } from "react-icons/fa";
import { IoLogoFacebook, IoLogoWhatsapp } from "react-icons/io5";
import SocialLinks from "./SocialLinks";

export default function FooterLogo() {
  return (
    <>
      <div className="w-full sm:w-auto flex flex-col items-start">
        <div>
          <Image
            src="/image/nogtech.png"
            alt="NOGTECH training"
            width={100}
            height={100}
            className="h-8 w-8 rounded-lg object-cover sm:h-12 sm:w-12"
          />
        </div>

        <h1 className="text-white text-2xl md:text-3xl font-bold">
          Ngalaka Gift
        </h1>

        <h2 className="text-white font-semibold text-sm md:text-base">
          Full Stack Web Developer
        </h2>

        <div className="w-10 h-[3px] bg-yellow-500"></div>

        <div className="flex justify-start items-center gap-4 text-yellow-500 py-2">
          <SocialLinks />
        </div>
      </div>
    </>
  );
}
