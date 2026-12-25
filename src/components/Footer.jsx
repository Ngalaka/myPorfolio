import React from "react";
import FooterLogo from "./FooterLogo";
import FooterNev from "./FooterNev";
import FooterService from "./FooterService";
import FooterTalk from "./FooterTalk";

export default function Footer() {
  return (
    <>
      <div className="w-full h-auto bg-yellow-950 flex justify-between items-center gap-4 mt-10 px-12 py-8 ">
        <FooterLogo />
        <FooterNev />
        <FooterService />
        <FooterTalk />
      </div>
    </>
  );
}
