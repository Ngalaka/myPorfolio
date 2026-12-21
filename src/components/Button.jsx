import { button } from "@/lib/button";
import React from "react";
import ButtonList from "./ButtonList";

export default function Button() {
  return (
    <>
      <div className="flex justify-stretch items-center gap-4">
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
