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
    <div>
      <Link
        href={buttonObj.link}
        className={`w-50 h-auto py-2 px-4 border cursor-pointer font-bold rounded-3xl inline-block text-center ${colors[buttonObj.bg]} ${colors[buttonObj.color]}`}
      >
        {buttonObj.content}
      </Link>
    </div>
  );
}
