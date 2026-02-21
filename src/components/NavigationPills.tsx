"use client";

import { useState } from "react";
import { navigationPills } from "@/data/cardData";

export default function NavigationPills() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div
      className="flex gap-2 lg:gap-3 overflow-x-auto hide-scrollbar py-2 px-2 bg-[#FAFBFF] rounded-2xl lg:bg-transparent lg:rounded-none lg:py-0 lg:px-0 nav-pills-container"
    >
      {navigationPills.map((pill, index) => (
        <button
          key={pill}
          onClick={() => setActiveIndex(index)}
          className={`
            shrink-0 whitespace-nowrap transition-colors cursor-pointer font-semibold
            px-3 py-2 text-xs leading-4 rounded-[16px]
            lg:rounded-[32px] lg:px-4 lg:py-3 lg:text-base lg:leading-4
            ${
              index === activeIndex
                ? "bg-black text-white"
                : "bg-white text-[#1C2A33]"
            }
          `}
          style={
            index !== activeIndex
              ? { border: "1px solid rgba(0,100,224,0.2)" }
              : {}
          }
        >
          {pill}
        </button>
      ))}
    </div>
  );
}
