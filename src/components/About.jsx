"use client";
import Image from "next/image";
import React from "react";
import InformContact from "./InformContact";
import SkillsSpecialization from "./SkillsSpecialization";

export default function About() {
  return (
    <>
      <div className="w-full h-auto flex justify-center items-center gap-4">
        <div className="w-full max-w-[500px] h-auto flex flex-col justify-center items-center px-6  mx-auto lg:my-24">
          <div className="w-[500px]  h-[500px] rounded-full ">
            <Image
              src="/image/pic.jpeg"
              width={300}
              height={300}
              alt="Picture"
              className="w-[80%] h-[80%] object-cover rounded-full "
            />
            <div className="text-center py-4">
              <h1 className="text-5xl text-blue-900 font-extrabold">
                Gift Ngalaka
              </h1>
              <span className="text-xl text-yellow-500 font-extrabold">
                Freelance in Web Development
              </span>
            </div>
          </div>

          <div>
            <SkillsSpecialization />
          </div>
        </div>

        <div className="w-[50%] min-h-[140vh] flex flex-col justify-center items-center py-8">
          <h2 className="text-2xl font-bold text-yellow-500">
            About <span className="text-blue-950">Me</span>{" "}
          </h2>
          <h1 className="text-6xl font-extrabold text-yellow-500">
            Who <span className="text-blue-950">Am I</span>
          </h1>

          <p className=" font-bold text-black py-4 text-xl leading-8">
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
            constantly learning, exploring new technologies, and improving my
            skills to build scalable applications that make a difference.
          </p>
          <div>
            <InformContact />
          </div>
        </div>
      </div>
    </>
  );
}
