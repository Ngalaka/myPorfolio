import { skills } from "@/lib/skills";
import React from "react";
import SkillsList from "./SkillsList";

export default function Skills() {
  return (
    <div>
      <h1>Hello</h1>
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
