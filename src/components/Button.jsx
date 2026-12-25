import { button } from "@/lib/button";
import React from "react";
import ButtonList from "./ButtonList";

export default function Button() {
  return (
    <>
      <div className="w-full flex flex-col sm:flex-row justify-center lg:justify-stretch items-center gap-4">
        {button.map((butt) => (
          <ButtonList
            key={butt.id}
            buttonObj={butt}
            buttonBg={butt}
            buttonColor={butt}
          />
        ))}
      </div>
    </>
  );
}
