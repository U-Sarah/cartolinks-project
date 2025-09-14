"use client";
import React from "react";
import { Roboto } from "next/font/google";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
// import { FaImages } from "react-icons/fa";
import { FaImage, FaPaintBrush } from "react-icons/fa";
import { HiVideoCamera } from "react-icons/hi2";
import { FaWandMagicSparkles } from "react-icons/fa6";
import { VscRadioTower } from "react-icons/vsc";
import { PiMicrophoneStageFill } from "react-icons/pi";
import { IoAccessibility } from "react-icons/io5";
import { LuTrainFrontTunnel } from "react-icons/lu";
import { MdKeyboardArrowDown } from "react-icons/md";

  const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
})

const Features = () => {
  const tools = [
    {
      icon: <FaImage size={25} />,
      title: "Image",
      desc: "Generate images with custom styles and ideogram.",
      category: "new",
      btnText: "Open",
      bgColor: "bg-gradient-to-br from-gray-500 to-gray-300",
    },
    {
      icon: <HiVideoCamera size={25} />,
      title: "Video",
      desc: "Generate videos with Halua, Pica, Ruthway, Luma and more.",
      category: "",
      btnText: "Open",
      bgColor: "bg-yellow-500",
    },
    {
      icon: <FaPaintBrush size={25} />,
      title: "Realtime",
      desc: "Realtime AI rendering on a canvas. Instand feedback loops.",
      category: "",
      btnText: "Open",
      bgColor: "bg-gradient-to-br from-cyan-500 to-cyan-200",
    },
    {
      icon: <FaWandMagicSparkles  size={25}/>,
      title: "Enhancer",
      desc: "Upscale and enhance images and videos up to 22K.",
      category: "new",
      btnText: "Open",
      bgColor: "bg-gradient-to-br from-black to-black/50",
    },
    {
      icon: <VscRadioTower  size={25}/>,
      title: "Edit",
      desc: "Add objects, change style, or expand photos and generations.",
      category: "new",
      btnText: "Open",
      bgColor: "bg-gradient-to-br from-purple-900 to-purple-200",
    },
    {
      icon: <PiMicrophoneStageFill size={25} />,
      title: "Video LipSync",
      desc: "Lip sync any video to any audio.",
      category: "new",
      bgColor: "bg-gradient-to-br from-green-800 to-green-200",
      btnText: "Open",
    },
    {
      icon: <IoAccessibility size={25} />,
      title: "Motion Transfer",
      desc: "Transfer motion to images and animate characters.",
      category: "new",
      btnText: "Open",
      bgColor: "bg-black dark:bg-white dark:text-black",
    },
    {
      icon: <LuTrainFrontTunnel />,
      title: "Train",
      desc: "Teach Krea to replicate your style, products, or chracters.",
      category: "",
      btnText: "Open",
      bgColor: "bg-black  dark:bg-white dark:text-black",
    },
  ];
  return (
    <section className={`py-10 px-6 ${roboto.className}`}>
      <div className="flex justify-between">
        <h2 className="font-semibold text-2xl">Generate</h2>
        <p className="text-blue-500 text-sm font-bold flex space-x-1 items-center">
          <MdKeyboardArrowDown className="w-6 h-6" /> <span>Show all </span>
        </p>
      </div>

      {/* tools section */}
      <div className="grid grid-cols-4 gap-6">
        {tools.map((tool, index) => (
          <div key={index}>
            <div className="flex justify-between items-center ">
              <div className="flex space-x-3 items-center">
                <div
                  className={`flex gap-2 items-center justify-center text-center cursor-pointer shadow-lg ${tool.bgColor} w-12 h-12 rounded-lg text-white `}
                >
                  {tool.icon}
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-lg tracking-tight ">
                    {tool.title}{" "}
                    {tool.category && (
                      <Badge
                        className={`text-center items-center justify-center  px-2 py-0.5 rounded-lg ${
                          tool.category === "new"
                            ? "bg-blue-700 text-white"
                            : ""
                        }`}
                      >
                        {tool.category.toUpperCase()}
                      </Badge>
                    )}
                  </h3>
                  <p className="text-gray-700 dark:text-white tracking-tighter max-w-[250px]">{tool.desc}</p>
                </div>
              </div>
              <Button className="bg-gray-300 rounded-2xl text-black">{tool.btnText}</Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
