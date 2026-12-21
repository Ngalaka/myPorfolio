import React from "react";

export default function ButtonList({ buttonObj, buttonBg, buttonColor }) {
  const colors = {
    orange: "bg-orange-600",
    red: "transparent",
    white: "text-white",
    black: "text-white",
  };
  return (
    <>
      <div>
        <button
          className={`w-50 h-auto py-2 border cursor-pointer font-bold rounded-3xl ${colors[buttonBg.bg]} ${colors[buttonBg.color]}`}
        >
          {buttonObj.content}
        </button>
      </div>
    </>
  );
}
