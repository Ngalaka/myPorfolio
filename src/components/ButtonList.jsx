import Link from "next/link";
import React from "react";

export default function ButtonList({ buttonObj }) {
  const colors = {
    orange: "bg-yellow-600",
    red: "bg-blue-950",
    white: "text-white",
    black: "text-white",
  };

  return (
    <div className="w-full sm:w-auto">
      <Link
        href={buttonObj.link}
        className={`w-full sm:w-50 h-auto py-2 px-4 border cursor-pointer font-bold rounded-3xl inline-block text-center text-sm md:text-base ${colors[buttonObj.bg]} ${colors[buttonObj.color]}`}
      >
        {buttonObj.content}
      </Link>
    </div>
  );
}
