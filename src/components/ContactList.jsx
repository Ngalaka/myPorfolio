import { contactdetails } from "@/lib/contactdetail";
import React from "react";
import ContactDetailList from "./ContactDetailList";

export default function ContactList() {
  return (
    <>
      <div className="w-full lg:w-[30%] h-auto">
        <ul className="w-full flex flex-col gap-4">
          {contactdetails.map((contact) => (
            <ContactDetailList
              key={contact.id}
              nameObj={contact}
              valueObj={contact}
              imageObj={contact}
              altObj={contact}
            />
          ))}
        </ul>
      </div>
    </>
  );
}
