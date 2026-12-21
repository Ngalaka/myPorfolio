import React from "react";
import ContactList from "./ContactList";
import MessageDetails from "./MessageDetails";

export default function ContactDetails() {
  return (
    <>
      <div className="w-full h-auto ">
        <h1 className="text-white text-6xl">
          Let&apos;s Turn Ideas Into Reality.
        </h1>
        <p className="text-white/60 text-xl">
          Have a project in mind? Whether you&apos;re looking to build a
          powerful full-stack web application, create a modern and responsive
          website, or improve an existing digital product, I&apos;m ready to
          help. I specialize in transforming ideas into functional,
          user-friendly digital experiences. Let&apos;s discuss your goals,
          explore possibilities, and create something exceptional together. Have
          an idea? Let&apos;s make it happen. Drop me a message, and I&apos;ll
          get back to you within 24 hours.
        </p>
      </div>
      <div className="w-full flex justify-between items-center gap-4 py-8 px-24">
        <ContactList />
        <MessageDetails />
      </div>
    </>
  );
}
