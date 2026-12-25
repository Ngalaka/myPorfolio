import { skillsSpecial } from "@/lib/skillspecial";
import React from "react";
import SkillsSpecialList from "./SkillsSpecialList";
import { FaDownload } from "react-icons/fa6";
import { MdConnectWithoutContact } from "react-icons/md";
import Link from "next/link";

export default function SkillsSpecialization() {
  return (
    <div className="w-full py-6 sm:py-8">
      {/* Skills Specialization List */}
      <ul className="w-full">
        {skillsSpecial.map((special) => (
          <SkillsSpecialList key={special.id} skillspecialObj={special} />
        ))}
      </ul>

      {/* Action Buttons */}
      <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-4 border-t border-yellow-500 py-4 px-4">
        {/* View CV Button */}
        <Link
          href="/cv/cvdownload.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-50 min-h-12 flex justify-center items-center gap-3 font-bold bg-blue-900 text-white cursor-pointer px-4 py-3 rounded-lg hover:bg-yellow-500 transition"
        >
          <span className="text-yellow-500">
            <FaDownload size={18} />
          </span>
          View CV
        </Link>

        {/* Contact Button */}
        <Link
          href="/contact"
          className="w-full sm:w-50 min-h-12 flex justify-center items-center gap-3 font-bold bg-yellow-600 text-white cursor-pointer px-4 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          <span className="text-white">
            <MdConnectWithoutContact size={18} />
          </span>
          Contact me
        </Link>
      </div>
    </div>
  );
}
