import React from "react";

export default function TalkList({ idObj, respObj }) {
  return (
    <li className="w-full px-2 sm:px-4 py-3">
      <div className="w-full flex justify-start items-center gap-3 sm:gap-4">
        {/* Number */}
        <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full text-yellow-500 bg-white font-bold flex justify-center items-center text-center text-sm sm:text-base">
          {idObj.id}
        </div>

        {/* Contact Response */}
        <p className="flex-1 text-white text-sm sm:text-base leading-6 break-words">
          {respObj.responds}
        </p>
      </div>
    </li>
  );
}
