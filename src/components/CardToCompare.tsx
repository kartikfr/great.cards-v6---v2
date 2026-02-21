"use client";

import Image from "next/image";

interface CardToCompareProps {
  name: string;
  image: string;
  shine: string;
}

export default function CardToCompare({ name, image, shine }: CardToCompareProps) {
  return (
    <div className="flex items-center gap-2 lg:gap-5 flex-1 min-w-0">
      {/* Card image with skew effect */}
      <div
        className="relative shrink-0 rounded-[5px] overflow-hidden w-12 h-8 lg:w-[104px] lg:h-[69px]"
        style={{
          transform: "skewY(-0.27deg)",
          border: "0.2px solid rgba(255,255,255,0.2)",
        }}
      >
        {/* Blurred background */}
        <div className="absolute inset-0 opacity-20" style={{ filter: "blur(12.85px)", borderRadius: "2.4px" }}>
          <Image src={image} alt="" width={104} height={69} className="w-full h-full object-cover" />
        </div>
        <Image
          src={image}
          alt={name}
          width={104}
          height={69}
          className="relative w-full h-full object-cover"
          style={{ transform: "skewY(0.27deg)" }}
        />
        <Image
          src={shine}
          alt=""
          width={104}
          height={69}
          className="absolute inset-0 w-full h-full object-cover mix-blend-plus-lighter"
          style={{ transform: "skewY(0.27deg)" }}
        />
      </div>

      {/* Card name only */}
      <div className="flex flex-col min-w-0">
        <span className="text-[10px] font-medium text-white leading-[14px] line-clamp-2 max-w-[94px] lg:max-w-none lg:text-[24.64px] lg:font-medium lg:leading-[34.5px]">
          {name}
        </span>
      </div>
    </div>
  );
}
