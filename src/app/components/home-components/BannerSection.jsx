"use client";
import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";

export default function BannerSection() {
  let [modal, setModal] = useState(false);

  let openEnquireModal = () => {
    console.log("Enquire now button clicked");
  };

  return (
    <>
      <div
        className={`w-[350px] duration-300 fixed ${modal ? "top-[50%]" : "top-[-1000px]"} left-[50%] transform -translate-x-1/2 -translate-y-1/2 z-20`}
      >
        <form className="bg-white p-6 rounded shadow-md">
          <h2 className="text-2xl font-bold relative mb-4">
            Enquire Now
            <button
              type="button"
              onClick={() => setModal(false)}
              className="absolute top-0 right-0 text-gray-500 hover:text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              <IoMdClose />
            </button>
          </h2>
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-700"
            >
              Message
            </label>
            <textarea
              id="message"
              rows="4"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Submit
          </button>
        </form>
      </div>
      <section className="relative bg-[url('https://pinnacle-khaki.vercel.app/mediaFiles/Gallery/project/1.webp')] bg-cover bg-center h-screen w-full">
        <div className="absolute inset-0 bg-black/50 z-0"></div>

        <div className="relative z-10 max-w-[1280px] mx-auto h-full flex flex-col items-center justify-center gap-6 px-4">
          <h1 className="text-4xl md:text-5xl text-white font-bold text-center leading-tight max-w-[900px]">
            A New Benchmark for 3/4/5 BHK
            <br />
            Luxury Apartments in Mohali
          </h1>
          <p className="text-lg md:text-xl text-gray-200 text-center max-w-[800px] leading-relaxed">
            Crafted by STJ Group and exclusively marketed by Realty Nivesh, The
            Pinnacle brings you world-class amenities, iconic skywalks, and
            unmatched elegance across every square foot.
          </p>
          <button
            onClick={() => setModal(true)}
            className="bg-white hover:bg-gray-100 text-[#003253] font-semibold py-3 px-8 rounded shadow-md transition duration-300"
          >
            Enquire Now
          </button>
        </div>
      </section>
    </>
  );
}
