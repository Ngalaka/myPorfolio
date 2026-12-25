
import React from "react";
import { LuMessageSquareCode } from "react-icons/lu";

export default function MessageDetails() {
  return (
    <div className="w-full h-auto bg-white text-black border border-yellow-500 p-4 sm:p-6 md:p-12 shadow-yellow-500 shadow-sm">

      <div className="w-full">

        <h1 className="text-center font-bold text-yellow-500 text-xl md:text-2xl mb-6">
          Send us a message
        </h1>

        <form className="w-full space-y-4">

          {/* Name and Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-bold">
                Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Joe"
                required
                autoComplete="name"
                className="w-full py-3 px-3 border border-gray-300 rounded-xl outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-bold">
                Email <span className="text-red-500">*</span>
              </label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                required
                autoComplete="email"
                className="w-full py-3 px-3 border border-gray-300 rounded-xl outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

          </div>

          {/* Subject */}
          <div className="flex flex-col gap-2">

            <label htmlFor="subject" className="font-bold">
              Subject <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              id="subject"
              name="subject"
              required
              placeholder="Project inquiry and mentorship"
              className="w-full py-3 px-3 border border-gray-300 rounded-xl outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

          </div>

          {/* Message */}
          <div className="flex flex-col gap-2">

            <label htmlFor="message" className="font-bold">
              Message <span className="text-red-500">*</span>
            </label>

            <textarea
              id="message"
              name="message"
              rows={6}
              required
              placeholder="Write your message here..."
              className="w-full py-3 px-3 border border-gray-300 rounded-xl outline-none resize-y focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

          </div>

          {/* Submit Button */}
          <div className="w-full md:w-100 h-auto mx-auto">

            <button
              type="submit"
              className="w-full md:w-100 h-auto py-4 rounded-xl text-white font-bold cursor-pointer bg-yellow-500 flex justify-center items-center gap-4"
            >
              Send Message

              <span>
                <LuMessageSquareCode />
              </span>

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}
