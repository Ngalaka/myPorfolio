import { contactdetails } from "@/lib/contactdetail";
import React from "react";
import ContactDetailList from "./ContactDetailList";

export default function ContactList() {
  return (
    <>
      <div className="w-[30%] h-auto">
        <ul>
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
