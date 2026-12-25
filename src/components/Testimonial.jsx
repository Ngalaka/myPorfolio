import React from "react";
import Testimonials from "./Testimonials";

export default function Testimonial() {
  return (
    <>
      <section className="w-full py-16 px-5 bg-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4 text-yellow-500">
            What Our Students Say
          </h2>

          <p className="text-center text-gray-600 mb-10">
            Hear directly from our students about their learning experiences.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Student One */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <video
                controls
                preload="metadata"
                playsInline
                className="w-full h-80 object-cover"
              >
                <source src="/videos/daniel.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>

              <div className="p-5">
                <h3 className="font-bold text-lg">Mr Daniel Bassy</h3>
                <p className="text-gray-600 text-sm">
                  Full Stack Web Development Student
                </p>
              </div>
            </div>

            {/* Student Two */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <video
                controls
                preload="metadata"
                playsInline
                className="w-full h-80 object-cover"
              >
                <source src="/videos/david.mp4" type="video/mp4" />
              </video>

              <div className="p-5">
                <h3 className="font-bold text-lg">Mr David</h3>
                <p className="text-gray-600 text-sm">
                  Full Stack Web Development Student
                </p>
              </div>
            </div>

            {/* Student Three */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <video
                controls
                preload="metadata"
                playsInline
                className="w-full h-80 object-cover"
              >
                <source src="/videos/farida.MOV" type="video/mp4" />
              </video>

              <div className="p-5">
                <h3 className="font-bold text-lg">Miss Olamide</h3>
                <p className="text-gray-600 text-sm">
                  Full Stack Web Development Student
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div>
        <Testimonials />
      </div>
    </>
  );
}
