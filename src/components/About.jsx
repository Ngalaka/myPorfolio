
"use client";
import Image from "next/image";
import React from "react";
import InformContact from "./InformContact";
import SkillsSpecialization from "./SkillsSpecialization";

export default function About() {
  return (
    <>
      <div className="w-full h-auto flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-4">

        {/* LEFT SECTION */}
        <div className="w-full max-w-[500px] h-auto flex flex-col justify-center items-center px-6 mx-auto lg:my-24">

          <div className="w-full max-w-[500px] h-auto flex flex-col items-center">

            <div className="w-full max-w-[500px] h-auto flex justify-center">
              <Image
                src="/image/pic.jpeg"
                width={300}
                height={300}
                alt="Picture"
                className="w-[80%] h-auto aspect-square object-cover rounded-full"
              />
            </div>

            <div className="text-center py-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl text-blue-900 font-extrabold">
                Gift Ngalaka
              </h1>

              <span className="text-base md:text-lg lg:text-xl text-yellow-500 font-extrabold">
                Freelance in Web Development
              </span>
            </div>

          </div>

          <div className="w-full">
            <SkillsSpecialization />
          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="w-full lg:w-[50%] min-h-0 lg:min-h-[140vh] flex flex-col justify-center items-center py-8 px-6 md:px-10 lg:px-0">

          <h2 className="text-xl md:text-2xl font-bold text-yellow-500">
            About <span className="text-blue-950">Me</span>
          </h2>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-yellow-500 text-center">
            Who <span className="text-blue-950">Am I</span>
          </h1>

          <p className="font-bold text-black py-4 text-base md:text-lg lg:text-xl leading-7 lg:leading-8">
            Hello, &apos;m Ngalaka Gift, a passionate Full-Stack Developer
            specializing in building modern, responsive, user-friendly, and
            interactive web applications. I have a strong passion for
            transforming ideas into functional digital experiences. I specialize
            in JavaScript technologies across the MERN Stack, working on both
            frontend and backend development to create seamless and efficient
            web solutions. My technical expertise includes HTML, CSS, Tailwind
            CSS, JavaScript, React.js, and Next.js, alongside backend
            technologies within the MERN ecosystem. I enjoy solving complex
            problems, writing clean and maintainable code, and developing
            elegant solutions that deliver meaningful user experiences. I am
            constantly learning, exploring new technologies, and improving
            my skills to build scalable applications that make a difference.
          </p>

          <div className="w-full">
            <InformContact />
          </div>

        </div>

      </div>
    </>
  );
}
