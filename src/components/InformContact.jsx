import { details } from "@/lib/details";
import React from "react";
import InformList from "./InformList";

export default function InformContact() {
  return (
    <>
      <div>
        <ul>
          {details.map((detail) => (
            <InformList key={detail.id} contactObj={detail} />
          ))}
        </ul>
      </div>
    </>
  );
}
