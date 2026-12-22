import { talk } from "@/lib/talk";
import React from "react";
import TalkList from "./TalkList";

export default function Talk() {
  return (
    <>
      <div className=" bg-yellow-950">
        <h2 className="text-white font-extrabold px-4 py-4">Contact</h2>
        <h1 className="text-5xl text-white font-extrabold px-4 py-4  ">
          Let&apos;s <span className="text-yellow-500">talk.</span>
        </h1>
        <p className="text-white px-4 py-4">
          Whether you&apos;re looking to hire a skilled developer or bring your
          next big idea to life, I&apos;m ready to collaborate. Let&apos;s
          create something exceptional together. Expect a response within 24
          hours.
        </p>

        <div className="w-120 h-auto py-8 bg-yellow-950 ">
          <ul>
            {talk.map((tal) => (
              <TalkList key={tal.id} idObj={tal} respObj={tal} />
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
