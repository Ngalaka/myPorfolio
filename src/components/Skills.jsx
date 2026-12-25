import { skills } from "@/lib/skills";
import React from "react";
import SkillsList from "./SkillsList";

export default function Skills() {
  return (
    <div className="w-full h-auto p-4 sm:p-6 md:p-8 lg:p-12">
      {/* Skills Heading and Description */}
      <div className="w-full sm:w-[90%] md:w-[75%] lg:w-[50%] h-auto mx-auto">
        <h1 className="text-center text-3xl sm:text-4xl lg:text-5xl font-bold py-4 text-yellow-600">
          My Technical Skills & <span className="text-blue-900">Expertise</span>
        </h1>

        <p className="text-center text-sm sm:text-base leading-7">
          I specialize in modern web technologies to build responsive,
          interactive, and high-performance applications. I combine clean code
          and creative problem-solving to deliver scalable, user-focused digital
          solutions.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="w-full sm:w-[95%] md:w-[90%] lg:w-[80%] m-auto h-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <SkillsList
            key={skill.id}
            skillTypeObj={skill}
            imageObj={skill}
            answerObj={skill}
            progressObj={skill}
          />
        ))}
      </div>
    </div>
  );
}
