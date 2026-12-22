import React from "react";
import ContactList from "./ContactList";
import MessageDetails from "./MessageDetails";
import Talk from "./Talk";

export default function ContactDetails() {
  return (
    <>
      <div className="w-full h-auto px-8 py-8">
        <h1 className=" text-5xl font-extrabold text-yellow-500 py-4">
          Let&apos;s Turn Ideas Into Reality.
        </h1>
        <p className="text-black text-xl">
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
        <div className="w-[50%] h-auto">
          <Talk />
          <div className="py-4">
            <ContactList />
          </div>
        </div>
        <div className="w-[50%] h-auto">
          <MessageDetails />
        </div>
      </div>
    </>
  );
}
