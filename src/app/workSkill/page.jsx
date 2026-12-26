import ServiceCard from "@/components/ServiceCard";
import Skills from "@/components/Skills";
import React from "react";

export default function Page() {
  return (
    <main className="w-full min-h-screen h-auto bg-white">
      <div className="w-full h-auto px-2 sm:px-4 md:px-6 lg:px-0">
        <Skills />
      </div>

      <div>
        <ServiceCard />
      </div>
    </main>
  );
}
