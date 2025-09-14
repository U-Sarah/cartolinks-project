"use client";
import React from "react";
import { Roboto } from "next/font/google";
import { FaBook } from "react-icons/fa";
import { BsCreditCardFill } from "react-icons/bs";


  const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
})

const Gallery = () => {
  const items = [
    {
      icon: <FaBook />,
      name: "Legal",
    },
    {
      icon: <BsCreditCardFill />,
      name: "Pricing",
    },
  ];
  return (
      <section className={`px-8 ${roboto.className}`}>
      <div className="flex justify-between">
        <h2 className="font-semibold text-2xl">Gallery</h2>
        <div className="flex gap-2">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex space-x-2 bg-gray-300 text-black text-sm font-bold rounded-xl items-center px-2 py-1"
            >
              <p>{item.icon}</p>
              <p>{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
