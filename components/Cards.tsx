"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Roboto } from "next/font/google";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";

const roboto = Roboto({
  weight: "400",
  subsets: ["latin"],
});

const Images = [
  {
    src: "/people.png",
    subdesc: "NEW IMAGE MODEL",
    title: "WAN 2.2",
    subtitle: "WAN 2.2 Image generation",
    desc: "Generate complex images with the brand new and powerful WAM 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
    btnText: "Try WAN 2.2",
    url: "",
  },
  {
    src: "/bottle.png",
    subdesc: "OPEN SOURCE MODEL",
    title: "OPEN SOURCE",
    subtitle: "FLUX.1 Krea",
    desc: "We're making the weights to our FLUX.1 Krea model open-source. Download and run our model weights, read the technical report, or generate with it in Krea Image.",
    btnText: "Try WAN 2.2",
    url: "",
  },
];

const Cards = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const [current, setCurrent] = useState(0);
  const GAP = 24;

  useEffect(() => {
    const measure = () => {
      const w = containerRef.current?.offsetWidth ?? window.innerWidth;
      setContainerWidth(w);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const slideWidth = useMemo(() => {
    const computed = Math.round(
      Math.min(
        Math.max(containerWidth * 0.65, 360),
        Math.min(1100, containerWidth - 80)
      )
    );
    return (
      computed ||
      Math.round(Math.min(Math.max(window.innerWidth * 0.65, 360), 1200))
    );
  }, [containerWidth]);

  //total width
  const totalSlidesWidth = useMemo(() => {
    return Images.length * (slideWidth + GAP) - GAP;
  }, [slideWidth]);

  const translateX = useMemo(() => {
    if (totalSlidesWidth <= containerWidth) {
      return 0;
    }

    if (Images.length === 2) {
      if (current === 0) {
        return 0;
      } else {
        const maxPossibleTranslate = totalSlidesWidth - containerWidth;
        return Math.min(
          current * (slideWidth + GAP) - (containerWidth - slideWidth) / 2,
          maxPossibleTranslate
        );
      }
    }

    // For more than 2 slides
    const centerOffset = (containerWidth - slideWidth) / 2;
    const desired = current * (slideWidth + GAP) - centerOffset - 100;
    const maxTranslate = Math.max(0, totalSlidesWidth - containerWidth);

    return Math.min(Math.max(desired, 0), maxTranslate);
  }, [current, slideWidth, containerWidth, totalSlidesWidth]);
  const next = () => setCurrent((c) => (c + 1) % Images.length);
  const prev = () => setCurrent((c) => (c - 1 + Images.length) % Images.length);
  return (
    <section className={`py-12 px-8 ${roboto.className} `}>
      <div className="relative   " ref={containerRef}>
        {/* Visible viewport */}
        <div className="relative overflow-hidden">
          {/* Slides row */}
          <div
            className="flex items-stretch gap-[24px] transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${translateX}px)`,
              willChange: "transform",
            }}
          >
            {Images.map((img, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 rounded-3xl overflow-hidden relative bg-gray-200"
                style={{
                  width: slideWidth,
                  height: Math.min(500, Math.round(slideWidth * 0.6)),
                }}
              >
                <Image
                  src={img.src}
                  alt={img.title}
                  fill
                  className="object-cover"
                  sizes={`${slideWidth}px`}
                  priority={idx === 0}
                  placeholder="blur"
                  blurDataURL={img.url}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-6 flex flex-col justify-between text-white">
                  <div>
                    <p className="text-xs tracking-wider">{img.subdesc}</p>
                  </div>

                  <div className="text-center">
                    <h2 className="font-bold leading-[0.9] text-[clamp(3.5rem,6vw,8rem)]">
                      {img.title}
                    </h2>
                  </div>

                  <div className="flex  justify-between items-end">
                    <div>
                      <p className="text-3xl tracking-wide mb-3">
                        {img.subtitle}
                      </p>
                      <p className="max-w-[40ch] tracking-tighter text-md">
                        {img.desc}
                      </p>
                    </div>

                    <button className="bg-white text-black px-5 py-2 rounded-3xl font-semibold hover:opacity-90 transition">
                      {img.btnText}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Arrows */}
        <div className="text-end  space-x-2 mt-3">
          <button
            onClick={prev}
            aria-label="Previous"
            className=" bg-gray-100 p-1 rounded-full text-black hover:bg-black/70 dark:hover:bg-gray-600"
          >
            <MdKeyboardArrowLeft size={20} />
          </button>

          <button
            onClick={next}
            aria-label="Next"
            className=" bg-gray-100 p-1 rounded-full text-black  hover:bg-black/70 dark:hover:bg-gray-600"
          >
            <MdKeyboardArrowRight size={20} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-3">
          <div className="flex gap-2">
            {Images.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition ${
                  i === current ? "bg-black dark:bg-gray-300" : "bg-gray-300 dark:bg-black"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Cards;
