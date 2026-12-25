import React from "react";
import FooterLogo from "./FooterLogo";
import FooterNev from "./FooterNev";
import FooterService from "./FooterService";
import FooterTalk from "./FooterTalk";

export default function Footer() {
  return (
    <>
      <div className="w-full h-auto bg-yellow-950 flex flex-col sm:grid sm:grid-cols-2 lg:flex lg:flex-row justify-between items-start lg:items-center gap-8 lg:gap-4 mt-10 px-6 md:px-10 lg:px-12 py-8">
        <FooterLogo />

        <FooterNev />

        <FooterService />

        <FooterTalk />
      </div>
    </>
  );
}
