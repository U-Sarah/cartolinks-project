"use client";
import React from "react";
import { useState } from "react";
import Image from "next/image";
import { Roboto } from "next/font/google";
// import { UseThemeProps } from "next-themes";
import { MdKeyboardArrowDown } from "react-icons/md";
import { GoHomeFill } from "react-icons/go";
import { FaImage, FaPaintBrush } from "react-icons/fa";
import { HiVideoCamera } from "react-icons/hi2";
import { FaWandMagicSparkles } from "react-icons/fa6";
import { VscRadioTower } from "react-icons/vsc";
import { IoIosNotifications } from "react-icons/io";
import { IoIosSunny } from "react-icons/io";
import { IoMoonOutline } from "react-icons/io5";
import { FaFolder } from "react-icons/fa6";
import { LuHeadset } from "react-icons/lu";


  const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
})
const Header = () => {
  const [isDark, setIsDark] = useState<boolean>(false);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };





  const HeadItems = [
    {
      icon: <GoHomeFill />,
      title: "Home",
      isActive: true,
    },
    {
      icon: <FaImage />,
      title: "Book",
      isActive: false,
    },
    {
      icon: <HiVideoCamera />,
      title: "Video",
      isActive: false,
    },
    {
      icon: <FaWandMagicSparkles />,
      title: "Art",
      isActive: false,
    },
    {
      icon: <FaPaintBrush />,
      title: "Write",
      isActive: false,
    },
    {
      icon: <VscRadioTower />,
      title: "Podcast",
      isActive: false,
    },
    {
      icon: <FaFolder />,
      title: "Docs",
      isActive: false,
    },
  ];

  const items = [
    {
      icon: <FaImage />,
      title: "Gallery",
    },
    {
      icon: <LuHeadset />,
      title: "Support",
    },
  ];

  
  return (
    <nav className={`flex justify-between items-center px-2 ${roboto.className} `}>
      <div className="flex space-x-4 px-3">
        <Image
          src="/icon.jpeg"
          alt="Cartolinks Logo"
          width={10}
          height={10}
          className="w-9 h-9 rounded-xl"
          // placeholder="blur"
        />
        <div className="flex items-center space-x-1 cursor-pointer">
          <Image
            src="/gradient.jpg"
            alt=""
            width={8}
            height={8}
            className="w-6 h-6 rounded-full"
            // placeholder="blur"
          />
          <p className="text-gray-700 dark:text-white text-sm">benevolenttrimbllebot</p>
          <MdKeyboardArrowDown size={20} />
        </div>
      </div>

      {/* middle content */}
      <div className="bg-gray-100 dark:bg-gray-600 rounded-xl px-3 py-3 mt-3">
        <div className="flex space-x-6 items-center">
          {HeadItems.map((item, index) => (
            <div key={index} className="flex items-center justify-center w-8 h-8  transition-all duration-200">
              <p
                className={`${
                  item.isActive ? "bg-white dark:bg-gray-800 px-3 py-2 rounded-lg " : ""
                } dark:text-white `}
              >
                {" "}
                {item.icon}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* right side */}
      <div className="flex items-center space-x-3">
        <div className="flex space-x-2 ">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-2 py-2 rounded-lg font-bold"
            >
              <p className="w-4 h-4 dark:text-white">{item.icon}</p>
              <p className="text-sm dark:text-white">{item.title}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center">
          <span className="mx-2 bg-gray-100 dark:bg-gray-800 p-2 rounded-xl transition-colors duration-200">
            <IoIosNotifications className="text-gray-700  dark:text-gray-300" />
          </span>

          {/* dark mode toggle */}
          <span onClick={toggleDarkMode} className="mx-2 bg-gray-100 dark:bg-gray-800 p-2 rounded-xl transition-colors duration-200 hover:bg-gray-200 " aria-label="Toggle dark mode">
            {isDark ? (
              <IoMoonOutline className="text-gray-700  dark:text-gray-300" />
            ): <IoIosSunny className="text-gray-700  dark:text-gray-300" />}
          </span>
          
        </div>
        <div className="flex items-center">
          <Image
            src="/gradient.jpg"
            alt=""
            width={8}
            height={8}
            className="w-8 h-8 rounded-full"
            // placeholder="blur"
          />
        </div>
      </div>
    </nav>
  );
};

export default Header;
