
import React from "react";
import Testimonials from "./Testimonials";

export default function Testimonial() {
  return (
    <>
      <section className="w-full py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-5 bg-gray-100">

        <div className="w-full max-w-6xl mx-auto">

          {/* Section Heading */}
          <h2 className="text-2xl sm:text-3xl lg:text-3xl font-bold text-center mb-4 text-yellow-500">
            What Our Students Say
          </h2>

          {/* Section Description */}
          <p className="max-w-2xl mx-auto text-center text-sm sm:text-base text-gray-600 mb-8 sm:mb-10 leading-7">
            Hear directly from our students about their learning experiences.
          </p>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">

            {/* Student One */}
            <div className="w-full bg-white rounded-xl shadow-md overflow-hidden">
              <video
                controls
                preload="metadata"
                playsInline
                className="w-full h-64 sm:h-72 lg:h-80 object-cover"
              >
                <source src="/videos/daniel.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>

              <div className="p-4 sm:p-5">
                <h3 className="font-bold text-base sm:text-lg">
                  Mr Daniel Bassy
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm mt-1">
                  Full Stack Web Development Student
                </p>
              </div>
            </div>

            {/* Student Two */}
            <div className="w-full bg-white rounded-xl shadow-md overflow-hidden">
              <video
                controls
                preload="metadata"
                playsInline
                className="w-full h-64 sm:h-72 lg:h-80 object-cover"
              >
                <source src="/videos/david.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>

              <div className="p-4 sm:p-5">
                <h3 className="font-bold text-base sm:text-lg">
                  Mr David
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm mt-1">
                  Full Stack Web Development Student
                </p>
              </div>
            </div>

            {/* Student Three */}
            <div className="w-full bg-white rounded-xl shadow-md overflow-hidden">
              <video
                controls
                preload="metadata"
                playsInline
                className="w-full h-64 sm:h-72 lg:h-80 object-cover"
              >
                <source src="/videos/farida.MOV" type="video/quicktime" />
                Your browser does not support video playback.
              </video>

              <div className="p-4 sm:p-5">
                <h3 className="font-bold text-base sm:text-lg">
                  Miss Olamide
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm mt-1">
                  Full Stack Web Development Student
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Additional Testimonials */}
      <div className="w-full">
        <Testimonials />
      </div>
    </>
  );
}
