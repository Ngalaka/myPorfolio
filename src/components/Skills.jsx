import { skills } from "@/lib/skills";
import React from "react";
import SkillsList from "./SkillsList";

export default function Skills() {
  return (
    <div className="w-full h-auto p-12">
      <div className="w-[50%] h-auto mx-auto">
        <h1 className="text-center text-5xl font-bold py-4 text-yellow-600">
          My Technical Skills & <span className="text-blue-900">Expertise</span>
        </h1>

        <p className="text-center">
          I specialize in modern web technologies to build responsive,
          interactive, and high-performance applications. I combine clean code
          and creative problem-solving to deliver scalable, user-focused digital
          solutions.
        </p>
      </div>
      <div className="w-[80%] m-auto h-auto grid grid-cols-3  ">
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
