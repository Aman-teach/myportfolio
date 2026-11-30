"use client";
import {
  useScroll,
  useTransform,
  motion,
} from "motion/react";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({
  data,
  title = "Experience",
  description = "A timeline of my work, agency projects, and client productions.",
}: {
  data: TimelineEntry[];
  title?: string;
  description?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full font-sans"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto pt-6 sm:pt-12 px-3 md:px-8 lg:px-10">
        <h2 className="text-2xl md:text-4xl font-semibold mb-2 text-gray-900 dark:text-gray-100 max-w-4xl tracking-[-1px] md:tracking-[-2px]">
          {title}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base max-w-md">
          {description}
        </p>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto py-10">
        {data.map((item, index) => (
          <div
            key={index}
            className={`flex justify-start ${index !== 0 ? 'pt-8 sm:pt-10 md:pt-16' : 'py-4'} md:gap-10`}
          >
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="hidden h-10 absolute left-3 md:left-3 w-10 rounded-full bg-white md:flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-neutral-200 border border-neutral-300 p-2" />
              </div>
              <h3 className="hidden md:block text-md md:pl-20 md:text-xl text-neutral-500 ">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-3 pr-4 md:pl-4 w-full">
              <h3 className="md:hidden block text-sm mb-1 text-left text-neutral-500">
                {item.title}
              </h3>
              {item.content}{" "}
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="hidden md:block absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 to-transparent to-[99%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0  w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};
