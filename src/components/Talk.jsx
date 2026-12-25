import { talk } from "@/lib/talk";
import React from "react";
import TalkList from "./TalkList";

export default function Talk() {
  return (
    <div className="w-full h-auto bg-yellow-950 px-4 sm:px-6 md:px-8 lg:px-12 py-6 sm:py-8">
      {/* Heading */}
      <h2 className="text-white font-extrabold px-2 py-3 text-sm sm:text-base">
        Contact
      </h2>

      <h1 className="text-3xl sm:text-4xl lg:text-5xl text-white font-extrabold px-2 py-3">
        Let&apos;s <span className="text-yellow-500">talk.</span>
      </h1>

      {/* Description */}
      <p className="w-full lg:w-[70%] text-white px-2 py-3 text-sm sm:text-base lg:text-lg leading-7">
        Whether you&apos;re looking to hire a skilled developer or bring your
        next big idea to life, I&apos;m ready to collaborate. Let&apos;s create
        something exceptional together. Expect a response within 24 hours.
      </p>

      {/* Contact Details */}
      <div className="w-full sm:w-[90%] md:w-[75%] lg:w-120 h-auto py-6 sm:py-8 bg-yellow-950">
        <ul className="w-full">
          {talk.map((tal) => (
            <TalkList key={tal.id} idObj={tal} respObj={tal} />
          ))}
        </ul>
      </div>
    </div>
  );
}
