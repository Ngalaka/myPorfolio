import { details } from "@/lib/details";
import React from "react";
import InformList from "./InformList";

export default function InformContact() {
  return (
    <>
      <div className="w-full h-auto">
        <ul className="w-full flex flex-col gap-3">
          {details.map((detail) => (
            <InformList key={detail.id} contactObj={detail} />
          ))}
        </ul>
      </div>
    </>
  );
}
