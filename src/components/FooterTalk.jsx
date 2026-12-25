import Link from "next/link";
import React from "react";

export default function FooterTalk() {
  return (
    <>
      <div className="w-full sm:w-auto">
        <h1 className="text-white font-bold text-xl">
          Let&apos;s Work Together
        </h1>

        <p className="w-full sm:w-80 text-white/80 text-sm font-bold">
          Have an idea, project, or skill you want to develop? Let&apos;s turn
          your ideas into reality through practical project building, hands-on
          training, and personalized mentorship. Together, we&apos;ll build,
          learn, and create something amazing.
        </p>

        <div className="py-2">
          <button className="w-30 h-auto text-white bg-yellow-500 cursor-pointer py-2 rounded-lg">
            <Link href="/contact">Hire Me</Link>
          </button>
        </div>
      </div>
    </>
  );
}
