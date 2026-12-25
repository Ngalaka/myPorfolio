import React from "react";

export default function Testimonials() {
  return (
    <div className="w-full sm:w-[95%] md:w-[90%] lg:w-[80%] h-auto px-4 sm:px-6 py-6 sm:py-8 mx-auto">
      {/* Section Heading */}
      <h1 className="text-center text-2xl sm:text-3xl lg:text-4xl font-bold text-yellow-500 font-sans py-4">
        Testimonials
      </h1>

      {/* Testimonial One */}
      <div className="w-full py-5 border-b border-yellow-500">
        <span className="block font-bold text-lg sm:text-xl text-black/70 text-center mb-3">
          Tonton Python & Django API Web Developer in Loctech
        </span>

        <p className="text-sm sm:text-base leading-7 text-gray-700 text-justify">
          Ngalaka is a talented and highly capable developer who consistently
          demonstrates professionalism, initiative, and a strong passion for his
          work. He is the kind of teammate who brings value not only through his
          technical expertise but also through his positive attitude and
          dedication to collective success.
        </p>
      </div>

      {/* Testimonial Two */}
      <div className="w-full py-5 border-b border-yellow-500">
        <span className="block font-bold text-lg sm:text-xl text-black/70 text-center mb-3">
          Obel Software Development in Loctech Training Institute
        </span>

        <p className="text-sm sm:text-base leading-7 text-gray-700 text-justify">
          Ngalaka Gift is a professional in HTML, CSS, JavaScript, React,
          Next.js and modern frontend frameworks, including backend development
          and database management. His curiosity, problem-solving abilities,
          willingness to learn, and commitment to improving his technical skills
          reflect his promising potential as a Full-Stack Developer.
        </p>
      </div>

      {/* Testimonial Three */}
      <div className="w-full py-5 border-b border-yellow-500">
        <span className="block font-bold text-lg sm:text-xl text-black/70 text-center mb-3">
          Roland Web Developer Jenga Tech Abia State, Nigeria
        </span>

        <p className="text-sm sm:text-base leading-7 text-gray-700 text-justify">
          Exceptional talent and dedication are the first qualities that come to
          mind when I think of Natasha. I had the pleasure of working with him
          for over a year as fellow frontend and backend developers on the same
          team at Jenga Tech. During that time, I was consistently impressed by
          his technical abilities, work ethic, and commitment to excellence.
        </p>
      </div>

      {/* Testimonial Four */}
      <div className="w-full py-5">
        <span className="block font-bold text-lg sm:text-xl text-black/70 text-center mb-3">
          Olamide Farida Student of Nogtech Training Institute
        </span>

        <p className="text-sm sm:text-base leading-7 text-gray-700 text-justify">
          As Gift Ngalaka instructor in Full-Stack Web Development, I have been
          impressed by his dedication, learning ability, and approach to solving
          technical challenges. Throughout his training, he has demonstrated a
          growing ability to think critically, develop effective solutions, and
          turn ideas and web designs into functional, responsive applications.
        </p>
      </div>
    </div>
  );
}
