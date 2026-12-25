import ContactDetails from "@/components/ContactDetails";
import React from "react";

export default function Page() {
  return (
    <main className="w-full min-h-screen h-auto bg-blue-20">
      <div className="w-full h-auto px-2 sm:px-4 md:px-6 lg:px-0">
        <ContactDetails />
      </div>
    </main>
  );
}
