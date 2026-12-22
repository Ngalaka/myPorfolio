import React from "react";

export default function TalkList({ idObj, respObj }) {
  return (
    <>
      <li className="px-2 py-2">
        <div className="flex justify-between items-center gap-4">
          <div className="w-10 h-8 rounded-full text-yellow-500 bg-white font-bold flex flex-col justify-center items-center text-center">
            {idObj.id}
          </div>
          <p className="text-white">{respObj.responds}</p>
        </div>
      </li>
    </>
  );
}
