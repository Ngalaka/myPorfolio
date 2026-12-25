import { skillsSpecial } from "@/lib/skillspecial";
import React from "react";
import SkillsSpecialList from "./SkillsSpecialList";
import { FaDownload } from "react-icons/fa6";
import { MdConnectWithoutContact } from "react-icons/md";
import Link from "next/link";

export default function SkillsSpecialization() {
  return (
    <>
      <div className="py-8">
        <ul>
          {skillsSpecial.map((special) => (
            <SkillsSpecialList key={special.id} skillspecialObj={special} />
          ))}
        </ul>

        <div className="flex justify-center items-center gap-4 border-t  border-yellow-500 py-4">
          <button className="w-50 h-auto flex justify-center items-center gap-4 font-bold bg-blue-900 text-white  cursor-pointer px-6 py-3 rounded-lg hover:bg-yellow-500 transition ">
            <Link
              href="/cv/cvdownload.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex justify-center items-center gap-4"
            >
              <span className="text-yellow-500">
                <FaDownload size={18} />
              </span>
              View CV
            </Link>
          </button>

          <button className="w-50 h-auto  font-bold bg-yellow-600 text-white cursor-pointer  px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            <Link
              href="/contact"
              className="flex justify-center items-center gap-4 "
            >
              <span className="text-white">
                <MdConnectWithoutContact size={18} />
              </span>
              Contact me
            </Link>
          </button>
        </div>
      </div>
    </>
  );
}
